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

### 2.5 Facade UV mapping: ground floor once, upper floors tiled
- **Do:** extrude walls keep only bottom+top vertices, so you can't cut a band
  in geometry — patch the shader (`material.onBeforeCompile`): pass a
  per-vertex `aGroundElev` attribute, compute `h = position.y − aGroundElev`,
  map `h < 3.2 m` to the bottom third of the texture (shopfronts/arches) and
  tile the upper two floors above (`0.332 + fract((h−3.2)/6.4)*0.668`).
  Use this `facadeUv` for every map (map, normal, roughness, emissive).
- **Plain words:** the ground-floor shopfront band appears once at street
  level instead of repeating every 9 metres up the building.
- **Gotcha:** customProgramCacheKey must differ when shader source differs;
  per-variant materials need their own uniform (heightMap) injected in
  `onBeforeCompile`.

### 2.6 Facade texture sets: 4 variants with full PBR maps
- **Do:** one canvas generator per variant → `{ map, normalMap, roughnessMap,
  emissiveMap, heightMap }`. Variants: whitewashed stucco, ochre plaster,
  brick, modern concrete/glass. Normal map from a grayscale height canvas
  (Sobel); roughness: matte stucco ~215, glass ~30, frames ~140; emissive:
  randomly lit windows (litChance ~0.34–0.42, warm colour, mullions black).
  Pick variant per building by height/zone/hash (historic core → whitewash/
  ochre, towers ≥ 24 m → modern glass). Merge walls per (variant, tile).
- **Plain words:** not every house looks the same — whitewashed old town,
  ochre, brick, and glass offices — and at night random windows light up.
- **Verify:** 4 wall materials, ~112 tiles, shader compiled with `hAbove`.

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

### 3.1 Roofs: flat + parapet + clutter, gabled for low-rise
- **Do:** buildings ≥ 15.5 m (outside historic core) get a 0.9 m parapet slab
  (extrude footprint +0.9 m above roofline, roof colour) and deterministic
  clutter from `hash01(id)`: AC/HVAC boxes, stair cores, masts, TV antennas
  (pole + crossbars), solar panels (tilted blue boxes), water tanks
  (cylinders), satellite dishes, chimneys (on gabled roofs), roof gardens
  (planters + small tree). Merge all clutter per tile into one mesh.
- **Plain words:** roofs stop being bare slabs — air-conditioners, antennas,
  solar panels, tanks and little gardens give the skyline real texture.
- **Verify:** clutter count ~21k pieces; 30 clutter meshes.

### 3.2 Parallax occlusion on facades (POM)
- **Do:** in the facade shader, for fragments closer than 170 m (fade out
  110–170 m): build tangent frame from world normal + world +x as U-tangent,
  view vector in tangent space, ray-march the `uHeightMap` in 12 steps
  (`deltaUv = (vTS.xy / max(vTS.z,0.3)) * 0.055 / 12`), then sample all maps
  with the displaced UV.
- **Plain words:** windows and shopfronts look physically recessed when you
  look at a wall from the side — real depth without adding polygons.
- **Gotcha:** distance-gate it (cost + shimmering far away); POM needs
  `vWorldPos`/`vWorldNormal` varyings; walls facing east/west have degenerate
  U-tangent (u = world x/12) — fall back to a valid axis.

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

### 3.4 Vegetation with wind
- **Do:** palms (tapered trunk + 11 drooping V-folded frond strips) and
  broadleaf trees (trunk + 4 icosahedron blobs) with vertex colours; instanced.
  Patch materials with a shared `uTime` uniform: sway = sin(t + instancePos)
  × height × factor in the vertex shader (USE_INSTANCING block). OSM trees
  (`pois.json.streetFurniture` type `tree`, e.g. 15.7k in Málaga) as a
  low-poly instanced tree (84 verts) with instance colours.
- **Plain words:** trees move gently in the breeze and are placed where the
  real city has them, not scattered randomly.

### 3.5 Park ground cover
- **Do:** OSM park polygons → `ShapeGeometry` draped on the terrain
  (`y = elev + 0.14`, polygonOffset −1), per-park vertex tint, grass albedo
  canvas (blotches + wildflower speckles) + noise normal map, repeat ≈ 0.085
  (tile every ~12 m). Scatter extra trees inside each park (point-in-polygon
  sampling, cap 4,000).
- **Plain words:** parks become grassy green patches with their own trees
  instead of just photo pixels.

### 3.6 Street life: sidewalks, lamps, parked cars, moving traffic
- **Do:** sidewalk ribbons (2 m wide, +0.12 m above road) along
  residential/secondary/primary/tertiary/pedestrian roads, one merged mesh.
  Lamps: instanced pole+arm + emissive head at OSM `lamp` positions + every
  ~40–50 m along main roads; additive light pools at the same spots. Parked
  cars: instanced low-poly car (body + dark cabin + wheel box) along roads
  with `instanceColor` palette (~2.6k). Moving traffic: 420 instanced cars
  walking road polylines by arc-length (`s += speed*dir*dt`, wrap), lane
  offset 1.3 m to the right of travel direction, yaw from tangent; separate
  instanced headlight/taillight boxes with emissive tied to night.
- **Plain words:** sidewalks, streetlights, parked cars and actual moving
  traffic — the city stops looking abandoned.
- **Verify:** traffic moves ~11–13 m/s; night headlights emissive > 0.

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

### 6.2 Distance LOD1
- **Do:** for every building also emit a cheap bbox box (walls tint sides,
  roof colour top, 30 verts) merged per tile → ~349k verts vs ~2M detail.
  Switch detail ↔ LOD1 at 1250/1450 m (hysteresis) per tile; hide street
  detail beyond ~950 m focus distance.
- **Plain words:** far away you see simple coloured boxes (invisible
  difference from 1.5 km); up close you see full detail. Keeps 60 fps.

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

---

## Effort / order cheat-sheet

| # | Milestone | Effort | Payoff |
| --- | --- | --- | --- |
| 0 | Projection, merging, UI, layering, verify harness | S | makes everything else possible |
| 1 | Orthophoto + LiDAR terrain/heights + roof colours | M | "that's actually the city" |
| 2 | Sky/IBL/AgX/SMAA, SSAO+blur, dynamic shadows, facade UV fix, 4 variants + PBR maps, day cycle, night, water | L | photographic lighting |
| 3 | Roof clutter, POM, balconies/awnings/signs, vegetation+wind, parks, street life, traffic, harbor/beach/birds | L | close-up richness + living city |
| 4 | God rays/flare, photo mode (DOF/grade/grain), show reel, sky glow | M | cinematic "wow" |
| 5 | Click-to-inspect, pins + guided tour, minimap/compass/coords | M | digital-twin interactivity |
| 6 | Tile chunking, LOD1, instancing | M | stays 60 fps |
| 7 | SSR wet streets, height fog, walk mode | M | atmosphere / immersion |
| 7.4 | 3DGS hero splats | L | photorealism — capture-dependent |
