/**
 * Polished Málaga 3D Digital Twin User Interface:
 * - Sleek glassmorphism top navigation bar with Málaga branding
 * - Interactive view presets and cinematic tour triggers
 * - Real-time Málaga Points of Interest (POI) explorer sidebar
 * - Search filter for landmarks, museums, beaches, and viewpoints
 * - Toggle controls for city layers (Buildings, Roads, Trees, Water)
 */

export class MalagaUI {
  constructor(container, callbacks) {
    this.container = container;
    this.callbacks = callbacks;
    this.activeTour = null;
    this.isSidebarOpen = true;
    this.currentFilter = '';

    this.initStyles();
    this.render();
  }

  initStyles() {
    const style = document.createElement('style');
    style.textContent = `
      :root {
        --malaga-blue: #1b6b8a;
        --malaga-deep: #0d3b4f;
        --malaga-gold: #d4af37;
        --malaga-cream: #f8f5ee;
        --glass-bg: rgba(15, 32, 43, 0.78);
        --glass-border: rgba(255, 255, 255, 0.12);
        --text-main: #ffffff;
        --text-muted: #a8c5d4;
      }

      .malaga-ui {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        z-index: 10;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }

      /* Top Navigation Bar */
      .malaga-topbar {
        pointer-events: auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 14px 24px;
        background: linear-gradient(180deg, rgba(10, 25, 35, 0.85) 0%, rgba(10, 25, 35, 0.4) 100%);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        border-bottom: 1px solid var(--glass-border);
      }

      .malaga-brand {
        display: flex;
        align-items: center;
        gap: 14px;
      }

      .malaga-logo-badge {
        width: 42px;
        height: 42px;
        border-radius: 10px;
        background: linear-gradient(135deg, #2a9d8f 0%, #1b6b8a 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 800;
        font-size: 20px;
        color: #fff;
        box-shadow: 0 4px 14px rgba(26, 107, 138, 0.4);
        border: 1px solid rgba(255, 255, 255, 0.2);
      }

      .malaga-title-group h1 {
        margin: 0;
        font-size: 18px;
        font-weight: 700;
        letter-spacing: 0.5px;
        color: #fff;
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .malaga-title-group p {
        margin: 2px 0 0 0;
        font-size: 12px;
        color: var(--text-muted);
        letter-spacing: 0.3px;
      }

      /* Topbar Action Controls */
      .malaga-topbar-actions {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .malaga-btn {
        pointer-events: auto;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.15);
        color: #fff;
        padding: 8px 14px;
        border-radius: 8px;
        font-size: 13px;
        font-weight: 500;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 6px;
        transition: all 0.2s ease;
      }

      .malaga-btn:hover {
        background: rgba(255, 255, 255, 0.18);
        transform: translateY(-1px);
      }

      .malaga-btn.active {
        background: var(--malaga-blue);
        border-color: #38bdf8;
        box-shadow: 0 0 12px rgba(56, 189, 248, 0.4);
      }

      /* Main Body Content Area (Sidebar + Canvas Viewport) */
      .malaga-body {
        flex: 1;
        display: flex;
        pointer-events: none;
      }

      /* Left Sidebar: POI Explorer & Tours */
      .malaga-sidebar {
        pointer-events: auto;
        width: 340px;
        margin: 16px 0 16px 16px;
        background: var(--glass-bg);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border: 1px solid var(--glass-border);
        border-radius: 14px;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s;
      }

      .malaga-sidebar.collapsed {
        transform: translateX(-105%);
        opacity: 0;
      }

      .sidebar-header {
        padding: 16px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .sidebar-search-box {
        position: relative;
        display: flex;
        align-items: center;
      }

      .sidebar-search-box input {
        width: 100%;
        background: rgba(0, 0, 0, 0.3);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 8px;
        padding: 8px 12px 8px 32px;
        color: #fff;
        font-size: 13px;
        outline: none;
      }

      .sidebar-search-box input:focus {
        border-color: #38bdf8;
        background: rgba(0, 0, 0, 0.45);
      }

      .sidebar-search-box svg {
        position: absolute;
        left: 10px;
        color: #7fa8bd;
      }

      .sidebar-section-title {
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 1px;
        color: var(--text-muted);
        margin-top: 4px;
      }

      /* Tour Presets */
      .tour-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }

      .tour-chip {
        pointer-events: auto;
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.12);
        color: #e2e8f0;
        padding: 5px 10px;
        border-radius: 20px;
        font-size: 11.5px;
        cursor: pointer;
        transition: all 0.15s ease;
      }

      .tour-chip:hover {
        background: rgba(42, 157, 143, 0.3);
        border-color: #2a9d8f;
        color: #fff;
      }

      .tour-chip.active {
        background: var(--malaga-blue);
        color: #fff;
        border-color: #38bdf8;
      }

      /* POI List */
      .poi-list {
        flex: 1;
        overflow-y: auto;
        padding: 10px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .poi-card {
        pointer-events: auto;
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 10px;
        padding: 10px 12px;
        cursor: pointer;
        transition: all 0.18s ease;
        display: flex;
        flex-direction: column;
        gap: 3px;
      }

      .poi-card:hover {
        background: rgba(255, 255, 255, 0.1);
        border-color: rgba(56, 189, 248, 0.5);
        transform: translateX(3px);
      }

      .poi-card.active {
        background: rgba(27, 107, 138, 0.35);
        border-color: #38bdf8;
        box-shadow: 0 0 10px rgba(56, 189, 248, 0.25);
      }

      .poi-card-title {
        font-size: 13.5px;
        font-weight: 600;
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .poi-card-badge {
        font-size: 10px;
        padding: 2px 6px;
        border-radius: 4px;
        background: rgba(212, 175, 55, 0.2);
        color: #facc15;
        font-weight: 600;
      }

      .poi-card-subtitle {
        font-size: 11.5px;
        color: var(--text-muted);
      }

      .poi-card-desc {
        font-size: 11px;
        color: #cbd5e1;
        line-height: 1.4;
        margin-top: 4px;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: false;
      }

      /* Bottom Bar: Layers & Controls */
      .malaga-bottombar {
        pointer-events: auto;
        margin: 0 16px 16px 16px;
        background: var(--glass-bg);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        border: 1px solid var(--glass-border);
        border-radius: 12px;
        padding: 10px 16px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
      }

      .layer-toggles {
        display: flex;
        align-items: center;
        gap: 16px;
      }

      .layer-item {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 12.5px;
        color: #e2e8f0;
        cursor: pointer;
        user-select: none;
      }

      .layer-item input[type="checkbox"] {
        accent-color: #2a9d8f;
        cursor: pointer;
      }

      .stats-badge {
        font-size: 11px;
        color: var(--text-muted);
        font-family: monospace;
      }

      /* Sidebar Toggle Floating Button */
      .sidebar-toggle-btn {
        position: absolute;
        top: 80px;
        left: 16px;
        width: 36px;
        height: 36px;
        border-radius: 8px;
        background: var(--glass-bg);
        border: 1px solid var(--glass-border);
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        pointer-events: auto;
        backdrop-filter: blur(12px);
        transition: all 0.2s ease;
        z-index: 11;
      }

      .sidebar-toggle-btn:hover {
        background: rgba(255, 255, 255, 0.2);
      }

      /* Cinematic mode */
      .cinematic-bars {
        display: none;
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 60;
      }
      .ui-root.cinematic .cinematic-bars { display: block; }
      .ui-root.cinematic .malaga-ui,
      .ui-root.cinematic .sidebar-toggle-btn { display: none; }
      .cine-bar {
        position: absolute;
        left: 0;
        width: 100%;
        height: 9%;
        background: #000;
      }
      .cine-bar-top { top: 0; }
      .cine-bar-bottom { bottom: 0; }
      .cine-hint {
        position: absolute;
        bottom: calc(9% + 8px);
        left: 50%;
        transform: translateX(-50%);
        color: rgba(255, 255, 255, 0.55);
        font-size: 11px;
        letter-spacing: 1px;
        text-transform: uppercase;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      }
    `;
    document.head.appendChild(style);
  }

