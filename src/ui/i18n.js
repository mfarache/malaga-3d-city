/**
 * Message catalog + tiny i18n runtime.
 *
 * - `MESSAGES` holds one dictionary per language (flat keys, "{name}" params).
 *   To add a language: add a MESSAGES entry and a LANGS item — the switcher
 *   and everything downstream pick it up automatically.
 * - `t(key, params)` resolves in the active language, falls back to 'es',
 *   then to the key itself so missing entries are easy to spot.
 * - Markup opts in with attributes: data-i18n (textContent), data-i18n-html
 *   (innerHTML), data-i18n-ph (placeholder), data-i18n-title (title),
 *   data-i18n-aria (aria-label). `applyI18n(root)` re-stamps a subtree, so
 *   switching language re-renders the whole UI without a reload.
 * - Choice persists in localStorage; otherwise navigator.language wins,
 *   falling back to 'es'.
 */

export const LANGS = [
  { code: 'es', label: 'Español' },
  { code: 'en', label: 'English' },
];

const STORAGE_KEY = 'malaga-lang';
const DEFAULT_LANG = 'es';

const MESSAGES = {
  es: {
    'meta.title': 'Málaga 3D • La ciudad en 3D | Costa del Sol',
    'meta.desc': 'Explora Málaga en 3D interactivo: La Alcazaba, Castillo de Gibralfaro, Catedral, Playa de la Malagueta y Puerto de Málaga.',

    'loader.subtitle': 'Preparando Málaga en 3D...',
    'loader.status': 'Iniciando...',

    'landing.title': 'Málaga, viva en <span class="accent">3D</span>',
    'landing.sub': 'Una experiencia 3D interactiva de la ciudad construida con datos reales: edificios y alturas LiDAR, palmeras, playas, y los autobuses de la EMT moviéndose en directo.',
    'landing.feat.buildings': '12.130 edificios reales',
    'landing.feat.live': 'Autobuses EMT en directo',
    'landing.feat.tours': 'Tours guiados y modos de vuelo',
    'landing.cta.explore': 'Explorar en 3D',
    'landing.cta.tour': '▶ Recorrido guiado',
    'landing.loading': 'Preparando la experiencia 3D…',
    'landing.footer': 'Datos abiertos · OpenStreetMap · IGN PNOA · LiDAR Nacional · EMT Málaga',

    'load.init': 'Inicializando motor WebGL y escena...',
    'load.data': 'Descargando datos geoespaciales de Málaga...',
    'load.terrain': 'Generando relieve topográfico (Gibralfaro, Victoria, Costa)...',
    'load.buildings': 'Compilando 12.130 edificios y tejados de teja árabe...',
    'load.roads': 'Trazando red viaria, carriles y aceras...',
    'load.trees': 'Plantando palmeras y vegetación mediterránea...',
    'load.street': 'Añadiendo aceras, farolas, árboles y tráfico aparcado...',
    'load.port': 'Modelando el puerto de Málaga y zonas portuarias...',
    'load.landmarks': 'Erigiendo monumentos: Alcazaba, Gibralfaro, Catedral y La Farola...',
    'load.ui': 'Activando interfaz de usuario y controles de vuelo...',
    'load.done': '¡Málaga 3D listo!',

    'nav.overview': 'Vista General',
    'nav.cine': 'Cine',
    'nav.gull': 'Gaviota',
    'nav.walk': 'Paseo',
    'nav.reset.title': 'Restablecer vista general',
    'nav.cine.title': 'Modo cine (P)',
    'nav.gull.title': 'Volar como una gaviota (G)',
    'nav.walk.title': 'Pasear con un perro (C)',
    'nav.moto': 'Moto',
    'nav.moto.title': 'Montar en scooter por las calles (M)',
    'nav.menu.title': 'Menú',
    'nav.menu.aria': 'Abrir menú',
    'nav.lang': 'Idioma',
    'nav.subtitle': 'Experiencia 3D interactiva • Costa del Sol, Andalucía, España',

    'sidebar.title': 'Explorar Málaga en 3D',
    'sidebar.search': 'Buscar lugares (Alcazaba, Catedral, Playa...)',
    'sidebar.tours': 'Vistas Rápidas y Tours',
    'sidebar.services': 'Servicios y Transporte',
    'sidebar.sun': 'Hora del Día',
    'sidebar.guided': 'Visita Guiada',
    'sidebar.guided.start': '▶ Recorrido guiado',
    'sidebar.toggle': 'Mostrar/Ocultar panel',

    'tour.overview': 'Vista Aérea',
    'tour.gibralfaro': 'Castillo Gibralfaro',
    'tour.alcazaba': 'Alcazaba y Teatro',
    'tour.cathedral': 'Catedral',
    'tour.malagueta': 'Playa Malagueta',
    'tour.port': 'Puerto y Muelle Uno',
    'service.hospitals': 'Hospitales',
    'service.metro': 'Metro',
    'service.taxi': 'Taxi',
    'service.bus': 'Bus EMT',
    'sun.midday': 'Mediodía',
    'sun.afternoon': 'Tarde',
    'sun.sunset': 'Atardecer',
    'sun.night': 'Noche',
    'sun.cycle': 'Ciclo Día',

    'layers.buildings': 'Edificios (12.130)',
    'layers.roads': 'Calles y Avenidas',
    'layers.trees': 'Palmeras y Vegetación',
    'layers.landmarks': 'Monumentos e Iconos',
    'layers.people': 'Personas en la calle',
    'layers.hospitals': 'Hospitales y Salud',
    'layers.metro': 'Metro de Málaga',
    'layers.taxi': 'Paradas de Taxi',
    'layers.bus': 'Paradas de Bus EMT',
    'layers.emtLive': 'EMT en directo',

    'menu.modes': 'Modos de vista',
    'menu.layers': 'Capas',
    'menu.widgets': 'Widgets',
    'menu.map': 'Mapa y brújula',

    'cine.hint': 'Modo Cine · P o Esc para salir',
    'gull.hint': 'Gaviota · W/S o ↑/↓: subir/bajar · A/D o ←/→: girar · Shift: acelerar · Espacio: aletear · Ratón: dirigir · G o Esc: salir',
    'walk.hint': 'Paseo · W/S o ↑/↓: avanzar/retroceder · A/D o ←/→: girar · Shift: correr · Ratón: dirigir · C o Esc: salir',
    'moto.hint': 'Moto · W/↑: acelerar · S/↓: frenar · A/D o ←/→: girar · Shift: sport · Espacio: freno fuerte · Ratón: dirigir · M o Esc: salir',

    'ride.board': '⛴ A bordo',
    'ride.exit': 'Bajar',
    'ride.tip': 'Arrastra para mirar · Esc para bajar',
    'ride.bus': '🚌 Línea {line} · Bus {id}',

    'wx.title': 'Tiempo real (Open-Meteo) · clic para cambiar condición',
    'wx.clear': 'Despejado',
    'wx.clouds': 'Nublado',
    'wx.fog': 'Niebla',
    'wx.rain': 'Lluvia',
    'wx.snow': 'Nieve',
    'wx.storm': 'Tormenta',

    'guide.progress': 'RECORRIDO GUIADO · PARADA {i} / {n}',
    'guide.prev': '← Anterior',
    'guide.next': 'Siguiente →',
    'guide.close': 'Salir',

    'info.close': 'Cerrar',
    'info.height': 'Altura (LiDAR)',
    'info.area': 'Huella',
    'info.use': 'Uso',
    'info.roof': 'Color de tejado',
    'info.coords': 'Coordenadas',
    'info.areaFmt': '{area} m² · {n} vértices',
    'info.building': 'Edificio #{id}',
    'info.footprint': 'Huella Catastro/OSM · {n} puntos',

    'uso.0': 'Otro / sin uso',
    'uso.1': 'Residencial',
    'uso.2': 'Industrial',
    'uso.3': 'Comercial / Terciario',
    'uso.4': 'Dotacional / Equipamiento',
    'uso.5': 'Servicios',
    'uso.unknown': 'Desconocido',

    'stats.text': 'WebGL • {fps} FPS • {calls} calls • {tris} tris • Málaga',

    'live.title': 'EMT en directo',
    'live.close': 'Cerrar',
    'live.allLines': 'Todas las líneas',
    'live.bothDirs': 'Ambas direcciones',
    'live.buses': '{n} autobuses',
    'live.buses.of': '{n} de {total} autobuses',
    'live.age': 'datos hace {age}',
    'live.retry': ' · reintentando',
    'live.ships': 'EN VIVO · {n} barcos AIS',
    'live.status': 'EN VIVO · {n} autobuses EMT · {age}{retry}',
    'live.line': 'Línea {line}',
    'live.dir': 'sentido {dir}',
    'live.busTitle': 'Línea {line} · bus {id}',
    'ships.title': 'Barcos AIS',
    'ships.count': '{n} barcos',
    'ships.go': 'Ver en 3D',
    'ships.unnamed': 'MMSI {id}',
    'ships.f.type': 'Tipo',
    'ships.f.flag': 'Bandera',
    'ships.f.mmsi': 'MMSI',
    'ships.f.imo': 'IMO',
    'ships.f.callsign': 'Indicativo',
    'ships.f.dims': 'Eslora × manga',
    'ships.f.draught': 'Calado',
    'ships.f.sog': 'Velocidad',
    'ships.f.cog': 'Rumbo',
    'ships.f.hdg': 'Proa',
    'ships.f.status': 'Estado',
    'ships.f.dest': 'Destino',
    'ships.f.pos': 'Posición',
    'ship.t.passenger': 'Pasaje',
    'ship.t.cargo': 'Mercante',
    'ship.t.tanker': 'Petrolero/gasero',
    'ship.t.fishing': 'Pesquero',
    'ship.t.sailing': 'Velero',
    'ship.t.pleasure': 'Recreo',
    'ship.t.tug': 'Remolcador',
    'ship.t.military': 'Militar',
    'ship.t.hsc': 'Alta velocidad',
    'ship.t.other': 'Otro',
    'ship.st.0': 'en navegación',
    'ship.st.1': 'fondeado',
    'ship.st.2': 'sin gobierno',
    'ship.st.3': 'maniobra restringida',
    'ship.st.4': 'calado constreñido',
    'ship.st.5': 'amarrado',
    'ship.st.6': 'encallado',
    'ship.st.7': 'pescando',
    'ship.st.8': 'a vela',
    'ship.st.9': 'HSC en navegación',
    'ship.st.15': '—',

    'badge.hospital': 'Hospital',
    'badge.health': 'Centro de salud',
    'badge.metro': 'Metro',
    'badge.taxi': 'Taxi',
    'badge.bus': 'Bus',
    'badge.underground': 'Estación subterránea',
    'badge.surface': 'Estación en superficie',
    'poi.unnamed': 'Sin nombre',
    'poi.lines': 'Líneas {lines}',
    'hud.lines': 'Líneas',
  },

  en: {
    'meta.title': 'Málaga 3D • The city in 3D | Costa del Sol',
    'meta.desc': 'Explore Málaga in interactive 3D: the Alcazaba, Gibralfaro Castle, the Cathedral, La Malagueta beach and the Port of Málaga.',

    'loader.subtitle': 'Preparing Málaga in 3D...',
    'loader.status': 'Starting...',

    'landing.title': 'Málaga, alive in <span class="accent">3D</span>',
    'landing.sub': 'An interactive 3D experience of the city built on real data: buildings and LiDAR heights, palm trees, beaches, and EMT buses moving live.',
    'landing.feat.buildings': '12,130 real buildings',
    'landing.feat.live': 'Live EMT buses',
    'landing.feat.tours': 'Guided tours & flight modes',
    'landing.cta.explore': 'Explore in 3D',
    'landing.cta.tour': '▶ Guided tour',
    'landing.loading': 'Preparing the 3D experience…',
    'landing.footer': 'Open data · OpenStreetMap · IGN PNOA · LiDAR Nacional · EMT Málaga',

    'load.init': 'Starting WebGL engine and scene...',
    'load.data': 'Downloading Málaga geospatial data...',
    'load.terrain': 'Generating topographic relief (Gibralfaro, Victoria, Costa)...',
    'load.buildings': 'Compiling 12,130 buildings and terracotta roofs...',
    'load.roads': 'Tracing the road network, lanes and sidewalks...',
    'load.trees': 'Planting palm trees and Mediterranean vegetation...',
    'load.street': 'Adding sidewalks, street lamps, trees and parked traffic...',
    'load.port': 'Modelling the Port of Málaga and harbour areas...',
    'load.landmarks': 'Raising monuments: Alcazaba, Gibralfaro, Cathedral and La Farola...',
    'load.ui': 'Bringing up the UI and flight controls...',
    'load.done': 'Málaga 3D ready!',

    'nav.overview': 'Overview',
    'nav.cine': 'Cinema',
    'nav.gull': 'Seagull',
    'nav.walk': 'Stroll',
    'nav.reset.title': 'Reset to overview',
    'nav.cine.title': 'Cinema mode (P)',
    'nav.gull.title': 'Fly like a seagull (G)',
    'nav.walk.title': 'Stroll with a dog (C)',
    'nav.moto': 'Moto',
    'nav.moto.title': 'Ride a scooter through the streets (M)',
    'nav.menu.title': 'Menu',
    'nav.menu.aria': 'Open menu',
    'nav.lang': 'Language',
    'nav.subtitle': 'Interactive 3D experience • Costa del Sol, Andalusia, Spain',

    'sidebar.title': 'Explore Málaga in 3D',
    'sidebar.search': 'Search places (Alcazaba, Cathedral, Beach...)',
    'sidebar.tours': 'Quick Views & Tours',
    'sidebar.services': 'Services & Transport',
    'sidebar.sun': 'Time of Day',
    'sidebar.guided': 'Guided Tour',
    'sidebar.guided.start': '▶ Guided tour',
    'sidebar.toggle': 'Show/Hide panel',

    'tour.overview': 'Aerial View',
    'tour.gibralfaro': 'Gibralfaro Castle',
    'tour.alcazaba': 'Alcazaba & Theatre',
    'tour.cathedral': 'Cathedral',
    'tour.malagueta': 'Malagueta Beach',
    'tour.port': 'Port & Muelle Uno',
    'service.hospitals': 'Hospitals',
    'service.metro': 'Metro',
    'service.taxi': 'Taxi',
    'service.bus': 'EMT Bus',
    'sun.midday': 'Midday',
    'sun.afternoon': 'Afternoon',
    'sun.sunset': 'Sunset',
    'sun.night': 'Night',
    'sun.cycle': 'Day Cycle',

    'layers.buildings': 'Buildings (12,130)',
    'layers.roads': 'Streets & Avenues',
    'layers.trees': 'Palms & Vegetation',
    'layers.landmarks': 'Monuments & Icons',
    'layers.people': 'People on the street',
    'layers.hospitals': 'Hospitals & Health',
    'layers.metro': 'Málaga Metro',
    'layers.taxi': 'Taxi Stops',
    'layers.bus': 'EMT Bus Stops',
    'layers.emtLive': 'Live EMT',

    'menu.modes': 'View modes',
    'menu.layers': 'Layers',
    'menu.widgets': 'Widgets',
    'menu.map': 'Map & compass',

    'cine.hint': 'Cinema mode · P or Esc to exit',
    'gull.hint': 'Seagull · W/S or ↑/↓: up/down · A/D or ←/→: turn · Shift: boost · Space: flap · Mouse: steer · G or Esc: exit',
    'walk.hint': 'Stroll · W/S or ↑/↓: forward/back · A/D or ←/→: turn · Shift: run · Mouse: steer · C or Esc: exit',
    'moto.hint': 'Scooter · W/↑: accelerate · S/↓: brake/reverse · A/D or ←/→: steer · Shift: sport · Space: hard brake · Mouse: steer · M or Esc: exit',

    'ride.board': '⛴ Ride aboard',
    'ride.exit': 'Get off',
    'ride.tip': 'Drag to look around · Esc to get off',
    'ride.bus': '🚌 Line {line} · Bus {id}',

    'wx.title': 'Live weather (Open-Meteo) · click to force a condition',
    'wx.clear': 'Clear',
    'wx.clouds': 'Cloudy',
    'wx.fog': 'Fog',
    'wx.rain': 'Rain',
    'wx.snow': 'Snow',
    'wx.storm': 'Storm',

    'guide.progress': 'GUIDED TOUR · STOP {i} / {n}',
    'guide.prev': '← Previous',
    'guide.next': 'Next →',
    'guide.close': 'Exit',

    'info.close': 'Close',
    'info.height': 'Height (LiDAR)',
    'info.area': 'Footprint',
    'info.use': 'Use',
    'info.roof': 'Roof colour',
    'info.coords': 'Coordinates',
    'info.areaFmt': '{area} m² · {n} vertices',
    'info.building': 'Building #{id}',
    'info.footprint': 'Catastro/OSM footprint · {n} points',

    'uso.0': 'Other / no use',
    'uso.1': 'Residential',
    'uso.2': 'Industrial',
    'uso.3': 'Commercial / Retail',
    'uso.4': 'Public facilities',
    'uso.5': 'Services',
    'uso.unknown': 'Unknown',

    'stats.text': 'WebGL • {fps} FPS • {calls} calls • {tris} tris • Málaga',

    'live.title': 'Live EMT',
    'live.close': 'Close',
    'live.allLines': 'All lines',
    'live.bothDirs': 'Both directions',
    'live.buses': '{n} buses',
    'live.buses.of': '{n} of {total} buses',
    'live.age': 'updated {age} ago',
    'live.retry': ' · retrying',
    'live.ships': 'LIVE · {n} AIS vessels',
    'live.status': 'LIVE · {n} EMT buses · {age}{retry}',
    'live.line': 'Line {line}',
    'live.dir': 'direction {dir}',
    'live.busTitle': 'Line {line} · bus {id}',
    'ships.title': 'AIS vessels',
    'ships.count': '{n} vessels',
    'ships.go': 'View in 3D',
    'ships.unnamed': 'MMSI {id}',
    'ships.f.type': 'Type',
    'ships.f.flag': 'Flag',
    'ships.f.mmsi': 'MMSI',
    'ships.f.imo': 'IMO',
    'ships.f.callsign': 'Callsign',
    'ships.f.dims': 'Length × beam',
    'ships.f.draught': 'Draught',
    'ships.f.sog': 'Speed',
    'ships.f.cog': 'Course',
    'ships.f.hdg': 'Heading',
    'ships.f.status': 'Status',
    'ships.f.dest': 'Destination',
    'ships.f.pos': 'Position',
    'ship.t.passenger': 'Passenger',
    'ship.t.cargo': 'Cargo',
    'ship.t.tanker': 'Tanker',
    'ship.t.fishing': 'Fishing',
    'ship.t.sailing': 'Sailing',
    'ship.t.pleasure': 'Pleasure',
    'ship.t.tug': 'Tug',
    'ship.t.military': 'Military',
    'ship.t.hsc': 'High speed',
    'ship.t.other': 'Other',
    'ship.st.0': 'under way',
    'ship.st.1': 'at anchor',
    'ship.st.2': 'not under command',
    'ship.st.3': 'restricted manoeuvrability',
    'ship.st.4': 'constrained by draught',
    'ship.st.5': 'moored',
    'ship.st.6': 'aground',
    'ship.st.7': 'fishing',
    'ship.st.8': 'under sail',
    'ship.st.9': 'HSC under way',
    'ship.st.15': '—',

    'badge.hospital': 'Hospital',
    'badge.health': 'Health centre',
    'badge.metro': 'Metro',
    'badge.taxi': 'Taxi',
    'badge.bus': 'Bus',
    'badge.underground': 'Underground station',
    'badge.surface': 'Surface station',
    'poi.unnamed': 'Unnamed',
    'poi.lines': 'Lines {lines}',
    'hud.lines': 'Lines',
  },
};

