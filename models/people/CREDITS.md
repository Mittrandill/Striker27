# Credits

The base body rigs and animations come from the **Microsoft Rocketbox** library (<https://github.com/microsoft/Microsoft-Rocketbox>, archived October 2026), released under the MIT License, Copyright (c) 2020 Microsoft. Its licence is kept unchanged in [LICENSE-ROCKETBOX.md](LICENSE-ROCKETBOX.md).

If you use the avatars in research, the original authors ask you to consider citing their paper:

> Gonzalez-Franco M, et al. (2020). *The Rocketbox Library and the Utility of
> Freely Available Rigged Avatars.* Frontiers in Virtual Reality 1:561558.
> doi:10.3389/frvir.2020.561558

This project is not affiliated with or endorsed by Microsoft. The conversion pipeline, loader and demo in this repository are MIT licensed separately (see [LICENSE-CONVERSION](LICENSE-CONVERSION)).


## STRIKER 27

Source files from [rocketbox-threejs v0.2.1](https://github.com/ch-bas/rocketbox-threejs/releases/tag/v0.2.1), conversion © 2026 bassem chagra. Both original MIT notices are included in this directory.

The game bundles two sports rigs, fourteen other body and clothing rigs and two motion libraries. The distributed GLBs omit unused facial morph targets. Textures were resized and recompressed for real-time rendering. Player shirt numbers, names, colours and skin tints are applied locally. The game removes forward displacement from animation clips, blends walking and idle movement and adds procedural poses for ball contact, workouts and other actions.

## Faces and hair

The classic edition's fitted heads are derived from the MakeHuman community's [base mesh, shape targets and facial expression units](https://github.com/makehumancommunity/makehuman/tree/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/makehuman/data) and [MakeHuman system assets](https://files.makehumancommunity.org/asset_packs/makehuman_system_assets/makehuman_system_assets_cc0.zip). See the [asset license at that revision](https://github.com/makehumancommunity/makehuman/blob/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/LICENSE.ASSETS.md) and [MakeHuman asset FAQ](https://static.makehumancommunity.org/makehuman/faq/are_makehuman_files_free.html). The game uses model data, skin and eye textures, brows, lashes, teeth and hair from the asset distribution. Its own tools fit the vertices, expressions and collars, repack skin UVs and share topology across the cast.

The character editor uses 16 head bases and 34 pairs of shape controls compiled from these same assets (`studio.gz`, built by `tools/pack_studio.py`). The other sliders affect scale or colour. The game's `tools/face_light.py` computes visibility and thickness for each of the 198 stored profiles and 16 editor bases (`shade.gz`). Rebuild it after either geometry pack. The script uses NumPy and Numba. At close range, `src/face-detail.js` subdivides the fitted surface and all five expression targets. The small pore, pigment and freckle texture in `src/dermis.js` is generated locally.

Additional meshes come from the [MakeHuman Community Hair 01 CC0 distribution](https://static.makehumancommunity.org/assets/assetpacks/hair01.html). Its catalogue lists these models under CC0.

- RehmanPolanski — `rehmanpolanski_hair_bun_brown` (2477)
- littleright — `littleright_bobcut_hair` (936)
- MargaretToigo — `toigo_curled_under_bob` (1677), `toigo_inverted_bob` (1673), `toigo_blunt_bob_with_bangs` (1681)
- Cortu — `cortu_straight_bangs` (2810)

Numbers refer to the [MakeHuman Community asset registry](https://www.makehumancommunity.org/sites/default/files/assets.json). All six records list CC0. The OBJ and proxy files for the bun and bobcut also contain AGPL3 comments in their MakeClothes export headers. The [bun OBJ](https://files.makehumancommunity.org/sites/default/files/clothes/536/320751999/hair_bun_brown.obj) and [bobcut OBJ](https://files.makehumancommunity.org/sites/default/files/clothes/2588/815718859/littleright_hair_bobcut.obj) linked from records 2477 and 936 were checked byte for byte against the copies in the Hair 01 CC0 distribution. The game distributes fitted geometry and material data. All fitting and animation code in the head pipeline is local.

The following [Grab3D characters](https://grab3d.com/models/characters/) supplied the hair shapes and knitted hat. The source metadata identifies each rigged GLB as [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The game extracts the relevant parts, welds seams and resizes the shape to each scalp. It adds strands, curls, braids, beards and the folded hat rim at runtime.

- [man](https://grab3d.com/models/characters/man/)
- [mechanic](https://grab3d.com/models/characters/mechanic/)
- [hiker](https://grab3d.com/models/characters/hiker/)
- [businessman](https://grab3d.com/models/characters/businessman/)
- [business-woman](https://grab3d.com/models/characters/business-woman/)
- [teen-character](https://grab3d.com/models/characters/teen-character/)
- [woman-in-sweater](https://grab3d.com/models/characters/woman-in-sweater/)
- [female-athlete](https://grab3d.com/models/characters/female-athlete/)
- [fisherman](https://grab3d.com/models/characters/fisherman/)
- [teen-girl](https://grab3d.com/models/characters/teen-girl/)

### Hair and beards shared by both editions

The [LivePBR 1K hair card atlas](https://livepbr.com/textures/natural-black-straight-hair-cards/) comes with a `LICENSE-CC0.txt` notice for [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The game packs coverage, strand identity and the lateral component of the normal map together in `silk.gz`. The comb paths, hairlines, curls, braids, soft ends, facial hair growth patterns and animation are generated locally. The same haircut can use different dyes and a mirrored part. The 36 hair choices and 16 facial hair choices include shaved and clean-shaven options.

### MetaHuman faces

The geometry in `metahuman.bin`, the `striker.metahuman.js` data pack and the corresponding previews in `art/studio-epic.png` and `art/rehber-epic.png` use MetaHuman Creator in Unreal Engine 5.9. Epic's character data, including the eye, eyelash, skin detail and tooth material inputs, is subject to the [Epic MetaHuman terms](https://www.metahuman.com/license?lang=en-US) and [Unreal Engine EULA](https://www.unrealengine.com/eula/unrealengine). The CC0 and MIT notices above apply only to the listed assets. Review the applicable terms before distributing a build.

Each of 198 persistent model profiles and 16 editor presets was fitted in the editor using a local landmark recipe. The game uses four mesh resolutions and five expression channels. The bodies use the same Rocketbox animation library as the classic edition, with garment and neck adjustments derived from 14 body samples. The MetaHuman edition retains the game's own shaders, skin colour maps, animation code, and hair. See the [workshop notes](../../tools/metahuman/README.md) for the exact steps.

STRIKER 27 uses Unreal® Engine. Unreal® is a trademark or registered trademark of Epic Games, Inc. in the United States of America and elsewhere.

Unreal® Engine, Copyright 1998 – 2026, Epic Games, Inc. All rights reserved.

The names, occupations, biographies and conversations belong to the fictional cast of STRIKER 27.
