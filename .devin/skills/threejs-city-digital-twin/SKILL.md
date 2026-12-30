---
name: threejs-city-digital-twin
description: Build a realistic, interactive Three.js 3D digital twin of a real city from open geodata (OSM, IGN PNOA orthophoto, LiDAR terrain/heights). Use when asked to build or improve a 3D city / digital twin in Three.js, add real imagery/elevation/heights, upgrade lighting & materials, add street-level detail, life (traffic, boats, birds), cinematic modes, or click-to-inspect interactivity. Captures the proven order of work and pitfalls from the Málaga 3D twin.
---

# Three.js City Digital Twin — build order & playbook

A repeatable recipe for turning open geodata of a real city into a
60 fps, photoreal-ish, interactive Three.js digital twin. Built and verified
on Málaga (12,130 buildings, ~2M verts, 60 fps desktop).

**How to use:** work top-to-bottom. Do not skip Phase 0/1 — every later
phase assumes a correct coordinate frame, real ground, and real heights.
Verify each milestone with the headless browser smoke test (§Verification)
before moving on. Commit after each milestone (one commit per phase works well).

**The one-line philosophy:**
> Real data first → light it like a photo → dress it up close → bring it to
> life → make it cinematic → make it interactive → make it fast → go wild.

---

## Phase 0 — Foundations (get it right on screen)

### 0.1 Scaffold & data pipeline
- **Do:** Vite + `three` + `d3-geo`. Put raw JSON/textures in `public/data/`.
  Keep every dataset fetch in a reproducible Node script under `scripts/`
  (`fetch_data.js`, `optimize_data.js`, `fetch_imagery.js`, `fetch_lidar.js`).
  Use `sharp` for tile stitching / image processing in Node.
- **Plain words:** keep the "shopping list" of data and the scripts that
  fetch it separate from the app, so the city can be rebuilt from scratch.
- **Gotcha:** compress raw OSM/official data to a compact JSON (rounded
  coords, only needed fields) — raw files can be 30 MB+.

### 0.2 Coordinate frame: local metres, x = east, y = up, z = north
- **Do:** one projection module (`src/geo/projection.js`) with `d3-geo`
  `geoMercator().center([lon0, lat0]).scale(6378137 * cos(lat0)).translate([0,0])`.
  `projectToLocal(lon, lat)` → `[x, -y]` (flip so north is +z). Export the
  inverse `localToLonLat(x, z)` for readouts and clicks.
- **Plain words:** turn GPS degrees into a flat local map in metres, with
  the city centre at (0, 0). Then "1 unit = 1 metre" everywhere: building
  heights, road widths, fog, camera distances all make sense.
- **Gotcha (the big one):** d3-geo `scale` multiplies **radians**, not
  degrees. `180000` gives ~4 units per 125 m (28× too small) and every
  building gets filtered out by area checks. Correct value ≈
  `6378137 * cos(latitude)` ≈ 5.1 M for Málaga.
- **Gotcha:** Web Mercator stretches distances by `1/cos(lat)` (~1.25×);
  multiplying by `cos(lat)` compensates so local distances are true metres.

### 0.3 One axis convention; watch the mirror flip
- **Do:** `ExtrudeGeometry` + `rotateX(-π/2)` and `ShapeGeometry` +
  `rotateX(-π/2)` map shape-y to world **−z**. Either negate footprint y
  before extruding (walls), or keep everything else consistent. Roofs built
  manually map `Vector2.y` directly to world z. Pick one convention and
  document it: **x east, z north, y up**.
- **Plain words:** if you mix two ways of "up", the buildings end up
  mirrored north-south relative to the roads. The bug is invisible until
  you compare layers.

### 0.4 Geometry merging rules
- **Do:** merge buildings per spatial tile with
  `BufferGeometryUtils.mergeGeometries`. Every input must have the **same
  attribute names** and **same index-ness** (all indexed or all non-indexed).
  Wrap it in a `safeMergeGeometries` that returns `null` + warns instead of
  handing `null` to `new THREE.Mesh` (which crashes the render loop with
  hundreds of `reading 'id'` / `'boundingSphere'` errors).
- **Plain words:** merging thousands of shapes into one draw call is what
  keeps it fast — but the shapes must be "shaped the same way". One odd
  shape (e.g. an icosahedron) makes the whole merge silently fail.
- **Gotcha:** `ExtrudeGeometry`, `BoxGeometry`, `CylinderGeometry` are
  indexed; `IcosahedronGeometry` / `PolyhedronGeometry` are non-indexed.
  Normalise with `geo.index ? geo.toNonIndexed() : geo`.

### 0.5 Never `innerHTML` the container that holds the canvas
- **Do:** UI appends its own wrapper element (`uiRoot`) into `#app`;
  never `container.innerHTML = ...`.
- **Plain words:** the loading overlay and the WebGL canvas live inside the
  same `<div>`; replacing the HTML wipes the canvas and the screen goes
  blank with no error.

### 0.6 Avoid coplanar layers (z-fighting)
- **Do:** give stacked ground layers distinct heights: terrain inner
  `elev+0.12`, parks `elev+0.14` (+ `polygonOffset`), roads `+0.15`,
  sidewalks `+0.27`, sea plane `y = 0.2`. Terrain must go negative offshore
  so the seabed sits below the sea plane.
- **Plain words:** two flat surfaces at the same height flicker as the
  camera moves. Nudge each layer a few centimetres.

### 0.7 Headless verification harness (use it every milestone)
- **Do:** a small `puppeteer` script that loads the dev server, waits for
  load, and reports: `pageerror` count, FPS from the stats badge, mean
  luminance from a downscaled screenshot, active post-processing passes,
  and pixel-diff when toggling a feature (splat on/off, wet on/off, AO
  on/off). Add `window.__malaga = { scene, camera, renderer, ... }` as a
  debug handle.
- **Plain words:** a robot that opens the page, watches for errors, checks
  the frame rate and whether the picture changed — so each step is proven
  before stacking the next one on top.
- **Gotcha:** you cannot judge a render by "it compiled". Measure luma and
  diffs; a black screen can still report 60 FPS and 0 errors.

---

## Phase 1 — Real geodata (real ground + real skyline)

### 1.1 Orthophoto ground (IGN PNOA, open data)
- **Do:** fetch WMTS tiles from `https://www.ign.es/wmts/pnoa-ma`
  (`LAYER=OI.OrthoimageCoverage`, `TILEMATRIXSET=GoogleMapsCompatible`,
  z=17 → ~1 m/px), stitch 256 px tiles into one JPEG (`sharp`), save
  `ortho_meta.json` with the local bounds. Build an inner terrain mesh whose
  UVs map 1:1 to those bounds (`u=(x-xMin)/(xMax-xMin)`, `v=(z-zMin)/(zMax-zMin)`),
  `texture.colorSpace = SRGBColorSpace`, `anisotropy = max`.
- **Plain words:** paste a real satellite-like photo onto the ground, so
  streets, plazas, beaches and roofs are the actual city — not flat grey.
- **Gotcha:** tile math is Web Mercator: `x=floor((lon+180)/360*2^z)`,
  `y=floor((1-ln(tan+sec)/π)/2*2^z)`; canvas row 0 = north → UV v=1.
- **Verify:** `mesh.material.map.image` exists; terrain region shows texture
  variance; 0 errors.

### 1.2 Real terrain elevation
- **Do:** fetch AWS Terrain Tiles (`elevation-tiles-prod/terrarium/{z}/{x}/{y}.png`,
  `elev = R*256 + G + B/256 − 32768`) for a quick start; for accuracy replace
  with **IGN PNOA LiDAR MDT** via WCS:
  `https://servicios.idee.es/wcs-inspire/mdt?version=2.0.1&request=GetCoverage&service=WCS&COVERAGEID=Elevacion25830_5&FORMAT=GEOTIFFINT16&SUBSET=y(ymin,ymax)&SUBSET=x(xmin,xmax)`
  (UTM 30N, axis order **y x**, native EPSG:3042). Parse the uncompressed
  16-bit TIFF strips + `ModelTiepoint`/`ModelPixelScale` yourself (≈60 lines).
  Resample into a regular local grid (`terrain_grid.json`: `{minX,minZ,step,n,elev[]}`)
  and sample bilinearly in `getTerrainElevation(x, z)`.
