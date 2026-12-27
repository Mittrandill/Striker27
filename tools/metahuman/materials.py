"""Export the workshop's supporting material maps for the game build."""
from pathlib import Path
import unreal as ue

project = Path(ue.Paths.convert_relative_path_to_full(ue.Paths.project_dir()))
if project.name != 'epic-lab':
    raise RuntimeError('Open the dedicated workshop project')
out = project/'export'/'materials'
out.mkdir(parents=True, exist_ok=True)
textures = [
    'Teeth/Textures/T_Teeth_BaseColor',
    'Teeth/Textures/T_Teeth_Masks_001',
    'Eye/Textures/T_EyeSclera_D',
    'Eye/Textures/T_Shared_Eye_AO',
    'Eye/Textures/Iris/T_Iris_A_M',
    'Eye/Textures/Iris/T_Iris_C_M',
    'Eye/Textures/Iris/T_Iris_F_M',
    'Skin/Textures/T_SkinMicroNormal_cavity',
    'Skin/Textures/T_SkinMicroNormal',
    'Skin/Textures/T_Freckles_002',
    'Skin/Textures/T_SkinAccentRegions_001',
    'Skin/Textures/T_SkinAccentRegions_002',
    'Textures/Eyelashes/T_Eyelashes_S_Fine_Coverage',
    'Textures/Eyelashes/T_Eyelashes_L_SlightCurl_Coverage'
]

for path in textures:
    dest = out / (path.split('/')[-1]+'.png')
    if dest.exists():
        continue
    base = '/MetaHumanCharacter/' if path.startswith('Textures/') else '/MetaHumanCharacter/Lookdev_UHM/'
    asset = ue.load_asset(base + path)
    if not asset:
        raise RuntimeError('Missing ' + path)
    task = ue.AssetExportTask()
    task.object = asset
    task.filename = str(dest)
    task.automated = True
    task.prompt = False
    task.replace_identical = True
    task.exporter = ue.TextureExporterPNG()
    if not ue.Exporter.run_asset_export_task(task):
        raise RuntimeError('Texture export failed for ' + path)
    ue.log('S27 workshop | '+str(dest)+' '+str(dest.stat().st_size))