let lang = DEFAULT_LANG;
const subscribers = new Set();

export function getLang() { return lang; }

export function t(key, params) {
  const dict = MESSAGES[lang] || MESSAGES[DEFAULT_LANG];
  let s = dict[key] ?? MESSAGES[DEFAULT_LANG][key] ?? key;
  if (params) {
    for (const [k, v] of Object.entries(params)) s = s.split(`{${k}}`).join(String(v));
  }
  return s;
}

export function setLang(code) {
  if (!MESSAGES[code]) code = DEFAULT_LANG;
  if (code === lang) return;
  lang = code;
  localStorage.setItem(STORAGE_KEY, code);
  document.documentElement.lang = code;
  document.title = t('meta.title');
  subscribers.forEach(fn => fn(code));
}

export function onLangChange(fn) { subscribers.add(fn); }

/**
 * Localized data field: reads `obj[`${name}_${lang}`]` falling back to
 * `obj[name]`. Lets data files (pois.json) ship per-language fields without
 * the render code caring which language is active.
 */
export function lf(obj, name) {
  return obj[`${name}_${lang}`] ?? obj[name] ?? '';
}

/** Stamp all [data-i18n*] attributes under root with current translations. */
export function applyI18n(root = document) {
  root.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.getAttribute('data-i18n')); });
  root.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
  root.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.getAttribute('data-i18n-ph')); });
  root.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = t(el.getAttribute('data-i18n-title')); });
  root.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
}