- **Plain words:** the hills (Gibralfaro 130 m, Monte Victoria 194 m) and the
  coastline are real, so buildings sit at the right height and the skyline
  reads correctly.
- **Gotcha:** SRTM/terrarium is ~30 m; LiDAR MDT is 5 m. Sea cells in the
  grid are 0 → use `elev < 0.12` as "water" for foam/boats/parasols.
- **Verify:** elevation range plausible (Málaga −6.8…541 m); mesh rises at
  hills.

### 1.3 Real building heights (IGN PNOA LiDAR MDS normalized)
- **Do:** fetch `mdsn_e025` (building-class height above terrain, 2.5 m)
  from `https://wcs-mds.idee.es/mds?SERVICE=WCS&VERSION=2.0.1&REQUEST=GetCoverage&COVERAGEID=mdsn_e025&FORMAT=GEOTIFFINT16&SUBSET=y(...)&SUBSET=x(...)`
  (axis order **y x**). For each building footprint sample the raster at
  centroid + ring vertices + midpoints; keep samples ≥ 2 m; take the **75th
  percentile** → `b.h`. Fallback: zone heuristic (historic core / Ensanche /
  beachfront / periphery + hash jitter) for the remaining few %.
- **Plain words:** instead of guessing "every building is 14 m", each
  building gets its real roof height from a laser scan flown over the city
  (median 10 m, 90th percentile 24 m, tallest 54 m in Málaga).
- **Gotcha:** keep the 75th percentile — max picks up antennas/parapets;
  median is pulled down by courtyards. Skip values < 3 m (sheds/garages).
- **Verify:** 95 %+ coverage; percentiles sane; landmarks keep overrides.

### 1.4 Real roof colours from the orthophoto
- **Do:** for each building sample 5 pixels around the centroid of the
  stitched orthophoto, average → `b.rc = [r,g,b]`. Normalise brightness
  (`boost = clamp(0.62/luma, 0.75, 1.5)`) so shadows don't make roofs black.
  Use as per-building vertex colours on a neutral greyscale roof texture.
- **Plain words:** each roof gets the real terracotta / white / grey colour
  the aerial photo shows.
- **Gotcha:** if the sample is near a street you may pick up asphalt — 5-point
  cross sampling inside the footprint works well.

### 1.5 Per-building facade tint + contact AO
- **Do:** pick a stucco palette colour per building by `hash01(id)`, write
  it into a `color` vertex attribute; multiply by a contact-AO gradient
  `0.68 → 1.0` over the first 4 m above ground.
- **Plain words:** every house gets its own whitewashed / cream / ochre tone,
  and the bottom of walls is darker so buildings look grounded.
- **Gotcha:** use `new THREE.Color().setRGB(r,g,b, THREE.SRGBColorSpace)`
  when converting sRGB bytes/values to linear vertex colours.

---

## Phase 2 — PBR & atmosphere (light it like a photograph)

### 2.1 Physical sky + IBL + sun
- **Do:** `Sky` from `three/examples/jsm/objects/Sky.js`; compute
  `sunDirection` from elevation/azimuth
  (`setFromSphericalCoords(1, π/2 − elev, az)`); generate IBL with
  `PMREMGenerator.fromScene(envSky)` (separate sky without sun disc) and
  `scene.environmentIntensity ≈ 0.3`. Directional sun light with 4096²
  shadow map. Scale the HDR sky radiance via a patched uniform
  (`uSkyScale`) so it doesn't clip to white.
- **Plain words:** a real sky model with a sun in the right place, and the
  whole city is lit by the sky (soft blue fill in shadows, warm sun).
- **Gotcha:** r188 Sky adds clouds (`cloudCoverage`, default 0.4 → white
  sky!). Set it explicitly (0–0.28). `turbidity` is deprecated; use
  `mieCoefficient`.

### 2.2 Tone mapping, bloom, SMAA
- **Do:** `renderer.toneMapping = AgXToneMapping`, exposure ~0.8;
  `EffectComposer` → `RenderPass` → `UnrealBloomPass(0.16, 0.5, 0.92)` →
  `OutputPass` → `SMAAPass`. `OutputPass` applies tone mapping + sRGB
  (materials skip tone mapping when rendering to an RT — no double mapping).
- **Plain words:** film-like highlight rolloff (no blown-out white sky),
  glowing sun/lights, and smooth anti-aliased edges.
