/**
 * Polished Málaga 3D Digital Twin User Interface:
 * - Sleek glassmorphism top navigation bar with Málaga branding
 * - Interactive view presets and cinematic tour triggers
 * - Real-time Málaga Points of Interest (POI) explorer sidebar
 * - Search filter for landmarks, museums, beaches, and viewpoints
 * - Toggle controls for city layers (Buildings, Roads, Trees, Water)
 */

import { t, lf, LANGS, getLang, setLang, onLangChange, applyI18n } from './i18n.js';

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

export class MalagaUI {
  constructor(container, callbacks) {
    this.container = container;
    this.callbacks = callbacks;
    this.activeTour = null;
    this.activeService = null;
    this.mq = window.matchMedia('(max-width: 768px)');
    this.isSidebarOpen = !this.mq.matches;
    this.mapPref = null; // null = auto: minimap hidden on phones, shown on desktop
    this.menuOpen = false;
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

      /* Language switcher */
      .lang-select {
        pointer-events: auto;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.15);
        color: #fff;
        padding: 8px 10px;
        border-radius: 8px;
        font-size: 13px;
        font-weight: 500;
        font-family: inherit;
        cursor: pointer;
        transition: all 0.2s ease;
      }
      .lang-select:hover { background: rgba(255, 255, 255, 0.18); }
      .lang-select option { background: #0f202b; color: #fff; }

      /* Main Body Content Area (Sidebar + Canvas Viewport) */
      .malaga-body {
        flex: 1;
        min-height: 0;
        display: flex;
        pointer-events: none;
      }

      /* Left Sidebar: POI Explorer & Tours */
      .malaga-sidebar {
        pointer-events: auto;
        width: 340px;
        min-height: 0;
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

      .sidebar-section-sub {
        font-size: 10.5px;
        letter-spacing: 0.8px;
        text-transform: uppercase;
        color: var(--text-muted);
        margin: 8px 0 2px;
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
        flex-wrap: wrap;
        row-gap: 8px;
        column-gap: 14px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
      }

      .layer-toggles {
        display: flex;
        align-items: center;
        gap: 8px 14px;
        flex-wrap: wrap;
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

      .live-status {
        font-size: 11px;
        color: #4ade80;
        font-family: monospace;
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .live-status::before {
        content: '';
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #4ade80;
        box-shadow: 0 0 8px #4ade80;
        flex-shrink: 0;
        animation: live-pulse 1.6s ease-in-out infinite;
      }

      .live-status:empty { display: none; }

      @keyframes live-pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.35; }
      }

      .live-status:not(:empty) { cursor: pointer; }
      .live-status:not(:empty):hover { text-decoration: underline; }

      /* Live map overlay */
      .live-overlay {
        position: absolute;
        inset: 0;
        background: rgba(5, 14, 20, 0.72);
        backdrop-filter: blur(6px);
        -webkit-backdrop-filter: blur(6px);
        z-index: 40;
        display: flex;
        align-items: center;
        justify-content: center;
        pointer-events: auto;
      }
      .live-overlay.hidden { display: none; }

      .live-map-card {
        width: min(980px, 94%);
        height: min(640px, 88%);
        background: var(--glass-bg);
        border: 1px solid var(--glass-border);
        border-radius: 16px;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        box-shadow: 0 24px 80px rgba(0, 0, 0, 0.55);
      }

      .live-map-head {
        padding: 12px 18px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1px solid var(--glass-border);
        font-size: 13px;
        color: #fff;
      }
      .live-map-head .live-map-age { color: var(--text-muted); margin-left: 8px; }

      .live-map-close {
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid var(--glass-border);
        color: #fff;
        border-radius: 7px;
        padding: 5px 12px;
        cursor: pointer;
        font-size: 12px;
      }
      .live-map-close:hover { background: rgba(255, 255, 255, 0.18); }

      .live-map-body { flex: 1; display: flex; min-height: 0; }

      .live-bus-list {
        width: 250px;
        overflow-y: auto;
        border-right: 1px solid var(--glass-border);
        padding: 8px;
        flex-shrink: 0;
      }
      .live-bus-list::-webkit-scrollbar { width: 6px; }
      .live-bus-list::-webkit-scrollbar-thumb { background: rgba(255,255,255,.15); border-radius: 3px; }

      .live-bus-row {
        padding: 7px 10px;
        border-radius: 8px;
        cursor: pointer;
        font-size: 12.5px;
        color: #e2e8f0;
        display: flex;
        gap: 8px;
        align-items: center;
      }
      .live-bus-row:hover, .live-bus-row.hovered { background: rgba(255, 255, 255, 0.1); }
      .live-bus-row .line-badge {
        min-width: 26px;
        height: 18px;
        border-radius: 4px;
        background: var(--malaga-blue);
        color: #fff;
        font-size: 11px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        padding: 0 4px;
      }
      .live-bus-row .bus-dest {
        flex: 1;
        color: var(--text-muted);
        font-size: 11.5px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .live-map-filters {
        display: flex;
        gap: 10px;
        padding: 9px 18px;
        border-bottom: 1px solid var(--glass-border);
      }
      .live-map-filters select {
        background: rgba(255, 255, 255, 0.07);
        border: 1px solid var(--glass-border);
        color: #e2e8f0;
        border-radius: 7px;
        padding: 5px 9px;
        font-size: 12.5px;
        max-width: 260px;
        cursor: pointer;
      }
      .live-map-filters select:disabled { opacity: 0.45; cursor: default; }
      .live-map-filters select:focus { outline: 1px solid #38e8ff; }

      .live-map-wrap { flex: 1; position: relative; }
      .live-map-wrap canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        cursor: crosshair;
      }

      .live-ship-row { gap: 9px; }
      .ship-dot {
        width: 9px; height: 9px; border-radius: 2px; flex-shrink: 0;
        transform: rotate(45deg);
      }
      .ship-dot.yacht { background: #4dd6ff; }
      .ship-dot.cruise-ship { background: #ffd15c; }
      .ship-dot.cargo-ship { background: #ff9a5c; }
      .ship-name { flex: 0 1 auto; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .ship-sub { flex: 1; color: var(--text-muted); font-size: 11.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-align: right; }

      .ship-detail {
        border-top: 1px solid var(--glass-border);
        padding: 10px 16px 12px;
        font-size: 12px;
        color: #e2e8f0;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: 5px 20px;
        max-height: 128px;
        overflow-y: auto;
      }
      .ship-detail.hidden { display: none; }
      .ship-detail .sd-head {
        grid-column: 1 / -1;
        display: flex; align-items: center; gap: 10px;
        padding-bottom: 4px;
      }
      .ship-detail .sd-head strong { font-size: 14px; }
      .ship-detail .sd-flag { color: var(--text-muted); }
      .ship-detail .sd-k { color: var(--text-muted); margin-right: 6px; }
      .ship-go {
        margin-left: auto;
        background: rgba(56, 232, 255, 0.14);
        border: 1px solid rgba(56, 232, 255, 0.5);
        color: #8fd8ea;
        border-radius: 7px;
        padding: 5px 13px;
        font-size: 12.5px;
        cursor: pointer;
        white-space: nowrap;
      }
      .ship-go:hover { background: rgba(56, 232, 255, 0.28); color: #fff; }

      /* Futuristic vessel HUD — shown when a ship is clicked in the 3D scene */
      .ship-hud {
        position: fixed;
        left: 50%;
        bottom: 64px;
        transform: translateX(-50%);
        min-width: 480px;
        max-width: 640px;
        background: rgba(6, 18, 26, 0.92);
        border: 1px solid rgba(56, 232, 255, 0.45);
        box-shadow: 0 0 24px rgba(56, 232, 255, 0.16), inset 0 0 48px rgba(56, 232, 255, 0.04);
        clip-path: polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px);
        color: #dff4fb;
        z-index: 60;
        pointer-events: auto;
      }
      .ship-hud.hidden { display: none; }
      .ship-hud-head {
        display: flex; align-items: center; gap: 10px;
        padding: 10px 14px 9px;
        border-bottom: 1px solid rgba(56, 232, 255, 0.25);
        background: linear-gradient(90deg, rgba(56, 232, 255, 0.12), transparent 70%);
      }
      .ship-hud-head .hud-dot {
        width: 8px; height: 8px; flex-shrink: 0;
        background: #38e8ff;
        transform: rotate(45deg);
        box-shadow: 0 0 8px #38e8ff;
      }
      .ship-hud-head strong { font-size: 14px; letter-spacing: 0.6px; }
      .ship-hud-head .hud-flag { color: #8fd8ea; font-size: 11px; letter-spacing: 1.2px; }
      .ship-hud-close {
        margin-left: auto;
        background: none; border: none;
        color: #8fd8ea; cursor: pointer;
        font-size: 14px; padding: 2px 6px;
      }
      .ship-hud-close:hover { color: #fff; }
      .ship-hud-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 9px 18px;
        padding: 12px 16px 14px;
        font-size: 12px;
      }
      .ship-hud-grid .hud-k {
        display: block;
        color: #5f93a8;
        font-size: 9.5px;
        letter-spacing: 1.2px;
        text-transform: uppercase;
        margin-bottom: 1px;
      }
      .ship-hud-grid .hud-v { color: #eaf8ff; font-variant-numeric: tabular-nums; }
      .ship-hud-grid .hud-span { grid-column: 1 / -1; }
      .bus-hud { min-width: 340px; max-width: 520px; }
      .ship-ride {
        background: rgba(56, 232, 255, 0.14);
        border: 1px solid rgba(56, 232, 255, 0.5);
        color: #8fd8ea;
        border-radius: 7px;
        padding: 4px 11px;
        font-size: 12px;
        cursor: pointer;
        white-space: nowrap;
      }
      .ship-ride:hover { background: rgba(56, 232, 255, 0.28); color: #fff; }
      .ship-hud-head .ship-ride { margin-left: auto; }
      .sd-head .ship-ride { margin-left: auto; }
      .sd-head .ship-go { margin-left: 8px; }

      /* Ride-along pill: shown while riding a live bus or vessel */
      .ride-hud {
        position: absolute; left: 50%; bottom: 88px; transform: translateX(-50%);
        display: flex; align-items: center; gap: 12px;
        font-size: 12px; color: rgba(255, 255, 255, 0.92);
        background: rgba(10, 25, 35, 0.85); border: 1px solid var(--glass-border);
        padding: 7px 10px 7px 16px; border-radius: 999px;
        backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
        z-index: 60; letter-spacing: 0.3px; white-space: nowrap;
      }
      .ride-hud.hidden { display: none; }
      .ride-hud .ride-label { font-weight: 600; }
      .ride-hud .ride-tip { color: var(--text-muted); font-size: 11px; }
      .ride-exit {
        background: rgba(56, 232, 255, 0.14);
        border: 1px solid rgba(56, 232, 255, 0.5);
        color: #8fd8ea; border-radius: 999px;
        padding: 4px 14px; font-size: 12px; cursor: pointer;
      }
      .ride-exit:hover { background: rgba(56, 232, 255, 0.28); color: #fff; }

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

      /* Building info card */
      .info-card {
        position: absolute;
        right: 22px;
        bottom: 330px;
        width: 280px;
        background: var(--glass-bg);
        border: 1px solid var(--glass-border);
        border-radius: 12px;
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        padding: 14px 16px;
        color: #fff;
        pointer-events: auto;
        z-index: 30;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4);
      }
      .info-card.hidden, .guide-card.hidden { display: none; }
      .info-card h3 { font-size: 15px; margin-bottom: 2px; padding-right: 18px; }
      .info-sub { font-size: 11px; color: var(--text-muted); margin-bottom: 10px; }
      .info-row { display: flex; justify-content: space-between; gap: 10px; font-size: 12px; padding: 4px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.06); }
      .info-row span:first-child { color: var(--text-muted); }
      .info-swatch { display: inline-block; width: 12px; height: 12px; border-radius: 3px; vertical-align: middle; margin-right: 5px; border: 1px solid rgba(255, 255, 255, 0.25); }
      .info-close { position: absolute; top: 8px; right: 10px; background: none; border: none; color: var(--text-muted); font-size: 16px; cursor: pointer; pointer-events: auto; line-height: 1; }
      .info-close:hover { color: #fff; }

      /* Guided tour narration card */
      .guide-card {
        position: absolute;
        left: 50%;
        bottom: 92px;
        transform: translateX(-50%);
        width: min(580px, 72vw);
        background: var(--glass-bg);
        border: 1px solid var(--glass-border);
        border-radius: 14px;
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        padding: 16px 20px;
        color: #fff;
        pointer-events: auto;
        z-index: 35;
        box-shadow: 0 14px 36px rgba(0, 0, 0, 0.45);
      }
      .guide-progress { font-size: 11px; color: #facc15; letter-spacing: 1px; margin-bottom: 4px; }
      .guide-title { font-size: 17px; font-weight: 700; }
      .guide-subtitle { font-size: 12px; color: var(--text-muted); margin-bottom: 8px; }
      .guide-desc { font-size: 13px; line-height: 1.45; color: #e2e8f0; margin-bottom: 12px; }
      .guide-actions { display: flex; gap: 8px; justify-content: flex-end; }
      .guide-btn { background: rgba(255, 255, 255, 0.08); border: 1px solid var(--glass-border); color: #fff; font-size: 12px; padding: 6px 12px; border-radius: 8px; cursor: pointer; pointer-events: auto; }
      .guide-btn:hover { background: var(--malaga-blue); }

      /* POI pins */
      .poi-pins { position: absolute; inset: 0; pointer-events: none; z-index: 20; overflow: hidden; }
      .poi-pin {
        position: absolute;
        transform: translate(-50%, -100%);
        background: none;
        border: none;
        padding: 0;
        cursor: pointer;
        pointer-events: auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 3px;
        font-family: inherit;
      }
      .poi-pin-dot { width: 10px; height: 10px; border-radius: 50%; background: #facc15; border: 2px solid rgba(0, 0, 0, 0.55); box-shadow: 0 0 8px rgba(250, 204, 21, 0.8); }
      .poi-pin-label { font-size: 11px; color: #fff; background: rgba(10, 25, 35, 0.72); padding: 2px 7px; border-radius: 999px; white-space: nowrap; border: 1px solid rgba(255, 255, 255, 0.15); order: -1; transition: opacity 0.15s ease; }
      .poi-pin:hover .poi-pin-label { background: var(--malaga-blue); }
      /* Dimmed pins (tier-filtered or collision-dropped): dot only, label on hover */
      .poi-pin.pin-dim .poi-pin-label { opacity: 0; visibility: hidden; }
      .poi-pin.pin-dim:hover .poi-pin-label, .poi-pin.pin-dim:focus-visible .poi-pin-label { opacity: 1; visibility: visible; }
      .poi-pin.pin-dim .poi-pin-dot { width: 8px; height: 8px; opacity: 0.7; box-shadow: 0 0 4px rgba(250, 204, 21, 0.5); }

      /* Minimap + compass */
      .map-widgets { position: absolute; right: 22px; bottom: 84px; display: flex; flex-direction: column; align-items: center; gap: 10px; pointer-events: auto; z-index: 15; }
      #minimap { width: 150px; height: 150px; border-radius: 12px; border: 1px solid var(--glass-border); box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45); background: #0d2a33; }
      .compass { width: 64px; height: 64px; border-radius: 50%; background: rgba(10, 25, 35, 0.78); border: 1px solid var(--glass-border); position: relative; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
      .compass-rose { position: absolute; inset: 0; }
      .compass-rose span { position: absolute; font-size: 10px; font-weight: 700; color: #cbd5e1; }
      .compass-n { top: 3px; left: 50%; transform: translateX(-50%); color: #f87171 !important; }
      .compass-e { right: 5px; top: 50%; transform: translateY(-50%); }
      .compass-s { bottom: 3px; left: 50%; transform: translateX(-50%); }
      .compass-o { left: 5px; top: 50%; transform: translateY(-50%); }
      .compass-arrow { position: absolute; left: 50%; top: 50%; width: 2px; height: 20px; background: linear-gradient(180deg, #f87171 0%, #f87171 55%, transparent 55%); transform: translate(-50%, -100%); }

      /* Coordinate readout */
      .coord-readout { font-size: 11px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color: #cbd5e1; background: rgba(255, 255, 255, 0.06); border: 1px solid var(--glass-border); padding: 5px 10px; border-radius: 999px; white-space: nowrap; }

      /* Gaviota fly mode hint */
      .gull-hint, .walk-hint, .moto-hint { display: none; position: absolute; left: 50%; bottom: 88px; transform: translateX(-50%); font-size: 12px; color: rgba(255, 255, 255, 0.88); background: rgba(10, 25, 35, 0.78); border: 1px solid var(--glass-border); padding: 7px 14px; border-radius: 999px; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); z-index: 40; pointer-events: none; letter-spacing: 0.3px; white-space: nowrap; }
      .ui-root.gull .gull-hint { display: block; }
      .ui-root.walk .walk-hint { display: block; }
      .ui-root.moto .moto-hint { display: block; }
      .moto-speed { display: none; position: absolute; left: 50%; bottom: 128px; transform: translateX(-50%); padding: 6px 16px; background: rgba(10, 25, 35, 0.78); border: 1px solid var(--glass-border); border-radius: 999px; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); z-index: 40; pointer-events: none; font-variant-numeric: tabular-nums; color: #fff; align-items: baseline; gap: 6px; white-space: nowrap; }
      .moto-speed b { font-size: 19px; font-weight: 600; letter-spacing: 0.5px; }
      .moto-speed small { font-size: 11px; color: rgba(255, 255, 255, 0.55); letter-spacing: 0.8px; text-transform: uppercase; }
      .ui-root.moto .moto-speed { display: inline-flex; }

      /* Hamburger menu (mobile) */
      .malaga-topbar-right { display: flex; align-items: center; gap: 10px; }
      .menu-toggle { display: none; }
      .mobile-menu {
        display: none;
        position: absolute;
        top: 60px;
        right: 10px;
        width: min(320px, calc(100vw - 20px));
        max-height: calc(100% - 150px);
        overflow-y: auto;
        flex-direction: column;
        gap: 8px;
        background: var(--glass-bg);
        border: 1px solid var(--glass-border);
        border-radius: 14px;
        padding: 14px 16px;
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        box-shadow: 0 16px 44px rgba(0, 0, 0, 0.5);
        pointer-events: auto;
        z-index: 38;
      }
      .mobile-menu.open { display: flex; }
      .menu-section-title {
        font-size: 10.5px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 1px;
        color: var(--text-muted);
        margin: 6px 0 2px;
      }
      .mobile-menu .malaga-topbar-actions { flex-direction: column; align-items: stretch; gap: 8px; }
      .mobile-menu .malaga-topbar-actions .malaga-btn { justify-content: flex-start; padding: 10px 12px; }
      .mobile-menu .layer-toggles { flex-direction: column; align-items: flex-start; gap: 6px; }
      .mobile-menu .layer-item { font-size: 13px; padding: 4px 0; }
      .mobile-menu .layer-item input[type="checkbox"] { width: 16px; height: 16px; }

      /* Phone layout: controls collapse into the ☰ menu */
      @media (max-width: 768px) {
        .malaga-topbar { padding: 10px 14px; }
        .malaga-logo-badge { width: 34px; height: 34px; font-size: 17px; border-radius: 8px; }
        .malaga-title-group h1 { font-size: 16px; }
        .malaga-title-group p { display: none; }
        .menu-toggle { display: flex; }
        .malaga-body { position: relative; }
        .malaga-sidebar { position: absolute; top: 0; bottom: 0; left: 0; width: min(340px, 88vw); margin: 0; border-radius: 0 14px 14px 0; z-index: 30; }
        .malaga-bottombar { margin: 0 10px 10px; padding: 8px 12px; column-gap: 10px; }
        .coord-readout { display: none; }
        .sidebar-toggle-btn { top: 62px; left: 10px; }
        .map-widgets { right: 12px; bottom: 64px; }
        .info-card { right: 12px; width: min(280px, calc(100vw - 24px)); }
        .stats-badge { font-size: 10px; }

        /* Live EMT overlay: badge-only bus rail so the map gets the width */
        .live-map-card { width: calc(100% - 16px); height: calc(100% - 90px); border-radius: 12px; }
        .live-map-head { padding: 8px 12px; font-size: 12px; }
        .live-map-close-label { display: none; }
        .live-map-close { padding: 5px 9px; }
        .live-map-filters { padding: 7px 10px; gap: 8px; }
        .live-map-filters select { flex: 1; min-width: 0; max-width: none; font-size: 12px; padding: 5px 7px; }
        .live-bus-list { width: 60px; padding: 5px; }
        .live-bus-row { padding: 5px 6px; justify-content: center; }
        .live-bus-row .bus-dest { display: none; }
        .live-bus-row .line-badge { min-width: 30px; height: 20px; font-size: 12px; }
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
              </h1>
              <p data-i18n="nav.subtitle">Experiencia 3D interactiva • Costa del Sol, Andalucía, España</p>
            </div>
          </div>

          <div class="malaga-topbar-right">
            <div class="malaga-topbar-actions" id="topbar-actions">
            <button class="malaga-btn" id="btn-reset-view" title="Restablecer vista general" data-i18n-title="nav.reset.title">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
              <span data-i18n="nav.overview">Vista General</span>
            </button>
            <button class="malaga-btn" id="btn-cinematic" title="Modo cine (P)" data-i18n-title="nav.cine.title">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
              <span data-i18n="nav.cine">Cine</span>
            </button>
            <button class="malaga-btn" id="btn-gull" title="Volar como una gaviota (G)" data-i18n-title="nav.gull.title">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12c3-4.5 6.5-4.5 10 0 3.5-4.5 7-4.5 10 0"/><path d="M12 12v3.5l-2 2M12 15.5l2 2"/></svg>
              <span data-i18n="nav.gull">Gaviota</span>
            </button>
            <button class="malaga-btn" id="btn-walk" title="Pasear con un perro (C)" data-i18n-title="nav.walk.title">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="5.5" cy="9" r="1.8"/><circle cx="10" cy="6.5" r="1.8"/><circle cx="14" cy="6.5" r="1.8"/><circle cx="18.5" cy="9" r="1.8"/><path d="M12 20c-2.8 0-4.4-2-4.4-3.8 0-2 1.8-3.6 4.4-3.6s4.4 1.6 4.4 3.6c0 1.8-1.6 3.8-4.4 3.8z"/></svg>
              <span data-i18n="nav.walk">Paseo</span>
            </button>
            <button class="malaga-btn" id="btn-moto" title="Moto por la ciudad (M)" data-i18n-title="nav.moto.title">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="5" cy="17" r="2.6"/><circle cx="19" cy="17" r="2.6"/><path d="M5 17 7.5 11h4l2 6M11.5 11 14 6h3.5M7.5 11 6 7H3.5"/></svg>
              <span data-i18n="nav.moto">Moto</span>
            </button>
            </div>
            <button class="malaga-btn menu-toggle" id="btn-menu" title="Menú" aria-label="Abrir menú" data-i18n-title="nav.menu.title" data-i18n-aria="nav.menu.aria">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
            </button>
            <select class="lang-select" id="lang-select" title="Idioma" aria-label="Idioma" data-i18n-title="nav.lang" data-i18n-aria="nav.lang"></select>
          </div>
        </header>

        <!-- Body Layout -->
        <div class="malaga-body">
          <!-- Left Sidebar -->
          <aside class="malaga-sidebar" id="malaga-sidebar">
            <div class="sidebar-header">
              <div class="sidebar-section-title" data-i18n="sidebar.title">Explorar Málaga en 3D</div>
              <div class="sidebar-search-box">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                <input type="text" id="poi-search-input" placeholder="Buscar lugares (Alcazaba, Catedral, Playa...)" data-i18n-ph="sidebar.search" />
              </div>

              <div class="sidebar-section-title" style="margin-top: 6px;" data-i18n="sidebar.tours">Vistas Rápidas y Tours</div>
              <div class="tour-chips" id="tour-chips">
                <button class="tour-chip active" data-tour="overview" data-i18n="tour.overview">Vista Aérea</button>
                <button class="tour-chip" data-tour="gibralfaro" data-i18n="tour.gibralfaro">Castillo Gibralfaro</button>
                <button class="tour-chip" data-tour="alcazaba" data-i18n="tour.alcazaba">Alcazaba y Teatro</button>
                <button class="tour-chip" data-tour="cathedral" data-i18n="tour.cathedral">Catedral</button>
                <button class="tour-chip" data-tour="malagueta" data-i18n="tour.malagueta">Playa Malagueta</button>
                <button class="tour-chip" data-tour="port" data-i18n="tour.port">Puerto y Muelle Uno</button>
              </div>
              <div class="sidebar-section-sub" data-i18n="sidebar.services">Servicios y Transporte</div>
              <div class="tour-chips" id="service-chips">
                <button class="tour-chip" data-service="hospitals" data-i18n="service.hospitals">Hospitales</button>
                <button class="tour-chip" data-service="metro" data-i18n="service.metro">Metro</button>
                <button class="tour-chip" data-service="taxi" data-i18n="service.taxi">Taxi</button>
                <button class="tour-chip" data-service="bus" data-i18n="service.bus">Bus EMT</button>
              </div>

              <div class="sidebar-section-title" style="margin-top: 6px;" data-i18n="sidebar.sun">Hora del Día</div>
              <div class="tour-chips" id="sun-chips">
                <button class="tour-chip" data-sun="midday" data-i18n="sun.midday">Mediodía</button>
                <button class="tour-chip active" data-sun="afternoon" data-i18n="sun.afternoon">Tarde</button>
                <button class="tour-chip" data-sun="sunset" data-i18n="sun.sunset">Atardecer</button>
                <button class="tour-chip" data-sun="night" data-i18n="sun.night">Noche</button>
                <button class="tour-chip" data-sun="cycle" data-i18n="sun.cycle">Ciclo Día</button>
              </div>

              <div class="sidebar-section-title" style="margin-top: 6px;" data-i18n="sidebar.guided">Visita Guiada</div>
              <div class="tour-chips">
                <button class="tour-chip" id="btn-guided-tour" data-i18n="sidebar.guided.start">▶ Recorrido guiado</button>
              </div>
            </div>

            <div class="poi-list" id="poi-list">
              <!-- Dynamically populated -->
            </div>
          </aside>
        </div>

        <!-- Bottom Bar -->
        <footer class="malaga-bottombar">
          <div class="layer-toggles" id="layer-toggles">
            <label class="layer-item">
              <input type="checkbox" id="toggle-buildings" checked />
              <span data-i18n="layers.buildings">Edificios (12.130)</span>
            </label>
            <label class="layer-item">
              <input type="checkbox" id="toggle-roads" checked />
              <span data-i18n="layers.roads">Calles y Avenidas</span>
            </label>
            <label class="layer-item">
              <input type="checkbox" id="toggle-trees" checked />
              <span data-i18n="layers.trees">Palmeras y Vegetación</span>
            </label>
            <label class="layer-item">
              <input type="checkbox" id="toggle-landmarks" checked />
              <span data-i18n="layers.landmarks">Monumentos e Iconos</span>
            </label>
            <label class="layer-item">
              <input type="checkbox" id="toggle-people" checked />
              <span data-i18n="layers.people">Personas en la calle</span>
            </label>
            <label class="layer-item">
              <input type="checkbox" id="toggle-hospitals" checked />
              <span data-i18n="layers.hospitals">Hospitales y Salud</span>
            </label>
            <label class="layer-item">
              <input type="checkbox" id="toggle-metro" checked />
              <span data-i18n="layers.metro">Metro de Málaga</span>
            </label>
            <label class="layer-item">
              <input type="checkbox" id="toggle-taxi" checked />
              <span data-i18n="layers.taxi">Paradas de Taxi</span>
            </label>
            <label class="layer-item">
              <input type="checkbox" id="toggle-bus" checked />
              <span data-i18n="layers.bus">Paradas de Bus EMT</span>
            </label>
            <label class="layer-item">
              <input type="checkbox" id="toggle-emtLive" checked />
              <span data-i18n="layers.emtLive">EMT en directo</span>
            </label>
          </div>

          <div class="live-status" id="weather-chip" data-i18n-title="wx.title"></div>
          <div class="live-status" id="live-status"></div>
          <div class="live-status" id="live-ships"></div>

          <div class="coord-readout" id="coord-readout">—</div>

          <div class="stats-badge" id="render-stats">
            WebGL • 60 FPS • Málaga, España
          </div>
        </footer>

        <!-- POI pins (projected to screen each frame) -->
        <div class="poi-pins" id="poi-pins"></div>

        <!-- Minimap + compass -->
        <div class="map-widgets">
          <canvas id="minimap" width="180" height="180"></canvas>
          <div class="compass" id="compass">
            <div class="compass-rose" id="compass-rose">
              <span class="compass-n">N</span>
              <span class="compass-e">E</span>
              <span class="compass-s">S</span>
              <span class="compass-o">O</span>
              <div class="compass-arrow"></div>
            </div>
          </div>
        </div>

        <!-- Selected building info card -->
        <div class="info-card hidden" id="building-info-card"></div>

        <!-- Guided tour narration card -->
        <div class="guide-card hidden" id="guide-card">
          <div class="guide-progress" id="guide-progress"></div>
          <div class="guide-title" id="guide-title"></div>
          <div class="guide-subtitle" id="guide-subtitle"></div>
          <div class="guide-desc" id="guide-desc"></div>
          <div class="guide-actions">
            <button class="guide-btn" id="guide-prev" data-i18n="guide.prev">← Anterior</button>
            <button class="guide-btn" id="guide-next" data-i18n="guide.next">Siguiente →</button>
            <button class="guide-btn" id="guide-close" data-i18n="guide.close">Salir</button>
          </div>
        </div>

        <!-- Mobile ☰ menu: mode buttons + layer toggles are relocated here on phones -->
        <div class="mobile-menu" id="mobile-menu">
          <div class="menu-section-title" data-i18n="menu.modes">Modos de vista</div>
          <div id="menu-actions-slot"></div>
          <div class="menu-section-title" data-i18n="menu.layers">Capas</div>
          <div id="menu-layers-slot"></div>
          <div class="menu-section-title" data-i18n="sidebar.services">Servicios y Transporte</div>
          <div class="tour-chips" id="menu-services">
            <button class="tour-chip" data-service="hospitals" data-i18n="service.hospitals">Hospitales</button>
            <button class="tour-chip" data-service="metro" data-i18n="service.metro">Metro</button>
            <button class="tour-chip" data-service="taxi" data-i18n="service.taxi">Taxi</button>
            <button class="tour-chip" data-service="bus" data-i18n="service.bus">Bus EMT</button>
          </div>
          <div class="menu-section-title" data-i18n="menu.widgets">Widgets</div>
          <label class="layer-item">
            <input type="checkbox" id="toggle-map" checked />
            <span data-i18n="menu.map">Mapa y brújula</span>
          </label>
        </div>
      </div>

      <!-- Floating Toggle for Sidebar -->
      <button class="sidebar-toggle-btn" id="btn-toggle-sidebar" title="Mostrar/Ocultar panel" data-i18n-title="sidebar.toggle">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
      </button>

      <!-- Cinematic letterbox overlay -->
      <div class="cinematic-bars" id="cinematic-bars">
        <div class="cine-bar cine-bar-top"></div>
        <div class="cine-bar cine-bar-bottom"></div>
        <div class="cine-hint" data-i18n="cine.hint">Modo Cine · P o Esc para salir</div>
      </div>

      <!-- Gaviota fly mode hint -->
      <div class="gull-hint" id="gull-hint" data-i18n="gull.hint">Gaviota · W/S o ↑/↓: subir/bajar · A/D o ←/→: girar · Shift: acelerar · Espacio: aletear · Ratón: dirigir · G o Esc: salir</div>
      <div class="walk-hint" id="walk-hint" data-i18n="walk.hint">Paseo · W/S o ↑/↓: avanzar/retroceder · A/D o ←/→: girar · Shift: correr · Ratón: dirigir · C o Esc: salir</div>
      <div class="moto-hint" id="moto-hint" data-i18n="moto.hint">Moto · W/↑: acelerar · S/↓: frenar · A/D o ←/→: girar · Shift: sport · Espacio: freno fuerte · Ratón: dirigir · M o Esc: salir</div>
      <div class="moto-speed" id="moto-speed"><b id="moto-speed-num">0</b><small>km/h</small></div>

      <!-- Ride-along pill (live bus / vessel first-person view) -->
      <div class="ride-hud hidden" id="ride-hud">
        <span class="ride-label"></span>
        <span class="ride-tip" data-i18n="ride.tip">Arrastra para mirar · Esc para bajar</span>
        <button class="ride-exit" id="ride-exit" data-i18n="ride.exit">Bajar</button>
      </div>

      <!-- Live EMT map overlay -->
      <div class="live-overlay hidden" id="live-overlay">
        <div class="live-map-card">
          <div class="live-map-head">
            <div><strong data-i18n="live.title">EMT en directo</strong> · <span id="live-map-count"></span><span class="live-map-age" id="live-map-age"></span></div>
            <button class="live-map-close" id="live-map-close">✕ <span class="live-map-close-label" data-i18n="live.close">Cerrar</span></button>
          </div>
          <div class="live-map-filters">
            <select id="live-filter-line"><option value="" data-i18n="live.allLines">Todas las líneas</option></select>
            <select id="live-filter-dir" disabled><option value="" data-i18n="live.bothDirs">Ambas direcciones</option></select>
          </div>
          <div class="live-map-body">
            <div class="live-bus-list" id="live-bus-list"></div>
            <div class="live-map-wrap"><canvas id="live-map-canvas"></canvas></div>
          </div>
        </div>
      </div>

      <!-- Live AIS vessel map overlay (chart-style, auto-fit) -->
      <div class="live-overlay hidden" id="ship-overlay">
        <div class="live-map-card">
          <div class="live-map-head">
            <div><strong data-i18n="ships.title">Barcos AIS</strong> · <span id="ship-map-count"></span></div>
            <button class="live-map-close" id="ship-map-close">✕ <span class="live-map-close-label" data-i18n="live.close">Cerrar</span></button>
          </div>
          <div class="live-map-body">
            <div class="live-bus-list" id="ship-list"></div>
            <div class="live-map-wrap"><canvas id="ship-map-canvas"></canvas></div>
          </div>
          <div class="ship-detail hidden" id="ship-detail"></div>
        </div>
      </div>

      <!-- 3D vessel HUD card (click a ship in the scene) -->
      <div class="ship-hud hidden" id="ship-hud"></div>

      <!-- Live bus HUD card (select a bus in the EMT live map) -->
      <div class="ship-hud bus-hud hidden" id="bus-hud"></div>

      <!-- Service/stop HUD card (click a stop, station, rank or beacon in 3D) -->
      <div class="ship-hud bus-hud hidden" id="service-hud"></div>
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

    // Cinematic mode toggle
    const cinematicBtn = this.container.querySelector('#btn-cinematic');
    cinematicBtn.addEventListener('click', () => {
      const active = !cinematicBtn.classList.contains('active');
      if (this.callbacks.onToggleCinematic) this.callbacks.onToggleCinematic(active);
    });

    // Gaviota fly mode toggle
    const gullBtn = this.container.querySelector('#btn-gull');
    if (gullBtn) {
      gullBtn.addEventListener('click', () => {
        const active = !gullBtn.classList.contains('active');
        if (this.callbacks.onToggleGull) this.callbacks.onToggleGull(active);
      });
    }

    // Paseo walk mode toggle
    const walkBtn = this.container.querySelector('#btn-walk');
    if (walkBtn) {
      walkBtn.addEventListener('click', () => {
        const active = !walkBtn.classList.contains('active');
        if (this.callbacks.onToggleWalk) this.callbacks.onToggleWalk(active);
      });
    }

    // Moto ride mode toggle
    const motoBtn = this.container.querySelector('#btn-moto');
    if (motoBtn) {
      motoBtn.addEventListener('click', () => {
        const active = !motoBtn.classList.contains('active');
        if (this.callbacks.onToggleMoto) this.callbacks.onToggleMoto(active);
      });
    }

    // Guided tour
    const guidedBtn = this.container.querySelector('#btn-guided-tour');
    if (guidedBtn) {
      guidedBtn.addEventListener('click', () => {
        if (this.callbacks.onStartGuidedTour) this.callbacks.onStartGuidedTour();
        this.closeSidebarOnMobile();
      });
    }
    const guidePrev = this.container.querySelector('#guide-prev');
    const guideNext = this.container.querySelector('#guide-next');
    const guideClose = this.container.querySelector('#guide-close');
    if (guidePrev) guidePrev.addEventListener('click', () => { if (this.callbacks.onGuidePrev) this.callbacks.onGuidePrev(); });
    if (guideNext) guideNext.addEventListener('click', () => { if (this.callbacks.onGuideNext) this.callbacks.onGuideNext(); });
    if (guideClose) guideClose.addEventListener('click', () => { if (this.callbacks.onGuideClose) this.callbacks.onGuideClose(); });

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
        this.closeSidebarOnMobile();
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

    for (const name of ['hospitals', 'metro', 'taxi', 'bus', 'people', 'emtLive']) {
      const el = this.container.querySelector(`#toggle-${name}`);
      if (el) el.addEventListener('change', (e) => {
        if (this.callbacks.onToggleLayer) this.callbacks.onToggleLayer(name, e.target.checked);
      });
    }

    // Weather chip: click cycles live → forced conditions
    const weatherChip = this.container.querySelector('#weather-chip');
    if (weatherChip) weatherChip.addEventListener('click', () => {
      if (this.callbacks.onWeatherCycle) this.callbacks.onWeatherCycle();
    });

    // Live map overlay: click the LIVE status to open; backdrop/✕/Esc closes
    const liveStatus = this.container.querySelector('#live-status');
    const liveOverlay = this.container.querySelector('#live-overlay');
    if (liveStatus) liveStatus.addEventListener('click', () => this.toggleLiveMap(true));
    liveOverlay.addEventListener('click', (e) => { if (e.target === liveOverlay) this.toggleLiveMap(false); });
    this.container.querySelector('#live-map-close').addEventListener('click', () => this.toggleLiveMap(false));
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !liveOverlay.classList.contains('hidden')) this.toggleLiveMap(false);
    });
    const liveCanvas = this.container.querySelector('#live-map-canvas');
    liveCanvas.addEventListener('click', (e) => this.liveMapPick(e));
    const lineSel = this.container.querySelector('#live-filter-line');
    const dirSel = this.container.querySelector('#live-filter-dir');
    lineSel.addEventListener('change', () => {
      this._liveFilter.line = lineSel.value;
      this._liveFilter.dir = '';
      this.fillDirOptions();
      this._liveBusSig = '';
      this.renderLiveMap();
    });
    dirSel.addEventListener('change', () => {
      this._liveFilter.dir = dirSel.value;
      this._liveBusSig = '';
      this.renderLiveMap();
    });
    liveCanvas.addEventListener('mousemove', (e) => {
      const b = this.liveBusAt(e);
      const id = b ? b.id : null;
      if (id !== this._liveHover) { this._liveHover = id; this.drawLiveDots(); }
    });

    // Vessel overlay: click the vessels status to open; backdrop/✕/Esc closes
    const liveShips = this.container.querySelector('#live-ships');
    const shipOverlay = this.container.querySelector('#ship-overlay');
    if (liveShips) liveShips.addEventListener('click', () => this.toggleShipMap(true));
    shipOverlay.addEventListener('click', (e) => { if (e.target === shipOverlay) this.toggleShipMap(false); });
    this.container.querySelector('#ship-map-close').addEventListener('click', () => this.toggleShipMap(false));
    this.container.querySelector('#ride-exit').addEventListener('click', () => {
      if (this.callbacks.onEndRide) this.callbacks.onEndRide();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !shipOverlay.classList.contains('hidden')) this.toggleShipMap(false);
      else if (e.key === 'Escape') this.hideShipHud();
    });
    const shipCanvas = this.container.querySelector('#ship-map-canvas');
    shipCanvas.addEventListener('click', (e) => { if (!this._shipDragged) this.shipMapPick(e); });
    shipCanvas.addEventListener('dblclick', () => { this._shipView = null; this.renderShipMap(); });
    shipCanvas.addEventListener('mousemove', (e) => {
      const s = this.shipAt(e);
      const id = s ? s.id : null;
      if (id !== this._shipHover) { this._shipHover = id; this.renderShipMap(); }
    });
    // wheel zoom toward cursor + drag pan (auto-fit resumes on dblclick)
    shipCanvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const b = this._shipBounds;
      if (!b) return;
      const rect = shipCanvas.getBoundingClientRect();
      const k = e.deltaY > 0 ? 1.22 : 0.82;
      const sx = b.xMax - b.xMin, sz = b.zMax - b.zMin;
      const wx = b.xMin + (e.clientX - rect.left) / rect.width * sx;
      const wz = b.zMin + (e.clientY - rect.top) / rect.height * sz;
      const cx = (b.xMin + b.xMax) / 2, cz = (b.zMin + b.zMax) / 2;
      const nx = cx + (wx - cx) * (1 - k), nz = cz + (wz - cz) * (1 - k);
      const minSpan = 900, maxSpan = 80000;
      const nsx = Math.min(maxSpan, Math.max(minSpan, sx * k));
      const nsz = nsx * rect.height / Math.max(1, rect.width);
      this._shipView = { xMin: nx - nsx / 2, xMax: nx + nsx / 2, zMin: nz - nsz / 2, zMax: nz + nsz / 2 };
      this.renderShipMap();
    }, { passive: false });
    let shipDrag = null;
    shipCanvas.addEventListener('pointerdown', (e) => {
      if (!this._shipBounds) return;
      shipDrag = { x: e.clientX, y: e.clientY, b: this._shipBounds, moved: false };
      shipCanvas.setPointerCapture(e.pointerId);
    });
    shipCanvas.addEventListener('pointermove', (e) => {
      if (!shipDrag) return;
      const rect = shipCanvas.getBoundingClientRect();
      const sx = shipDrag.b.xMax - shipDrag.b.xMin, sz = shipDrag.b.zMax - shipDrag.b.zMin;
      const dx = e.clientX - shipDrag.x, dy = e.clientY - shipDrag.y;
      if (Math.hypot(dx, dy) > 4) shipDrag.moved = true;
      if (!shipDrag.moved) return;
      const ox = dx / rect.width * sx, oz = dy / rect.height * sz;
      this._shipView = {
        xMin: shipDrag.b.xMin - ox, xMax: shipDrag.b.xMax - ox,
        zMin: shipDrag.b.zMin - oz, zMax: shipDrag.b.zMax - oz
      };
      this.renderShipMap();
    });
    shipCanvas.addEventListener('pointerup', () => {
      this._shipDragged = shipDrag?.moved || false;
      shipDrag = null;
      setTimeout(() => { this._shipDragged = false; }, 0);
    });

    // Service layer picker: selecting a chip lists that layer's locations
    // in the POI list (searchable, click-to-fly). Chips exist both in the
    // sidebar and inside the mobile ☰ menu.
    const serviceChips = this.container.querySelectorAll('#service-chips .tour-chip, #menu-services .tour-chip');
    serviceChips.forEach(chip => {
      chip.addEventListener('click', () => {
        const key = chip.getAttribute('data-service');
        if (this.activeService === key) {
          this.activeService = null;
          serviceChips.forEach(c => c.classList.remove('active'));
          this.renderPOIList();
        } else {
          this.selectService(key);
        }
        if (this.callbacks.onServiceLayerChange) this.callbacks.onServiceLayerChange(this.activeService);
      });
    });

    // ☰ menu (mobile): toggle, close on action pick / outside tap / Esc
    const menuBtn = this.container.querySelector('#btn-menu');
    const menu = this.container.querySelector('#mobile-menu');
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.setMenuOpen(!this.menuOpen);
    });
    menu.addEventListener('click', (e) => {
      if (e.target.closest('.malaga-btn')) this.setMenuOpen(false);
    });
    window.addEventListener('pointerdown', (e) => {
      if (this.menuOpen && !menu.contains(e.target) && !menuBtn.contains(e.target)) this.setMenuOpen(false);
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.menuOpen) this.setMenuOpen(false);
    });

    // Minimap/compass visibility (menu option; hidden by default on phones)
    const mapToggle = this.container.querySelector('#toggle-map');
    mapToggle.addEventListener('change', (e) => {
      this.mapPref = e.target.checked;
      this.applyMapVisibility();
    });

    // Language switcher — options come from the catalog's LANGS list, so a
    // new language just needs a MESSAGES entry + a LANGS item in i18n.js
    const langSel = this.container.querySelector('#lang-select');
    for (const l of LANGS) {
      const opt = document.createElement('option');
      opt.value = l.code;
      opt.textContent = l.label;
      langSel.appendChild(opt);
    }
    langSel.value = getLang();
    langSel.addEventListener('change', () => setLang(langSel.value));
    onLangChange(() => {
      langSel.value = getLang();
      applyI18n(this.container);
      // Force the live overlay's cached DOM fragments to rebuild translated
      this._liveBusSig = '';
      this._liveLineSig = '';
      this.renderPOIList();
      if (this.isLiveMapOpen()) this.renderLiveMap();
    });
    // Stamp the initial render (initI18n already ran before this UI existed)
    applyI18n(this.container);

    this.mq.addEventListener('change', () => this.applyLayoutMode());
    this.applyLayoutMode();
  }

  setMenuOpen(open) {
    this.menuOpen = open;
    const menu = this.container.querySelector('#mobile-menu');
    const btn = this.container.querySelector('#btn-menu');
    if (menu) menu.classList.toggle('open', open);
    if (btn) btn.classList.toggle('active', open);
  }

  /**
   * Relocate topbar actions + layer toggles into the ☰ menu on phones
   * (and back on desktop). DOM moves keep the existing listeners intact.
   */
  applyLayoutMode() {
    const mobile = this.mq.matches;
    const actions = this.container.querySelector('#topbar-actions');
    const layers = this.container.querySelector('#layer-toggles');
    const sidebar = this.container.querySelector('#malaga-sidebar');
    if (mobile) {
      this.container.querySelector('#menu-actions-slot').appendChild(actions);
      this.container.querySelector('#menu-layers-slot').appendChild(layers);
    } else {
      this.setMenuOpen(false);
      this.container.querySelector('.malaga-topbar-right').prepend(actions);
      this.container.querySelector('.malaga-bottombar').prepend(layers);
    }
    this.isSidebarOpen = !mobile;
    if (sidebar) sidebar.classList.toggle('collapsed', !this.isSidebarOpen);
    this.applyMapVisibility();
  }

  applyMapVisibility() {
    const widgets = this.container.querySelector('.map-widgets');
    const visible = this.mapPref !== null ? this.mapPref : !this.mq.matches;
    if (widgets) widgets.style.display = visible ? '' : 'none';
    const cb = this.container.querySelector('#toggle-map');
    if (cb) cb.checked = visible;
  }

  /** Collapse the sidebar after picking a destination on phones. */
  closeSidebarOnMobile() {
    if (!this.mq.matches) return;
    this.isSidebarOpen = false;
    const sidebar = this.container.querySelector('#malaga-sidebar');
    if (sidebar) sidebar.classList.add('collapsed');
  }

  /**
   * Select a service layer as if its chip was tapped: mark the chip, fill the
   * POI list, and on phones slide the sidebar drawer in so the list shows.
   */
  selectService(key) {
    this.activeService = key;
    this.container.querySelectorAll('#service-chips .tour-chip, #menu-services .tour-chip')
      .forEach(c => c.classList.toggle('active', c.getAttribute('data-service') === key));
    this.renderPOIList();
    if (this.mq.matches) {
      this.setMenuOpen(false);
      this.isSidebarOpen = true;
      this.container.querySelector('#malaga-sidebar')?.classList.remove('collapsed');
    }
  }

  /**
   * Populate POI list with Málaga landmarks
   */
  setLandmarks(landmarks, onSelectPOI) {
    this.landmarks = landmarks;
    this.onSelectPOI = onSelectPOI;
    this.renderPOIList();
  }

  /**
   * Store the services/transport datasets (hospitals, metro, taxi, bus).
   * Each item is { name, coordinates: [lon, lat], ... }.
   */
  setServices(services) {
    // Store raw items — badge/address strings are resolved at render time via
    // t() so they follow the active language
    this.services = {
      hospitals: services?.hospitals || [],
      metro: services?.metroStations || [],
      taxi: services?.taxiStops || [],
      bus: services?.busStops || []
    };
  }

  serviceBadge(key, s) {
    if (key === 'hospitals') return t(s.kind === 'hospital' ? 'badge.hospital' : 'badge.health');
    return t(`badge.${key === 'bus' ? 'bus' : key}`);
  }

  serviceAddress(key, s) {
    if (key === 'metro') return t(s.underground ? 'badge.underground' : 'badge.surface');
    if (key === 'bus') {
      return (s.lines && s.lines.length ? t('poi.lines', { lines: s.lines.join(', ') }) : '') +
        (s.address ? ` · ${s.address}` : '');
    }
    return s.address || '';
  }

  renderPOIList() {
    const listEl = this.container.querySelector('#poi-list');
    if (!listEl) return;

    // Service layer mode: list the active service's locations
    if (this.activeService && this.services?.[this.activeService]) {
      const items = this.services[this.activeService];
      const q = this.currentFilter;
      const filtered = items.filter(s => {
        if (!q) return true;
        return (
          (s.name || '').toLowerCase().includes(q) ||
          (s.address || '').toLowerCase().includes(q) ||
          (s.badge || '').toLowerCase().includes(q)
        );
      });
      listEl.innerHTML = filtered.map((s) => `
        <div class="poi-card" data-coords="${s.coordinates[0]},${s.coordinates[1]}">
          <div class="poi-card-title">
            <span>${s.name || t('poi.unnamed')}</span>
            <span class="poi-card-badge">${this.serviceBadge(this.activeService, s)}</span>
          </div>
          <div class="poi-card-subtitle">${this.serviceAddress(this.activeService, s)}</div>
        </div>
      `).join('');
      listEl.querySelectorAll('.poi-card').forEach(card => {
        card.addEventListener('click', () => {
          const [lon, lat] = card.getAttribute('data-coords').split(',').map(Number);
          const item = items.find(s => s.coordinates[0] === lon && s.coordinates[1] === lat);
          if (item && this.callbacks.onSelectService) {
            this.callbacks.onSelectService(item, this.activeService);
            listEl.querySelectorAll('.poi-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            this.closeSidebarOnMobile();
          }
        });
      });
      return;
    }

    if (!this.landmarks) return;
    const filtered = this.landmarks.filter(l => {
      if (!this.currentFilter) return true;
      const q = this.currentFilter;
      return (
        l.name.toLowerCase().includes(q) ||
        lf(l, 'subtitle').toLowerCase().includes(q) ||
        lf(l, 'category').toLowerCase().includes(q) ||
        lf(l, 'description').toLowerCase().includes(q)
      );
    });

    listEl.innerHTML = filtered.map((l, idx) => `
      <div class="poi-card" data-poi-id="${l.id}" data-index="${idx}">
        <div class="poi-card-title">
          <span>${l.name}</span>
          <span class="poi-card-badge">${lf(l, 'category') || 'POI'}</span>
        </div>
        <div class="poi-card-subtitle">${lf(l, 'subtitle')}</div>
        <div class="poi-card-desc">${lf(l, 'description')}</div>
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
          this.closeSidebarOnMobile();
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

  /**
   * Toggle Gaviota fly mode hint / button state
   */
  setGullMode(on) {
    const root = this.container.querySelector('.ui-root');
    if (root) root.classList.toggle('gull', on);
    const btn = this.container.querySelector('#btn-gull');
    if (btn) btn.classList.toggle('active', on);
  }

  /**
   * Toggle Paseo walk mode hint / button state
   */
  setWalkMode(on) {
    const root = this.container.querySelector('.ui-root');
    if (root) root.classList.toggle('walk', on);
    const btn = this.container.querySelector('#btn-walk');
    if (btn) btn.classList.toggle('active', on);
  }

  /**
   * Toggle Moto ride mode hint / button state
   */
  setMotoMode(on) {
    const root = this.container.querySelector('.ui-root');
    if (root) root.classList.toggle('moto', on);
    const btn = this.container.querySelector('#btn-moto');
    if (btn) btn.classList.toggle('active', on);
    if (!on) this.setMotoSpeed(0);
  }

  /**
   * Live scooter speedometer (writes only when the rounded value changes)
   */
  setMotoSpeed(kmh) {
    const v = Math.round(kmh);
    if (v === this._motoKmh) return;
    this._motoKmh = v;
    const el = this.container.querySelector('#moto-speed-num');
    if (el) el.textContent = v;
  }

  /**
   * Ride-along pill while aboard a live bus or vessel
   */
  setRideMode(on, label) {
    const root = this.container.querySelector('.ui-root');
    if (root) root.classList.toggle('ride', on);
    const el = this.container.querySelector('#ride-hud');
    if (!el) return;
    if (on) {
      el.querySelector('.ride-label').textContent = label || '';
      el.classList.remove('hidden');
    } else {
      el.classList.add('hidden');
    }
  }

  /**
   * Show the floating info card for a selected building
   */
  showBuildingInfo(info) {
    const card = this.container.querySelector('#building-info-card');
    if (!card) return;
    const roof = info.roof
      ? `<span class="info-swatch" style="background: rgb(${info.roof[0]}, ${info.roof[1]}, ${info.roof[2]})"></span>rgb(${info.roof[0]}, ${info.roof[1]}, ${info.roof[2]})`
      : '—';
    card.innerHTML = `
      <button class="info-close" id="info-close" title="${t('info.close')}">✕</button>
      <h3>${info.title}</h3>
      <div class="info-sub">${info.subtitle}</div>
      <div class="info-row"><span>${t('info.height')}</span><span>${info.height.toFixed(1)} m</span></div>
      <div class="info-row"><span>${t('info.area')}</span><span>${t('info.areaFmt', { area: Math.round(info.area), n: info.vertices })}</span></div>
      <div class="info-row"><span>${t('info.use')}</span><span>${info.usoLabel}</span></div>
      <div class="info-row"><span>${t('info.roof')}</span><span>${roof}</span></div>
      <div class="info-row"><span>${t('info.coords')}</span><span>${info.lat.toFixed(5)}°, ${info.lon.toFixed(5)}°</span></div>
    `;
    card.classList.remove('hidden');
    const closeBtn = card.querySelector('#info-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this.hideBuildingInfo();
        if (this.callbacks.onClearSelection) this.callbacks.onClearSelection();
      });
    }
  }

  hideBuildingInfo() {
    const card = this.container.querySelector('#building-info-card');
    if (card) card.classList.add('hidden');
  }

  /**
   * Create floating pins for the landmarks (positions updated each frame)
   */
  initPins(landmarks, onSelect) {
    const container = this.container.querySelector('#poi-pins');
    if (!container) return;
    container.innerHTML = '';
    this.pins = landmarks.map((lm) => {
      const el = document.createElement('button');
      el.className = 'poi-pin';
      el.innerHTML = `<span class="poi-pin-dot"></span><span class="poi-pin-label">${lm.name || lf(lm, 'subtitle') || lm.id}</span>`;
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        if (onSelect) onSelect(lm);
      });
      container.appendChild(el);
      return { el, landmark: lm };
    });
  }

  /**
   * Guided tour narration card
   */
  showGuide(landmark, index, total) {
    const card = this.container.querySelector('#guide-card');
    if (!card) return;
    const prog = card.querySelector('#guide-progress');
    const title = card.querySelector('#guide-title');
    const sub = card.querySelector('#guide-subtitle');
    const desc = card.querySelector('#guide-desc');
    if (prog) prog.textContent = t('guide.progress', { i: index + 1, n: total });
    if (title) title.textContent = landmark.name || landmark.id;
    if (sub) sub.textContent = [lf(landmark, 'category'), lf(landmark, 'subtitle')].filter(Boolean).join(' · ');
    if (desc) desc.textContent = lf(landmark, 'description');
    card.classList.remove('hidden');
  }

  hideGuide() {
    const card = this.container.querySelector('#guide-card');
    if (card) card.classList.add('hidden');
  }

  updateStats(text) {
    const statsEl = this.container.querySelector('#render-stats');
    if (statsEl) statsEl.textContent = text;
  }

  updateLive(text) {
    const el = this.container.querySelector('#live-status');
    if (el) el.textContent = text;
  }

  updateWeather(text) {
    const el = this.container.querySelector('#weather-chip');
    if (el) el.textContent = text;
  }

  /* ---------- Live EMT map overlay ---------- */

  toggleLiveMap(open) {
    const overlay = this.container.querySelector('#live-overlay');
    overlay.classList.toggle('hidden', !open);
    if (open) {
      this._liveHover = null;
      this._liveFilter = this._liveFilter || { line: '', dir: '' };
      this._liveBusSig = '';
      this._liveLineSig = '';
      this.renderLiveMap();
      this._liveTimer = setInterval(() => this.renderLiveMap(), 1500);
    } else {
      clearInterval(this._liveTimer);
      this._liveTimer = null;
    }
  }

  isLiveMapOpen() {
    return !this.container.querySelector('#live-overlay').classList.contains('hidden');
  }

  liveFrame() {
    return this.callbacks.getLiveFrame ? this.callbacks.getLiveFrame(this._liveFilter) : null;
  }

  fillDirOptions() {
    const dirSel = this.container.querySelector('#live-filter-dir');
    const f = this._liveFilter;
    const L = f?.line && this._liveLines?.[f.line];
    dirSel.innerHTML = `<option value="">${t('live.bothDirs')}</option>`;
    if (L) {
      if (L.s1) dirSel.innerHTML += `<option value="1">→ ${L.s1}</option>`;
      if (L.s2) dirSel.innerHTML += `<option value="2">→ ${L.s2}</option>`;
      dirSel.disabled = false;
      dirSel.value = f.dir || '';
    } else {
      dirSel.disabled = true;
    }
  }

  liveProject(x, z, w, h, bounds) {
    return [
      (x - bounds.xMin) / (bounds.xMax - bounds.xMin) * w,
      (z - bounds.zMin) / (bounds.zMax - bounds.zMin) * h
    ];
  }

  renderLiveMap() {
    if (!this.isLiveMapOpen()) return;
    const frame = this.liveFrame();
    if (!frame) return;
    const { bounds, age } = frame;
    this._liveLines = frame.lines;
    const f = this._liveFilter || { line: '', dir: '' };

    // Line selector — rebuilt only when the live line set changes
    const liveLines = [...new Set(frame.buses.map((b) => b.line))]
      .sort((a, b) => String(a).localeCompare(String(b), undefined, { numeric: true }));
    if (f.line && !liveLines.includes(f.line)) {
      f.line = ''; f.dir = ''; this.fillDirOptions();
      this.container.querySelector('#live-filter-line').value = '';
    }
    const lineSig = liveLines.join(',');
    if (lineSig !== this._liveLineSig) {
      this._liveLineSig = lineSig;
      const sel = this.container.querySelector('#live-filter-line');
      sel.innerHTML = `<option value="">${t('live.allLines')}</option>` +
        liveLines.map((l) => `<option value="${l}">${t('live.line', { line: l })}</option>`).join('');
      sel.value = f.line;
    }

    const buses = frame.buses.filter((b) =>
      (!f.line || b.line === f.line) && (!f.dir || String(b.dir) === String(f.dir)));

    // Header
    this.container.querySelector('#live-map-count').textContent =
      f.line || f.dir
        ? t('live.buses.of', { n: buses.length, total: frame.buses.length })
        : t('live.buses', { n: buses.length });
    this.container.querySelector('#live-map-age').textContent =
      age != null ? `· ${t('live.age', { age: age < 90 ? Math.max(1, Math.round(age)) + ' s' : Math.round(age / 60) + ' min' })}` : '';

    // List — rebuilt only when the fleet set changes (keeps scroll/hover)
    const sorted = [...buses].sort((a, b) => String(a.line).localeCompare(String(b.line), undefined, { numeric: true }) || String(a.id).localeCompare(String(b.id)));
    const sig = f.line + '|' + f.dir + '|' + sorted.map((b) => b.id + b.line).join(',');
    if (sig !== this._liveBusSig) {
      this._liveBusSig = sig;
      const list = this.container.querySelector('#live-bus-list');
      list.innerHTML = sorted.map((b) => {
        const dest = frame.lines?.[b.line]?.['s' + (b.dir || '')];
        const dirTxt = dest ? `→ ${dest}` : (b.dir ? t('live.dir', { dir: b.dir }) : '');
        return `<div class="live-bus-row" data-bus="${b.id}" title="${t('live.busTitle', { line: b.line, id: b.id })}"><span class="line-badge">${b.line}</span><span class="bus-dest">${dirTxt || t('live.line', { line: b.line })}</span></div>`;
      }).join('');
      list.querySelectorAll('.live-bus-row').forEach((row) => {
        row.addEventListener('click', () => {
          const bus = this.liveFrame().buses.find((b) => b.id === row.dataset.bus);
          if (bus && this.callbacks.onSelectLiveBus) this.callbacks.onSelectLiveBus(bus);
        });
      });
    }

    // Canvas
    const canvas = this.container.querySelector('#live-map-canvas');
    const wrap = canvas.parentElement;
    const w = wrap.clientWidth, h = wrap.clientHeight;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0a141c';
    ctx.fillRect(0, 0, w, h);
    if (frame.img && frame.img.width) {
      ctx.globalAlpha = 0.55;
      try { ctx.drawImage(frame.img, 0, 0, w, h); } catch { /* texture not drawable */ }
      ctx.globalAlpha = 1;
    }
    // Route trace + stops for the filtered line/direction
    if (frame.routes) {
      for (const r of frame.routes) {
        const col = r.dir === 1 ? 'rgba(56, 232, 255,' : 'rgba(255, 180, 60,';
        ctx.strokeStyle = col + '0.5)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        (r.geom?.length > 1 ? r.geom : r.stops).forEach((s, i) => {
          const [px, py] = this.liveProject(s.x, s.z, w, h, bounds);
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        });
        ctx.stroke();
        ctx.fillStyle = col + '0.85)';
        for (const s of r.stops) {
          const [px, py] = this.liveProject(s.x, s.z, w, h, bounds);
          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fill();
        }
        // terminus label at the last stop (smaller font on narrow maps)
        if (r.terminus) {
          const t = r.stops[r.stops.length - 1];
          const [px, py] = this.liveProject(t.x, t.z, w, h, bounds);
          ctx.font = `bold ${w < 480 ? 8.5 : 10}px system-ui, sans-serif`;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.strokeStyle = 'rgba(0,0,0,.8)';
          ctx.lineWidth = 3;
          ctx.strokeText(r.terminus, px + 5, py);
          ctx.fillStyle = '#fff';
          ctx.fillText(r.terminus, px + 5, py);
        }
      }
    }
    this._liveDots = new Map();
    for (const b of buses) {
      const [px, py] = this.liveProject(b.x, b.z, w, h, bounds);
      this._liveDots.set(b.id, { px, py, bus: b });
      const hovered = b.id === this._liveHover;
      const hue = (parseInt(b.line, 10) || 7) * 47 % 360;
      ctx.fillStyle = `hsl(${hue}, 72%, 58%)`;
      ctx.beginPath();
      ctx.arc(px, py, hovered ? 8 : 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = hovered ? '#38e8ff' : 'rgba(255,255,255,.85)';
      ctx.lineWidth = hovered ? 2 : 1;
      ctx.stroke();
      ctx.fillStyle = '#0b1d26';
      ctx.font = 'bold 8px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(b.line, px, py + 0.5);
    }
    // Highlight matching list row
    this.container.querySelectorAll('.live-bus-row').forEach((r) =>
      r.classList.toggle('hovered', r.dataset.bus === this._liveHover));
  }

  drawLiveDots() {
    // Hover changed: repaint the map (list is signature-gated, so it's stable)
    if (this.isLiveMapOpen()) this.renderLiveMap();
  }

  liveBusAt(e) {
    if (!this._liveDots) return null;
    const rect = e.target.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    let best = null, bestD = 14;
    for (const d of this._liveDots.values()) {
      const dist = Math.hypot(d.px - mx, d.py - my);
      if (dist < bestD) { bestD = dist; best = d.bus; }
    }
    return best;
  }

  liveMapPick(e) {
    const bus = this.liveBusAt(e);
    if (bus && this.callbacks.onSelectLiveBus) this.callbacks.onSelectLiveBus(bus);
  }

  updateShips(text) {
    const el = this.container.querySelector('#live-ships');
    if (el) el.textContent = text;
  }

  /* ---------- AIS vessel map overlay (chart-style, auto-fit bounds) ---------- */

  toggleShipMap(open) {
    const overlay = this.container.querySelector('#ship-overlay');
    overlay.classList.toggle('hidden', !open);
    if (open) {
      this._shipSel = null;
      this._shipHover = null;
      this._shipSig = '';
      this._shipView = null; // null = auto-fit; wheel/drag sets an explicit view
      this.renderShipMap();
      this._shipTimer = setInterval(() => this.renderShipMap(), 1500);
    } else {
      clearInterval(this._shipTimer);
      this._shipTimer = null;
    }
  }

  isShipMapOpen() {
    return !this.container.querySelector('#ship-overlay').classList.contains('hidden');
  }

  shipFrame() {
    return this.callbacks.getShipFrame ? this.callbacks.getShipFrame() : null;
  }

  shipTypeText(type) {
    const ty = +type;
    const k = ty >= 60 && ty <= 69 ? 'passenger'
      : ty >= 70 && ty <= 79 ? 'cargo'
      : ty >= 80 && ty <= 89 ? 'tanker'
      : ty === 30 ? 'fishing'
      : ty === 36 ? 'sailing'
      : ty === 37 ? 'pleasure'
      : ty === 31 || ty === 32 || ty === 52 ? 'tug'
      : ty === 35 ? 'military'
      : ty >= 40 && ty <= 49 ? 'hsc'
      : 'other';
    return t(`ship.t.${k}`);
  }

  shipStatusText(st) {
    if (st == null) return '—';
    const key = `ship.st.${st}`;
    const v = t(key);
    return v === key ? `#${st}` : v;
  }

  // Auto-fit map bounds to the live vessel set, preserving canvas aspect
  // (true north-up chart proportions).
  shipBounds(ships, w, h) {
    let xMin = Infinity, xMax = -Infinity, zMin = Infinity, zMax = -Infinity;
    for (const s of ships) {
      if (s.x < xMin) xMin = s.x; if (s.x > xMax) xMax = s.x;
      if (s.z < zMin) zMin = s.z; if (s.z > zMax) zMax = s.z;
    }
    if (!Number.isFinite(xMin)) { xMin = -2000; xMax = 2000; zMin = -500; zMax = 4500; }
    let sx = Math.max(2600, (xMax - xMin) * 1.22);
    let sz = Math.max(2600, (zMax - zMin) * 1.22);
    const cx = (xMin + xMax) / 2, cz = (zMin + zMax) / 2;
    const needZ = sx * h / Math.max(1, w);
    if (sz < needZ) sz = needZ; else sx = sz * w / Math.max(1, h);
    return { xMin: cx - sx / 2, xMax: cx + sx / 2, zMin: cz - sz / 2, zMax: cz + sz / 2 };
  }

  renderShipMap() {
    if (!this.isShipMapOpen()) return;
    const frame = this.shipFrame();
    if (!frame) return;
    const ships = frame.ships || [];
    this.container.querySelector('#ship-map-count').textContent = t('ships.count', { n: ships.length });

    // Vessel list — signature-gated like the bus list (sorted biggest first)
    const sorted = [...ships].sort((a, b) =>
      (b.len || 0) - (a.len || 0) || String(a.name || a.id).localeCompare(String(b.name || b.id)));
    const sig = sorted.map((s) => s.id).join(',');
    if (sig !== this._shipSig) {
      this._shipSig = sig;
      const list = this.container.querySelector('#ship-list');
      list.innerHTML = sorted.map((s) => {
        const sub = s.moving
          ? `${(s.sog || 0).toFixed(1)} kn`
          : (s.status != null ? this.shipStatusText(s.status) : this.shipTypeText(s.type));
        return `<div class="live-bus-row live-ship-row" data-ship="${esc(s.id)}"><span class="ship-dot ${s.cls}"></span><span class="ship-name">${esc(s.name || t('ships.unnamed', { id: s.id }))}</span><span class="ship-sub">${esc(sub)}</span></div>`;
      }).join('');
      list.querySelectorAll('.live-ship-row').forEach((row) => {
        row.addEventListener('click', () => {
          const ship = this.shipFrame()?.ships.find((s) => s.id === row.dataset.ship);
          if (ship) this.selectShip(ship);
        });
      });
    }

    // Canvas — dark chart + orthophoto where it exists + coastline
    const canvas = this.container.querySelector('#ship-map-canvas');
    const wrap = canvas.parentElement;
    const w = wrap.clientWidth, h = wrap.clientHeight;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0a141c';
    ctx.fillRect(0, 0, w, h);
    const bounds = this._shipView || this.shipBounds(ships, w, h);
    this._shipBounds = bounds;
    const proj = (x, z) => this.liveProject(x, z, w, h, bounds);
    if (frame.img && frame.img.width && frame.ortho) {
      const o = frame.ortho;
      const [ax, ay] = proj(o.xMin, o.zMin), [bx, by] = proj(o.xMax, o.zMax);
      ctx.globalAlpha = 0.6;
      try { ctx.drawImage(frame.img, ax, ay, bx - ax, by - ay); } catch { /* texture not drawable */ }
      ctx.globalAlpha = 1;
    }
    ctx.strokeStyle = 'rgba(125, 211, 235, 0.55)';
    ctx.lineWidth = 1.2;
    for (const line of frame.coast || []) {
      ctx.beginPath();
      line.forEach((p, i) => {
        const [px, py] = proj(p.x, p.z);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      });
      ctx.stroke();
    }

    // Vessel markers — swallowtail arrows rotated to heading/course
    this._shipDots = new Map();
    for (const s of ships) {
      const [px, py] = proj(s.x, s.z);
      const off = px < -30 || px > w + 30 || py < -30 || py > h + 30;
      this._shipDots.set(s.id, { px, py, ship: s, off });
      if (off) continue;
      const sel = s.id === this._shipSel, hov = s.id === this._shipHover;
      const r = Math.min(13, Math.max(5.5, 5 + (s.len || 0) / 70));
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(-(s.yaw || 0)); // world yaw → map rotation (north = up)
      ctx.fillStyle = s.cls === 'cruise-ship' ? '#ffd15c' : s.cls === 'cargo-ship' ? '#ff9a5c' : '#4dd6ff';
      ctx.beginPath();
      ctx.moveTo(r, 0);
      ctx.lineTo(-r * 0.72, -r * 0.62);
      ctx.lineTo(-r * 0.4, 0);
      ctx.lineTo(-r * 0.72, r * 0.62);
      ctx.closePath();
      ctx.fill();
      if (s.moving) { // wake tick trailing behind
        ctx.strokeStyle = 'rgba(255,255,255,.4)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-r * 0.8, 0);
        ctx.lineTo(-r * 0.8 - Math.min(26, 6 + (s.sog || 0) * 2), 0);
        ctx.stroke();
      }
      if (sel || hov) {
        ctx.strokeStyle = sel ? '#fff' : 'rgba(255,255,255,.75)';
        ctx.lineWidth = sel ? 1.6 : 1;
        ctx.stroke();
      }
      ctx.restore();
      if (sel || hov) {
        const nm = s.name || `MMSI ${s.id}`;
        ctx.font = `bold ${w < 480 ? 9 : 11}px system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.strokeStyle = 'rgba(0,0,0,.85)';
        ctx.lineWidth = 3;
        ctx.strokeText(nm, px, py - r - 4);
        ctx.fillStyle = '#fff';
        ctx.fillText(nm, px, py - r - 4);
      }
    }
    this.container.querySelectorAll('.live-ship-row').forEach((r) =>
      r.classList.toggle('hovered', r.dataset.ship === (this._shipHover || this._shipSel)));
    // keep the detail strip in sync with live data (position age, speed…)
    if (this._shipSel) {
      const s = ships.find((x) => x.id === this._shipSel);
      if (s) this.renderShipDetail(s);
      else { this._shipSel = null; this.renderShipDetail(null); }
    }
  }

  selectShip(s) {
    this._shipSel = s.id;
    this.renderShipMap();
  }

  renderShipDetail(s) {
    const el = this.container.querySelector('#ship-detail');
    if (!s) { el.classList.add('hidden'); el.innerHTML = ''; return; }
    const rows = [];
    const push = (k, v) => { if (v != null && v !== '') rows.push(`<div><span class="sd-k">${k}</span>${v}</div>`); };
    if (s.type != null) push(t('ships.f.type'), esc(this.shipTypeText(s.type)));
    push(t('ships.f.flag'), esc(s.flag));
    push(t('ships.f.mmsi'), esc(s.id));
    push(t('ships.f.imo'), s.imo != null ? esc(String(s.imo)) : null);
    push(t('ships.f.callsign'), esc(s.callsign));
    if (s.len || s.beam) push(t('ships.f.dims'), `${s.len ?? '?'} m × ${s.beam ?? '?'} m`);
    push(t('ships.f.draught'), s.draught != null ? `${s.draught} m` : null);
    push(t('ships.f.sog'), s.sog != null ? `${s.sog.toFixed(1)} kn` : null);
    push(t('ships.f.cog'), s.cog != null ? `${Math.round(s.cog)}°` : null);
    push(t('ships.f.hdg'), s.head != null ? `${Math.round(s.head)}°` : null);
    if (s.status != null) push(t('ships.f.status'), esc(this.shipStatusText(s.status)));
    if (s.dest) push(t('ships.f.dest'), esc(s.dest) + (s.eta ? ` · ETA ${esc(s.eta)}` : ''));
    if (s.age != null) push(t('ships.f.pos'), t('live.age', { age: s.age < 90 ? Math.max(1, Math.round(s.age)) + ' s' : Math.round(s.age / 60) + ' min' }));
    el.innerHTML =
      `<div class="sd-head"><strong>${esc(s.name || t('ships.unnamed', { id: s.id }))}</strong>` +
      `<span class="sd-flag">${s.flag ? esc(s.flag) : ''}</span>` +
      `<button class="ship-ride">${t('ride.board')}</button>` +
      `<button class="ship-go">${t('ships.go')} →</button></div>` + rows.join('');
    el.classList.remove('hidden');
    el.querySelector('.ship-go').addEventListener('click', () => {
      if (this.callbacks.onSelectLiveShip) this.callbacks.onSelectLiveShip(s);
    });
    el.querySelector('.ship-ride').addEventListener('click', () => {
      if (this.callbacks.onRideShip) this.callbacks.onRideShip(s);
    });
  }

  shipAt(e) {
    if (!this._shipDots) return null;
    const rect = e.target.getBoundingClientRect();
    const mx = e.clientX - rect.left, my = e.clientY - rect.top;
    let best = null, bestD = 16;
    for (const d of this._shipDots.values()) {
      if (d.off) continue;
      const dist = Math.hypot(d.px - mx, d.py - my);
      if (dist < bestD) { bestD = dist; best = d.ship; }
    }
    return best;
  }

  shipMapPick(e) {
    const s = this.shipAt(e);
    if (s) this.selectShip(s);
  }

  /* ---------- 3D vessel HUD card ---------- */

  showShipHud(s) {
    const el = this.container.querySelector('#ship-hud');
    if (!el || !s) return;
    const rows = [];
    const push = (k, v, span = false) => {
      if (v != null && v !== '') rows.push(`<div${span ? ' class="hud-span"' : ''}><span class="hud-k">${k}</span><span class="hud-v">${v}</span></div>`);
    };
    if (s.type != null) push(t('ships.f.type'), esc(this.shipTypeText(s.type)));
    push(t('ships.f.mmsi'), esc(s.id));
    push(t('ships.f.imo'), s.imo != null ? esc(String(s.imo)) : null);
    push(t('ships.f.callsign'), esc(s.callsign));
    if (s.len || s.beam) push(t('ships.f.dims'), `${s.len ?? '?'} m × ${s.beam ?? '?'} m`);
    push(t('ships.f.draught'), s.draught != null ? `${s.draught} m` : null);
    push(t('ships.f.sog'), s.sog != null ? `${s.sog.toFixed(1)} kn` : null);
    push(t('ships.f.cog'), s.cog != null ? `${Math.round(s.cog)}°` : null);
    push(t('ships.f.hdg'), s.head != null ? `${Math.round(s.head)}°` : null);
    if (s.status != null) push(t('ships.f.status'), esc(this.shipStatusText(s.status)));
    if (s.dest) push(t('ships.f.dest'), esc(s.dest) + (s.eta ? ` · ETA ${esc(s.eta)}` : ''), true);
    push(t('ships.f.pos'), s.age != null
      ? t('live.age', { age: s.age < 90 ? Math.max(1, Math.round(s.age)) + ' s' : Math.round(s.age / 60) + ' min' })
      : null);
    const clsLabel = s.cls === 'cruise-ship' ? this.shipTypeText(60)
      : s.cls === 'cargo-ship' ? this.shipTypeText(70)
      : null;
    el.innerHTML =
      `<div class="ship-hud-head"><span class="hud-dot"></span>` +
      `<strong>${esc(s.name || t('ships.unnamed', { id: s.id }))}</strong>` +
      `<span class="hud-flag">${esc([clsLabel, s.flag].filter(Boolean).join(' · '))}</span>` +
      `<button class="ship-ride">${t('ride.board')}</button>` +
      `<button class="ship-hud-close">✕</button></div>` +
      `<div class="ship-hud-grid">${rows.join('')}</div>`;
    el.classList.remove('hidden');
    el.querySelector('.ship-hud-close').addEventListener('click', () => this.hideShipHud());
    el.querySelector('.ship-ride').addEventListener('click', () => {
      if (this.callbacks.onRideShip) this.callbacks.onRideShip(s);
    });
  }

  hideShipHud() {
    const el = this.container.querySelector('#ship-hud');
    if (el) { el.classList.add('hidden'); el.innerHTML = ''; }
  }

  /* ---------- Live bus HUD card (after picking a bus in the EMT map) ---------- */

  showBusHud(b) {
    const el = this.container.querySelector('#bus-hud');
    if (!el || !b) return;
    el.innerHTML =
      `<div class="ship-hud-head"><span class="hud-dot"></span>` +
      `<strong>${t('live.line', { line: esc(String(b.line)) })}${b.dest ? ` <span class="hud-flag">→ ${esc(b.dest)}</span>` : ''}</strong>` +
      `<span class="hud-flag">Bus #${esc(String(b.id))}</span>` +
      `<button class="ship-ride">${t('ride.board')}</button>` +
      `<button class="ship-hud-close">✕</button></div>`;
    el.classList.remove('hidden');
    el.querySelector('.ship-hud-close').addEventListener('click', () => this.hideBusHud());
    el.querySelector('.ship-ride').addEventListener('click', () => {
      if (this.callbacks.onRideBus) this.callbacks.onRideBus(b);
    });
  }

  hideBusHud() {
    const el = this.container.querySelector('#bus-hud');
    if (el) { el.classList.add('hidden'); el.innerHTML = ''; }
  }

  /* ---------- Service HUD card (bus stops, metro, taxi ranks, hospitals) ---------- */

  showServiceHud(key, s) {
    const el = this.container.querySelector('#service-hud');
    if (!el || !s) return;
    el.dataset.key = key;
    const badge = this.serviceBadge(key, s);
    let rows = '';
    if (key === 'bus' && s.lines?.length) {
      rows += `<span class="hud-k">${t('hud.lines')}</span><span class="hud-v hud-span">` +
        s.lines.map((l) => `<span class="hud-flag">${esc(String(l))}</span>`).join(' ') + `</span>`;
    }
    const addr = key === 'bus' ? s.address : this.serviceAddress(key, s);
    if (addr) rows += `<span class="hud-v hud-span">${esc(addr)}</span>`;
    el.innerHTML =
      `<div class="ship-hud-head"><span class="hud-dot"></span>` +
      `<strong>${esc(s.name || t('poi.unnamed'))}</strong>` +
      `<span class="hud-flag">${esc(badge)}</span>` +
      `<button class="ship-hud-close">✕</button></div>` +
      (rows ? `<div class="ship-hud-grid">${rows}</div>` : '');
    el.classList.remove('hidden');
    el.querySelector('.ship-hud-close').addEventListener('click', () => this.hideServiceHud());
  }

  hideServiceHud(key) {
    const el = this.container.querySelector('#service-hud');
    if (!el || (key && el.dataset.key && el.dataset.key !== key)) return;
    el.classList.add('hidden');
    el.innerHTML = '';
    delete el.dataset.key;
  }
}
