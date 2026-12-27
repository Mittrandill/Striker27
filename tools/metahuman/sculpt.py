"""Run with UnrealEditor-Cmd -run=pythonscript in the dedicated workshop only.

The editor subsystem evaluates a new MetaHuman in memory. Nothing is saved
to Content. No Auto-Rig or cloud texture synthesis request is submitted.
"""
from pathlib import Path
import array
import json
import time
import unreal as ue


work = Path(ue.Paths.convert_relative_path_to_full(ue.Paths.project_dir()))
if ue.Paths.get_project_file_path().replace('\\', '/').split('/')[-1] != 'S27Workshop.uproject':
    raise RuntimeError('Use the separate S27Workshop project')
out = work / 'export' / 'cast'
out.mkdir(exist_ok=True, parents=True)
jobs = json.loads((work / 'export' / 'jobs.json').read_text(encoding='utf8'))
start = time.perf_counter()
report = out / 'work.log'
report.write_text('')


def log(*args):
    msg = ' '.join(map(str, args))
    with report.open('a', encoding='utf8') as file:
        file.write(f'{time.perf_counter()-start:.2f} {msg}\n')
    ue.log('Striker 27 | ' + msg)


def xyz(v):
    return v.x, v.y, v.z


def analyse(mesh, name):
    # Get evaluated vertices from the MeshDescription. Under NullRHI the
    # preview render buffer can still be the original neutral surface.
    pts, tri = editor.get_mesh_data_for_conforming(mesh)
    coords = array.array('f', (c for p in pts for c in xyz(p)))
    if name == 'rest':
        with (out / 'neutral.tri').open('wb') as fp:
            array.array('i', tri).tofile(fp)
    return coords


def save(mesh, name, landmarks):
    (out / (name + '.json')).write_text(json.dumps(landmarks))
    coords = analyse(mesh, name)
    pending = out / (name + '.pending')
    with pending.open('wb') as fp:
        coords.tofile(fp)
    pending.replace(out / (name + '.xyz'))
    return coords


def export_levels(mesh):
    # Only topology, UVs and reference positions are read from these GLBs.
    for i in (0, 1, 2, 3, 4, 5, 6):
        options = ue.GLTFExportOptions()
        options.set_editor_properties(dict(
            bake_material_inputs=ue.GLTFMaterialBakeMode.DISABLED,
            default_level_of_detail=i, export_source_model=False,
            export_vertex_skin_weights=False, export_morph_targets=False,
            export_vertex_colors=False, export_animation_sequences=False,
            texture_image_format=ue.GLTFTextureImageFormat.NONE))
        file = out / f'lod{i}.glb'
        messages = ue.GLTFExporter.export_to_gltf(mesh, str(file), options, [])
        if messages is None or not file.exists() or file.stat().st_size < 8192:
            raise RuntimeError(f'Missing geometry in level {i}')
        log('lod', i, file.stat().st_size)


def read_landmarks():
    return [xyz(v) for v in editor.get_face_landmarks(character=ch)]


def sculpt(base, initial, job):
    editor.set_face_model_coefficients(ch, initial)
    # Coordinates in the fitting recipes are millimetres in glTF's Y-up
    # frame. The character scripting API takes Z-up centimetres.
    delta = [(x*.1, z*.1, y*.1) for x, y, z in job['delta']]
    target = [tuple(a+b for a, b in zip(p, q)) for p, q in zip(base, delta)]
    indices = [i for i, d in enumerate(delta) if any(abs(x) > .003 for x in d)]
    current = base
    for strength in job['steps']:
        vectors = []
        for i in indices:
            diff = [strength*(a-b) for a, b in zip(target[i], current[i])]
            s = max(1.0, sum(x*x for x in diff)**.5 / 1.63)
            vectors.append(ue.Vector(*(v/s for v in diff)))
        editor.translate_face_landmarks(character=ch, landmark_indices=indices, deltas=vectors)
        current = read_landmarks()
    editor.commit_face_state(character=ch)
    return current


editor = ue.get_editor_subsystem(ue.MetaHumanCharacterEditorSubsystem)
factory = ue.new_object(type=ue.MetaHumanCharacterFactoryNew)
assets = ue.AssetToolsHelpers.get_asset_tools()
ch = assets.create_asset('S27Fit', '/Game/Workshop', ue.MetaHumanCharacter, factory)
if not ch or not editor.try_add_object_to_edit(character=ch):
    raise RuntimeError('The MetaHuman Creator editor subsystem is unavailable')

try:
    mesh = next(x for x in ue.ObjectIterator(ue.SkeletalMesh)
                if x.get_name().startswith('FaceMesh_') and x.get_outer() == editor)
    base = read_landmarks()
    initial = list(editor.get_face_model_coefficients(ch))
    log(ue.SystemLibrary.get_engine_version(), 'landmarks', len(base), 'coefficients', len(initial))
    if len(base) != 79 or len(initial) != 1397:
        raise RuntimeError('Recheck landmark definitions against this engine build')
    export_levels(mesh)
    rest = save(mesh, 'rest', base)
    log('reference', len(rest)//3, 'vertices', len(jobs), 'jobs')
    for count, job in enumerate(jobs):
        key = job['id']
        if not key.isalnum() or len(key) > 12 or len(job['delta']) != len(base):
            raise ValueError('Invalid casting recipe')
        now = sculpt(base, initial, job)
        data = save(mesh, key, now)
        if len(data) != len(rest) or data == rest:
            raise ValueError('No sculpted geometry for ' + key)
        log(count + 1, key, 'nose', *[round(x, 3) for x in now[64]])
    editor.set_face_model_coefficients(ch, initial)
    editor.commit_face_state(ch)
    if max(abs(a-b) for a, b in zip(analyse(mesh, 'reset'), rest)) > .0002:
        raise RuntimeError('The reference did not return to neutral')
    log('complete', len(jobs))
finally:
    editor.remove_object_to_edit(ch)