- **Gotcha:** `antialias: true` does **nothing** for composer output
  (it's an RT) — you need SMAA/FXAA or an MSAA RT. SMAA goes after OutputPass.

### 2.3 SSAO + bilateral blur (custom passes)
- **Do:** give the composer RTs a `DepthTexture` (on both `renderTarget1/2`).
  `SSAOPass` renders AO into its **own** HalfFloat target (not the composer
  chain): reconstruct view pos/normal from depth, 16-sample hemisphere kernel
  with per-pixel rotation, output `vec4(ao, ao, ao, rawDepth)`. A second
  `SSAOBlurPass` does a 5×5 depth-aware bilateral blur of the AO and
  composites `color * ao`.
- **Plain words:** corners, alley gaps and wall bases get soft shadows where
  sunlight doesn't reach — the picture stops looking flat.
- **Gotcha:** never name a custom uniform `projectionMatrix` — it collides
  with three's built-in uniform and silently renders black. Prefix with `u`.
  GLSL reserved words (`flat`, `sample`, `smooth`…) are syntax errors — use
  `flatness`. A pass that writes into the composer's buffer with `needsSwap`
  flips buffer parity; render to your own RT instead.
- **Verify:** toggle the pass → luma changes ~4–5 %; AO percentiles 0.6–1.0.

### 2.4 Dynamic shadow frustum
- **Do:** every frame set `sunLight.target` to `controls.target` and
  `sunLight.position = target + sunDir * 2200`; radius =
  `clamp(camera.distanceTo(target) * 0.85, 420, 2600)` → update the ortho
  shadow camera bounds when it changes by > 0.5.
- **Plain words:** shadows are razor-sharp up close (0.25 m per shadow texel)
  and still cover the whole city from above — instead of blurry everywhere.

### 2.5 Facade UV mapping: arc-length U, ground floor once, upper floors tiled
- **Do:** give every wall vertex a **U = arc-length along the footprint
  perimeter / 12 m** (walk the footprint edges, project each vertex onto the
  nearest edge, add the edge's cumulative length + a per-building offset from
  `hash01(id)` so bays differ between neighbours). V comes from the shader:
  patch the material (`onBeforeCompile`): pass a per-vertex `aGroundElev`
  attribute, compute `h = position.y − aGroundElev`, map `h < 3.2 m` to the
  bottom third of the texture (shopfronts/arches) and tile the upper two
  floors above (`0.332 + fract((h−3.2)/6.4)*0.668`). Use this `facadeUv` for
  every map (map, normal, roughness, metalness, emissive).
- **Plain words:** windows repeat properly along every wall (no stretching),
  and the ground-floor shopfront band appears once at street level instead of
  repeating every 9 metres up the building.
- **Gotcha:** never map U from world X (`u = x/12`): walls facing east/west
  have constant X → they show a single stretched texture column. Arc-length
  U fixes this; corners tie-break to the earlier edge's end, giving a
  seamless wrap.
- **Gotcha:** customProgramCacheKey must differ when shader source differs;
  per-variant materials need their own uniform (heightMap) injected in
  `onBeforeCompile`.

### 2.6 Facade texture sets: 6 variants at 512 px with full PBR maps
- **Do:** one canvas generator per variant → `{ map, normalMap, roughnessMap,
  emissiveMap, heightMap, metalnessMap }`. Variants: whitewashed stucco, ochre
  plaster, brick, modern concrete, **glass curtain-wall tower** (8×4 pane grid
  per floor, spandrel bands, mullions, lit panes), **industrial brick
  warehouse** (wide multi-pane windows, loading door + office window).
  Author layout in a 256-unit space but draw into **512 px canvases**
  (`ctx.scale(2,2)` on every canvas), then add a fine-detail pass: window
  sills + shadow line, **grime streaks under windows**, vertical weather
  stains, ~1,400 plaster grain specks, floor-slab cornice line. Normal map
  from the height canvas (Sobel) — **rescale the strength** when you double
  resolution (~2.4 → ~4.6). Roughness: stucco ~215, glass ~30. **Metalness
  map**: glass ~0.84, frames 0.2, stucco 0 — and set `material.metalness = 1`
  + patch `#include <metalnessmap_fragment>` to sample with the POM UV so
  windows actually mirror the IBL sky/sunset (dielectric glass alone only
  reflects ~4 %).
- Pick variant by height/zone/hash: historic core → whitewash/ochre/brick;
  towers ≥ 34 m → 55 % curtain wall; ≥ 24 m → 25 % curtain / concrete;
  outer low-rise → ~14 % industrial brick. Merge walls per (variant, tile).
- **Plain words:** whitewashed old town, ochre, brick, glass offices and
  warehouses — crisp up close, with dirty streaks under windows and glass
  that reflects the sky.
- **Verify:** 6 wall materials, 512² textures, shader compiled with `hAbove`.

### 2.7 Time-of-day presets + day cycle
- **Do:** `SUN_PRESETS` objects with elevation, azimuth, sunColor/intensity,
  exposure, fogColor/density, rayleigh, mieCoefficient, cloudCoverage,
  envIntensity, skyScale, emissiveIntensity (midday / afternoon / sunset /
  night). `setSun(preset, rebuildEnv=true)` updates sky uniforms, sun light,
  fog, exposure and rebuilds PMREM (skip during animation; rebuild every
  0.4 s). A "Ciclo Día" toggle interpolates between presets over ~58 s
  (numbers linear, colours via `Color.lerp`), fading emissive windows, lamps,
  light pools and headlights with `emissiveIntensity`.
- **Plain words:** a slider of sun positions — and an automatic day-to-night
  time-lapse where the city lights come on as the sun goes down.
- **Gotcha:** low sun toward the camera blows out the sky; put the sun on the
  side (azimuth ~252° for a south-facing view). Sky brightness needs its own
  scale per preset.

### 2.8 Night life in the lighting
- **Do:** emissive windows from the facade emissiveMap (intensity 1.8 at
  night); lamp heads emissive + additive ground light pools (radial gradient
  sprite, opacity tied to night); a warm horizon light-pollution band in the
  sky shader (`uCityGlow = clamp(emissive*0.6)`, coefficient ~0.045).
- **Plain words:** at night the city glows: windows, street lamps with pools
  of light, and a warm haze above the skyline.

### 2.9 Water: planar reflections
- **Do:** replace a flat sea mesh with `Water` from
  `three/examples/jsm/objects/Water.js` (512² mirror RT, sun direction/colour,
  waterColor, distortionScale 2.4, fog true). Generate a tileable water
  normal map on a canvas; animate `material.uniforms.time.value`.
- **Plain words:** the sea reflects the sky and the city, with sun glints
  and moving waves.

---

## Phase 3 — Street-level detail (close-up wow)

### 3.1a Landmarks: suppress the generic block, build the real model
- **Do — suppress the footprint:** the buildings dataset contains a large
  footprint for every monument. If you extrude it, a giant box buries your
  detailed landmark model (the cathedral turned into a 7,400 m² glass block!).
  Pass the landmark list into `buildCityBuildings(buildingsData, landmarks)`
  and skip footprints whose `area > minArea` and whose centroid is within `r`
  of a landmark (`cathedral: r 55 / area 2500`, `alcazaba: 45/1200`,
  `gibralfaro: 50/800`, `la_farola: 18/150`, `roman_theatre: 30/400`).
- **Do — variant priority:** test the historic core **before** the height
  checks (`if (inHistoricCore) variant = stucco/ochre/brick; else if
  (height >= 34) curtain tower; …`) so tall old buildings (churches, palaces)
  never get the glass curtain-wall facade. Centre the core on the real old
  town (e.g. `hypot(x + 50, z + 80) < 520`), not a guessed point.
- **Do — real dimensions & orientation:** model the landmark at its true size
  (Málaga cathedral: ~95 m long, ~50 m wide with chapels, nave ~36 m, towers
  ~84 m + dome and ~98 m "La Manquita"), orient the nave axis from the main
  facade (faces the plaza) to the apse (compute from known coordinates:
  facade SW → apse NE ≈ `rotation.y = 0.68`), and place at
  `projectToLocal(lon, lat)` with `getTerrainElevation`.
- **Do — architecture vocabulary:** ashlar walls, side aisles with lean-to
  tiled roofs, buttresses + pinnacles (4-sided `ConeGeometry` rotated 45°),
  clerestory & aisle windows (stone frame box + dark reflective glass box),
  gabled nave roof + ridge cap, transept arms with gables & oculus windows,
  octagonal apse with conical roof, two flanking towers (shaft with corner
  pilasters, cornice bands, slit windows, belfry stage with arched openings,
  corner pinnacles, dome + lantern + gold cross or unfinished cap), facade
  with pilasters, string courses, pointed portal (extruded triangle arch),
  rose window (glass cylinder + torus rings + 12 spoke boxes), pediment with
  cross, balustrades, gold gable crosses. Merge all boxes/cones/cylinders per
  material (keep non-indexed `ExtrudeGeometry` shapes as separate meshes).
- **Do — textures via triplanar:** merged `BoxGeometry` faces have 0..1 UVs
  that stretch per box size. Patch the stone/roof materials with
  `onBeforeCompile`: `#include <map_fragment>` replaced by a triplanar sample
  in world space (`vTriPos = (modelMatrix * vec4(position,1)).xyz`,
  weights `pow(abs(normal), 4)`), canvas ashlar texture (courses + staggered
  joints + stains) at scale ~0.1, tile texture at ~0.22. Keeps block/tile
  scale consistent on every face.
- **Do — night windows:** put the landmark's glass material on
  `landmarksGroup.userData.glassMat` and drive `emissiveIntensity` from the
  night preset in `applyAuxLighting` (warm stained-glass glow at night).
- **Plain words:** the monument becomes a real building — stone blocks,
  tiled roofs, towers, rose window, glowing windows — instead of a grey box.
- **Gotcha:** fix the tour camera targets to the landmarks' real local
  coordinates; a stale target can point 700 m away and never show the model.
- **Do — scaling to many landmarks:** put extra landmark models in their own
  module (`extra_landmarks.js`) with one shared `createMaterials(glassMats)`
  kit (stone/cream/ochre/rose/yellow/brick/tile/slate/iron/glass…) and a
  `makeBuilder(cx, cz, rotY)` that merges boxes, cylinders, cones, rings and
  discs per material into one mesh per material. Each landmark becomes a
  ~40–90 line function. Add the POI to `pois.json` + the curated list in
  `fetch_data.js` (elevation from the LiDAR terrain grid) and a suppression
  zone in `LANDMARK_SUPPRESS` — pins, POI cards and the guided tour pick them
  up automatically.
- **Reference photos:** fetch one lead photo per landmark from Wikipedia
  (`es.wikipedia.org/w/api.php?action=query&titles=…&prop=pageimages&piprop=thumbnail&pithumbsize=900`)
  and look at it before modelling — proportions, colours and the few
  signature elements (bullring tiled roof ring, Atarazanas horseshoe arch +
  iron-glass roof, Pompidou coloured cube, Santiago brick tower, etc.) make
  the difference. Commons `list=search` can return `cirrussearch-too-busy`;
  pageimages is reliable (pace requests ~2–3 s apart).
- **Architectural vocabulary for civil landmarks:** arched portals = dark box
  + dark disc on top (cylinders rotated to face outward); hipped slate/tile
  roofs = 4-sided `ConeGeometry` rotated 45° and scaled `(W/√2, H, D/√2)`;
  tiered seating = open cylinders (risers) + `RingGeometry` (treads);
  stadium stands = stacked coloured boxes; glass market roofs = two tilted
  boxes + iron rib boxes + ridge lantern; balustrades = posts + rail boxes;
  statues/posters = small coloured boxes or discs. Extra kit helpers worth
  having: `pediment()` (indexed triangular prism with dummy UVs so it merges
  with boxes), `halfDisc()` (half-cylinder pediment: `CylinderGeometry(r, r,
  depth, 20, 1, false, π/2, π)` then `rotateX(π/2)`), `discFace()` (flat
  disc facing ±z/±x for arches & oculi).
- **Tour chips for every landmark:** the sidebar "Vistas Rápidas y Tours"
  section should render the 6 curated tour chips **plus one quick-fly chip per
  landmark** (dynamically from `pois.json`, in a scrollable
  `#landmark-chips` container with its own `onSelectLandmark` callback that
  calls the landmark fly-to). Clear the active state across both chip groups
  when switching. Always fall back `lm.name || lm.subtitle || lm.id` — a
  missing/typo'd `name` field in the POI data otherwise throws in the chip
  renderer and shows "undefined" on the pin.
- **Data hygiene:** after hand-editing `pois.json`, validate every landmark
  has `id`, `name`, `lat`, `lon`, `elevation`, `description`; a key typo
  (`"ame"` instead of `"name"`) silently breaks the pin label.

### 3.1 Roofs: PCA gables, recessed flat roofs, clutter & props
- **Do — gabled roofs (low-rise):** find the ridge with **PCA** on the
  footprint (principal axis = longest extent), ridge from `umin+inset` to
  `umax−inset` (hip ends, `inset ≈ min(width·0.42, length·0.3)`), connect each
  perimeter edge to the projected ridge points, ensure upward normals
  (`ny < 0 → swap`). **Do not** pick the farthest vertex pair — for a
  rectangle that's the diagonal and produces twisted roofs. Add eaves AO on
  the wall below (darken wall vertex colours over the top ~1.6 m).
- **Do — flat roofs (≥ 15.5 m, outside historic core):** recessed design:
  roof **deck** = footprint extruded 0.55 m above roofline; **parapet ring** =
  `ExtrudeGeometry` of the footprint shape with an inset hole (0.45 m miter
  inset, 0.35 m tall, lighter coping colour) → total 0.9 m. Write an
  `insetPolygon(ring, dist)` helper (bisector miter offset, reject results
  with < 15 % of the original area). Clutter sits on the deck.
- **Do — clutter & props** from `hash01(id)`: AC/HVAC boxes, stair cores,
  masts, TV antennas (pole + crossbars), solar panels (tilted blue boxes),
  water tanks (cylinders), satellite dishes, chimneys (gabled roofs), roof
  gardens (planters + small tree), **pergolas** (4 posts + 5 slats),
  **rooftop pools** (rim + water box), **skylights**. Merge clutter per tile.
- **Plain words:** proper tiled gables along the building's long side,
  flat roofs with a raised lip around a sunken deck, and a lively skyline of
  antennas, panels, tanks, pergolas and little pools.
- **Verify:** clutter count ~24k pieces; ~30 clutter meshes; flat-roof mesh
  count doubles when you split deck + parapet ring (that's expected).

### 3.2 Parallax occlusion on facades (POM)
- **Do:** in the facade shader, for fragments closer than 170 m (fade out
  110–170 m): build tangent frame from world normal (U tangent =
  `normalize(cross(worldUp, worldNormal))`, V = `cross(N, T)` flipped so
  `B.y > 0`), view vector in tangent space, ray-march the `uHeightMap` in 12
  steps (`deltaUv = (vTS.xy / max(vTS.z,0.3)) * 0.055 / 12`), then sample all
  maps with the displaced UV.
- **Plain words:** windows and shopfronts look physically recessed when you
  look at a wall from the side — real depth without adding polygons.
- **Gotcha:** distance-gate it (cost + shimmering far away); POM needs
  `vWorldPos`/`vWorldNormal` varyings; with arc-length facade UVs the tangent
  must be horizontal-perpendicular to the wall (`cross(up, N)`), not world +x.

### 3.3 Instanced street details (balconies, awnings, signs)
- **Do:** one `InstancedMesh` of a unit `BoxGeometry(1,1,1)` scaled/rotated
  per instance, per-instance colour (`setColorAt`), built from footprint
  edges (outward normal from polygon winding): floor-1 balcony = slab +
  front/side rails (y≈3.9 m), tilted awning over the shopfront
  (`rotation.x = −0.3`, 5-colour palette), hanging shop sign. Only for
  non-modern variants in the core (|x| < 1300 m); hide when focus distance
  > 950 m.
- **Plain words:** balconies, awnings and shop signs give the streets a
  lived-in silhouette — tens of thousands of props in one draw call.

### 3.4 Vegetation: species mix, wind, contact blobs, billboard LOD
- **Do — species mix:** build one vertex-coloured geometry per species and
  assign species per tree deterministically by zone/hash: **orange tree**
  (green canopy + 6 tiny orange tetrahedron fruits), **jacaranda** (violet
  blobs), **ficus** (wide 3-blob dark canopy), **cypress** (cone column),
  **pine** (tall trunk + flattened umbrella blobs, hills & parks), default
  green. Group spots by species → one `InstancedMesh` per species inside a
  `THREE.Group` (5–6 draw calls, ~150–220 verts each). Historic core →
  orange/jacaranda; beach → cypress/jacaranda; parks → pine/ficus/jacaranda.
  Palms: tapered trunk + 11 drooping V-folded frond strips.
- **Do — wind:** shared `uTime` uniform, vertex shader sway
  `sin(t + instancePos) × height` in the `USE_INSTANCING` block.
- **Do — contact blobs & tree pits:** instanced unit quad with a radial-alpha
  **black** sprite (normal blending, depthWrite false) under every tree and
  car — one cheap instanced mesh grounds hundreds of props (a few cm above
  sidewalk / road / grass, size ≈ canopy or car footprint). Street trees also
  get a dark soil **tree-pit** quad (~1.2–1.5 m, `MeshStandardMaterial`
  dark brown, at `elev + 0.285`, just above the sidewalk) with slight
  per-tree scale variation.
- **Do — billboard LOD:** crossed-quad alpha billboards (2 quads, 4 tris,
  painted 128 px canopy sprite: trunk + grey-shaded discs, `alphaTest 0.45`)
  tinted per instance by species colour/size. Keep 15.7k street-tree
  billboards + 4k park billboards; toggle **global** detail ↔ billboards at
  focus distance ≈ 480 m (hides ~2–3M verts at overview, no per-instance
  updates). Tree layer toggle sets a `treesVisible` flag and re-runs the LOD
  function.
- **Plain words:** orange trees in the old town, purple jacarandas, cypresses
  at the beach, pines on the hills; soft shadows under every trunk; far away
  the trees become cheap painted cards.
- **Gotcha:** shared helpers (`hash01`, `pickStreetSpecies`, …) must live at
  **module scope** — functions defined inside `buildCityBuildings` are not
  visible to `buildStreetLife` / `buildParkGround`.

### 3.5 Park ground cover, paths, furniture, hedges, water
- **Do — grass:** OSM park polygons → `ShapeGeometry` draped on the terrain
  (`y = elev + 0.14`, polygonOffset −1), per-park vertex tint **modulated per
  vertex** with a smooth sin/cos noise (`0.9 ± 0.1`) so big lawns vary in
  tone; **256 px** grass albedo canvas (large soft patches: lush / sun-dried /
  trampled, 14 dirt patches, 2,600 blade blotches, 160 wildflower speckles) +
  height canvas with soft mounds + blade noise → normal map (strength ~2.8),
  repeat ≈ 0.085 (tile every ~12 m). Scatter extra trees inside each park
  (point-in-polygon sampling, cap 4,000).
- **Do — paths:** OSM footways/paths/pedestrian/track/steps whose midpoints
  fall inside a park polygon → **sandy gravel ribbons** (2 m wide, elev
  +0.17, vertex-coloured, polygonOffset −2) in one merged mesh.
- **Do — furniture:** walk the path polylines with distance accumulators:
  **benches** every ~24–40 m (instanced, wood seat + backrest + metal legs,
  offset 1.8 m to one side, oriented along the path), **park lamps** every
  ~30–50 m on the other side (instanced pole + emissive globe material whose
  `emissiveIntensity` is driven by the night preset), **fountains** in large
  parks (basin + water disc + pedestal + bowl, merged with vertex colours).
  Put benches/lamps/fountains in a `parkFurniture` group toggled with the
  trees layer.
- **Do — boundary hedges:** for parks/gardens with 450 < area < 45,000 m²
  build a low hedge wall (H 0.55 m, W 0.45 m) along the polygon ring: two
  side quads + a top quad per edge, alternating two greens, one merged mesh
  (`DoubleSide`, vertex colours, ~195k verts total).
- **Do — water:** drape OSM water polygons on the terrain
  (`y = max(0.8, terrainElevation(x,z) + 0.22)`) — a fixed y=0.8 puts inland
  park ponds and the river underground.
- **Plain words:** parks become walkable green places with gravel paths,
  benches, glowing lamps and fountains — and their ponds are visible.
- **Gotcha:** a park polygon at `elev+0.14` sits **below** road ribbons
  (+0.15) — good, roads/paths stay on top.

### 3.5b Card-foliage trees (the "real trees" upgrade)

- **Replace icosahedron blob canopies with alpha-tested leaf cards**: ~35-55
  quads scattered on an ellipsoid shell per canopy (~90-150 tris + trunk =
  ~250 tris/tree, same as blobs). Normals point outward from canopy centre
  → spherical volume lighting; vertex colours carry per-card jitter +
  darker underside/interior AO. Looks like real foliage at blob prices.
- **Texture**: one shared 128x128 canvas `getLeafClusterTexture()` — white
  leaf-cluster alpha blobs; keep a 20px opaque-white corner at bottom-left
  and pin `uv=(0.05,0.05)` on all non-card parts (trunks, fruit) so they
  stay opaque. Material: `map` (not alphaMap — alphaMap reads the green
  channel, canvas stores straight alpha) + `alphaTest 0.42` + `DoubleSide`.
- **Shadows**: give the InstancedMesh a `customDepthMaterial`
  (`MeshDepthMaterial` + same `map` + `alphaTest`) or the cards cast
  quad-shaped shadows.
- Species recipe (all `createSpeciesGeometry`): orange (round canopy +
  fruit icosahedra), jacaranda (flat violet canopy), ficus (3 branches,
  broad droop), cypress (narrow card column), Aleppo pine (umbrella discs
  on tall trunk), olive (gnarled double trunk, silvery sage cards).
  `BILLBOARD_SPECIES` needs an entry per new species.
- Palm rework: 4 stacked leaning trunk segments, 14 V-fold fronds
  (8 upright + 6 skirt + 5 dead brown hangers) + date clusters.

### 3.6 Street life: sidewalks, lamps, cars, moving traffic
- **Do — sidewalks & lamps:** sidewalk ribbons (2 m wide, +0.12 m above road)
  along residential/secondary/primary/tertiary/pedestrian roads, one merged
  mesh. Lamps: instanced pole+arm + emissive head at OSM `lamp` positions +
  every ~40–50 m along main roads; additive light pools at the same spots.
- **Do — cars (two-part instancing + 3 types):** body = a **side profile**
  (bumper, hood, cowl, trunk) extruded across the width (~84 verts,
  `instanceColor` metallic paint `metalness 0.55, roughness 0.3`); details =
  separate mesh sharing the same matrices with a **glass cabin** (trapezoid
  extrusion) and 4 **open-ended octagonal cylinder wheels** (vertex-coloured,
  fixed dark glass/rubber material). Three silhouettes in `CAR_TYPE_INFO`:
  `car` (4.24×1.74), `van` (4.64×1.92, tall boxy profile + cab glass),
  `bus` (10.1×2.5, window band + windshield + bigger wheels). Group spots by
  type → one `InstancedMesh` per (type, body/details) inside a `THREE.Group`
  (toggle the group's `.visible`). Parked: 85 % car / 15 % van; traffic:
  ~73 % car / 24 % van / 10 % bus (buses only on primary/secondary roads,
  blue/white palette). Contact blobs scaled per type (len×1.28 × width×1.45).
- **Do — traffic behaviour:** lanes store `off = roadWidth × 0.22` (width by
  road class 5–8 m) and `baseSpeed` by class (primary 11, secondary 9.5,
  tertiary 8, residential 6.5 m/s, ×0.85–1.15 jitter, buses ×0.82). Cars walk
  polylines by arc-length (`s += speed*dir*dt`, wrap), lane offset to the
  right of travel direction (negate tangent when `dir < 0`), yaw from tangent.
  **Simple car-following**: compute each car's candidate `nextS`, then hold a
  car if another vehicle on the same lane & direction is within
  `4.5 + len/2` ahead (O(N²) is fine for ~420 vehicles). Headlight/taillight
  boxes and blobs are single instanced meshes; scale their X/Z per instance by
  `len/4.24` and `width/1.74` so bus lights sit at the bus's nose.
- **Plain words:** sidewalks, streetlights, real little cars (hood, roof,
  glass, wheels), vans and buses parked along the kerb and driving down the
  streets at believable speeds without driving through each other.
- **Verify:** traffic moves ~9–12 m/s; night headlights emissive > 0; per-type
  detail count == body count; `Traffic: 420 moving vehicles ({car,van,bus})`.

### 3.7 Harbor, beach and sky life
- **Do:** instanced sailboats (hull + mast + sail triangle), yachts, one
  cruise ship, port cranes + containers on land cells (scan elevation grid
  for 1–6.5 m cells near the quay); parasols + sunbeds placed on the inland
  side of the shoreline contour (marching squares at water level, 3 rows);
  shoreline foam ribbon from the same contour with a scrolling wavy alpha
  texture; birds as instanced V-shapes circling with flap (`scale.x` sin);
  clouds drift via `sky.material.uniforms.time.value += dt*30`.
- **Plain words:** boats in the bay, parasols on the beach, birds overhead,
  foam at the waterline and slowly moving clouds.

---

## Phase 4 — Cinematic look

### 4.1 God rays + lens flare (one ShaderPass after bloom)
- **Do:** compute sun screen UV each frame from `sunDirection` (project
  camera.position + sunDir*8000); visible only if sun in front, near screen,
  above horizon and `day = clamp(1 − emissive*1.4)`. Shader: 24-step radial
  march of bright pixels (> threshold) toward the sun + procedural flare
  (core glow, anamorphic streak, halo ring, 4 ghosts on the sun→centre axis),
  occlusion estimated from luminance at the sun pixel.
- **Plain words:** sunlight shafts and a camera lens flare when you look
  toward the sun — the "money shot" at sunset.
- **Gotcha:** clamp sampled HDR luminance (sun disc can be ~1000) and fade
  the whole effect to 0 at night.

### 4.2 Photo / cinematic mode
- **Do:** "Cine" button or **P**: hide UI, show letterbox bars, enable
  `CinematicPass`: DOF from the depth packed in the SSAO target alpha (CoC =
  |linDepth − focus|/linDepth × strength; 16-tap golden-angle disc blur,
  radius up to ~13 px), warm grade, vignette, film grain (time-animated);
  `OrbitControls.autoRotate` slow orbit; focus = distance to target.
- **Plain words:** a photo mode — clean frame, black bars, blurred
  background, film grain and warm colour — for screenshots.

### 4.3 Show reel (T / double-click)
- **Do:** array of shots `{fromPos, fromTarget, toPos, toTarget, duration}`
  with hard cuts between them and smoothstep-eased moves (~7–8 s each,
  loop ~51 s): aerial push-in, Gibralfaro orbit, Alcazaba walls, Cathedral
  tilt-up, Malagueta skim, Port/cruise ship, sunset wide. Turns on cinematic
  visuals; Esc exits.
- **Plain words:** pressing T plays a little film of the city with camera
  cuts between the landmarks.

### 4.4 Sky glow at night
- **Do:** `uCityGlow` uniform in the Sky shader: warm band
  `vec3(1,0.52,0.22) * 0.045 * smoothstep(0.3, 0.0, direction.y)` driven by
  `emissiveIntensity` (0 day, ~0.27 sunset, 1 night).
- **Plain words:** the night sky isn't pure black — a faint orange glow sits
  above the city like real light pollution.

---

## Phase 5 — Digital-twin interactivity

### 5.1 Click-to-inspect buildings
- **Do:** spatial hash grid (30 m cells) over projected footprints
  (`buildBuildingIndex`), `findAt(x,z)` point-in-polygon. Pointer down/up
  with < 6 px movement & < 600 ms = click → `Raycaster` against visible wall
  + LOD meshes → hit point → lookup → selection. Highlight: `Line` loops at
  roof and ground (`depthTest: false`, renderOrder 999) + translucent bbox
  prism (opacity 0.14). Info card: title, LiDAR height, area, vertex count,
  `uso` label, roof colour swatch, lat/lon.
- **Plain words:** click any building and a card tells you its height, size,
  use and roof colour, while its outline lights up cyan.
- **Gotcha:** guard against drags (orbit) and disable selection in cinematic
  / walk modes.

### 5.2 Landmark pins + guided tour
- **Do:** DOM pins (dot + label) inside the UI, positioned each frame by
  projecting `worldPos` (landmark local + elevation + 28 m); click → flyTo.
  "Recorrido guiado" button: for each landmark fly to an orbit position
  (`local + 0.62*dist, elev+115`), show narration card (progress, title,
  category, description), auto-advance 10 s, prev/next/close buttons; Esc
  closes.
- **Plain words:** floating yellow pins over the monuments (click to fly
  there) and a guided tour that drives you stop-by-stop with narration.

### 5.3 Minimap, compass, cursor coordinates
- **Do:** minimap canvas (180 px) with the ortho image drawn from the loaded
  texture into an offscreen 256² canvas, landmark dots, selected-building
  ring, camera dot + FOV cone (`sin/cos` of heading; heading = atan2(dir.x,
  dir.z)); compass rose rotates `-heading`; coordinates readout: throttled
  10 Hz raycast against the terrain mesh → `localToLonLat` → `lat N · lon W
  · elevation m` from the LiDAR grid.
- **Plain words:** a mini-map with your view cone, a compass that turns as
  you turn, and live GPS + altitude under your mouse.

---

## Phase 6 — Performance & LOD

### 6.1 Spatial chunking
- **Do:** split buildings into **800 m tiles**; merge per (variant, tile) for
  walls and per tile for roofs/flat roofs/clutter → 30 tiles × ~4 meshes,
  each frustum-cullable. Keep `tiles = [{ cx, cz, detail: [meshes], lod }]`.
- **Plain words:** the city is built from ~30 "lego blocks"; the GPU skips
  blocks outside the view instead of drawing everything every frame.

### 6.2 Distance LOD1 + prop LOD

**External GLB models (e.g. the gaviota fly-mode bird):**

- Sources that worked: GitHub-hosted `.glb` via `raw.githubusercontent.com`
  (the gull is `flying_seagull.glb` from `bob6664569/open-water`,
  rigged, clips `flap` + `planer`/`planer 2`, CC BY-SA → credit in
  `public/models/README.md`). Gobkit (`gobkit.com/freebies`, CC0) and
  three.js example models (Stork/Flamingo/Parrot morph clips) are easy
  fallbacks; Sketchfab downloads need OAuth — skip; poly.pizza hosts
  low-poly Google Poly models (CC-BY).
- Loader: `GLTFLoader` from `three/examples/jsm/loaders/`; **clear
  `node_modules/.vite` and restart vite** after adding the import or
  you get `504 Outdated Optimize Dep` and a dead page.
- **Scale trap:** accessor/bind-pose bboxes are not the rendered size —
  the gull's skeleton bakes ~0.1 scale so scale 1.9 → ~1.8 m wingspan.
  Measure real size via `bone.matrixWorld` extents or just screenshot;
  we settled on `GULL_SCALE = 4.0` (~3.8 m, reads in chase cam).
- Skinned meshes: set `frustumCulled = false` (bind-pose bounds lie),
  `castShadow = true` on each mesh.
- Animation: `AnimationMixer`, play `flap` + `planer` simultaneously and
  crossfade with `setEffectiveWeight` (flap when climbing/Space, glide
  otherwise) — far better than procedural wing rotation.
- Keep a procedural fallback added instantly; swap it out in the
  loader callback so fly mode never waits on the fetch.

**Paseo walk mode (dog on the ground — mirror of gull mode):**

- `src/core/dog.js` loads vinish.dev's `border-collie.glb` (CC BY 4.0,
  4.4 MB, real-meter scale, faces +Z, feet at origin — no scale trap)
  + a procedural fallback. `DOG_SCALE = 1.7` (~1.1 m rendered, reads in
  chase cam). Clips `Idle/Walk/Trot/Run/Sit/Bark`; pick the gait by
  speed band (Idle <0.15, Walk <2.5, Trot <4.0, Run ≥4.0 m/s),
  `crossFadeTo(next, 0.22)` on band change, `timeScale =
  speed/nominal` per band.
- `main.js` mirrors the gull block: `walkState {pos, yaw, speed, phase}`,
  `WALK_KEYS` (WASD/arrows/Shift), `toggleWalk`, `updateWalkMode`
  (yaw turn, speed lerp walk 1.8 / run 4.4 / reverse −0.9 m/s,
  terrain `getTerrainElevation` snap, sea block at elev < 0.15,
  slope pitch from ahead/behind elevation diff, chase cam 4.2 m
  back + 1.7 up). Mutual exclusion: `toggleWalk` exits gull and
  vice-versa; `G`/`C` hot-swap between modes; Esc exits.
- UI: `#btn-walk` paw icon + `.walk-hint` pill, `ui.setWalkMode`,
  `callbacks.onToggleWalk` — same pattern as gull.
- **Spawn where browsing (both modes):** dog spawns at
  `controls.target` clamped to ±2300, `pos.y = terrainElev`; if the
  target is over sea (elev < 0.3) march the point back toward the
  camera in 5% steps until land. Gull spawns above
  `controls.target` at `max(terrainElev + 45, target.y + 25)` with
  the camera's yaw — never at the camera position itself.

**Crowd / pedestrians (src/core/pedestrians.js):**

- vinish.dev `h1-base-bodies` pack: 6 bodies on the **same 65-bone skeleton**
  as the Animation Library → clip packs retarget onto any body **by bone
  name** — no SkeletonUtils.retarget needed, just mixer.clipAction(clip).
  Body GLBs at `characters.vinish.dev/h1-base-bodies/<name>.glb`; clip packs
  at `characters.vinish.dev/vd-humanoid/a<N>-<group>.glb` (each pack = the
  mannequin mesh + ~14 clips; download links live only in the page HTML,
  not vinish-models.pages.dev).
- **Strip clip packs**: dispose meshes/materials/textures/skins with
  @gltf-transform/core + `prune()` (keep nodes + animations) → 2.4 MB →
  ~0.55 MB per pack. Animations must keep their target nodes — can't strip
  to zero nodes.
- **Simplify bodies**: `gltf-transform simplify --ratio 0.2 --error 0.001`
  works on skinned meshes (95k → ~20k tris, ~1.2 MB) — essential before
  cloning a crowd.
- **Clone rigs** with `SkeletonUtils.clone` (three/examples/jsm/utils/
  SkeletonUtils.js) — plain .clone() breaks skinned meshes. Feet-at-origin
  normalization via Box3 once per clone.
- Movers reuse the traffic arc-length lane pattern on
  footway/pedestrian/living_street/path/residential roads (side offset
  ±2.2 m on residential = sidewalks; ±0.6 m jitter on paths). Reverse dir
  at lane ends. Yaw = atan2(tx*dir, tz*dir) (bodies face +Z), smoothed.
- Vignettes: idlers at busStops/metroEntrances (Phone Idle, Arms
  Crossed...), conversation pairs 1.5 m apart on pedestrian lanes, beach
  sitters/sunbathers (Sitting On Ground, Sleeping) found by scanning for
  elev 0.3–3.0 with a water cell 35 m away; yaw = direction of that cell.
  Dog walkers = collie clone offset +1.1 m beside a walker at same speed.
- **Bound all spawned people to the modeled city** (±2500) — OSM stops and
  lanes exist beyond the build and leave people standing on bare terrain.
- Distance cull per person at ~340 m (obj.visible + skip mixer.update);
  ~10-20 skinned meshes visible worst-case ≈ 400k tris — fine at 60 FPS.
- `frustumCulled=false`, `castShadow=false` (frozen shadow map can't track
  movers anyway) + a cheap dark circle blob under each person.
- **Dressing base bodies** (they're underwear mannequins): extract garment
  shells from the skin primitive by rest-pose height bands
  (shirt ~0.52–0.85h + sleeve band |x| 0.30–0.62, shorts ~0.38–0.57h,
  shoes <0.09h, tank top ~0.60–0.80h), inflate 1.6 cm along normals, copy
  skinIndex/skinWeight verbatim → `SkinnedMesh.bind(body.skeleton)` →
  real clothes that deform with the rig, zero retargeting. Recolor the
  `Base_Black` underlay to the shorts colour; clone the Skin material
  into ~4 tones for variety. Personas pick palettes: casual/sport/swim.

- **GLB vehicles** (`src/core/vehicles.js`): poly.pizza `/m/{id}` pages
  carry direct `static.poly.pizza/{uuid}.glb` links + license in HTML
  (CC0 or "Poly by Google" CC-BY). Merge each GLB's primitives into ONE
  BufferGeometry with material colors baked into vertex colors (keeps
  windows/lights paint), drop uv unless textured, rotate so front → +X
  to match the procedural car convention, scale to real length.
  Check facing via Headlights-vs-TailLights primitive z-ranges (front=+Z
  for these). Flat-shaded models barely simplify (weld can't merge) —
  ~2.7–3k tris is the floor; Google Poly texture models go to ~600.
  Swap procedurally-built InstancedMeshes on load (one per model), and
  chunk parked cars into ~450 m spatial cells toggled by focus distance
  (<700 m) — 2600 GLB parked cars otherwise cost ~7M tris/frame.

- **Do:** for every building also emit a cheap bbox box (walls tint sides,
  roof colour top, 30 verts) merged per tile → ~349k verts vs ~2M detail.
  Switch detail ↔ LOD1 at 1250/1450 m (hysteresis) per tile; hide street
  detail beyond ~950 m focus distance. Trees: detail species meshes ↔ crossed
  alpha **billboards** at ~480 m focus distance (global toggle per frame).
- **Plain words:** far away you see simple coloured boxes and painted tree
  cards (invisible difference from 1.5 km); up close you see full detail.
  Keeps 60 fps.

### 6.2b Runtime perf tricks (measured on the Málaga app)

- **Frozen shadow map is the biggest win** (~20-30% of frame cost):
  `renderer.shadowMap.autoUpdate = false`, `needsUpdate = true` only when
  the sun moves, the focus crosses a 16 m snap grid, the radius changes
  (|Δ|>16 m), or a layer toggles casters (`_shadowForce`). Throttle to
  ~12 Hz while changing. Without this the 4096² map re-renders the whole
  city every frame — ~2× the scene's triangles and draw calls.
- **Half-res SSAO:** `aoTarget` at `w>>1` — 4x cheaper, bilateral blur
  (kernel in `aoTarget` texels, not readBuffer texels) smooths it back.
  Decouple depth consumers first: SSR/fog/DOF must sample the composer's
  real `depthTexture` with `.x` (AO alpha packs depth only for its own
  blur). A `DepthTexture` returns depth in `.x`/`.r`, **`.a` = 1**.
- **`WebGLRenderTarget samples:4` + `HalfFloatType` + `depthTexture` is a
  disaster** (multisampled HDR + depth resolve bandwidth): 130→25 FPS
  measured. Keep `samples:0`, use SMAA after OutputPass, and set renderer
  `antialias:false` (dead cost behind a composer).
- **Adaptive post resolution:** give the composer its own pixel ratio
  (`POST_RATIOS=[1.0..2.0]`, step −1 when fps<47, +1 when >57, cap at
  renderer dpr); on step change re-set composer pixel ratio, all pass
  sizes AND both renderTargets' depthTexture dims — one knob scales
  AO/SSR/fog/bloom/SMAA cost together.
- **Benchmarking pitfalls:** `renderer.info` resets per render — set
  `info.autoReset=false`, `reset()`, wait 2 rAF, divide by 2.
  `--disable-frame-rate-limit` unlocks headless FPS (use
  `waitUntil:'domcontentloaded'`, `networkidle2` never settles). Kill
  crashed browsers: a zombie headless Chrome still rendering eats the
  shared GPU and halves every subsequent measurement. A live user
  preview tab does the same — calls/tris are the only stable metric.

### 6.3 Instancing & budgets
- **Do:** `InstancedMesh` for anything repeated (trees, lamps, cars, street
  detail, boats, parasols, birds, containers) with `instanceColor`; canvas
  textures generated at startup; per-tile merging for unique geometry.
  Target: 60 fps at 1280×800 on an M1 Max with the whole pipeline.
- **Plain words:** thousands of identical things are sent to the GPU as one
  "stamp", which is why the scene stays smooth.

---

## Phase 7 — Bigger swings (optional, after everything above)

### 7.1 SSR wet streets (night)
- **Do:** ShaderPass after SSAO: flatness mask `dot(N_view, upView) > 0.76`
  from depth-derived normals; reflect view ray; 24-step view-space march
  with depth hit test; Fresnel-weighted mix (`pow(1−dot(−V,N), 2.4)`) +
  slight darkening. `uWet` = clamp(emissive*0.9) (0 day, 0.4 sunset, 1
  night) + manual "Calles mojadas" toggle (0.85).
- **Plain words:** at night the asphalt looks wet and reflects the lights.
- **Gotcha:** very subtle from overview — most visible at street level;
  don't expect mirror reflections.

### 7.2 Height fog (dawn/haze)
- **Do:** 14-step raymarch in world space using scene depth: density =
  `base * exp(−(y − baseHeight) * falloff)` (falloff 0.012, maxDist 2600 m);
  composite transmittance. Fog colour = scene fog colour; density per preset
  (`haze`: midday 0.00025, afternoon 0.00035, sunset 0.0011, night 0.0007,
  sunrise 0.0016), interpolated in the day cycle.
- **Plain words:** morning mist hugs the ground and thins with altitude.
- **Gotcha:** if `maxDist` is too small a high camera never reaches the
  dense ground layer → fog invisible.

### 7.3 Walking camera mode
- **Do:** "Andar" / **F**: disable OrbitControls; eye at
  `terrainElevation(x,z) + 1.7`; WASD/arrows at 1.7 m/s (Shift 5.2); mouse
  look via Pointer Lock (drag fallback); collision via `buildingIndex.findAt`
  with axis-separated sliding; block sea (elev < 0.3) and bounds; keep
  `controls.target` 40 m ahead so LOD/shadow focus follows; Esc exits.
- **Plain words:** walk through the streets at human eye height and bump
  into walls instead of walking through buildings.

### 7.4 3DGS hero layer — what works and what doesn't
- **Capture data options (best → easiest):**
  - Own phone/drone capture (4K 30 fps, locked exposure/focus, 70–80 %
    overlap, 3 rings + facade sweep; drone: ENAIRE map, AESA rules; 3–8 min
    video → 300–600 frames at 2–4 fps).
  - Scaniverse / Luma AI phone scan (3–5 min) → export SPZ/PLY.
  - Mapillary API (CC-BY-SA street-level sequences) for street corridors.
  - Wikimedia Commons (free photos) — **only works for single, heavily
    photographed buildings** (Catedral de Málaga: 125 photos → 38 registered
    → 8.9k points → 93k splats). For large multi-courtyard sites (Alcazaba)
    the photos don't overlap: best model 11 images / 136 points → unusable.
- **Pipeline:** `ffmpeg` frames → COLMAP via `pycolmap` (use
  `CameraMode.PER_IMAGE` if image sizes differ; exhaustive matching; relax
  `abs_pose_min_num_inliers=10`, `init_min_tri_angle=1.0` only if needed) →
  **Brush** (`brush_app <colmap_dir> --total-steps 7000 --export-path … --export-name x.ply --max-resolution 1200`;
  runs on Apple Silicon Metal; COLMAP dir = `{images/, sparse/0/}`) → PLY →
  **Spark** (`@sparkjsdev/spark`, peer three ≥ 0.180: `SparkRenderer` +
  `SplatMesh({url})`).
- **Integration:** manifest `{id, url, position, rotationY, scale, pivot,
  showWithin, hideGroup}`; mesh position = `position − rot(pivot*scale)`;
  show splat within ~280 m and hide the procedural landmark group underneath;
  keep procedural as far LOD. Add a "Splat 3DGS" toggle.
- **Hard-won lessons:**
  - Alignment is the hard part: COLMAP scale/orientation is arbitrary.
    Compute pivot = (bbox centre x, min y, bbox centre z); scale from a known
    dimension; verify **visually** — a blind guess of rotationY/scale will
    look wrong (this is why the first attempt was rejected).
  - Crowd photos give partial coverage + floaters; clean with SuperSplat and
    compress PLY → SPZ (~10×).
  - Capture the landmark yourself (Scaniverse/Luma/phone/drone) for a
    reliable result; budget 30–150 MB per hero splat.
  - Attribution: Commons/Mapillary require credits (keep
    `attribution.json`).

---

## Verification harness (template)

```js
// node smoke.cjs — load app, wait, report errors / FPS / luma / passes
const puppeteer = require("puppeteer");
const sharp = require("sharp");
const browser = await puppeteer.launch({ headless: "new",
  args: ["--no-sandbox", "--use-gl=angle", "--use-angle=metal"] });
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 800 });
const errs = [];
page.on("pageerror", e => errs.push(e.message.slice(0, 200)));
page.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
await page.goto("http://127.0.0.1:5173/", { waitUntil: "networkidle0", timeout: 90000 });
await new Promise(r => setTimeout(r, 18000));
const stats = await page.evaluate(() => document.getElementById("render-stats")?.textContent);
const buf = await page.screenshot();
const { data } = await sharp(buf).resize(80, 50, { fit: "fill" }).removeAlpha()
  .raw().toBuffer({ resolveWithObject: true });
let s = 0; for (let i = 0; i < data.length; i += 3) s += 0.3*data[i] + 0.59*data[i+1] + 0.11*data[i+2];
console.log("stats:", stats, "| mean luma:", (s / (data.length / 3)).toFixed(1),
  "| errors:", errs.length, errs.slice(0, 3));
await browser.close();
```

Rules of thumb:
- 0 page errors and 60 fps after every milestone.
- Toggle a feature and compare mean luma / pixel diff — proves it's visible.
- Shader changes: check `renderer.info.programs` or the GL source for your
  marker string to confirm the patch compiled.

---

## Open data sources (Málaga example, all open)

| Data | Source | Notes |
| --- | --- | --- |
| Building footprints + use | `datosabiertos.malaga.eu` (CSV, WKT) or OSM Overpass | 63k → 12k core |
| Roads, parks, water, POIs | OSM Overpass API | compact JSON |
| Orthophoto (1 m/px) | IGN PNOA WMTS `https://www.ign.es/wmts/pnoa-ma` layer `OI.OrthoimageCoverage` | CC-BY 4.0 |
| Terrain (quick) | AWS Terrain Tiles `elevation-tiles-prod/terrarium/{z}/{x}/{y}.png` | ~30 m |
| Terrain (LiDAR 5 m) | IGN WCS `https://servicios.idee.es/wcs-inspire/mdt` coverage `Elevacion25830_5` | EPSG:3042, axis `y x` |
| Building heights (2.5 m) | IGN WCS `https://wcs-mds.idee.es/mds` coverage `mdsn_e025` | normalized building class |
| Street trees & lamps | OSM `streetFurniture` (from Overpass) | 15.7k trees, 405 lamps |
| Photos for 3DGS | Wikimedia Commons API, Mapillary API, own capture | check licenses |

---

## Pitfall checklist (quick reference)

- [ ] d3-geo scale is radians-based → `scale = 6378137 * cos(lat)`, `translate([0,0])`.
- [ ] `ExtrudeGeometry`/`ShapeGeometry` + `rotateX(-π/2)` flips y → −z: negate footprint y.
- [ ] `mergeGeometries` needs identical attributes AND all-indexed or all-non-indexed; guard `null`.
- [ ] Never `innerHTML` the canvas container.
- [ ] Stack ground layers by height (+polygonOffset) to avoid z-fighting.
- [ ] Composer RTs need their own `DepthTexture` for depth-based passes (SSAO/SSR/DOF/fog).
- [ ] Never name a uniform `projectionMatrix` (collides with built-in); avoid GLSL reserved words (`flat`, `sample`, …).
- [ ] `antialias: true` does nothing with EffectComposer → add SMAAPass after OutputPass.
- [ ] r188 Sky `cloudCoverage` defaults to 0.4 → white sky; set it.
- [ ] Tone mapping only applies when rendering to screen → OutputPass handles it with a composer.
- [ ] sRGB textures: `colorSpace = SRGBColorSpace`; linear data (normal/roughness/height) keep default.
- [ ] Vertex colours from sRGB bytes: `Color.setRGB(r,g,b, SRGBColorSpace)`.
- [ ] High cameras + height fog: `maxDist` must reach the ground layer.
- [ ] Traffic/boats: put lane offsets and right-hand side relative to travel direction (negate tangent when dir < 0).
- [ ] 3DGS: verify alignment visually; Commons crowd photos only work for single photogenic buildings.
- [ ] Facade U from world X stretches east/west walls → use perimeter arc-length U.
- [ ] Glass without a metalness map only reflects ~4 % (dielectric) → metalnessMap + `metalness = 1`; patch `metalnessmap_fragment` to the POM UV.
- [ ] Doubling texture resolution halves normal-map slope → rescale `heightCanvasToNormalTexture` strength (~2.4 → ~4.6).
- [ ] Gable ridge: use PCA long axis (never farthest vertex pair = diagonal).
- [ ] Recessed flat roofs: inset hole must be opposite winding / let ExtrudeGeometry normalise; reject inset areas < 15 % of the original.
- [ ] Shared builder helpers (`hash01`, species pickers, geometry creators) must be module-scope, not nested in one builder.
- [ ] Water polygons at fixed y=0.8 vanish underground inland → drape on `getTerrainElevation`.
- [ ] Park grass at elev+0.14 sits below roads (+0.15) and paths (+0.17) — keep that ordering.
- [ ] Tree billboard LOD: toggle per species group (global focus-distance switch), not per instance — avoids rewriting 15k matrices.
- [ ] Contact-shadow blobs: black radial-alpha quads with normal blending (additive can't darken), a few cm above the surface, `depthWrite: false`.
- [ ] Multi-type instancing (car/van/bus): keep one `InstancedMesh` per (type, part) inside a `Group`; per-instance matrices live in the type's mesh — store `car.mesh / car.detail / car.gi` on each vehicle.
- [ ] Headlights/taillights/blobs on mixed vehicle lengths: scale the instanced geometry's X/Z by `len/4.24` and `width/1.74` so they sit at the bumper.
- [ ] Park hedges: `DoubleSide` + per-quad vertex colours (winding varies with polygon orientation).
- [ ] Grass vertex tint noise: only polygon corner vertices exist on big `ShapeGeometry` parks → smooth sin/cos noise (not random per vertex) so it interpolates into gradients.
- [ ] Landmark footprints in the buildings dataset must be suppressed, or a giant extruded block buries the detailed landmark model.
- [ ] Facade variant: check the historic core BEFORE building height, or tall churches/palaces become glass curtain-wall towers.
- [ ] Merged landmark boxes have 0..1 UVs per face → use a triplanar `map_fragment` patch for stone/tile textures, not `material.map`.
- [ ] Tour camera targets: always verify against real landmark local coordinates.

---

## Effort / order cheat-sheet

| # | Milestone | Effort | Payoff |
| --- | --- | --- | --- |
| 0 | Projection, merging, UI, layering, verify harness | S | makes everything else possible |
| 1 | Orthophoto + LiDAR terrain/heights + roof colours | M | "that's actually the city" |
| 2 | Sky/IBL/AgX/SMAA, SSAO+blur, dynamic shadows, facade UV fix, 6 variants + PBR/metalness maps at 512 px, day cycle, night, water | L | photographic lighting |
| 3 | PCA gables + recessed flat roofs + roof props, POM, balconies/awnings/signs, species trees + billboards + contact blobs, parks (grass, paths, furniture, ponds), street life, two-part car mesh, traffic, harbor/beach/birds | L | close-up richness + living city |
| 4 | God rays/flare, photo mode (DOF/grade/grain), show reel, sky glow | M | cinematic "wow" |
| 5 | Click-to-inspect, pins + guided tour, minimap/compass/coords | M | digital-twin interactivity |
| 6 | Tile chunking, LOD1, tree billboard LOD, instancing | M | stays 60 fps |
| 7 | SSR wet streets, height fog, walk mode | M | atmosphere / immersion |
| 7.4 | 3DGS hero splats | L | photorealism — capture-dependent |
