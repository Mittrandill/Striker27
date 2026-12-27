"""Create or use STRIKER 27's disposable local MetaHuman workshop."""
import argparse
import json
from pathlib import Path
import shutil
import subprocess

SCRIPTS = Path(__file__).resolve().parent
ROOT = SCRIPTS.parents[1]
LAB = ROOT / "tests/captures/epic-lab"
PROJECT = LAB / "S27Workshop.uproject"
CONFIG = LAB / "Config/DefaultEngine.ini"
STAGES = ("sculpt", "frames", "materials")
PLUGINS = ("MetaHumanCharacter", "PythonScriptPlugin", "EditorScriptingUtilities", "GLTFExporter")


def initialize():
    # Never copy an editor-generated config or touch an existing project.
    for folder in ("Content", "Config", "DerivedDataCache", "export"):
        (LAB / folder).mkdir(exist_ok=True, parents=True)
    if not PROJECT.exists():
        info = dict(FileVersion=3, EngineAssociation="5.9", Description="Striker 27 local character workshop",
                    Plugins=[dict(Name=name, Enabled=True) for name in PLUGINS])
        PROJECT.write_text(json.dumps(info, indent=2) + "\n", encoding="utf8")
    if not CONFIG.exists():
        CONFIG.write_text(f"""[/Script/EngineSettings.GameMapsSettings]
EditorStartupMap=/Engine/Maps/Entry
GameDefaultMap=/Engine/Maps/Entry

[/Script/Engine.RendererSettings]
r.DefaultFeature.AutoExposure=False
r.RayTracing=False
r.SkinCache.CompileShaders=True
r.DynamicGlobalIlluminationMethod=0
r.ReflectionMethod=0
r.Shadow.Virtual.Enable=0
r.Nanite.ProjectEnabled=False

[/Script/PythonScriptPlugin.PythonScriptPluginSettings]
bDeveloperMode=False
bIsolateInterpreterEnvironment=True
bPipInstallRequirements=False

[DerivedDataCacheGraphs]
S27Local=(EnginePak, S27Files)
S27Files=(Type=FileSystem, ReadOnly=false, Path="{(LAB / 'DerivedDataCache').as_posix()}")
""", encoding="utf8")


def check_project():
    info = json.loads(PROJECT.read_text(encoding="utf-8-sig"))
    enabled = {p["Name"] for p in info["Plugins"] if p.get("Enabled")}
    if info["EngineAssociation"] != "5.9" or not enabled.issuperset(PLUGINS) or not CONFIG.is_file():
        raise RuntimeError("Check the separate workshop project and its editor plugins")


def run(editor, stage):
    if stage == "sculpt" and not (LAB / "export/jobs.json").is_file():
        raise RuntimeError("Run recipes.py before the sculpt stage")
    program = SCRIPTS / (stage + ".py")
    cmd = [str(editor), str(PROJECT), "-run=pythonscript", f"-script={program}",
           "-unattended", "-NoSplash", "-NoSound", "-NoP4", "-NoLogTimes",
           "-NoHotReload", "-NoLiveCoding", "-NoAssetRegistryCache", "-NoAnalytics",
           "-NoZenAutoLaunch", "-NoSharedDDC", "-DDC=S27Local", "-DDC-ForceMemoryCache",
           "-CrashForUAT", "-NoCrashDialog", "-stdout", "-FullStdOutLogOutput", "-nullrhi"]
    log = LAB / (stage + "-cmd.log")
    print("Running", stage, "log", log, flush=True)
    with log.open("wb") as stream:
        subprocess.run(cmd, cwd=LAB, check=True, stdout=stream, stderr=subprocess.STDOUT)


def verify():
    jobs = json.loads((LAB / "export/jobs.json").read_text(encoding="utf8"))
    unique = {j["id"] for j in jobs}
    if len(unique) != len(jobs) or len(jobs) != 214 or any(len(j["delta"]) != 79 for j in jobs):
        raise ValueError("Expected 214 unique jobs with 79 landmarks")
    folder = LAB / "export/cast"
    for key in unique | {"rest"}:
        if not key.isalnum() or (folder / (key + ".xyz")).stat().st_size != 33845 * 3 * 4:
            raise ValueError("Incomplete sculpt " + key)
    for index in (0, 2, 4, 5):
        with (folder / f"lod{index}.glb").open("rb") as g:
            if g.read(4) != b"glTF":
                raise ValueError("Invalid export")
    forms = sorted((LAB / "export/form").glob("*.json"))
    if len(forms) != 14 or any("Neck" not in json.loads(f.read_text()) or
                               not f.with_suffix(".xyz").is_file() for f in forms):
        raise ValueError("Re-run the frames stage")
    print(len(unique), "sculpts and", len(forms), "body measurements checked")
    print("FFmpeg", shutil.which("ffmpeg") or "missing")


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("stage", choices=("prepare", "verify", "all", *STAGES))
    cli.add_argument("--editor", type=Path, help="Absolute path to UnrealEditor-Cmd.exe")
    args = cli.parse_args()
    if args.stage == "verify":
        check_project()
        verify()
        return
    initialize()
    check_project()
    if args.stage == "prepare":
        print(PROJECT)
        return
    if not args.editor or not args.editor.is_file():
        cli.error("Specify --editor for the installed Unreal Engine 5.9 editor")
    for stage in STAGES if args.stage == "all" else (args.stage,):
        run(args.editor.resolve(), stage)
    if args.stage == "all":
        verify()


if __name__ == "__main__":
    main()