  render() {
    // Append instead of overwriting innerHTML so the WebGL canvas and the
    // loading overlay already inside the container are preserved.
    const uiRoot = document.createElement('div');
    uiRoot.innerHTML = `
      <div class="malaga-ui">
        <!-- Top Bar -->
        <header class="malaga-topbar">
          <div class="malaga-brand">
            <div class="malaga-logo-badge">M</div>
            <div class="malaga-title-group">
              <h1>
                <span>Málaga 3D</span>
                <span style="font-size: 11px; font-weight: 600; background: rgba(212, 175, 55, 0.2); color: #facc15; padding: 2px 6px; border-radius: 4px;">DIGITAL TWIN</span>
              </h1>
              <p>Gemelo Digital Interactivo • Costa del Sol, Andalucía, España</p>
            </div>
          </div>

          <div class="malaga-topbar-actions">
            <button class="malaga-btn" id="btn-reset-view" title="Restablecer vista general">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
              Vista General
            </button>
            <button class="malaga-btn" id="btn-wireframe" title="Alternar alambre">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
              Mallas
            </button>
            <button class="malaga-btn" id="btn-cinematic" title="Modo cine (P)">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
              Cine
            </button>
          </div>
        </header>

        <!-- Body Layout -->
        <div class="malaga-body">
          <!-- Left Sidebar -->
          <aside class="malaga-sidebar" id="malaga-sidebar">
            <div class="sidebar-header">
              <div class="sidebar-section-title">Explorar Málaga en 3D</div>
              <div class="sidebar-search-box">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                <input type="text" id="poi-search-input" placeholder="Buscar lugares (Alcazaba, Catedral, Playa...)" />
              </div>

              <div class="sidebar-section-title" style="margin-top: 6px;">Vistas Rápidas y Tours</div>
              <div class="tour-chips" id="tour-chips">
                <button class="tour-chip active" data-tour="overview">Vista Aérea</button>
                <button class="tour-chip" data-tour="gibralfaro">Castillo Gibralfaro</button>
                <button class="tour-chip" data-tour="alcazaba">Alcazaba y Teatro</button>
                <button class="tour-chip" data-tour="cathedral">Catedral</button>
                <button class="tour-chip" data-tour="malagueta">Playa Malagueta</button>
                <button class="tour-chip" data-tour="port">Puerto y Muelle Uno</button>
              </div>

              <div class="sidebar-section-title" style="margin-top: 6px;">Hora del Día</div>
              <div class="tour-chips" id="sun-chips">
                <button class="tour-chip" data-sun="midday">Mediodía</button>
                <button class="tour-chip active" data-sun="afternoon">Tarde</button>
                <button class="tour-chip" data-sun="sunset">Atardecer</button>
                <button class="tour-chip" data-sun="night">Noche</button>
                <button class="tour-chip" data-sun="cycle">Ciclo Día</button>
              </div>
            </div>

            <div class="poi-list" id="poi-list">
              <!-- Dynamically populated -->
            </div>
          </aside>
        </div>

        <!-- Bottom Bar -->
        <footer class="malaga-bottombar">
          <div class="layer-toggles">
            <label class="layer-item">
              <input type="checkbox" id="toggle-buildings" checked />
              <span>Edificios (12,130)</span>
            </label>
            <label class="layer-item">
              <input type="checkbox" id="toggle-roads" checked />
              <span>Calles y Avenidas</span>
            </label>
            <label class="layer-item">
              <input type="checkbox" id="toggle-trees" checked />
              <span>Palmeras y Vegetación</span>
            </label>
            <label class="layer-item">
              <input type="checkbox" id="toggle-landmarks" checked />
              <span>Monumentos e Iconos</span>
            </label>
          </div>

          <div class="stats-badge" id="render-stats">
            WebGL • 60 FPS • Málaga, España
          </div>
        </footer>
      </div>

      <!-- Floating Toggle for Sidebar -->
      <button class="sidebar-toggle-btn" id="btn-toggle-sidebar" title="Mostrar/Ocultar panel">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
      </button>

      <!-- Cinematic letterbox overlay -->
      <div class="cinematic-bars" id="cinematic-bars">
        <div class="cine-bar cine-bar-top"></div>
        <div class="cine-bar cine-bar-bottom"></div>
        <div class="cine-hint">Modo Cine · P o Esc para salir</div>
      </div>
    `;
    uiRoot.className = 'ui-root';
    this.container.appendChild(uiRoot);

    this.attachEventListeners();
  }

