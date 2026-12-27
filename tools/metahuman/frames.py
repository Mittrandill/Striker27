"""Sample garment measurements and neck profiles from MetaHuman Creator.
Run in the scratch project. Only the compact tailoring data enters the game.
"""
from pathlib import Path
import array
import json
import unreal as ue

work = Path(ue.Paths.convert_relative_path_to_full(ue.Paths.project_dir()))
if ue.Paths.get_project_file_path().replace('\\', '/').split('/')[-1] != 'S27Workshop.uproject':
    raise RuntimeError('Run only in the dedicated workshop')
out = work / 'export' / 'form'
out.mkdir(parents=True, exist_ok=True)

# Centimetres. The template mesh is shared across the solves. Keep controls
# for the face separate so that changing kit cannot re-sculpt the actor.
columns = ('Height', 'Masculine/Feminine', 'Muscularity', 'Chest', 'Waist',
           'Hip', 'Neck', 'Neck Length', 'Bicep', 'Thigh', 'Calf')
samples = {
    # Match shirts, from a lean winger to a broad defender.
    'wing':     (174, -1.23,  .51,  92,  74,  91, 35.5,  8.9, 30, 53, 35),
    'engine':   (179, -1.30,  .89, 100,  79,  96, 38.0,  8.0, 33, 57, 38),
    'target':   (186, -1.38, 1.24, 109,  84, 102, 41.0,  7.4, 36, 61, 40),
    'guardian': (193, -1.27, 1.03, 107,  87, 101, 40.5,  8.7, 37, 60, 39),
    'compact':  (175, -1.35, 1.41, 104,  81,  99, 40.5,  6.8, 35, 61, 39),
    # Ordinary clothes, coats, uniforms and workwear.
    'slender':  (181, -1.05, -.71,  88,  76,  91, 34.5, 10.2, 27, 49, 34),
    'regular':  (176, -1.25, -.04, 100,  87,  99, 38.5,  7.8, 32, 55, 36),
    'stocky':   (173, -1.26, -.26, 112, 109, 111, 43.5,  6.7, 36, 60, 40),
    'broad':    (187, -1.45,  .77, 115,  95, 106, 43.0,  8.4, 39, 59, 41),
    'light':    (163,  1.36, -.55,  83,  66,  89, 31.5,  8.8, 24, 48, 31),
    'medium':   (167,  1.31, -.15,  92,  75,  99, 33.5,  7.9, 27, 55, 35),
    'solid':    (165,  1.25, -.14, 106,  94, 113, 37.5,  7.3, 33, 61, 38),
    'active':   (172,  1.29,  .99,  91,  72,  96, 34.0,  8.2, 29, 57, 37),
    'tall':     (179,  1.22,  .09,  88,  71,  97, 32.5,  9.5, 26, 53, 35),
}
editor = ue.get_editor_subsystem(ue.MetaHumanCharacterEditorSubsystem)
tools = ue.AssetToolsHelpers.get_asset_tools()
char = tools.create_asset('S27Measure', '/Game/Workshop', ue.MetaHumanCharacter,
                          ue.new_object(type=ue.MetaHumanCharacterFactoryNew))
if not char or not editor.try_add_object_to_edit(character=char):
    raise RuntimeError('Cannot create a temporary MetaHuman')
try:
    mesh = next(x for x in ue.ObjectIterator(ue.SkeletalMesh)
                if x.get_name().startswith('FaceMesh_') and x.get_outer() == editor)
    for tag, values in samples.items():
        controls = list(editor.get_body_constraints(char, False))
        target = dict(zip(columns, values))
        for o in controls:
            name = str(o.name)
            o.is_active = name in target
            if o.is_active:
                o.target_measurement = target[name]
        editor.set_body_constraints(char, controls)
        editor.commit_body_state(char)
        v, t = editor.get_mesh_data_for_conforming(mesh)
        if len(v) != 33845:
            raise RuntimeError('Unexpected face geometry')
        with (out/(tag+'.xyz')).open('wb') as f:
            array.array('f', (n for p in v for n in (p.x, p.z, p.y))).tofile(f)
        measured = {str(o.name): round(o.target_measurement, 4)
                    for o in editor.get_body_constraints(char)}
        (out/(tag+'.json')).write_text(json.dumps(measured))
        ue.log(f'{tag} / {measured["Neck"]} cm')
finally:
    editor.remove_object_to_edit(char)