function detectLang() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && MESSAGES[stored]) return stored;
  const nav = (navigator.language || '').slice(0, 2).toLowerCase();
  return MESSAGES[nav] ? nav : DEFAULT_LANG;
}

/** Resolve language (stored → browser → default), stamp DOM, set <html lang>. */
export function initI18n() {
  lang = detectLang();
  document.documentElement.lang = lang;
  document.title = t('meta.title');
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', t('meta.desc'));
  applyI18n();
}

/* ---------- Custom language picker (shared by landing + topbar) ----------
 * Native <select> popups are OS-rendered and can mis-anchor (zoom/DPR or
 * backdrop-filter quirks); this DOM menu always opens under its button. */

let pickerStyleAdded = false;
function ensurePickerStyle() {
  if (pickerStyleAdded) return;
  pickerStyleAdded = true;
  const s = document.createElement('style');
  s.textContent = `
    .lang-picker { position: relative; pointer-events: auto; font-family: inherit; }
    .lang-picker-btn {
      display: inline-flex; align-items: center; gap: 6px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.15);
      color: #fff; padding: 8px 10px; border-radius: 8px;
      font-size: 13px; font-weight: 500; font-family: inherit; cursor: pointer;
      transition: background 0.2s ease;
    }
    .lang-picker-btn:hover, .lang-picker.open .lang-picker-btn { background: rgba(255, 255, 255, 0.18); }
    .lang-picker-btn .lang-caret { font-size: 10px; opacity: 0.8; }
    .lang-picker-list {
      display: none;
      position: absolute; top: calc(100% + 6px); right: 0;
      min-width: 100%;
      background: #0f202b;
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 10px; padding: 4px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
      z-index: 300;
    }
    .lang-picker.open .lang-picker-list { display: flex; flex-direction: column; }
    .lang-picker-item {
      background: none; border: none; color: #cbd5e1;
      font-size: 13px; font-family: inherit; text-align: left;
      padding: 7px 12px; border-radius: 6px; cursor: pointer; white-space: nowrap;
    }
    .lang-picker-item:hover { background: rgba(255, 255, 255, 0.1); color: #fff; }
    .lang-picker-item.sel { color: #7dd3fc; font-weight: 600; }
    .lang-picker-item.sel::before { content: '\\2713 '; }
  `;
  document.head.appendChild(s);
}

export function createLangPicker() {
  ensurePickerStyle();
  const wrap = document.createElement('div');
  wrap.className = 'lang-picker';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'lang-picker-btn';
  btn.setAttribute('aria-haspopup', 'listbox');
  const list = document.createElement('div');
  list.className = 'lang-picker-list';
  list.setAttribute('role', 'listbox');
  const close = () => wrap.classList.remove('open');
  for (const l of LANGS) {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'lang-picker-item';
    item.setAttribute('role', 'option');
    item.dataset.lang = l.code;
    item.textContent = l.label;
    item.addEventListener('click', () => { setLang(l.code); close(); });
    list.appendChild(item);
  }
  const sync = () => {
    btn.innerHTML = `${(LANGS.find(l => l.code === getLang()) || {}).label || getLang()} <span class="lang-caret">▾</span>`;
    list.querySelectorAll('.lang-picker-item').forEach(i => i.classList.toggle('sel', i.dataset.lang === getLang()));
  };
  btn.addEventListener('click', (e) => { e.stopPropagation(); wrap.classList.toggle('open'); });
  document.addEventListener('pointerdown', (e) => { if (!wrap.contains(e.target)) close(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  onLangChange(sync);
  sync();
  wrap.append(btn, list);
  return wrap;
}