  attachEventListeners() {
    const sidebar = this.container.querySelector('#malaga-sidebar');
    const toggleBtn = this.container.querySelector('#btn-toggle-sidebar');
    const searchInput = this.container.querySelector('#poi-search-input');
    const resetBtn = this.container.querySelector('#btn-reset-view');
    const wireframeBtn = this.container.querySelector('#btn-wireframe');

    // Sidebar toggle
    toggleBtn.addEventListener('click', () => {
      this.isSidebarOpen = !this.isSidebarOpen;
      sidebar.classList.toggle('collapsed', !this.isSidebarOpen);
    });

    // Search input filter
    searchInput.addEventListener('input', (e) => {
      this.currentFilter = e.target.value.toLowerCase();
      this.renderPOIList();
    });

    // Reset view
    resetBtn.addEventListener('click', () => {
      if (this.callbacks.onResetView) this.callbacks.onResetView();
    });

    // Wireframe toggle
    wireframeBtn.addEventListener('click', () => {
      wireframeBtn.classList.toggle('active');
      if (this.callbacks.onToggleWireframe) {
        this.callbacks.onToggleWireframe(wireframeBtn.classList.contains('active'));
      }
    });

    // Cinematic mode toggle
    const cinematicBtn = this.container.querySelector('#btn-cinematic');
    cinematicBtn.addEventListener('click', () => {
      const active = !cinematicBtn.classList.contains('active');
      if (this.callbacks.onToggleCinematic) this.callbacks.onToggleCinematic(active);
    });

    // Tour chips
    const tourChips = this.container.querySelectorAll('#tour-chips .tour-chip');
    tourChips.forEach(chip => {
      chip.addEventListener('click', () => {
        tourChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const tourKey = chip.getAttribute('data-tour');
        if (this.callbacks.onSelectTour) {
          this.callbacks.onSelectTour(tourKey);
        }
      });
    });

    // Time-of-day chips
    const sunChips = this.container.querySelectorAll('#sun-chips .tour-chip');
    sunChips.forEach(chip => {
      chip.addEventListener('click', () => {
        sunChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const sunKey = chip.getAttribute('data-sun');
        if (this.callbacks.onSelectSun) {
          this.callbacks.onSelectSun(sunKey);
        }
      });
    });

    // Layer toggles
    const toggleBuildings = this.container.querySelector('#toggle-buildings');
    const toggleRoads = this.container.querySelector('#toggle-roads');
    const toggleTrees = this.container.querySelector('#toggle-trees');
    const toggleLandmarks = this.container.querySelector('#toggle-landmarks');

    toggleBuildings.addEventListener('change', (e) => {
      if (this.callbacks.onToggleLayer) this.callbacks.onToggleLayer('buildings', e.target.checked);
    });

    toggleRoads.addEventListener('change', (e) => {
      if (this.callbacks.onToggleLayer) this.callbacks.onToggleLayer('roads', e.target.checked);
    });

    toggleTrees.addEventListener('change', (e) => {
      if (this.callbacks.onToggleLayer) this.callbacks.onToggleLayer('trees', e.target.checked);
    });

    toggleLandmarks.addEventListener('change', (e) => {
      if (this.callbacks.onToggleLayer) this.callbacks.onToggleLayer('landmarks', e.target.checked);
    });
  }

  /**
   * Populate POI list with Málaga landmarks
   */
  setLandmarks(landmarks, onSelectPOI) {
    this.landmarks = landmarks;
    this.onSelectPOI = onSelectPOI;
    this.renderPOIList();
  }

  renderPOIList() {
    const listEl = this.container.querySelector('#poi-list');
    if (!listEl || !this.landmarks) return;

    const filtered = this.landmarks.filter(l => {
      if (!this.currentFilter) return true;
      const q = this.currentFilter;
      return (
        l.name.toLowerCase().includes(q) ||
        (l.subtitle && l.subtitle.toLowerCase().includes(q)) ||
        (l.category && l.category.toLowerCase().includes(q)) ||
        (l.description && l.description.toLowerCase().includes(q))
      );
    });

    listEl.innerHTML = filtered.map((l, idx) => `
      <div class="poi-card" data-poi-id="${l.id}" data-index="${idx}">
        <div class="poi-card-title">
          <span>${l.name}</span>
          <span class="poi-card-badge">${l.category || 'POI'}</span>
        </div>
        <div class="poi-card-subtitle">${l.subtitle || ''}</div>
        <div class="poi-card-desc">${l.description || ''}</div>
      </div>
    `).join('');

    // Attach click handlers
    listEl.querySelectorAll('.poi-card').forEach(card => {
      card.addEventListener('click', () => {
        const poiId = card.getAttribute('data-poi-id');
        const landmark = this.landmarks.find(item => item.id === poiId);
        if (landmark && this.onSelectPOI) {
          this.onSelectPOI(landmark);
          // Highlight selected
          listEl.querySelectorAll('.poi-card').forEach(c => c.classList.remove('active'));
          card.classList.add('active');
        }
      });
    });
  }

  /**
   * Set active tour chip visually
   */
  setActiveTour(tourKey) {
    const chips = this.container.querySelectorAll('#tour-chips .tour-chip');
    chips.forEach(c => {
      if (c.getAttribute('data-tour') === tourKey) {
        c.classList.add('active');
      } else {
        c.classList.remove('active');
      }
    });
  }

  /**
   * Set active time-of-day chip visually
   */
  setActiveSun(sunKey) {
    const chips = this.container.querySelectorAll('#sun-chips .tour-chip');
    chips.forEach(c => {
      if (c.getAttribute('data-sun') === sunKey) {
        c.classList.add('active');
      } else {
        c.classList.remove('active');
      }
    });
  }

  /**
   * Toggle cinematic presentation: hide UI, show letterbox bars
   */
  setCinematicMode(on) {
    const root = this.container.querySelector('.ui-root');
    if (root) root.classList.toggle('cinematic', on);
    const btn = this.container.querySelector('#btn-cinematic');
    if (btn) btn.classList.toggle('active', on);
  }

  updateStats(text) {
    const statsEl = this.container.querySelector('#render-stats');
    if (statsEl) statsEl.textContent = text;
  }
}
