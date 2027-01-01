<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Samutkarsh Digital — Class 10 SSC 2027</title>
  <link rel="manifest" href="./manifest.json" />
  <link rel="icon" href="./assets/samutkarsh_app_icon.png" />
  <meta name="theme-color" id="metaThemeColor" content="#151120" />

  <!-- Plus Jakarta Sans + JetBrains Mono -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

  <!-- KaTeX for Math & Science Formulas -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"></script>

  <!-- PDF.js for Watermarked Canvas E-Reader -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>

  <!-- Cashfree Checkout SDK v3 -->
  <script src="https://sdk.cashfree.com/js/v3/cashfree.js"></script>

  <style>
    :root {
      /* Shared Structural Tokens */
      --radius-lg: 18px;
      --radius-md: 12px;
      --radius-sm: 9px;
      --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
      --danger: #b83b3b;
      --danger-soft: rgba(184, 59, 59, 0.10);
      --success: #1f7a52;
      --success-soft: rgba(31, 122, 82, 0.10);
      --warn: #a96314;
      --warn-soft: rgba(169, 99, 20, 0.10);
      --busy-bg: #e5e8ef;
      --busy-text: #737d92;
      --busy-border: #d5dae5;
      --primary-ink: #ffffff;
      --shadow-sm: 0 1px 2px rgba(26, 20, 42, 0.05), 0 4px 12px -4px rgba(26, 20, 42, 0.06);
      --shadow-md: 0 12px 30px -12px rgba(26, 20, 42, 0.18), 0 2px 6px rgba(26, 20, 42, 0.06);

      /* Default Theme 1: Royal Plum (Purple) — Light */
      --bg: #f6f4fa;
      --bg-subtle: #ede9f5;
      --card: #ffffff;
      --card-elev: #ffffff;
      --input-bg: #f4f1f9;
      --text: #221b33;
      --text-soft: #433a5c;
      --muted: #655c7d;
      --border: #e3ddef;
      --border-strong: #cfc5e2;
      --primary: #593c94;
      --primary-hover: #472e7a;
      --primary-soft: rgba(89, 60, 148, 0.10);
      --badge-ink: #472e7a;
      --accent: #b84f73;
      --accent-hover: #a03e60;
      --accent-soft: rgba(184, 79, 115, 0.11);
      --header-bg: rgba(246, 244, 250, 0.88);
      --bottom-nav-bg: rgba(255, 255, 255, 0.94);
    }

    body.dark {
      --danger: #e37474;
      --danger-soft: rgba(227, 116, 116, 0.14);
      --success: #58be8d;
      --success-soft: rgba(88, 190, 141, 0.13);
      --warn: #e5a952;
      --warn-soft: rgba(229, 169, 82, 0.13);
      --busy-bg: #2b2638;
      --busy-text: #908aa1;
      --busy-border: #3a344a;
      --primary-ink: #f8f6fc;
      --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.28), 0 6px 18px -8px rgba(0, 0, 0, 0.42);
      --shadow-md: 0 16px 38px -14px rgba(0, 0, 0, 0.60);

      /* Default Theme 1: Royal Plum (Purple) — Dark */
      --bg: #151120;
      --bg-subtle: #1c162b;
      --card: #1f1930;
      --card-elev: #251e39;
      --input-bg: #181326;
      --text: #f0ecf5;
      --text-soft: #d7d1e2;
      --muted: #a49cb5;
      --border: #2f2744;
      --border-strong: #3f3559;
      --primary: #8662d1;
      --primary-hover: #7450bf;
      --primary-soft: rgba(134, 98, 209, 0.18);
      --badge-ink: #cbb8f5;
      --accent: #de7d9e;
      --accent-hover: #d16a8e;
      --accent-soft: rgba(222, 125, 158, 0.15);
      --header-bg: rgba(21, 17, 32, 0.88);
      --bottom-nav-bg: rgba(31, 25, 48, 0.94);
    }

    /* Theme 2: Royal Sapphire (Ocean Blue) */
    body[data-palette="sapphire"] {
      --bg: #f4f7fb;
      --bg-subtle: #e9eff7;
      --input-bg: #f1f5fa;
      --text: #152236;
      --text-soft: #364861;
      --muted: #586980;
      --border: #dde5f0;
      --border-strong: #c5d1e3;
      --primary: #1f4d8c;
      --primary-hover: #173d70;
      --primary-soft: rgba(31, 77, 140, 0.10);
      --badge-ink: #173d70;
      --accent: #1f8488;
      --accent-hover: #176c70;
      --accent-soft: rgba(31, 132, 136, 0.11);
      --header-bg: rgba(244, 247, 251, 0.88);
      --bottom-nav-bg: rgba(255, 255, 255, 0.94);
    }
    body.dark[data-palette="sapphire"] {
      --bg: #0f1522;
      --bg-subtle: #151e30;
      --card: #182135;
      --card-elev: #1e2942;
      --input-bg: #121a2b;
      --text: #ebf0f7;
      --text-soft: #cfd8e6;
      --muted: #96a4ba;
      --border: #25324c;
      --border-strong: #334363;
      --busy-bg: #232c40;
      --busy-text: #8592aa;
      --busy-border: #313d57;
      --primary: #4b7fd1;
      --primary-hover: #3d6fbe;
      --primary-soft: rgba(75, 127, 209, 0.18);
      --badge-ink: #adc9f5;
      --accent: #4db6b9;
      --accent-hover: #3ca2a5;
      --accent-soft: rgba(77, 182, 185, 0.15);
      --header-bg: rgba(15, 21, 34, 0.88);
      --bottom-nav-bg: rgba(24, 33, 53, 0.94);
    }

    /* Theme 3: Scholar Forest (Academic Green) */
    body[data-palette="forest"] {
      --bg: #f4f8f6;
      --bg-subtle: #e8f1ec;
      --input-bg: #f1f6f3;
      --text: #162620;
      --text-soft: #354a42;
      --muted: #566b63;
      --border: #dce7e1;
      --border-strong: #c3d5cb;
      --primary: #1f5c46;
      --primary-hover: #174937;
      --primary-soft: rgba(31, 92, 70, 0.10);
      --badge-ink: #174937;
      --accent: #b57a29;
      --accent-hover: #9b661f;
      --accent-soft: rgba(181, 122, 41, 0.11);
      --header-bg: rgba(244, 248, 246, 0.88);
      --bottom-nav-bg: rgba(255, 255, 255, 0.94);
    }
    body.dark[data-palette="forest"] {
      --bg: #101916;
      --bg-subtle: #15221e;
      --card: #182621;
      --card-elev: #1f302a;
      --input-bg: #121d19;
      --text: #ecf2ef;
      --text-soft: #cedad4;
      --muted: #93a89f;
      --border: #243831;
      --border-strong: #324b42;
      --busy-bg: #22302b;
      --busy-text: #839990;
      --busy-border: #30423b;
      --primary: #429976;
      --primary-hover: #358464;
      --primary-soft: rgba(66, 153, 118, 0.18);
      --badge-ink: #a2e0c5;
      --accent: #dfa553;
      --accent-hover: #ce9341;
      --accent-soft: rgba(223, 165, 83, 0.15);
      --header-bg: rgba(16, 25, 22, 0.88);
      --bottom-nav-bg: rgba(24, 38, 33, 0.94);
    }

    /* Theme 4: Indigo & Coral (Warm Editorial) */
    body[data-palette="indigo"] {
      --bg: #f6f7fb;
      --bg-subtle: #eef0f6;
      --input-bg: #f3f5fa;
      --text: #1a2033;
      --text-soft: #3d465c;
      --muted: #5d667b;
      --border: #e2e6f0;
      --border-strong: #cdd3e3;
      --primary: #27305a;
      --primary-hover: #1d2445;
      --primary-soft: rgba(39, 48, 90, 0.08);
      --badge-ink: #27305a;
      --accent: #d96b52;
      --accent-hover: #c55941;
      --accent-soft: rgba(217, 107, 82, 0.11);
      --header-bg: rgba(246, 247, 251, 0.88);
      --bottom-nav-bg: rgba(255, 255, 255, 0.94);
    }
    body.dark[data-palette="indigo"] {
      --bg: #111521;
      --bg-subtle: #161b2a;
      --card: #191f30;
      --card-elev: #1e2538;
      --input-bg: #141928;
      --text: #ece8e1;
      --text-soft: #d4d0c8;
      --muted: #9da3b5;
      --border: #273047;
      --border-strong: #35405d;
      --busy-bg: #262d3f;
      --busy-text: #858da3;
      --busy-border: #333b52;
      --primary: #5463cc;
      --primary-hover: #4654ba;
      --primary-soft: rgba(84, 99, 204, 0.16);
      --badge-ink: #b7c0f7;
      --accent: #e4836b;
      --accent-hover: #d87158;
      --accent-soft: rgba(228, 131, 107, 0.14);
      --header-bg: rgba(17, 21, 33, 0.86);
      --bottom-nav-bg: rgba(25, 31, 48, 0.94);
    }

    /* ---------------- THEME PALETTE PICKER POPOVER ---------------- */
    .palette-wrap { position: relative; }
    .palette-menu {
      position: absolute; top: calc(100% + 8px); right: 0; z-index: 120;
      width: 224px; background: var(--card-elev);
      border: 1px solid var(--border-strong); border-radius: 14px;
      padding: 8px; box-shadow: var(--shadow-md);
      animation: sdModalPop 0.18s var(--ease-out);
    }
    .palette-menu-title {
      font-size: 0.72rem; font-weight: 700; color: var(--muted);
      padding: 4px 8px 6px;
    }
    .palette-opt {
      width: 100%; display: flex; align-items: center; justify-content: space-between;
      gap: 10px; padding: 9px 10px; border-radius: 10px; border: 1px solid transparent;
      background: transparent; color: var(--text); cursor: pointer;
      font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.84rem; font-weight: 600;
      text-align: left;
      transition: background-color 0.14s var(--ease-out), border-color 0.14s var(--ease-out);
    }
    .palette-opt:hover { background: var(--bg-subtle); }
    .palette-opt.active {
      background: var(--busy-bg); border-color: var(--busy-border); color: var(--busy-text);
      cursor: default;
    }
    .palette-opt-left { display: flex; align-items: center; gap: 9px; min-width: 0; }
    .palette-swatch {
      width: 20px; height: 20px; border-radius: 50%; flex-shrink: 0;
      border: 1.5px solid rgba(128, 128, 128, 0.28);
    }
    .palette-dot-mini {
      position: absolute; bottom: 5px; right: 5px;
      width: 8px; height: 8px; border-radius: 50%;
      background: var(--primary); border: 1.5px solid var(--card);
    }

    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }

    html { scroll-behavior: smooth; }

    body {
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      color: var(--text);
      min-height: 100vh;
      min-height: 100dvh;
      transition: background-color 0.24s var(--ease-out), color 0.24s var(--ease-out);
      -webkit-font-smoothing: antialiased;
      text-rendering: optimizeLegibility;
      line-height: 1.5;
    }
    body.dark { letter-spacing: 0.006em; }

    h1, h2, h3, .brand {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-weight: 700;
      letter-spacing: -0.02em;
      text-wrap: balance;
      color: var(--text);
    }
    .mono, .badge, .q-header strong, #cwScore, #pdfPageInfo, #pdfZoomLabel, #globalLoaderTimer,
    .quota-chip-val, .plan-price, .report-stat-val, .pal-btn, #cwNavCounter, #compNavCounter {
      font-family: 'JetBrains Mono', monospace;
      font-variant-numeric: tabular-nums;
    }
    .hidden { display: none !important; }

    /* ---------------- KEYFRAMES ---------------- */
    @keyframes sdSpin { to { transform: rotate(360deg); } }
    @keyframes sdProgressSlide {
      0% { transform: translateX(-100%); }
      55% { transform: translateX(130%); }
      100% { transform: translateX(260%); }
    }
    @keyframes sdViewEnter {
      0% { opacity: 0; transform: translateY(10px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes sdRevealUp {
      0% { opacity: 0; transform: translateY(8px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes sdFadeIn {
      0% { opacity: 0; }
      100% { opacity: 1; }
    }
    @keyframes sdSheetUp {
      0% { opacity: 0; transform: translateY(28px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes sdModalPop {
      0% { opacity: 0; transform: scale(0.97) translateY(8px); }
      100% { opacity: 1; transform: scale(1) translateY(0); }
    }
    @keyframes sdShimmer {
      0% { background-position: -220% 0; }
      100% { background-position: 220% 0; }
    }
    @keyframes sdDotPulse {
      0%, 80%, 100% { opacity: 0.3; transform: scale(0.8); }
      40% { opacity: 1; transform: scale(1.12); }
    }

    .view-enter { animation: sdViewEnter 0.28s var(--ease-out) both; }
    .ai-reveal { animation: sdRevealUp 0.28s var(--ease-out) both; }
    .ai-section-reveal { opacity: 0; animation: sdRevealUp 0.34s var(--ease-out) forwards; }

    /* ---------------- SPLASH ---------------- */
    #splash {
      position: fixed; inset: 0; z-index: 9999;
      background: var(--bg);
      display: flex; align-items: center; justify-content: center;
      transition: opacity 0.25s var(--ease-out);
    }
    #splash img { width: 100%; height: 100%; max-width: 440px; object-fit: contain; }

    /* ---------------- GLOBAL PROGRESS BAR & LOADER ---------------- */
    #topProgressBar {
      position: fixed; top: 0; left: 0; right: 0; height: 3px; z-index: 10050;
      overflow: hidden; background: var(--primary-soft); pointer-events: none;
    }
    #topProgressBar .bar-fill {
      position: absolute; top: 0; left: 0; height: 100%; width: 42%; border-radius: 999px;
      background: linear-gradient(90deg, var(--primary), var(--accent));
      transform: translateX(-100%);
      animation: sdProgressSlide 1.2s var(--ease-out) infinite;
    }

    #globalLoader {
      position: fixed; inset: 0; z-index: 9500;
      background: rgba(10, 14, 24, 0.56);
      backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
      display: flex; align-items: center; justify-content: center; padding: 20px;
      animation: sdFadeIn 0.16s var(--ease-out);
    }
    .loader-card {
      width: 100%; max-width: 340px;
      background: var(--card-elev);
      border: 1px solid var(--border);
      border-radius: 20px; padding: 24px 22px;
      text-align: center; box-shadow: var(--shadow-md);
      animation: sdModalPop 0.22s var(--ease-out);
    }
    .loader-ring {
      width: 40px; height: 40px; margin: 0 auto 14px; border-radius: 50%;
      border: 3px solid var(--border);
      border-top-color: var(--primary);
      border-right-color: var(--accent);
      animation: sdSpin 0.8s linear infinite;
    }
    .loader-step-pill {
      display: inline-block; font-size: 0.72rem; font-weight: 600;
      color: var(--accent); margin-bottom: 6px; letter-spacing: 0.01em;
    }
    .loader-title { font-size: 1rem; font-weight: 700; color: var(--text); margin-bottom: 4px; }
    .loader-sub { font-size: 0.84rem; color: var(--muted); line-height: 1.45; margin-bottom: 14px; }
    .loader-track {
      position: relative; height: 5px; width: 100%; border-radius: 999px;
      background: var(--bg-subtle); overflow: hidden; margin-bottom: 10px;
    }
    .loader-track-fill {
      position: absolute; top: 0; left: 0; height: 100%; width: 12%; border-radius: 999px;
      background: linear-gradient(90deg, var(--primary), var(--accent));
      transition: width 0.3s var(--ease-out);
    }
    .loader-timer { font-size: 0.74rem; font-weight: 500; color: var(--muted); }

    /* ---------------- AI THINKING SHIMMER ---------------- */
    .ai-thinking-card { display: flex; flex-direction: column; gap: 9px; }
    .ai-thinking-head {
      display: flex; align-items: center; gap: 8px;
      font-size: 0.86rem; font-weight: 600; color: var(--text);
    }
    .ai-dots { display: inline-flex; gap: 4px; align-items: center; }
    .ai-dots span {
      width: 6px; height: 6px; border-radius: 50%;
      background: var(--primary); animation: sdDotPulse 1.15s infinite ease-in-out;
    }
    .ai-dots span:nth-child(2) { animation-delay: 0.16s; background: var(--accent); }
    .ai-dots span:nth-child(3) { animation-delay: 0.32s; }
    .ai-shimmer-line {
      height: 9px; border-radius: 999px;
      background: linear-gradient(90deg, var(--bg-subtle) 20%, var(--border-strong) 50%, var(--bg-subtle) 80%);
      background-size: 220% 100%;
      animation: sdShimmer 1.4s linear infinite;
    }
    .ai-prepared-tag {
      display: inline-block; font-size: 0.72rem; font-weight: 600;
      color: var(--accent); margin-left: 8px; vertical-align: middle;
    }

    /* ---------------- TOP BAR (PC 3-ZONE + COMPACT ANDROID BAR) ---------------- */
    header {
      position: sticky; top: 0; z-index: 60;
      height: 60px;
      background: var(--header-bg);
      backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
      border-bottom: 1px solid var(--border);
      padding: 0 24px;
      display: flex; align-items: center; justify-content: space-between; gap: 20px;
      transition: background-color 0.24s var(--ease-out), border-color 0.24s var(--ease-out);
    }
    .header-inner {
      width: 100%; max-width: 1200px; margin: 0 auto;
      display: flex; align-items: center; justify-content: space-between; gap: 24px;
    }
    .brand {
      display: flex; align-items: center; gap: 10px;
      font-weight: 700; font-size: 1.02rem; white-space: nowrap; flex-shrink: 0;
      cursor: pointer; color: var(--text);
    }
    .brand img {
      width: 30px; height: 30px; border-radius: 8px; border: 1px solid var(--border);
      object-fit: cover;
    }
    .desktop-nav {
      display: flex; align-items: center; gap: 26px;
    }
    .nav-link {
      position: relative; background: none; border: none; padding: 6px 2px;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 0.88rem; font-weight: 600; color: var(--muted);
      cursor: pointer; white-space: nowrap; flex-shrink: 0;
      transition: color 0.16s var(--ease-out);
    }
    .nav-link:hover { color: var(--text); }
    .nav-link.active { color: var(--text); }
    .nav-link.active::after {
      content: ''; position: absolute; left: 0; right: 0; bottom: -4px;
      height: 2px; border-radius: 999px; background: var(--accent);
    }
    .header-actions {
      display: flex; align-items: center; gap: 8px; flex-shrink: 0;
    }
    .icon-btn {
      width: 38px; height: 38px; border-radius: 10px;
      border: 1px solid var(--border); background: var(--card); color: var(--text-soft);
      display: inline-flex; align-items: center; justify-content: center;
      cursor: pointer; flex-shrink: 0;
      transition: background-color 0.16s var(--ease-out), border-color 0.16s var(--ease-out), transform 0.12s var(--ease-out);
    }
    .icon-btn:hover { border-color: var(--border-strong); color: var(--text); background: var(--bg-subtle); }
    .icon-btn:active { transform: scale(0.95); }
    .icon-btn svg { width: 17px; height: 17px; }

    /* ---------------- ANDROID MOBILE BOTTOM NAV ---------------- */
    #mobileBottomNav {
      display: none;
    }
    @media (max-width: 768px) {
      header { height: 54px; padding: 0 14px; }
      .desktop-nav { display: none !important; }
      .brand { font-size: 0.96rem; gap: 8px; }
      .brand img { width: 28px; height: 28px; }
      #logoutBtn.desktop-logout { display: none !important; }
      #planBadge { display: none !important; }
      #mobileBottomNav {
        position: fixed; left: 0; right: 0; bottom: 0; z-index: 65;
        display: grid; grid-template-columns: repeat(4, 1fr); align-items: center;
        height: calc(58px + env(safe-area-inset-bottom, 0px));
        padding-bottom: env(safe-area-inset-bottom, 0px);
        background: var(--bottom-nav-bg);
        backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
        border-top: 1px solid var(--border);
      }
      .mob-tab {
        height: 58px; background: none; border: none; color: var(--muted);
        display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
        font-family: 'Plus Jakarta Sans', sans-serif;
        font-size: 0.67rem; font-weight: 600; cursor: pointer;
        position: relative;
        transition: color 0.16s var(--ease-out), transform 0.12s var(--ease-out);
      }
      .mob-tab:active { transform: scale(0.94); }
      .mob-tab svg { width: 21px; height: 21px; stroke-width: 1.9; }
      .mob-tab .mob-pill {
        display: flex; align-items: center; justify-content: center;
        width: 44px; height: 28px; border-radius: 999px;
        transition: background-color 0.18s var(--ease-out);
      }
      .mob-tab.active { color: var(--accent); }
      .mob-tab.active .mob-pill { background: var(--accent-soft); }
    }

    /* ---------------- BUTTON SYSTEM (WITH CLEAR GREYED-OUT ACTIVE/BUSY STATE) ---------------- */
    .btn {
      font-family: 'Plus Jakarta Sans', sans-serif;
      border: 1px solid transparent;
      border-radius: var(--radius-md);
      padding: 11px 18px;
      font-weight: 600; font-size: 0.9rem; line-height: 1.15;
      cursor: pointer; white-space: nowrap; flex-shrink: 0;
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      transition: background-color 0.17s var(--ease-out), border-color 0.17s var(--ease-out),
                  color 0.17s var(--ease-out), transform 0.12s var(--ease-out), box-shadow 0.17s var(--ease-out);
    }
    .btn:focus-visible, .opt-btn:focus-visible, .pal-btn:focus-visible, .nav-link:focus-visible,
    .icon-btn:focus-visible, .mob-tab:focus-visible, input:focus-visible, select:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 2px;
    }
    .btn:active:not(:disabled):not(.is-in-use) { transform: scale(0.98); }

    .btn-primary {
      background: var(--primary); color: var(--primary-ink);
      box-shadow: 0 2px 6px rgba(39, 48, 90, 0.18);
    }
    body.dark .btn-primary { box-shadow: 0 2px 8px rgba(0, 0, 0, 0.30); }
    .btn-primary:hover:not(:disabled):not(.is-in-use) { background: var(--primary-hover); }

    .btn-accent {
      background: var(--accent); color: #ffffff;
      box-shadow: 0 2px 6px rgba(217, 107, 82, 0.22);
    }
    .btn-accent:hover:not(:disabled):not(.is-in-use) { background: var(--accent-hover); }

    .btn-outline {
      background: var(--card); color: var(--text); border-color: var(--border-strong);
    }
    .btn-outline:hover:not(:disabled):not(.is-in-use) {
      background: var(--bg-subtle); border-color: var(--muted);
    }

    .btn-sm { padding: 8px 13px; font-size: 0.82rem; border-radius: 10px; min-height: 36px; }
    .btn-xs { padding: 6px 10px; font-size: 0.75rem; border-radius: 8px; min-height: 32px; }

    /* Unified Greyed-Out State for Any Button Currently In Use / Loading / Disabled */
    .btn:disabled,
    .btn[data-busy="1"],
    .btn.is-in-use {
      background: var(--busy-bg) !important;
      color: var(--busy-text) !important;
      border-color: var(--busy-border) !important;
      box-shadow: none !important;
      transform: none !important;
      cursor: not-allowed;
      opacity: 1 !important;
    }
    .btn.is-in-use:not(:disabled) { cursor: default; }

    .btn-spinner {
      width: 14px; height: 14px; border-radius: 50%;
      border: 2px solid var(--border-strong);
      border-top-color: var(--busy-text);
      display: inline-block; animation: sdSpin 0.72s linear infinite; flex-shrink: 0;
    }
    .btn-locked {
      background: var(--busy-bg); color: var(--busy-text);
      border: 1px dashed var(--border-strong);
    }
    .btn-locked:hover { border-color: var(--warn); color: var(--warn); }

    @media (max-width: 768px) {
      .btn { min-height: 44px; padding: 11px 16px; }
      .btn-sm { min-height: 38px; padding: 7px 12px; }
      .btn-xs { min-height: 34px; padding: 6px 10px; }
    }

    .inline-status {
      margin-top: 12px; padding: 10px 14px; border-radius: var(--radius-md);
      border: 1px solid var(--border); background: var(--bg-subtle);
      color: var(--text-soft); font-size: 0.84rem; font-weight: 600;
      display: flex; align-items: center; gap: 10px;
    }

    /* ---------------- LAYOUT & CARDS (PC WIDE + MOBILE FULL-BLEED FEEL) ---------------- */
    .container {
      max-width: 1200px; margin: 0 auto; padding: 20px 24px 72px;
    }
    @media (max-width: 768px) {
      .container { padding: 12px 14px calc(92px + env(safe-area-inset-bottom, 0px)); }
    }
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 22px 24px;
      margin-bottom: 16px;
      box-shadow: var(--shadow-sm);
      transition: background-color 0.24s var(--ease-out), border-color 0.24s var(--ease-out);
    }
    @media (max-width: 768px) {
      .card { border-radius: 16px; padding: 16px; margin-bottom: 12px; }
    }
    .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
    @media (max-width: 720px) { .grid-2 { grid-template-columns: 1fr; gap: 12px; } }

    .badge {
      display: inline-block; padding: 3px 9px; border-radius: 6px;
      font-size: 0.69rem; font-weight: 700; letter-spacing: 0.03em;
      background: var(--primary-soft); color: var(--primary);
    }
    body.dark .badge { color: var(--badge-ink); }
    .badge-pyq { background: var(--warn-soft); color: var(--warn); }
    .badge-pro { background: var(--success-soft); color: var(--success); }

    .kicker {
      font-size: 0.76rem; font-weight: 600; color: var(--accent);
      letter-spacing: 0.01em; margin-bottom: 6px; display: block;
    }

    label {
      display: block; font-size: 0.82rem; font-weight: 600;
      margin: 12px 0 6px; color: var(--muted);
    }
    input, select {
      width: 100%; padding: 11px 13px; border-radius: var(--radius-md);
      border: 1px solid var(--border-strong);
      background: var(--input-bg); color: var(--text);
      font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.94rem; outline: none;
      transition: border-color 0.16s var(--ease-out), background-color 0.16s var(--ease-out);
      min-height: 44px;
    }
    input:focus, select:focus { border-color: var(--primary); background: var(--card); }
    body.dark input:focus, body.dark select:focus { border-color: var(--accent); }
    select:disabled, input:disabled {
      background: var(--busy-bg); color: var(--busy-text); border-color: var(--busy-border); cursor: not-allowed;
    }

    /* ---------------- HOME HUB ---------------- */
    .home-hero-card {
      display: flex; align-items: center; justify-content: space-between;
      flex-wrap: wrap; gap: 14px;
      padding: 20px 24px;
    }
    .home-hero-card h3 { font-size: 1.32rem; font-weight: 700; }
    .home-hero-sub { color: var(--muted); font-size: 0.88rem; margin-top: 4px; }
    .showcase-card {
      background: var(--card);
      border: 1px solid var(--border-strong);
      border-radius: var(--radius-lg);
    }
    .mode-box {
      display: flex; flex-direction: column; justify-content: space-between; min-height: 232px;
      transition: border-color 0.18s var(--ease-out), transform 0.18s var(--ease-out), box-shadow 0.18s var(--ease-out);
    }
    @media (hover: hover) {
      .mode-box:hover {
        border-color: var(--border-strong);
        box-shadow: var(--shadow-md);
        transform: translateY(-2px);
      }
    }
    .mode-box h2 { font-size: 1.32rem; margin: 2px 0 8px; }
    .mode-box p { color: var(--muted); font-size: 0.92rem; line-height: 1.56; margin-bottom: 20px; }

    /* ---------------- AUTH CARD ---------------- */
    #authView { max-width: 440px; margin: 44px auto; padding: 30px 28px; }
    @media (max-width: 768px) {
      #authView { margin: 18px auto; padding: 24px 20px; }
    }

    /* ---------------- LIVE TOP QUOTA STRIP ---------------- */
    #topQuotaStrip {
      max-width: 1200px; margin: 16px auto 0; padding: 0 24px;
    }
    @media (max-width: 768px) {
      #topQuotaStrip { margin: 12px auto 0; padding: 0 14px; }
    }
    .quota-strip-grid {
      display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px;
    }
    @media (max-width: 768px) { .quota-strip-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; } }
    .quota-chip {
      background: var(--card); border: 1px solid var(--border);
      border-radius: 14px; padding: 12px 14px;
      display: flex; flex-direction: column; gap: 3px; min-width: 0;
      box-shadow: var(--shadow-sm);
      transition: border-color 0.16s var(--ease-out), background-color 0.16s var(--ease-out), transform 0.12s var(--ease-out);
    }
    .quota-chip.clickable { cursor: pointer; }
    .quota-chip.clickable:hover { border-color: var(--accent); }
    .quota-chip.clickable:active { transform: scale(0.98); }
    .quota-chip-lbl {
      font-size: 0.72rem; font-weight: 600; color: var(--muted);
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .quota-chip-val {
      font-size: 0.96rem; font-weight: 700; color: var(--text);
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .quota-chip-val.ok { color: var(--success); }
    .quota-chip-val.warn { color: var(--warn); }
    .quota-chip-val.low { color: var(--danger); }
    .quota-chip-sub {
      font-size: 0.72rem; color: var(--muted);
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }

    /* ---------------- BACK LINK ---------------- */
    .back-link-btn {
      display: inline-flex; align-items: center; gap: 6px;
      background: none; border: none; padding: 6px 2px; margin-bottom: 10px;
      font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.86rem; font-weight: 600;
      color: var(--muted); cursor: pointer;
      transition: color 0.15s var(--ease-out), transform 0.15s var(--ease-out);
    }
    .back-link-btn:hover { color: var(--text); transform: translateX(-2px); }
    @media (min-width: 769px) { .mobile-only-back { display: none; } }

    /* ---------------- SPLIT PC QUIZ WORKSPACE + MOBILE SINGLE COLUMN ---------------- */
    .quiz-workspace-grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 310px;
      gap: 18px;
      align-items: start;
    }
    .quiz-aside-sticky {
      position: sticky;
      top: 76px;
    }
    @media (max-width: 1024px) {
      .quiz-workspace-grid {
        grid-template-columns: 1fr;
        gap: 12px;
      }
      .quiz-aside-sticky { position: static; }
    }

    .q-card {
      background: var(--card); border: 1px solid var(--border);
      border-radius: var(--radius-lg); padding: 22px 24px; margin-bottom: 14px;
      box-shadow: var(--shadow-sm);
    }
    @media (max-width: 768px) { .q-card { padding: 16px; border-radius: 16px; } }
    .q-header {
      display: flex; justify-content: space-between; align-items: center;
      gap: 8px; margin-bottom: 12px; padding-bottom: 10px; border-bottom: 1px solid var(--border);
      font-size: 0.82rem; color: var(--muted);
    }
    .q-header strong { color: var(--text); font-size: 0.84rem; }
    .q-text {
      font-size: 1.04rem; font-weight: 600; margin-bottom: 16px; line-height: 1.6; color: var(--text);
    }
    .opt-btn {
      width: 100%; text-align: left; padding: 13px 15px; margin-bottom: 9px; min-height: 48px;
      border-radius: var(--radius-md);
      border: 1px solid var(--border-strong);
      background: var(--input-bg); color: var(--text);
      cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 0.94rem; line-height: 1.45; font-weight: 500;
      transition: background-color 0.15s var(--ease-out), border-color 0.15s var(--ease-out), transform 0.1s var(--ease-out);
    }
    .opt-btn:hover:not(:disabled) { border-color: var(--primary); background: var(--primary-soft); }
    body.dark .opt-btn:hover:not(:disabled) { border-color: var(--accent); background: var(--accent-soft); }
    .opt-btn:active:not(:disabled) { transform: scale(0.99); }
    .opt-btn:disabled { cursor: default; }
    .opt-btn.correct {
      border-color: var(--success); background: var(--success-soft); color: var(--text); font-weight: 600;
    }
    .opt-btn.wrong {
      border-color: var(--danger); background: var(--danger-soft); color: var(--text); font-weight: 600;
    }
    .ai-guru-box {
      margin-top: 14px; padding: 14px 16px; border-radius: var(--radius-md);
      background: var(--bg-subtle); border: 1px solid var(--border);
      font-size: 0.92rem; line-height: 1.6; color: var(--text-soft);
    }
    .ai-guru-box strong { color: var(--text); }

    .quiz-progress-head {
      display: flex; justify-content: space-between; align-items: center;
      flex-wrap: wrap; gap: 8px; font-size: 0.82rem; font-weight: 600; margin-bottom: 6px;
    }
    .quiz-progress-track {
      height: 6px; border-radius: 999px; background: var(--bg-subtle);
      overflow: hidden; margin-top: 8px; width: 100%;
    }
    .quiz-progress-fill {
      height: 100%; width: 0%; border-radius: 999px;
      background: linear-gradient(90deg, var(--primary), var(--accent));
      transition: width 0.28s var(--ease-out);
    }
    .quiz-nav-bar {
      display: flex; justify-content: space-between; align-items: center;
      gap: 10px; margin: 14px 0;
    }
    .quiz-nav-bar .btn { min-width: 136px; }
    @media (max-width: 480px) {
      .quiz-nav-bar .btn { min-width: 0; flex: 1; font-size: 0.84rem; padding: 10px 10px; }
      #cwNavCounter, #compNavCounter { display: none; }
    }

    .q-palette-card {
      background: var(--card); border: 1px solid var(--border);
      border-radius: var(--radius-lg); padding: 16px; margin-bottom: 16px;
      box-shadow: var(--shadow-sm);
    }
    .q-palette-head {
      display: flex; flex-direction: column; gap: 8px;
      margin-bottom: 12px; font-size: 0.84rem; font-weight: 700; color: var(--text);
    }
    .q-palette-legend {
      display: flex; align-items: center; flex-wrap: wrap; gap: 10px;
      font-size: 0.72rem; font-weight: 500; color: var(--muted);
    }
    .q-legend-dot {
      display: inline-block; width: 9px; height: 9px; border-radius: 3px;
      margin-right: 4px; vertical-align: middle;
      background: var(--input-bg); border: 1px solid var(--border-strong);
    }
    .q-legend-dot.cur { background: var(--primary); border-color: var(--primary); }
    .q-legend-dot.right { background: var(--success); border-color: var(--success); }
    .q-legend-dot.wrong { background: var(--danger); border-color: var(--danger); }
    .q-palette-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(38px, 1fr)); gap: 7px;
    }
    .pal-btn {
      height: 38px; border-radius: 9px;
      border: 1px solid var(--border-strong);
      background: var(--input-bg); color: var(--text-soft);
      font-size: 0.78rem; font-weight: 600; cursor: pointer;
      transition: transform 0.12s var(--ease-out), border-color 0.15s var(--ease-out), background-color 0.15s var(--ease-out);
    }
    .pal-btn:hover { border-color: var(--primary); color: var(--text); }
    .pal-btn:active { transform: scale(0.93); }
    .pal-btn.pal-right {
      background: var(--success-soft); border-color: var(--success); color: var(--success);
    }
    .pal-btn.pal-wrong {
      background: var(--danger-soft); border-color: var(--danger); color: var(--danger);
    }
    .pal-btn.pal-current {
      background: var(--primary); border-color: var(--primary); color: #ffffff;
    }
    .pal-btn.pal-right.pal-current {
      background: var(--success); color: #ffffff;
    }
    .pal-btn.pal-wrong.pal-current {
      background: var(--danger); color: #ffffff;
    }

    /* ---------------- MODERN PROTECTED E-BOOK READER ---------------- */
    dialog#pdfReaderDialog {
      border: none; padding: 0; margin: 0; max-width: none; max-height: none;
      width: 100vw; height: 100vh; height: 100dvh;
      background:
        radial-gradient(ellipse at 18% 0%, rgba(134, 98, 209, 0.16), transparent 45%),
        radial-gradient(ellipse at 85% 100%, rgba(222, 125, 158, 0.11), transparent 42%),
        var(--bg);
      color: var(--text);
      user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; overflow: hidden;
    }
    body:not(.dark) dialog#pdfReaderDialog {
      background:
        radial-gradient(ellipse at 18% 0%, rgba(89, 60, 148, 0.08), transparent 48%),
        radial-gradient(ellipse at 85% 100%, rgba(184, 79, 115, 0.06), transparent 45%),
        var(--bg-subtle);
    }
    dialog#pdfReaderDialog[open] { display: flex; flex-direction: column; }
    dialog#pdfReaderDialog:modal { overscroll-behavior: contain; }
    dialog#pdfReaderDialog::backdrop { background: rgba(10, 8, 18, 0.92); overflow: hidden; overscroll-behavior: contain; }

    .pdf-topbar {
      position: relative; flex-shrink: 0; display: flex; align-items: center; justify-content: space-between; gap: 10px;
      padding: 10px 14px; background: var(--header-bg);
      backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
      border-bottom: 1px solid var(--border); z-index: 25;
    }
    .pdf-progress-track {
      position: absolute; left: 0; right: 0; bottom: 0; height: 3px;
      background: transparent; overflow: hidden; pointer-events: none;
    }
    .pdf-progress-fill {
      height: 100%; width: 0%;
      background: linear-gradient(90deg, var(--primary), var(--accent));
      transition: width 0.25s var(--ease-out);
    }
    .pdf-title-wrap { display: flex; align-items: center; gap: 10px; min-width: 0; flex: 1; }
    .pdf-title-stack { min-width: 0; flex: 1; }
    #pdfTitle {
      display: block; font-size: 0.9rem; font-weight: 700; color: var(--text);
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis; letter-spacing: -0.015em;
    }
    .pdf-subtitle {
      display: flex; align-items: center; gap: 6px; font-size: 0.72rem; font-weight: 600;
      color: var(--muted); margin-top: 1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .pdf-shield-dot {
      display: inline-block; width: 6px; height: 6px; border-radius: 50%;
      background: var(--success); flex-shrink: 0;
    }
    .pdf-top-actions { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
    .pdf-icon-btn {
      width: 34px; height: 34px; border-radius: 10px;
      border: 1px solid var(--border-strong); background: var(--card); color: var(--text);
      display: inline-flex; align-items: center; justify-content: center;
      cursor: pointer; padding: 0; flex-shrink: 0;
      transition: background-color 0.15s var(--ease-out), border-color 0.15s var(--ease-out), transform 0.12s var(--ease-out);
    }
    .pdf-icon-btn svg { width: 17px; height: 17px; }
    .pdf-icon-btn:hover:not(:disabled) { border-color: var(--primary); background: var(--primary-soft); }
    .pdf-icon-btn:active:not(:disabled) { transform: scale(0.93); }
    .pdf-icon-btn:disabled { opacity: 0.4; cursor: not-allowed; }
    .pdf-mode-group {
      display: inline-flex; align-items: center; gap: 2px; padding: 2px;
      border-radius: 10px; background: var(--bg-subtle); border: 1px solid var(--border);
    }
    .pdf-mode-btn {
      border: none; background: transparent; color: var(--muted);
      font-family: 'Plus Jakarta Sans', sans-serif; font-size: 0.69rem; font-weight: 700;
      padding: 5px 8px; border-radius: 7px; cursor: pointer;
      transition: background-color 0.14s var(--ease-out), color 0.14s var(--ease-out);
    }
    .pdf-mode-btn.active {
      background: var(--card-elev); color: var(--text);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.14);
    }
    @media (max-width: 640px) {
      .pdf-topbar { padding: 8px 10px; gap: 6px; }
      #pdfTitle { font-size: 0.84rem; }
      .pdf-mode-group { display: none; }
      .pdf-mode-group-mob { display: inline-flex !important; }
    }
    .pdf-mode-group-mob { display: none; }

    .pdf-viewport-shell { position: relative; flex: 1; min-height: 0; overflow: hidden; }
    .pdf-viewport {
      width: 100%; height: 100%; overflow: auto; -webkit-overflow-scrolling: touch;
      overscroll-behavior: contain; padding: 20px 14px 96px; text-align: center; touch-action: pan-x pan-y;
    }
    @media (max-width: 640px) { .pdf-viewport { padding: 10px 6px 108px; } }
    .pdf-canvas-stage {
      display: inline-block; position: relative; margin: 0 auto;
      transform-origin: center top; will-change: transform;
    }
    .pdf-canvas-stage.pdf-page-enter { animation: pdfPageFade 0.24s var(--ease-out); }
    @keyframes pdfPageFade {
      from { opacity: 0.35; transform: translateY(8px) scale(0.992); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    #pdfCanvas {
      display: block; margin: 0 auto; background: #ffffff; border-radius: 10px;
      border: 1px solid var(--border);
      box-shadow: 0 18px 50px rgba(0, 0, 0, 0.28), 0 4px 14px rgba(0, 0, 0, 0.14);
      pointer-events: none; -webkit-user-drag: none; user-select: none;
      transition: filter 0.2s var(--ease-out);
    }
    dialog#pdfReaderDialog[data-read-mode="sepia"] #pdfCanvas {
      filter: sepia(0.28) brightness(0.96) contrast(0.97);
    }
    dialog#pdfReaderDialog[data-read-mode="dim"] #pdfCanvas {
      filter: invert(0.9) hue-rotate(180deg) brightness(0.92) contrast(0.97);
    }

    /* INSTANT 0ms SCRAMBLED + INVERTED + MIRRORED ANTI-SCREENSHOT SHIELD */
    .pdf-viewport.is-shielded #pdfCanvas {
      transform: scaleX(-1) scaleY(-1) skewX(-9deg) rotate(3deg) !important;
      filter: invert(1) contrast(2.4) blur(3.5px) brightness(0.45) hue-rotate(180deg) !important;
      opacity: 0.22 !important;
      transition: none !important;
    }
    .pdf-scramble-overlay {
      position: absolute; inset: 0; z-index: 22; pointer-events: none;
      opacity: 0; visibility: hidden; overflow: hidden;
      background: repeating-linear-gradient(
        -32deg,
        rgba(12, 10, 22, 0.92) 0px,
        rgba(12, 10, 22, 0.92) 18px,
        rgba(46, 16, 48, 0.94) 18px,
        rgba(46, 16, 48, 0.94) 36px
      );
      display: grid; grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
      gap: 10px; padding: 14px; align-content: center;
      font-family: 'JetBrains Mono', monospace; font-weight: 700;
    }
    .pdf-scramble-overlay.active {
      opacity: 1; visibility: visible; transition: none !important;
    }
    .pdf-scramble-cell {
      font-size: 0.72rem; line-height: 1.35; letter-spacing: 0.08em;
      color: rgba(255, 210, 224, 0.72); text-align: center;
      padding: 6px 4px; border: 1px dashed rgba(248, 113, 113, 0.35);
      border-radius: 6px; user-select: none; word-break: break-all;
    }
    .pdf-scramble-cell.mir { transform: scaleX(-1) rotate(-4deg); color: rgba(216, 180, 254, 0.8); }
    .pdf-scramble-cell.inv { transform: scaleY(-1) rotate(5deg); color: rgba(252, 165, 165, 0.85); }
    .pdf-scramble-cell.both { transform: scaleX(-1) scaleY(-1) skewX(10deg); color: rgba(253, 230, 138, 0.78); }

    .pdf-live-watermark {
      position: absolute; z-index: 12; pointer-events: none; user-select: none;
      font-family: 'JetBrains Mono', monospace; font-size: 0.65rem; font-weight: 700;
      color: rgba(255, 255, 255, 0.5); background: rgba(15, 12, 26, 0.38);
      border: 1px solid rgba(255, 255, 255, 0.14);
      padding: 3px 9px; border-radius: 7px; white-space: nowrap;
      transition: top 1.1s ease, left 1.1s ease;
      backdrop-filter: blur(4px);
    }
    .pdf-security-curtain {
      position: absolute; inset: 0; z-index: 35;
      background: rgba(10, 8, 20, 0.72);
      backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
      display: flex; align-items: center; justify-content: center; padding: 20px;
    }
    .pdf-warning-card {
      max-width: 440px; width: 100%;
      background: var(--card-elev); border: 1.5px solid rgba(220, 82, 82, 0.55);
      border-radius: 22px; padding: 26px 22px; text-align: center;
      box-shadow: 0 26px 65px rgba(0, 0, 0, 0.55);
      animation: sdModalPop 0.22s var(--ease-out);
    }
    .pdf-warn-icon {
      width: 58px; height: 58px; border-radius: 16px; margin: 0 auto 12px;
      display: flex; align-items: center; justify-content: center; font-size: 1.7rem;
      background: var(--danger-soft); border: 1px solid rgba(220, 82, 82, 0.45);
    }
    .pdf-warn-badge {
      display: inline-block; padding: 4px 10px; border-radius: 999px;
      font-family: 'JetBrains Mono', monospace; font-size: 0.7rem; font-weight: 700;
      letter-spacing: 0.04em; background: var(--danger-soft); color: var(--danger);
      border: 1px solid rgba(220, 82, 82, 0.4); margin-bottom: 10px;
    }
    .pdf-warning-card h3 { font-size: 1.25rem; color: var(--text); margin-bottom: 8px; line-height: 1.28; }
    .pdf-warning-card p { font-size: 0.88rem; color: var(--text-soft); line-height: 1.56; margin-bottom: 14px; }
    .pdf-warn-law {
      padding: 10px 12px; border-radius: 11px; margin-bottom: 16px;
      background: var(--danger-soft); border: 1px solid rgba(220, 82, 82, 0.35);
      font-size: 0.8rem; font-weight: 600; color: var(--danger); line-height: 1.48;
    }

    .pdf-loading {
      position: absolute; inset: 0; z-index: 18; display: flex; flex-direction: column;
      align-items: center; justify-content: center; gap: 12px;
      background: rgba(12, 10, 22, 0.55); backdrop-filter: blur(6px);
      font-size: 0.88rem; font-weight: 600; color: #f4f1f8; pointer-events: none;
    }

    /* FLOATING GLASS BOTTOM READER DOCK */
    .pdf-dock-wrap {
      position: fixed; left: 0; right: 0; bottom: calc(12px + env(safe-area-inset-bottom, 0px));
      z-index: 26; display: flex; justify-content: center; padding: 0 12px; pointer-events: none;
    }
    .pdf-dock {
      pointer-events: auto;
      display: flex; flex-direction: column; gap: 8px;
      width: 100%; max-width: 680px; padding: 10px 14px;
      background: var(--header-bg);
      backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
      border: 1px solid var(--border-strong); border-radius: 18px;
      box-shadow: 0 14px 40px rgba(0, 0, 0, 0.3);
    }
    .pdf-dock-row {
      display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: nowrap;
    }
    .pdf-nav-group, .pdf-zoom-group { display: flex; align-items: center; gap: 6px; }
    .pdf-page-jump {
      display: inline-flex; align-items: center; gap: 4px;
      background: var(--input-bg); border: 1px solid var(--border-strong);
      border-radius: 9px; padding: 2px 8px; font-size: 0.78rem; font-weight: 700; color: var(--muted);
    }
    #pdfPageJumpInput {
      width: 38px; border: none; background: transparent; padding: 4px 0;
      text-align: center; font-family: 'JetBrains Mono', monospace; font-size: 0.8rem;
      font-weight: 700; color: var(--text); outline: none; -moz-appearance: textfield;
    }
    #pdfPageJumpInput::-webkit-outer-spin-button,
    #pdfPageJumpInput::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
    #pdfZoomLabel {
      font-family: 'JetBrains Mono', monospace; font-size: 0.73rem; font-weight: 700;
      min-width: 46px; height: 32px; border-radius: 9px; border: 1px solid var(--border-strong);
      background: var(--card); color: var(--text); cursor: pointer; padding: 0 8px;
    }
    #pdfPageSlider {
      width: 100%; height: 4px; margin: 0; padding: 0; border: none; border-radius: 999px;
      accent-color: var(--primary); cursor: pointer; background: var(--bg-subtle);
    }
    .pdf-reader-toast {
      position: absolute; bottom: 104px; left: 50%; transform: translateX(-50%); z-index: 40;
      background: var(--card-elev); color: var(--text); border: 1px solid var(--warn);
      padding: 8px 14px; border-radius: 12px; font-size: 0.8rem; font-weight: 700;
      max-width: 90%; text-align: center; pointer-events: none; box-shadow: var(--shadow-md);
    }

    /* ---------------- FULL-SCREEN 5-HOUR ACCOUNT SUSPENSION LOCK ---------------- */
    .suspended-overlay {
      position: fixed; inset: 0; z-index: 20000;
      background:
        radial-gradient(circle at 50% 10%, rgba(220, 38, 38, 0.24), transparent 52%),
        #0c0912;
      color: #f4eef7;
      display: flex; align-items: center; justify-content: center;
      padding: 20px; overflow-y: auto;
    }
    .suspended-card {
      width: 100%; max-width: 480px;
      background: #171222; border: 1.5px solid rgba(248, 113, 113, 0.5);
      border-radius: 24px; padding: 30px 24px; text-align: center;
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.65);
    }
    .susp-icon {
      width: 68px; height: 68px; border-radius: 20px; margin: 0 auto 14px;
      display: flex; align-items: center; justify-content: center; font-size: 2rem;
      background: rgba(239, 68, 68, 0.16); border: 1px solid rgba(248, 113, 113, 0.45);
    }
    .susp-pill {
      display: inline-block; padding: 4px 12px; border-radius: 999px;
      font-family: 'JetBrains Mono', monospace; font-size: 0.72rem; font-weight: 700;
      color: #fca5a5; background: rgba(239, 68, 68, 0.16);
      border: 1px solid rgba(248, 113, 113, 0.4); margin-bottom: 12px;
    }
    .suspended-card h2 { font-size: 1.4rem; font-weight: 800; color: #fff; margin-bottom: 8px; }
    .susp-msg { font-size: 0.9rem; color: #d5cedc; line-height: 1.58; margin-bottom: 16px; }
    .susp-timer-box {
      background: rgba(12, 9, 18, 0.75); border: 1px solid rgba(248, 113, 113, 0.35);
      border-radius: 16px; padding: 14px; margin-bottom: 16px;
    }
    .susp-timer-lbl { font-size: 0.72rem; font-weight: 700; color: #fca5a5; letter-spacing: 0.05em; text-transform: uppercase; }
    .susp-timer-val {
      font-family: 'JetBrains Mono', monospace; font-size: 1.9rem; font-weight: 800;
      color: #fff; margin: 4px 0; font-variant-numeric: tabular-nums;
    }
    .susp-timer-sub { font-size: 0.78rem; color: #b5adc0; }
    .susp-wa-box {
      background: rgba(37, 211, 102, 0.1); border: 1px solid rgba(37, 211, 102, 0.36);
      border-radius: 16px; padding: 14px; margin-bottom: 16px;
    }
    .susp-wa-lbl { font-size: 0.76rem; font-weight: 700; color: #86efac; margin-bottom: 4px; }
    .susp-wa-num {
      font-family: 'JetBrains Mono', monospace; font-size: 1.35rem; font-weight: 800;
      color: #fff; letter-spacing: 0.04em; margin-bottom: 10px;
    }
    .susp-wa-actions { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }
    .btn-whatsapp {
      background: #16a34a; color: #fff; border: none; border-radius: 11px;
      padding: 10px 16px; font-weight: 700; font-size: 0.85rem; cursor: pointer;
      text-decoration: none; display: inline-flex; align-items: center; gap: 6px;
    }
    .btn-whatsapp:hover { background: #15803d; }
    .susp-reason {
      font-size: 0.78rem; color: #fca5a5; background: rgba(239, 68, 68, 0.1);
      border: 1px dashed rgba(248, 113, 113, 0.32); border-radius: 10px;
      padding: 8px 10px; margin-bottom: 16px; line-height: 1.45;
    }
    .susp-footer-btns { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }

    /* ---------------- PLANS MODAL (PC DIALOG + ANDROID BOTTOM SHEET) ---------------- */
    .modal-bg {
      position: fixed; inset: 0; background: rgba(10, 14, 24, 0.62);
      backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
      z-index: 200; display: flex; align-items: center; justify-content: center; padding: 18px;
      animation: sdFadeIn 0.18s var(--ease-out);
    }
    .modal {
      background: var(--card-elev); border-radius: 20px; max-width: 600px; width: 100%;
      max-height: 90vh; overflow-y: auto; padding: 24px;
      border: 1px solid var(--border); box-shadow: var(--shadow-md);
      animation: sdModalPop 0.24s var(--ease-out);
    }
    .sheet-handle { display: none; }
    @media (max-width: 640px) {
      .modal-bg { align-items: flex-end; padding: 0; }
      .modal {
        border-radius: 24px 24px 0 0; max-width: 100%; max-height: 88dvh;
        padding: 10px 18px calc(20px + env(safe-area-inset-bottom, 0px));
        border-bottom: none;
        animation: sdSheetUp 0.28s var(--ease-out);
      }
      .sheet-handle {
        display: block; width: 38px; height: 4px; border-radius: 999px;
        background: var(--border-strong); margin: 2px auto 12px;
      }
    }
    .plan-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 12px 0; }
    @media (max-width: 520px) { .plan-grid { grid-template-columns: 1fr; } .plan-tile-full { grid-column: span 1 !important; } }
    .plan-tile {
      border: 1.5px solid var(--border-strong); border-radius: 14px; padding: 14px; cursor: pointer;
      background: var(--input-bg);
      transition: border-color 0.16s var(--ease-out), background-color 0.16s var(--ease-out), transform 0.12s var(--ease-out);
    }
    .plan-tile:hover { border-color: var(--primary); }
    .plan-tile.selected {
      border-color: var(--accent); background: var(--accent-soft);
    }
    .plan-tile-head { display: flex; align-items: baseline; justify-content: space-between; gap: 6px; margin-bottom: 4px; }
    .plan-price { font-size: 1.02rem; font-weight: 700; color: var(--text); white-space: nowrap; }
    .plan-tagline { font-size: 0.78rem; color: var(--accent); font-weight: 600; margin-bottom: 7px; }
    .plan-tile-full { grid-column: span 2; }
    .plan-tile ul { margin: 6px 0 0 16px; font-size: 0.82rem; color: var(--muted); line-height: 1.55; }
    .plan-free-note {
      background: var(--success-soft); border: 1px solid rgba(31, 122, 82, 0.24);
      border-radius: 12px; padding: 11px 13px; font-size: 0.81rem; line-height: 1.5;
      color: var(--text-soft); margin: 10px 0 12px;
    }
    body.dark .plan-free-note { border-color: rgba(88, 190, 141, 0.28); }
    .plan-section-label { font-size: 0.76rem; font-weight: 700; color: var(--muted); margin: 8px 0 4px; }
    .plan-addons-box {
      margin-top: 10px; border: 1px solid var(--border); border-radius: 12px;
      padding: 10px 13px; background: var(--bg-subtle);
    }
    .plan-addons-box summary { cursor: pointer; font-size: 0.83rem; font-weight: 600; color: var(--text); list-style: none; }
    .plan-addons-box summary::-webkit-details-marker { display: none; }
    .plan-addons-hint { font-size: 0.77rem; color: var(--muted); margin: 6px 0 2px; line-height: 1.45; }
    .plan-reassure { text-align: center; font-size: 0.76rem; color: var(--muted); margin-top: 10px; line-height: 1.45; }
    .fallback-box { margin-top: 14px; padding: 12px; border-radius: 12px; border: 1px dashed var(--border-strong); background: var(--input-bg); }

    /* ---------------- TOAST ---------------- */
    .toast {
      position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%);
      background: #191f30; color: #ece8e1; border: 1px solid #35405d;
      padding: 11px 18px; border-radius: 12px; max-width: 92vw; text-align: center;
      font-size: 0.86rem; font-weight: 600; z-index: 999; box-shadow: var(--shadow-md);
      animation: sdRevealUp 0.2s var(--ease-out);
    }
    @media (max-width: 768px) {
      .toast { bottom: calc(74px + env(safe-area-inset-bottom, 0px)); }
    }

    /* ---------------- ZERO-TOKEN REVISION WORKBOOK REPORT & PRINT PDF ---------------- */
    .report-filter-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; margin: 10px 0 14px; }
    .report-pill {
      font-family: 'Plus Jakarta Sans', sans-serif;
      border: 1px solid var(--border-strong); background: var(--card); color: var(--text-soft);
      border-radius: 9px; padding: 7px 13px; font-size: 0.8rem; font-weight: 600;
      cursor: pointer; transition: all 0.15s var(--ease-out);
    }
    .report-pill:hover { border-color: var(--primary); color: var(--text); }
    .report-pill.active {
      background: var(--busy-bg); border-color: var(--busy-border); color: var(--busy-text);
      cursor: default;
    }
    .report-hero {
      background: var(--bg-subtle); border: 1px solid var(--border);
      border-radius: 14px; padding: 16px; margin-bottom: 14px;
    }
    .report-hero-top { display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 8px; }
    .report-brand { font-size: 0.72rem; font-weight: 700; letter-spacing: 0.04em; color: var(--accent); }
    .report-meta { font-size: 0.8rem; color: var(--muted); margin-top: 3px; }
    .report-stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 12px; }
    @media (max-width: 560px) { .report-stats-grid { grid-template-columns: repeat(2, 1fr); } }
    .report-stat { background: var(--card); border: 1px solid var(--border); border-radius: 11px; padding: 10px; text-align: center; }
    .report-stat-val { font-size: 1.05rem; font-weight: 700; color: var(--text); }
    .report-stat-lbl { font-size: 0.72rem; font-weight: 600; color: var(--muted); margin-top: 2px; }
    .coach-box {
      background: var(--warn-soft); border: 1px solid rgba(169, 99, 20, 0.25);
      border-radius: 14px; padding: 14px 16px; margin-bottom: 16px;
      break-inside: avoid; page-break-inside: avoid;
    }
    .coach-title { font-size: 0.92rem; font-weight: 700; color: var(--text); margin-bottom: 6px; }
    .coach-list { margin: 6px 0 0 18px; font-size: 0.85rem; line-height: 1.55; color: var(--text-soft); }
    .coach-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 9px; margin-top: 10px; }
    @media (max-width: 680px) { .coach-grid { grid-template-columns: 1fr; } }
    .coach-mini {
      background: var(--card); border: 1px solid var(--border);
      border-radius: 10px; padding: 10px 12px; font-size: 0.8rem; line-height: 1.48; color: var(--text-soft);
    }
    .coach-mini-head { font-size: 0.72rem; font-weight: 700; color: var(--warn); margin-bottom: 4px; }
    .ch-breakdown { margin-top: 10px; display: flex; flex-direction: column; gap: 8px; }
    .ch-row { display: grid; grid-template-columns: minmax(110px, 1.4fr) 2fr auto; align-items: center; gap: 8px; font-size: 0.79rem; }
    .ch-bar-track { height: 7px; border-radius: 999px; background: var(--bg-subtle); overflow: hidden; }
    .ch-bar-fill { height: 100%; border-radius: 999px; background: var(--danger); }
    .ch-bar-fill.good { background: var(--success); }
    .ch-bar-fill.mid { background: var(--warn); }
    .report-sec-title {
      font-size: 0.94rem; font-weight: 700; margin: 18px 0 10px; padding-bottom: 6px;
      border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; gap: 8px;
    }
    .rpt-q-card {
      border: 1px solid var(--border); border-radius: 13px; padding: 14px; margin-bottom: 10px;
      background: var(--input-bg); break-inside: avoid; page-break-inside: avoid;
    }
    .rpt-q-card.wrong { border-color: rgba(184, 59, 59, 0.36); }
    .rpt-q-card.right { border-color: rgba(31, 122, 82, 0.34); }
    .rpt-q-head { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px; font-size: 0.76rem; color: var(--muted); margin-bottom: 6px; }
    .rpt-q-text { font-size: 0.94rem; font-weight: 600; line-height: 1.5; margin-bottom: 8px; color: var(--text); }
    .rpt-ans-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 8px; }
    @media (max-width: 520px) { .rpt-ans-grid { grid-template-columns: 1fr; } }
    .rpt-ans-box { border-radius: 9px; padding: 8px 10px; font-size: 0.82rem; line-height: 1.44; border: 1px solid var(--border); }
    .rpt-ans-box.picked-wrong { background: var(--danger-soft); border-color: rgba(184, 59, 59, 0.3); }
    .rpt-ans-box.actual-right { background: var(--success-soft); border-color: rgba(31, 122, 82, 0.3); }
    .rpt-why-box {
      background: var(--card); border: 1px solid var(--border);
      border-radius: 10px; padding: 10px 12px; font-size: 0.83rem; line-height: 1.55; color: var(--text-soft);
    }
    .rpt-empty {
      text-align: center; padding: 24px 16px; border: 1px dashed var(--border-strong);
      border-radius: 13px; color: var(--muted); font-size: 0.88rem; line-height: 1.55;
    }
    .rpt-opts-list { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin: 8px 0 10px; }
    @media (max-width: 560px) { .rpt-opts-list { grid-template-columns: 1fr; } }
    .rpt-opt-item {
      border: 1px solid var(--border); border-radius: 9px; padding: 7px 10px; font-size: 0.82rem; line-height: 1.4;
      color: var(--text); background: var(--card); display: flex; align-items: flex-start; justify-content: space-between; gap: 6px;
    }
    .rpt-opt-item.opt-right { background: var(--success-soft); border-color: var(--success); font-weight: 600; }
    .rpt-opt-item.opt-wrong { background: var(--danger-soft); border-color: var(--danger); font-weight: 600; }
    .rpt-opt-tag { font-size: 0.67rem; font-weight: 700; white-space: nowrap; flex-shrink: 0; padding: 2px 6px; border-radius: 5px; }
    .rpt-opt-tag.right { color: var(--success); background: var(--success-soft); }
    .rpt-opt-tag.wrong { color: var(--danger); background: var(--danger-soft); }
    .rpt-tip-line { margin-top: 7px; padding-top: 7px; border-top: 1px dashed var(--border-strong); font-size: 0.81rem; color: var(--text); }
    .rpt-check-row { margin-top: 8px; display: flex; justify-content: space-between; align-items: center; font-size: 0.73rem; color: var(--muted); }
    .rpt-checkbox { display: inline-flex; align-items: center; gap: 6px; font-weight: 600; }
    .rpt-checkbox-sq { display: inline-block; width: 13px; height: 13px; border: 1.5px solid var(--muted); border-radius: 3px; }
    .rpt-table-wrap { overflow-x: auto; margin-top: 8px; border: 1px solid var(--border); border-radius: 11px; break-inside: avoid; page-break-inside: avoid; }
    .rpt-table { width: 100%; border-collapse: collapse; font-size: 0.79rem; }
    .rpt-table th, .rpt-table td { padding: 8px 10px; border-bottom: 1px solid var(--border); text-align: left; vertical-align: top; }
    .rpt-table th { font-size: 0.72rem; font-weight: 700; color: var(--muted); background: var(--bg-subtle); }
    .rpt-table tr:last-child td { border-bottom: none; }
    .rpt-lined-notes { margin-top: 16px; border: 1px solid var(--border); border-radius: 12px; padding: 12px 14px; break-inside: avoid; page-break-inside: avoid; }
    .rpt-lined-row { height: 24px; border-bottom: 1px dashed var(--border-strong); }
    .report-print-footer { display: none; margin-top: 16px; padding-top: 8px; border-top: 1px solid #cbd5e1; font-size: 11px; color: #475569; text-align: center; }

    /* ---------------- REDUCED MOTION ---------------- */
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
      .ai-reveal, .ai-section-reveal, .view-enter { opacity: 1 !important; transform: none !important; animation: none !important; }
    }

    /* ---------------- A4 PRINT ISOLATION ---------------- */
    @page { size: A4; margin: 13mm 12mm 14mm 12mm; }
    @media print {
      header, #mobileBottomNav, .no-print, #topProgressBar, #globalLoader { display: none !important; }
      body { background: #fff !important; color: #1a2033 !important; letter-spacing: 0 !important; }
      .container { max-width: 100% !important; padding: 0 !important; margin: 0 !important; }
      body.printing-notes #cwMcqWrap,
      body.printing-notes #compView,
      body.printing-notes #homeView,
      body.printing-notes #authView { display: none !important; }
      body.printing-notes #chapterView { display: block !important; }
      body.printing-notes #todaysNotesWrap {
        display: block !important; border: none !important; box-shadow: none !important;
        background: #fff !important; padding: 0 !important; margin: 0 !important;
      }
      .report-hero, .coach-box, .coach-mini, .rpt-q-card, .report-stat, .rpt-opt-item, .rpt-why-box, .rpt-table-wrap, .rpt-lined-notes {
        background: #fff !important; color: #1a2033 !important; box-shadow: none !important; border-color: #cbd5e1 !important;
      }
      .report-hero { background: #f6f7fb !important; border: 1.5px solid #27305a !important; }
      .coach-box { background: #fffbeb !important; border: 1px solid #d97706 !important; }
      .coach-mini { background: #fff !important; border: 1px solid #fcd34d !important; }
      .coach-mini-head { color: #b45309 !important; }
      .rpt-opt-item.opt-right { background: #f0fdf4 !important; border-color: #86efac !important; }
      .rpt-opt-item.opt-wrong { background: #fef2f2 !important; border-color: #fca5a5 !important; }
      .rpt-why-box { background: #f8fafc !important; border-color: #cbd5e1 !important; }
      .rpt-table th { background: #f1f5f9 !important; color: #334155 !important; }
      .rpt-table td { border-color: #cbd5e1 !important; color: #1a2033 !important; }
      .report-brand { color: #27305a !important; }
      .coach-title, .report-stat-val, .rpt-q-text { color: #1a2033 !important; }
      .report-meta, .report-stat-lbl, .rpt-q-head, .rpt-check-row { color: #475569 !important; }
      .ai-section-reveal, .ai-reveal, .view-enter { opacity: 1 !important; transform: none !important; animation: none !important; }
      .report-print-footer { display: block !important; }
      body.pdf-reader-open > *:not(#printBlockedBanner) { display: none !important; }
      dialog#pdfReaderDialog { display: none !important; }
      body.pdf-reader-open::after {
        content: "Printing Master Notes is disabled on Samutkarsh Digital. Pro members can use the Save PDF button inside the reader.";
        display: block; padding: 40px; text-align: center; font-size: 16px; font-weight: 700; color: #111;
      }
    }
  </style>
<script src="/_aistudio-iframe.js?v=b4dec409"></script></head>
<body>

  <!-- TOP ANIMATED PROGRESS BAR -->
  <div id="topProgressBar" class="hidden" aria-hidden="true"><div class="bar-fill"></div></div>

  <!-- GLOBAL ACTION LOADER OVERLAY -->
  <div id="globalLoader" class="hidden" role="status" aria-live="polite" aria-busy="true">
    <div class="loader-card">
      <div class="loader-ring" aria-hidden="true"></div>
      <div class="loader-step-pill hidden" id="globalLoaderStep">AI Guru working</div>
      <div class="loader-title" id="globalLoaderTitle">Loading...</div>
      <div class="loader-sub" id="globalLoaderSub">Please wait — don't tap again.</div>
      <div class="loader-track"><div class="loader-track-fill" id="globalLoaderFill"></div></div>
      <div class="loader-timer" id="globalLoaderTimer">0s elapsed</div>
    </div>
  </div>

  <div id="splash"><img src="./assets/splash.png" alt="Samutkarsh Digital — Hari's Edutech" /></div>

  <header>
    <div class="header-inner">
      <div class="brand" onclick="if(profile) showView('homeView');">
        <img src="./assets/samutkarsh_app_icon.png" alt="Samutkarsh Digital Logo" onerror="this.style.display='none'" />
        <span>Samutkarsh Digital</span>
      </div>
      <nav id="desktopNav" class="desktop-nav hidden" aria-label="Primary">
        <button type="button" class="nav-link active" data-nav="homeView" onclick="showView('homeView')">Home</button>
        <button type="button" class="nav-link" data-nav="chapterView" onclick="openChapterWise()">Chapters</button>
        <button type="button" class="nav-link" data-nav="compView" onclick="openComprehensive()">Comprehensive</button>
      </nav>
      <div class="header-actions">
        <span id="planBadge" class="badge hidden">FREE</span>
        <button id="viewPlanBtn" class="btn btn-primary btn-sm hidden" onclick="openPlansModal()">View Plan</button>
        <button id="installAppBtn" class="btn btn-accent btn-sm hidden" onclick="installPwa()">Install App</button>
        <div class="palette-wrap" id="paletteWrap">
          <button type="button" id="paletteToggleBtn" class="icon-btn" style="position:relative;" onclick="togglePaletteMenu(event)" title="Change Color Theme" aria-label="Change color theme" aria-expanded="false" aria-controls="paletteMenu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>
            <span class="palette-dot-mini" aria-hidden="true"></span>
          </button>
          <div id="paletteMenu" class="palette-menu hidden" role="menu" aria-label="Choose color theme">
            <div class="palette-menu-title">App Color Theme</div>
            <button type="button" class="palette-opt" data-pal="plum" role="menuitem" onclick="setPalette('plum')">
              <span class="palette-opt-left"><span class="palette-swatch" style="background:linear-gradient(135deg,#593c94 50%,#b84f73 50%);"></span><span>Royal Purple</span></span>
              <span class="pal-check" aria-hidden="true"></span>
            </button>
            <button type="button" class="palette-opt" data-pal="sapphire" role="menuitem" onclick="setPalette('sapphire')">
              <span class="palette-opt-left"><span class="palette-swatch" style="background:linear-gradient(135deg,#1f4d8c 50%,#1f8488 50%);"></span><span>Royal Sapphire</span></span>
              <span class="pal-check" aria-hidden="true"></span>
            </button>
            <button type="button" class="palette-opt" data-pal="forest" role="menuitem" onclick="setPalette('forest')">
              <span class="palette-opt-left"><span class="palette-swatch" style="background:linear-gradient(135deg,#1f5c46 50%,#b57a29 50%);"></span><span>Scholar Forest</span></span>
              <span class="pal-check" aria-hidden="true"></span>
            </button>
            <button type="button" class="palette-opt" data-pal="indigo" role="menuitem" onclick="setPalette('indigo')">
              <span class="palette-opt-left"><span class="palette-swatch" style="background:linear-gradient(135deg,#27305a 50%,#d96b52 50%);"></span><span>Indigo &amp; Coral</span></span>
              <span class="pal-check" aria-hidden="true"></span>
            </button>
          </div>
        </div>
        <button type="button" id="themeToggleBtn" class="icon-btn" onclick="toggleTheme()" title="Toggle Light/Dark Mode" aria-label="Toggle light or dark mode">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
        </button>
        <button id="logoutBtn" class="btn btn-outline btn-sm desktop-logout hidden" onclick="logout()">Logout</button>
      </div>
    </div>
  </header>

  <div id="topQuotaStrip" class="hidden no-print" aria-label="Remaining limits">
    <div class="quota-strip-grid">
      <div class="quota-chip" id="qcTests">
        <span class="quota-chip-lbl">35-Q Tests Today</span>
        <span class="quota-chip-val" id="qcTestsVal">—</span>
        <span class="quota-chip-sub" id="qcTestsSub">—</span>
      </div>
      <div class="quota-chip clickable" id="qcRefuel" onclick="openPlansModal()" title="View plans & extra 35-Q packs">
        <span class="quota-chip-lbl">Extra 35-Q Refuel</span>
        <span class="quota-chip-val" id="qcRefuelVal">—</span>
        <span class="quota-chip-sub" id="qcRefuelSub">—</span>
      </div>
      <div class="quota-chip clickable" id="qcAi" onclick="openPlansModal()" title="AI Guru explanation quota">
        <span class="quota-chip-lbl">AI Guru Answers</span>
        <span class="quota-chip-val" id="qcAiVal">—</span>
        <span class="quota-chip-sub" id="qcAiSub">—</span>
      </div>
      <div class="quota-chip clickable" id="qcPdf" onclick="openPlansModal()" title="Notes & Master Notes PDF status">
        <span class="quota-chip-lbl">Notes &amp; PDFs</span>
        <span class="quota-chip-val" id="qcPdfVal">—</span>
        <span class="quota-chip-sub" id="qcPdfSub">—</span>
      </div>
    </div>
  </div>

  <div class="container">

    <div id="authView" class="card">
      <span class="kicker">Class 10 SSC 2027</span>
      <h2 id="authTitle" style="font-size:1.5rem; margin-bottom:4px;">Welcome back</h2>
      <p style="color:var(--muted); font-size:0.9rem; margin-bottom:16px;">Maharashtra State Board study studio</p>
      <div id="nameGroup" class="hidden">
        <label>Student Name</label>
        <input id="authName" type="text" placeholder="Enter your full name" />
        <label>Phone Number</label>
        <input id="authPhone" type="tel" placeholder="10-digit mobile number" />
      </div>
      <label>Email</label>
      <input id="authEmail" type="email" placeholder="student@example.com" />
      <label>Password</label>
      <input id="authPassword" type="password" placeholder="Min 4 characters" onkeydown="if(event.key==='Enter') submitAuth()" />
      <button id="authSubmitBtn" class="btn btn-primary" style="width:100%; margin-top:18px;" onclick="submitAuth()">Log In</button>
      <p style="text-align:center; margin-top:16px; font-size:0.88rem; color:var(--muted);">
        <span id="authToggleText">New student?</span>
        <a href="#" onclick="toggleAuthMode(); return false;" style="color:var(--accent); font-weight:600; text-decoration:none;" id="authToggleLink">Create Account</a>
      </p>
    </div>

    <div id="homeView" class="hidden">
      <div class="card home-hero-card">
        <div>
          <h3 id="welcomeUser">Hello!</h3>
          <p id="usageSummary" class="home-hero-sub"></p>
        </div>
        <button class="btn btn-outline btn-sm" onclick="openPlansModal()">Manage Plan</button>
      </div>
      <div id="planShowcaseBanner" class="card showcase-card hidden">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px;">
          <div style="max-width:640px;">
            <span class="kicker">Free Preview Active</span>
            <h3 style="margin-top:2px; font-size:1.14rem;">Study freely first — unlock all 56 chapters when ready</h3>
            <p style="color:var(--muted); font-size:0.88rem; margin-top:4px; line-height:1.5;">
              You have <strong>1 chapter per subject free</strong> to try everything. One simple pass unlocks the full season until 15 Mar 2027 — no auto-renewal.
            </p>
          </div>
          <button class="btn btn-accent" onclick="openPlansModal()">See Simple Plans</button>
        </div>
      </div>
      <div class="grid-2">
        <div class="card mode-box">
          <div>
            <span class="kicker">01 · Chapter Practice</span>
            <h2>Chapter-Wise Study</h2>
            <p>Read Sagar Sir's Master Notes, take focused 35-question AI Guru tests, or print Today's Solved MCQ Report.</p>
          </div>
          <button id="openChapterBtn" class="btn btn-primary" style="width:100%;" onclick="openChapterWise(this)">Open Chapter-Wise Study →</button>
        </div>
        <div class="card mode-box">
          <div>
            <span class="kicker">02 · Full Syllabus</span>
            <h2>Comprehensive Study</h2>
            <p>Mixed-syllabus practice in Round 1, Round 2, and Round 3 with PYQ tags, AI Guru explanations, and Mock PDF export.</p>
          </div>
          <button class="btn btn-accent" style="width:100%;" onclick="openComprehensive()">Open Comprehensive Study →</button>
        </div>
      </div>
    </div>

    <div id="chapterView" class="hidden">
      <button class="back-link-btn mobile-only-back no-print" onclick="showView('homeView')">← Home</button>
      <div class="card no-print">
        <h2 style="margin-bottom:10px; font-size:1.35rem;">Chapter-Wise Study</h2>
        <div class="grid-2">
          <div><label>Subject</label><select id="cwSubject" onchange="populateChapters()"></select></div>
          <div><label>Chapter</label><select id="cwChapter"></select></div>
        </div>
        <div id="cwActionBar" style="display:flex; flex-wrap:wrap; gap:10px; margin-top:16px;">
          <button id="btnMasterNotes" class="btn btn-outline" onclick="openMasterNotes(this)">Read Master Notes</button>
          <button id="btnStartTest" class="btn btn-primary" onclick="startChapterTest(false, this)">Start 35-Q AI Guru Test</button>
          <button id="btnTodaysNotes" class="btn btn-accent" onclick="generateNotes(this)">Today's Notes</button>
        </div>
        <div id="cwInlineStatus" class="inline-status hidden" role="status" aria-live="polite">
          <span class="btn-spinner" style="border-color:rgba(56,189,248,0.28); border-top-color:var(--primary);"></span>
          <span id="cwInlineStatusText">Loading...</span>
        </div>
      </div>
      <div id="todaysNotesWrap" class="card hidden">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:6px;">
          <h3 id="notesTitle">Today's Solved MCQ Report</h3>
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;" class="no-print">
            <button class="btn btn-outline btn-xs" onclick="clearSolvedHistory()" title="Reset saved MCQ history">Reset History</button>
            <button class="btn btn-primary btn-sm" onclick="printNotesOrMock()">⬇ Save / Print PDF</button>
          </div>
        </div>
        <div id="reportFilterBar" class="report-filter-bar no-print">
          <button type="button" class="report-pill active" data-scope="chapter" onclick="switchReportScope('chapter', this)">This Chapter</button>
          <button type="button" class="report-pill" data-scope="today" onclick="switchReportScope('today', this)">Today (All)</button>
          <button type="button" class="report-pill" data-scope="wrong" onclick="switchReportScope('wrong', this)">Mistakes Only</button>
          <button type="button" class="report-pill" data-scope="all" onclick="switchReportScope('all', this)">All Recent</button>
        </div>
        <div id="notesBody" style="line-height:1.58; font-size:0.94rem;"></div>
        <div class="report-print-footer">Samutkarsh Digital (Hari's Edutech) • Personal Solved MCQ Revision Report • SSC 2027</div>
      </div>
      <div id="cwMcqWrap" class="hidden">
        <div class="card no-print">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <div><strong id="cwTestHeading">Chapter Test</strong><span id="cwScore" class="badge" style="margin-left:8px;">Score: 0 / 35</span></div>
            <button id="btnRegenTest" class="btn btn-outline btn-sm" onclick="startChapterTest(true, this)">Generate 35 Fresh Questions</button>
          </div>
          <div class="quiz-progress-head" style="margin-top:12px; margin-bottom:0;">
            <span id="cwQPosLabel">Question 1 of 35</span>
            <span id="cwAnsweredLabel" style="color:var(--muted);">Answered: 0 / 35</span>
          </div>
          <div class="quiz-progress-track"><div class="quiz-progress-fill" id="cwProgressFill"></div></div>
        </div>
        <div class="quiz-workspace-grid">
          <div>
            <div id="cwQuestionsList"></div>
            <div class="quiz-nav-bar no-print">
              <button type="button" id="cwPrevBtn" class="btn btn-outline" onclick="navigateCw(-1)">← Previous</button>
              <span id="cwNavCounter" style="font-size:0.8rem; font-weight:600; color:var(--muted);">1 / 35</span>
              <button type="button" id="cwNextBtn" class="btn btn-primary" onclick="navigateCw(1)">Next Question →</button>
            </div>
          </div>
          <aside class="quiz-aside-sticky no-print">
            <div class="q-palette-card">
              <div class="q-palette-head">
                <span>Question Palette</span>
                <div class="q-palette-legend">
                  <span><span class="q-legend-dot cur"></span>Current</span>
                  <span><span class="q-legend-dot right"></span>Right</span>
                  <span><span class="q-legend-dot wrong"></span>Wrong</span>
                  <span><span class="q-legend-dot"></span>Left</span>
                </div>
              </div>
              <div id="cwPaletteGrid" class="q-palette-grid"></div>
            </div>
          </aside>
        </div>
      </div>
    </div>

    <div id="compView" class="hidden">
      <button class="back-link-btn mobile-only-back no-print" onclick="showView('homeView')">← Home</button>
      <div class="card no-print">
        <h2 style="margin-bottom:6px; font-size:1.35rem;">Comprehensive Study</h2>
        <label>Select Subject</label>
        <select id="compSubject">
          <option value="Science">Science</option>
          <option value="Mathematics">Mathematics</option>
          <option value="History">History</option>
          <option value="Political Science">Political Science</option>
          <option value="Geography">Geography</option>
        </select>
        <div id="compRoundBar" style="display:flex; flex-wrap:wrap; gap:10px; margin-top:16px;">
          <button class="btn btn-primary" data-round="1" onclick="loadCompRound(1, this)">Round 1</button>
          <button class="btn btn-primary" data-round="2" onclick="loadCompRound(2, this)">Round 2</button>
          <button class="btn btn-primary" data-round="3" onclick="loadCompRound(3, this)">Round 3</button>
        </div>
        <div id="compInlineStatus" class="inline-status hidden" role="status" aria-live="polite">
          <span class="btn-spinner" aria-hidden="true"></span>
          <span id="compInlineStatusText">Loading round...</span>
        </div>
      </div>
      <div id="compQuestionsWrap" class="hidden">
        <div class="card no-print">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <strong id="compHeading">Comprehensive Round</strong>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button class="btn btn-outline btn-sm" onclick="openSolvedReportFromComp(this)">My Mistakes Report</button>
              <button class="btn btn-accent btn-sm" onclick="exportCompMockPdf()">Save Mock PDF</button>
            </div>
          </div>
          <div class="quiz-progress-head" style="margin-top:12px; margin-bottom:0;">
            <span id="compQPosLabel">Question 1</span>
            <span id="compAnsweredLabel" style="color:var(--muted);">Answered: 0</span>
          </div>
          <div class="quiz-progress-track"><div class="quiz-progress-fill" id="compProgressFill"></div></div>
        </div>
        <div class="quiz-workspace-grid">
          <div>
            <div id="compQuestionsList"></div>
            <div class="quiz-nav-bar no-print">
              <button type="button" id="compPrevBtn" class="btn btn-outline" onclick="navigateComp(-1)">← Previous</button>
              <span id="compNavCounter" style="font-size:0.8rem; font-weight:600; color:var(--muted);">1 / 1</span>
              <button type="button" id="compNextBtn" class="btn btn-primary" onclick="navigateComp(1)">Next Question →</button>
            </div>
          </div>
          <aside class="quiz-aside-sticky no-print">
            <div class="q-palette-card">
              <div class="q-palette-head">
                <span>Question Palette</span>
                <div class="q-palette-legend">
                  <span><span class="q-legend-dot cur"></span>Current</span>
                  <span><span class="q-legend-dot right"></span>Right</span>
                  <span><span class="q-legend-dot wrong"></span>Wrong</span>
                  <span><span class="q-legend-dot"></span>Left</span>
                </div>
              </div>
              <div id="compPaletteGrid" class="q-palette-grid"></div>
            </div>
          </aside>
        </div>
      </div>
    </div>

  </div>

  <!-- ANDROID-STYLE MOBILE BOTTOM NAVIGATION -->
  <nav id="mobileBottomNav" class="hidden no-print" aria-label="Mobile navigation">
    <button type="button" class="mob-tab active" data-nav="homeView" onclick="showView('homeView')">
      <span class="mob-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg></span>
      <span>Home</span>
    </button>
    <button type="button" class="mob-tab" data-nav="chapterView" onclick="openChapterWise()">
      <span class="mob-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg></span>
      <span>Chapters</span>
    </button>
    <button type="button" class="mob-tab" data-nav="compView" onclick="openComprehensive()">
      <span class="mob-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 12 3 3 7-7"/></svg></span>
      <span>Rounds</span>
    </button>
    <button type="button" class="mob-tab" data-nav="plansModal" onclick="openPlansModal()">
      <span class="mob-pill"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 6.9L12 17.5 5.7 21l1.5-6.9L2 9.3l7-.8z"/></svg></span>
      <span>Plans</span>
    </button>
  </nav>

  <!-- MODERN PROTECTED E-BOOK READER (Native top-layer <dialog>) -->
  <dialog id="pdfReaderDialog" data-read-mode="light" aria-labelledby="pdfTitle" oncontextmenu="return false;" ondragstart="return false;" oncopy="return false;" oncut="return false;">
    <div class="pdf-topbar">
      <div class="pdf-title-wrap">
        <button type="button" class="pdf-icon-btn" onclick="closePdfReader()" title="Back to Chapter" aria-label="Back to Chapter">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <div class="pdf-title-stack">
          <span id="pdfTitle">Master Notes</span>
          <span class="pdf-subtitle">
            <span class="pdf-shield-dot" aria-hidden="true"></span>
            <span id="pdfSubtitleText">Protected E-Book • Page 1</span>
          </span>
        </div>
      </div>
      <div class="pdf-top-actions">
        <div class="pdf-mode-group" role="group" aria-label="Reading comfort mode">
          <button type="button" class="pdf-mode-btn active" data-rm="light" onclick="setReaderMode('light')">Light</button>
          <button type="button" class="pdf-mode-btn" data-rm="sepia" onclick="setReaderMode('sepia')">Sepia</button>
          <button type="button" class="pdf-mode-btn" data-rm="dim" onclick="setReaderMode('dim')">Dim</button>
        </div>
        <button type="button" id="pdfDownloadBtn" class="btn btn-xs btn-locked" onclick="downloadCurrentPdf()" aria-disabled="true" title="Pro Plan (₹349) required">🔒 PDF</button>
        <button type="button" id="pdfNativeFsBtn" class="pdf-icon-btn" onclick="toggleNativeFullscreen()" title="Toggle Fullscreen" aria-label="Toggle Fullscreen">⛶</button>
        <button type="button" class="pdf-icon-btn" onclick="closePdfReader()" title="Close Reader" aria-label="Close Reader">✕</button>
      </div>
      <div class="pdf-progress-track" aria-hidden="true"><div id="pdfProgressFill" class="pdf-progress-fill"></div></div>
    </div>

    <div class="pdf-viewport-shell">
      <div id="pdfViewport" class="pdf-viewport">
        <div id="pdfCanvasStage" class="pdf-canvas-stage">
          <canvas id="pdfCanvas"></canvas>
        </div>
      </div>
      <div id="pdfScrambleOverlay" class="pdf-scramble-overlay" aria-hidden="true"></div>
      <div id="pdfLiveWatermark" class="pdf-live-watermark" style="top:14%; left:10%;"></div>
      <div id="pdfLoading" class="pdf-loading hidden">
        <div class="loader-ring" style="width:36px; height:36px; margin:0;"></div>
        <span id="pdfLoadingText">Loading page...</span>
      </div>
      <div id="pdfSecurityCurtain" class="pdf-security-curtain hidden">
        <div class="pdf-warning-card">
          <div class="pdf-warn-icon">🛡️</div>
          <div id="pdfCurtainBadge" class="pdf-warn-badge">SECURITY SHIELD</div>
          <h3 id="pdfCurtainTitle">Did you try to screenshot?</h3>
          <p id="pdfCurtainMsg">Copying copyrighted material without permission is a criminal offence. Content is watermarked to your account.</p>
          <div id="pdfCurtainLaw" class="pdf-warn-law">⚠️ Warning: Screenshots, screen recording &amp; printing are strictly prohibited. Repeat attempts suspend your account for 5 hours.</div>
          <button type="button" class="btn btn-primary" style="width:100%;" onclick="dismissSecurityCurtain()">I Understand — Resume Reading</button>
        </div>
      </div>
      <div id="pdfReaderToast" class="pdf-reader-toast hidden"></div>
    </div>

    <div class="pdf-dock-wrap">
      <div class="pdf-dock">
        <input type="range" id="pdfPageSlider" min="1" max="1" value="1" oninput="onPdfSliderInput(this.value)" onchange="onPdfSliderChange(this.value)" aria-label="Jump to page" />
        <div class="pdf-dock-row">
          <div class="pdf-nav-group">
            <button type="button" id="pdfPrevBtn" class="pdf-icon-btn" onclick="changePdfPage(-1)" aria-label="Previous Page" title="Previous Page">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <div class="pdf-page-jump" title="Type a page number and press Enter">
              <input id="pdfPageJumpInput" type="number" min="1" value="1" onkeydown="if(event.key==='Enter') jumpToPdfPage(this.value)" onblur="jumpToPdfPage(this.value)" aria-label="Current page number" />
              <span id="pdfPageInfo">/ 1</span>
            </div>
            <button type="button" id="pdfNextBtn" class="pdf-icon-btn" onclick="changePdfPage(1)" aria-label="Next Page" title="Next Page">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          </div>
          <div class="pdf-mode-group pdf-mode-group-mob" role="group" aria-label="Reading mode">
            <button type="button" class="pdf-mode-btn active" data-rm="light" onclick="setReaderMode('light')">L</button>
            <button type="button" class="pdf-mode-btn" data-rm="sepia" onclick="setReaderMode('sepia')">S</button>
            <button type="button" class="pdf-mode-btn" data-rm="dim" onclick="setReaderMode('dim')">D</button>
          </div>
          <div class="pdf-zoom-group">
            <button type="button" class="pdf-icon-btn" onclick="adjustPdfZoom(-0.25)" title="Zoom Out" aria-label="Zoom Out">−</button>
            <button type="button" id="pdfZoomLabel" onclick="resetPdfZoom()" title="Reset Fit Width">Fit</button>
            <button type="button" class="pdf-icon-btn" onclick="adjustPdfZoom(0.25)" title="Zoom In" aria-label="Zoom In">+</button>
          </div>
        </div>
      </div>
    </div>
  </dialog>

  <!-- PLANS MODAL -->
  <div id="plansModal" class="modal-bg hidden" onclick="if(event.target===this) closePlansModal()">
    <div class="modal">
      <div class="sheet-handle" aria-hidden="true"></div>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
        <h3>Simple, Student-Friendly Plans</h3>
        <button class="icon-btn" onclick="closePlansModal()" aria-label="Close">✕</button>
      </div>
      <p style="font-size:0.85rem; color:var(--muted); line-height:1.5;">
        Pay <strong>only once</strong> for the full SSC 2027 exam season (valid until <strong>15 Mar 2027</strong>). No monthly subscription trap, no auto-debit.
      </p>

      <div class="plan-free-note">
        <strong>Already free for everyone:</strong> Try 1 chapter per subject with 2 practice tests/day, smart solved-MCQ reports &amp; 5 AI Guru explanations. Upgrade only if you feel it truly helps you.
      </div>

      <div class="plan-section-label">1. Pick your full-season pass</div>
      <div id="proActiveNotice" class="plan-free-note hidden">
        <strong>You already have Pro Pass!</strong> All 56 chapter Master Notes PDF downloads, unlimited revision reports, practice tests, and full AI Guru help are unlocked until <strong>15 Mar 2027</strong>.
      </div>
      <div class="plan-grid">
        <div class="plan-tile selected" data-code="PLUS" data-label="Plus Pass" data-price="229" onclick="selectPlanTile(this)">
          <div class="plan-tile-head"><strong>Plus Pass</strong><span class="plan-price">₹229</span></div>
          <div class="plan-tagline">Best for steady daily revision</div>
          <ul>
            <li>Read all <strong>56 chapters</strong> in-app (view-only)</li>
            <li>Up to <strong>5 practice tests</strong> (35 Qs) every day</li>
            <li><strong>Unlimited</strong> Today's Solved MCQ Reports (in-app)</li>
            <li><strong>30 AI Guru</strong> doubt explanations included</li>
          </ul>
        </div>
        <div class="plan-tile" data-code="PRO" data-label="Pro Pass" data-price="349" onclick="selectPlanTile(this)">
          <div class="plan-tile-head"><strong>Pro Pass <span class="badge badge-pro">ALL-IN</span></strong><span class="plan-price">₹349</span></div>
          <div class="plan-tagline">Download, print &amp; study stress-free</div>
          <ul>
            <li><strong>Download &amp; print Master Notes PDFs</strong> for all <strong>56 chapters</strong></li>
            <li>Save them to your phone/laptop &amp; open anytime offline</li>
            <li>Practice tests <strong>without small daily caps</strong></li>
            <li><strong>Full AI Guru</strong> help + <strong>print/save Mistake Report &amp; Mock PDFs</strong></li>
          </ul>
        </div>
      </div>

      <details id="planAddonsSection" class="plan-addons-box">
        <summary>▸ On Free or Plus? Optional small add-ons (only if needed)</summary>
        <p class="plan-addons-hint">Pro students already have these included. These are just quick boosts for Free/Plus students during unit tests or prelims.</p>
        <div class="plan-grid" style="margin-bottom:4px;">
          <div class="plan-tile" data-code="REFILL_WEEKLY" data-label="7-Day Extra Practice" data-price="49" onclick="selectPlanTile(this)">
            <div class="plan-tile-head"><strong>7-Day Extra Practice</strong><span class="plan-price">₹49</span></div>
            <ul><li>Extra 35-Q chapter tests for 7 days</li><li>Great for unit test week</li></ul>
          </div>
          <div class="plan-tile" data-code="REFILL_MONTHLY" data-label="30-Day Extra Practice" data-price="79" onclick="selectPlanTile(this)">
            <div class="plan-tile-head"><strong>30-Day Extra Practice</strong><span class="plan-price">₹79</span></div>
            <ul><li>Extra 35-Q chapter tests for 30 days</li><li>Best during prelims month</li></ul>
          </div>
          <div class="plan-tile plan-tile-full" data-code="AI_GURU_MONTHLY" data-label="AI Guru Helper (30 days)" data-price="49" onclick="selectPlanTile(this)">
            <div class="plan-tile-head"><strong>AI Guru Helper — 30 Days</strong><span class="plan-price">₹49</span></div>
            <ul><li>Unlock step-by-step AI Guru doubt explanations on Comprehensive rounds for 30 days</li></ul>
          </div>
        </div>
      </details>

      <button id="cashfreePayBtn" class="btn btn-primary" style="width:100%; margin-top:12px;" onclick="startCashfreeCheckout()">
        Continue with <span id="payPlanLabel">Plus Pass</span> (<span id="payAmountText">₹229</span>) →
      </button>
      <div class="plan-reassure">
        Secure payment via Cashfree • Activates automatically • Fair-use limits apply only to brand-new AI generations so cached study help stays fast &amp; available for everyone.
      </div>

      <details class="fallback-box">
        <summary style="cursor:pointer; font-size:0.83rem; font-weight:700;">Having trouble? Manual HDFC UPI UTR Verification</summary>
        <div style="text-align:center; margin:10px 0;">
          <img src="./assets/static_upi_qr.png" alt="UPI QR" style="width:150px; border-radius:10px;" onerror="this.style.display='none'" />
          <p style="font-size:0.82rem; margin-top:4px;">UPI ID: <span id="upiIdDisplay">8177802196@hdfc</span></p>
        </div>
        <label>12-Digit UTR Number</label>
        <input id="utrInput" type="text" placeholder="e.g. 436512345678" />
        <button id="verifyPayBtn" class="btn btn-outline" style="width:100%; margin-top:10px;" onclick="submitUpiVerification()">Verify UTR</button>
      </details>
    </div>
  </div>

  <!-- FULL-SCREEN 5-HOUR ACCOUNT SUSPENSION LOCK -->
  <div id="suspendedOverlay" class="suspended-overlay hidden" role="alertdialog" aria-modal="true" aria-labelledby="suspTitle">
    <div class="suspended-card">
      <div class="susp-icon">🔒</div>
      <div class="susp-pill">ACCOUNT LOCKED • 5-HOUR SUSPENSION</div>
      <h2 id="suspTitle">Your account is suspended for 5 hours</h2>
      <p class="susp-msg">
        Copying copyrighted material without permission is a <strong>criminal offence</strong>. Your account has been temporarily locked after repeated screenshot/copying attempts. Nothing inside the app will work until the suspension ends or Admin revokes it.
      </p>
      <div id="suspReason" class="susp-reason hidden"></div>
      <div class="susp-timer-box">
        <div class="susp-timer-lbl">Time Remaining</div>
        <div id="suspCountdown" class="susp-timer-val">05:00:00</div>
        <div id="suspUnlockAt" class="susp-timer-sub">Unlocks after 5 hours</div>
      </div>
      <div class="susp-wa-box">
        <div class="susp-wa-lbl">Contact Admin on WhatsApp to Request Review</div>
        <div id="suspWaNumber" class="susp-wa-num">8177802196</div>
        <div class="susp-wa-actions">
          <a id="suspWaLink" class="btn-whatsapp" href="https://wa.me/918177802196" target="_blank" rel="noopener">💬 WhatsApp Admin</a>
          <button type="button" class="btn btn-outline btn-sm" style="color:#f4eef7; border-color:rgba(134,239,172,0.4); background:rgba(255,255,255,0.06);" onclick="copyAdminWhatsapp()">Copy Number</button>
        </div>
      </div>
      <div class="susp-footer-btns">
        <button type="button" id="suspCheckBtn" class="btn btn-primary btn-sm" onclick="checkSuspensionStatus(this)">↻ Check Status</button>
        <button type="button" class="btn btn-outline btn-sm" style="color:#d5cedc; border-color:rgba(255,255,255,0.22); background:transparent;" onclick="logout()">Log Out</button>
      </div>
    </div>
  </div>

  <div id="toast" class="toast hidden"></div>

  <script>
    const API_URL = 'https://script.google.com/macros/s/AKfycbzf9Y6GxHwW_wlutBsqmSrhO5w2sImktfkRydfeMmtG5l5rwLcbq8ZIxsNLovspOWNpmQ/exec';
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

    let authMode = 'login', token = localStorage.getItem('sd_token') || '', profile = null;
    let chaptersData = [], selectedPlanCode = 'PLUS', cwScore = 0, deferredInstallPrompt = null;
    let currentCwQuestions = [], currentCwMeta = { subject: '', chapterKey: '', chapterName: '', batchNumber: 0 };
    let cwCurrentIdx = 0, cwAnswerMap = {};
    let currentCompQuestions = [], currentCompMeta = { subject: '', roundNum: 0 };
    let compCurrentIdx = 0, compAnswerMap = {};
    let activeReportScope = 'chapter';

    // ---------------- LOADING & DOUBLE-TAP PROTECTION STATE ----------------
    let activeApiRequests = 0;
    const inFlightActions = new Set();
    let loaderTimerInterval = null;
    let loaderOverlayCount = 0;
    let loaderStartMs = 0;
    let loaderBaseSub = "Please wait — don't tap again.";

    function startTopBar_() {
      activeApiRequests++;
      document.getElementById('topProgressBar')?.classList.remove('hidden');
    }

    function stopTopBar_() {
      activeApiRequests = Math.max(0, activeApiRequests - 1);
      if (activeApiRequests === 0) {
        document.getElementById('topProgressBar')?.classList.add('hidden');
      }
    }

    function showGlobalLoader_(title, sub, stepLabel) {
      loaderOverlayCount++;
      const el = document.getElementById('globalLoader');
      const titleEl = document.getElementById('globalLoaderTitle');
      const subEl = document.getElementById('globalLoaderSub');
      const stepEl = document.getElementById('globalLoaderStep');
      const fillEl = document.getElementById('globalLoaderFill');
      const timerEl = document.getElementById('globalLoaderTimer');

      titleEl.textContent = title || 'Loading...';
      loaderBaseSub = sub || "Please wait — don't tap again.";
      subEl.textContent = loaderBaseSub;
      if (stepEl) {
        if (stepLabel) {
          stepEl.textContent = stepLabel;
          stepEl.classList.remove('hidden');
        } else {
          stepEl.classList.add('hidden');
        }
      }

      if (loaderOverlayCount === 1) {
        loaderStartMs = Date.now();
        fillEl.style.width = '12%';
        timerEl.textContent = '0s elapsed';
        el.classList.remove('hidden');
        clearInterval(loaderTimerInterval);
        loaderTimerInterval = setInterval(() => {
          const secs = Math.floor((Date.now() - loaderStartMs) / 1000);
          timerEl.textContent = `${secs}s elapsed`;
          // Smooth easing progress that approaches 92% and never freezes at 100% until finished
          const pct = Math.min(92, Math.round(12 + (1 - Math.exp(-secs / 7)) * 80));
          fillEl.style.width = `${pct}%`;
          if (secs >= 5) {
            subEl.textContent = 'Still working — this can take a few seconds. Please keep this page open.';
          }
        }, 500);
      }
    }

    function updateLoaderStage_(title, sub, pct, stepLabel) {
      const titleEl = document.getElementById('globalLoaderTitle');
      const subEl = document.getElementById('globalLoaderSub');
      const stepEl = document.getElementById('globalLoaderStep');
      const fillEl = document.getElementById('globalLoaderFill');
      if (title && titleEl) titleEl.textContent = title;
      if (sub && subEl) { loaderBaseSub = sub; subEl.textContent = sub; }
      if (stepLabel && stepEl) { stepEl.textContent = stepLabel; stepEl.classList.remove('hidden'); }
      if (typeof pct === 'number' && fillEl) fillEl.style.width = `${pct}%`;
    }

    function prefersReducedMotion_() {
      return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    // Gives fast/cached responses a natural, polished AI preparation feel without adding delay to slow requests.
    async function paceWithStages_(startMs, minMs, stages, onStage) {
      const timers = [];
      const count = stages.length;
      if (count > 0 && !prefersReducedMotion_()) {
        const stepGap = Math.max(420, Math.floor(minMs / count));
        stages.forEach((st, idx) => {
          if (idx === 0) {
            onStage(st, idx);
          } else {
            timers.push(setTimeout(() => onStage(st, idx), idx * stepGap));
          }
        });
      } else if (count > 0) {
        onStage(stages[0], 0);
      }
      return {
        finish: async () => {
          const waitLeft = prefersReducedMotion_() ? 0 : Math.max(0, minMs - (Date.now() - startMs));
          if (waitLeft > 0) {
            await new Promise(r => setTimeout(r, waitLeft));
          }
          timers.forEach(clearTimeout);
          if (count > 0) onStage(stages[count - 1], count - 1);
        },
        cancel: () => timers.forEach(clearTimeout)
      };
    }

    function hideGlobalLoader_() {
      loaderOverlayCount = Math.max(0, loaderOverlayCount - 1);
      if (loaderOverlayCount === 0) {
        const fillEl = document.getElementById('globalLoaderFill');
        fillEl.style.width = '100%';
        clearInterval(loaderTimerInterval);
        loaderTimerInterval = null;
        setTimeout(() => {
          if (loaderOverlayCount === 0) {
            document.getElementById('globalLoader')?.classList.add('hidden');
            document.getElementById('globalLoaderStep')?.classList.add('hidden');
            fillEl.style.width = '12%';
          }
        }, 120);
      }
    }

    function setBtnBusy_(btn, busyLabel) {
      if (!btn || btn.dataset.busy === '1') return () => {};
      const origHtml = btn.innerHTML;
      const origDisabled = btn.disabled;
      btn.dataset.busy = '1';
      btn.disabled = true;
      btn.innerHTML = `<span class="btn-spinner" aria-hidden="true"></span><span>${busyLabel}</span>`;
      return () => {
        btn.innerHTML = origHtml;
        btn.disabled = origDisabled;
        delete btn.dataset.busy;
      };
    }

    function setGroupDisabled_(selectorOrIds, disabled) {
      const list = Array.isArray(selectorOrIds)
        ? selectorOrIds.map(id => document.getElementById(id)).filter(Boolean)
        : Array.from(document.querySelectorAll(selectorOrIds));
      list.forEach(el => {
        if (disabled) {
          if (!el.dataset.prevDisabled) el.dataset.prevDisabled = el.disabled ? '1' : '0';
          el.disabled = true;
        } else {
          if (el.dataset.busy !== '1') {
            el.disabled = el.dataset.prevDisabled === '1';
          }
          delete el.dataset.prevDisabled;
        }
      });
    }

    async function runLockedAction_(lockKey, btn, busyLabel, opts, fn) {
      if (inFlightActions.has(lockKey)) return;
      inFlightActions.add(lockKey);

      const restoreBtn = setBtnBusy_(btn, busyLabel);
      const inlineBox = opts.inlineBoxId ? document.getElementById(opts.inlineBoxId) : null;
      const inlineText = opts.inlineTextId ? document.getElementById(opts.inlineTextId) : null;
      if (inlineBox) {
        if (inlineText && opts.overlayTitle) inlineText.textContent = opts.overlayTitle;
        inlineBox.classList.remove('hidden');
      }
      if (opts.disableControls) setGroupDisabled_(opts.disableControls, true);
      if (opts.overlay) showGlobalLoader_(opts.overlayTitle, opts.overlaySub);

      try {
        return await fn();
      } finally {
        if (opts.overlay) hideGlobalLoader_();
        if (opts.disableControls) setGroupDisabled_(opts.disableControls, false);
        if (inlineBox) inlineBox.classList.add('hidden');
        restoreBtn();
        inFlightActions.delete(lockKey);
      }
    }

    // E-Book Reader & Anti-Piracy State (deliberately no persistent global base64 string)
    const ADMIN_WHATSAPP = '8177802196';
    const STRIKE_LIMIT = 2;
    const SUSPENSION_HOURS = 5;
    let pdfDoc = null, pdfPageNum = 1, pdfZoom = 1.0, pdfRenderTask = null;
    let currentChapterKey = '', currentPdfFileName = '', pdfWatermarkText = '', currentPdfAllowDownload = false;
    let pdfWatermarkTimer = null, pdfToastTimer = null, pdfShieldTimeout = null, pdfResizeTimer = null;
    let origGetDisplayMedia = null;
    let readerMode = localStorage.getItem('sd_reader_mode') || 'light';
    let lastStrikeTriggerMs = 0, pdfIgnoreBlurUntil = 0, suspTimerInterval = null;

    if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
    window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstallPrompt = e; document.getElementById('installAppBtn').classList.remove('hidden'); });
    async function installPwa() { if (!deferredInstallPrompt) return showToast('Use Chrome menu -> Install App.'); deferredInstallPrompt.prompt(); await deferredInstallPrompt.userChoice; deferredInstallPrompt = null; }

    const PALETTE_META_ = {
      plum: { name: 'Royal Purple', light: '#f6f4fa', dark: '#151120' },
      sapphire: { name: 'Royal Sapphire', light: '#f4f7fb', dark: '#0f1522' },
      forest: { name: 'Scholar Forest', light: '#f4f8f6', dark: '#101916' },
      indigo: { name: 'Indigo & Coral', light: '#f6f7fb', dark: '#111521' }
    };
    let currentPalette = localStorage.getItem('sd_palette') || 'plum';
    if (!PALETTE_META_[currentPalette]) currentPalette = 'plum';

    function applyPalette_() {
      document.body.setAttribute('data-palette', currentPalette);
      document.querySelectorAll('#paletteMenu .palette-opt').forEach(el => {
        const active = el.dataset.pal === currentPalette;
        el.classList.toggle('active', active);
        const chk = el.querySelector('.pal-check');
        if (chk) chk.textContent = active ? '✓' : '';
      });
      applyThemeIcon_();
    }
    function setPalette(pal) {
      if (!PALETTE_META_[pal]) return;
      currentPalette = pal;
      localStorage.setItem('sd_palette', pal);
      applyPalette_();
      closePaletteMenu_();
      showToast(`${PALETTE_META_[pal].name} theme applied`);
    }
    function togglePaletteMenu(e) {
      if (e) e.stopPropagation();
      const menu = document.getElementById('paletteMenu');
      const btn = document.getElementById('paletteToggleBtn');
      if (!menu) return;
      const open = menu.classList.toggle('hidden') === false;
      if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    function closePaletteMenu_() {
      const menu = document.getElementById('paletteMenu');
      const btn = document.getElementById('paletteToggleBtn');
      if (menu) menu.classList.add('hidden');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
    document.addEventListener('click', (e) => {
      const wrap = document.getElementById('paletteWrap');
      if (wrap && !wrap.contains(e.target)) closePaletteMenu_();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePaletteMenu_(); });

    function applyThemeIcon_() {
      const isDark = document.body.classList.contains('dark');
      const meta = document.getElementById('metaThemeColor');
      const palMeta = PALETTE_META_[currentPalette] || PALETTE_META_.plum;
      if (meta) meta.setAttribute('content', isDark ? palMeta.dark : palMeta.light);
      const btn = document.getElementById('themeToggleBtn');
      if (btn) {
        btn.innerHTML = isDark
          ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
          : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
      }
    }
    if (localStorage.getItem('sd_theme') !== 'light') document.body.classList.add('dark');
    applyPalette_();
    function toggleTheme() {
      document.body.classList.toggle('dark');
      localStorage.setItem('sd_theme', document.body.classList.contains('dark') ? 'dark' : 'light');
      applyThemeIcon_();
    }
    function showToast(msg) { const t = document.getElementById('toast'); t.textContent = msg; t.classList.remove('hidden'); clearTimeout(window._sdToastTimer); window._sdToastTimer = setTimeout(() => t.classList.add('hidden'), 3800); }
    function showReaderToast(msg) {
      const t = document.getElementById('pdfReaderToast');
      if (!t) return;
      t.textContent = msg;
      t.classList.remove('hidden');
      clearTimeout(pdfToastTimer);
      pdfToastTimer = setTimeout(() => t.classList.add('hidden'), 3200);
    }

    function cleanLatexText_(s) {
      return String(s || '')
        .replace(/\\text\{([^}]*)\}/g, (_, inner) => '\\text{' + inner.replace(/(?<!\\)_/g, '\\_') + '}')
        .replace(/\t(ext|imes|heta|o|au|an)\b/g, '\\t$1')
        .replace(/\f(rac|orall)\b/g, '\\f$1')
        .replace(/\r(ightarrow|ho)\b/g, '\\r$1');
    }
    function renderMath(el) {
      const root = el || document.body;
      const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      let node;
      while ((node = walk.nextNode())) {
        if (node.nodeValue && (node.nodeValue.includes('$') || node.nodeValue.includes('\\(') || node.nodeValue.includes('\\['))) {
          node.nodeValue = cleanLatexText_(node.nodeValue);
        }
      }
      if (window.renderMathInElement) {
        renderMathInElement(root, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\[', right: '\\]', display: true },
            { left: '\\(', right: '\\)', display: false }
          ],
          throwOnError: false,
          errorColor: 'inherit'
        });
      }
    }

    async function apiCall(action, payload = {}) {
      startTopBar_();
      try {
        const res = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action, token, payload }) });
        const data = await res.json();
        if (!data.ok) {
          if (data.suspended) {
            if (isReaderOpen()) closePdfReader();
            closePlansModal();
            showSuspendedLock_({
              suspended: true,
              strikeCount: data.strikeCount || STRIKE_LIMIT,
              suspendedUntil: data.suspendedUntil,
              lastStrikeReason: data.lastStrikeReason || '',
              adminWhatsapp: data.adminWhatsapp || ADMIN_WHATSAPP
            });
            throw new Error(data.error || 'Account suspended for 5 hours.');
          }
          if (data.upgradeRequired) {
            if (isReaderOpen()) closePdfReader();
            openPlansModal();
          }
          throw new Error(data.error || 'Request failed');
        }
        if (data.profile) {
          profile = data.profile;
          updateHeaderAndUsage();
          if (profile.suspended) {
            if (isReaderOpen()) closePdfReader();
            showSuspendedLock_(profile);
          }
        }
        return data;
      } finally {
        stopTopBar_();
      }
    }

    function showView(id) {
      ['authView', 'homeView', 'chapterView', 'compView'].forEach(v => {
        const el = document.getElementById(v);
        const isTarget = v === id;
        el.classList.toggle('hidden', !isTarget);
        if (isTarget) {
          el.classList.remove('view-enter');
          void el.offsetWidth;
          el.classList.add('view-enter');
        }
      });
      const signedIn = id !== 'authView' && !!profile;
      document.getElementById('topQuotaStrip')?.classList.toggle('hidden', !signedIn);
      document.getElementById('desktopNav')?.classList.toggle('hidden', !signedIn);
      document.getElementById('mobileBottomNav')?.classList.toggle('hidden', !signedIn);
      document.querySelectorAll('#desktopNav .nav-link, #mobileBottomNav .mob-tab').forEach(el => {
        el.classList.toggle('active', el.dataset.nav === id);
      });
    }

    function updateHeaderAndUsage() {
      if (!profile) return;
      document.getElementById('planBadge').textContent = profile.plan;
      ['planBadge', 'viewPlanBtn', 'logoutBtn'].forEach(id => document.getElementById(id).classList.remove('hidden'));
      document.getElementById('welcomeUser').textContent = 'Welcome, ' + profile.name;
      document.getElementById('planShowcaseBanner').classList.toggle('hidden', !!profile.isSubscribed);
      const u = profile.usage || {};
      const testsTxt = u.dailyMcqLimit === -1 ? 'Unlimited tests' : `${u.dailyMcqUsed}/${u.dailyMcqLimit} tests today`;
      const solvedCount = getSolvedHistory_().length;
      const notesTxt = solvedCount > 0 ? `${solvedCount} solved MCQs tracked` : "Today's Notes free";
      const aiTxt = u.compAiLimit === -1 ? 'Full AI Guru' : `${u.compAiUsed}/${u.compAiLimit} AI Guru used`;
      document.getElementById('usageSummary').textContent = `${profile.planName}  •  ${testsTxt}  •  ${notesTxt}  •  ${aiTxt}`;
      if (profile.upiId) document.getElementById('upiIdDisplay').textContent = profile.upiId;

      // Update always-visible top quota strip
      const strip = document.getElementById('topQuotaStrip');
      const authVisible = !document.getElementById('authView').classList.contains('hidden');
      if (strip) strip.classList.toggle('hidden', authVisible);

      const tVal = document.getElementById('qcTestsVal');
      const tSub = document.getElementById('qcTestsSub');
      const freshMax = Number(u.freshMcqDailyMax || 12);
      const freshUsed = Number(u.freshMcqUsedToday || 0);
      const freshLeft = Math.max(0, freshMax - freshUsed);
      if (u.dailyMcqLimit === -1) {
        tVal.textContent = 'Unlimited';
        tVal.className = 'quota-chip-val ok';
        tSub.textContent = `${freshLeft}/${freshMax} fresh AI sets left`;
      } else {
        const left = Math.max(0, Number(u.dailyMcqLimit || 0) - Number(u.dailyMcqUsed || 0));
        tVal.textContent = `${left} / ${u.dailyMcqLimit} left`;
        tVal.className = `quota-chip-val ${left === 0 ? 'low' : (left === 1 ? 'warn' : 'ok')}`;
        tSub.textContent = `${u.dailyMcqUsed} used today • resets 12 AM`;
      }

      const rVal = document.getElementById('qcRefuelVal');
      const rSub = document.getElementById('qcRefuelSub');
      if (profile.plan === 'PRO') {
        rVal.textContent = 'Included';
        rVal.className = 'quota-chip-val ok';
        rSub.textContent = `${freshLeft}/${freshMax} fresh extra 35-Q left`;
      } else if (profile.hasRefuel) {
        const days = Number(profile.refuelDaysLeft || 0);
        rVal.textContent = days > 0 ? `${days}d active` : 'Active';
        rVal.className = 'quota-chip-val ok';
        rSub.textContent = `${freshLeft}/${freshMax} fresh 35-Q left today`;
      } else {
        rVal.textContent = 'Not active';
        rVal.className = 'quota-chip-val';
        rSub.textContent = 'Tap for 7d/30d extra 35-Qs';
      }

      const aVal = document.getElementById('qcAiVal');
      const aSub = document.getElementById('qcAiSub');
      const aiFreshMax = Number(u.freshAiDailyMax || 40);
      const aiFreshUsed = Number(u.freshAiUsedToday || 0);
      const aiFreshLeft = Math.max(0, aiFreshMax - aiFreshUsed);
      if (u.compAiLimit === -1) {
        aVal.textContent = `${aiFreshLeft}/${aiFreshMax} fresh`;
        aVal.className = `quota-chip-val ${aiFreshLeft === 0 ? 'warn' : 'ok'}`;
        aSub.textContent = profile.hasAiGuruAddon && profile.plan !== 'PRO' && profile.aiGuruAddonDaysLeft
          ? `Add-On: ${profile.aiGuruAddonDaysLeft}d • Cached ∞`
          : 'Cached answers: Unlimited';
      } else {
        const aiLeft = Math.max(0, Number(u.compAiLimit || 0) - Number(u.compAiUsed || 0));
        aVal.textContent = `${aiLeft} / ${u.compAiLimit} left`;
        aVal.className = `quota-chip-val ${aiLeft === 0 ? 'low' : (aiLeft <= 2 ? 'warn' : 'ok')}`;
        aSub.textContent = `${u.compAiUsed} used total • ${profile.plan}`;
      }

      const pVal = document.getElementById('qcPdfVal');
      const pSub = document.getElementById('qcPdfSub');
      if (profile.allowPdfDownload) {
        pVal.textContent = 'All 56 PDFs';
        pVal.className = 'quota-chip-val ok';
        pSub.textContent = 'Notes Report: Free & ∞';
      } else {
        pVal.textContent = 'View-Only';
        pVal.className = 'quota-chip-val warn';
        pSub.textContent = 'Notes Report: Free • PDF on Pro';
      }
    }

    function toggleAuthMode() {
      authMode = authMode === 'login' ? 'register' : 'login';
      document.getElementById('nameGroup').classList.toggle('hidden', authMode === 'login');
      document.getElementById('authTitle').textContent = authMode === 'login' ? 'Welcome to Samutkarsh Digital' : 'Create Student Account';
      document.getElementById('authSubmitBtn').textContent = authMode === 'login' ? 'Log In' : 'Sign Up';
      document.getElementById('authToggleText').textContent = authMode === 'login' ? 'New student?' : 'Already have an account?';
      document.getElementById('authToggleLink').textContent = authMode === 'login' ? 'Create Account' : 'Log In';
    }

    async function submitAuth() {
      const btn = document.getElementById('authSubmitBtn');
      const isLogin = authMode === 'login';
      await runLockedAction_(
        'auth',
        btn,
        isLogin ? 'Signing in...' : 'Creating account...',
        {
          overlay: true,
          overlayTitle: isLogin ? 'Signing you in...' : 'Creating your account...',
          overlaySub: 'Checking your details securely.'
        },
        async () => {
          try {
            const res = await apiCall(isLogin ? 'login' : 'register', {
              email: document.getElementById('authEmail').value.trim(),
              password: document.getElementById('authPassword').value,
              name: document.getElementById('authName').value.trim(),
              phone: document.getElementById('authPhone').value.trim()
            });
            token = res.token; localStorage.setItem('sd_token', token); profile = res.profile;
            updateHeaderAndUsage();
            const effSusp = getEffectiveSuspension_();
            if (effSusp.suspended) {
              showSuspendedLock_(effSusp);
            } else {
              hideSuspendedLock_();
              showView('homeView');
              showToast('Signed in successfully!');
            }
          } catch (e) { showToast(e.message); }
        }
      );
    }

    function logout() {
      if (isReaderOpen()) closePdfReader();
      hideSuspendedLock_();
      localStorage.removeItem('sd_token'); token = ''; profile = null; chaptersData = [];
      ['planBadge', 'viewPlanBtn', 'logoutBtn', 'topQuotaStrip', 'desktopNav', 'mobileBottomNav'].forEach(id => document.getElementById(id)?.classList.add('hidden'));
      showView('authView');
    }

    async function openChapterWise(btn) {
      if (chaptersData.length > 0) {
        showView('chapterView');
        return;
      }
      await runLockedAction_(
        'open_chapters',
        btn || document.getElementById('openChapterBtn'),
        'Loading chapters...',
        {
          overlay: true,
          overlayTitle: 'Loading chapters...',
          overlaySub: 'Fetching your SSC 2027 syllabus list.'
        },
        async () => {
          try {
            const res = await apiCall('getChapters');
            chaptersData = res.chapters || [];
            const subjects = [...new Set(chaptersData.map(c => c.subject))];
            document.getElementById('cwSubject').innerHTML = subjects.map(s => `<option value="${s}">${s}</option>`).join('');
            populateChapters();
            showView('chapterView');
          } catch (e) { showToast(e.message); }
        }
      );
    }

    function populateChapters() {
      const subj = document.getElementById('cwSubject').value;
      const list = chaptersData.filter(c => c.subject === subj);
      document.getElementById('cwChapter').innerHTML = list.map(c => {
        const base = c.part ? `${c.part} — ${c.chapterName}` : c.chapterName;
        const tag = !profile.isSubscribed ? (c.isUnlocked ? ' [Free Preview]' : ' 🔒') : '';
        return `<option value="${c.chapterKey}" data-name="${base}">${base}${tag}</option>`;
      }).join('');
    }

    /* ---------------- FULL-SCREEN PROTECTED E-BOOK READER ---------------- */
    function isReaderOpen() {
      const dlg = document.getElementById('pdfReaderDialog');
      return !!(dlg && dlg.open);
    }

    function updateDownloadButtonUI_() {
      const btn = document.getElementById('pdfDownloadBtn');
      const isPro = !!(profile && profile.plan === 'PRO' && profile.allowPdfDownload && currentPdfAllowDownload);
      if (isPro) {
        btn.classList.remove('btn-locked');
        btn.classList.add('btn-primary');
        btn.setAttribute('aria-disabled', 'false');
        btn.textContent = '⬇ Save PDF';
        btn.title = 'Download Master Notes PDF to open & print';
      } else {
        btn.classList.remove('btn-primary');
        btn.classList.add('btn-locked');
        btn.setAttribute('aria-disabled', 'true');
        btn.textContent = '🔒 PDF';
        btn.title = 'PDF download is enabled only for Pro members (₹349)';
      }
    }

    async function openMasterNotes(btn) {
      const chapterKey = document.getElementById('cwChapter').value;
      if (!chapterKey) return showToast('Select a chapter first.');

      await runLockedAction_(
        'chapter_action',
        btn || document.getElementById('btnMasterNotes'),
        'Loading PDF...',
        {
          overlay: true,
          overlayTitle: 'Opening Master Notes...',
          overlaySub: 'Fetching protected PDF from Drive — please wait.',
          inlineBoxId: 'cwInlineStatus',
          inlineTextId: 'cwInlineStatusText',
          disableControls: ['cwSubject', 'cwChapter', 'btnMasterNotes', 'btnStartTest', 'btnTodaysNotes', 'btnRegenTest']
        },
        async () => {
          try {
            const res = await apiCall('getChapterPdf', { chapterKey });
            currentChapterKey = chapterKey;
            currentPdfFileName = res.fileName || 'Master_Notes.pdf';
            pdfWatermarkText = res.watermark || (profile ? `${profile.name} • ${profile.email}` : 'Protected');
            currentPdfAllowDownload = !!res.allowDownload;
            pdfZoom = 1.0;

            document.getElementById('pdfTitle').textContent = currentPdfFileName;
            updateDownloadButtonUI_();

            const fsBtn = document.getElementById('pdfNativeFsBtn');
            fsBtn.classList.toggle('hidden', !document.fullscreenEnabled);

            const dlg = document.getElementById('pdfReaderDialog');
            setReaderMode(readerMode);
            populateScrambleOverlay_();
            pdfIgnoreBlurUntil = Date.now() + 1200;
            if (!dlg.open) dlg.showModal();
            document.body.classList.add('pdf-reader-open');
            enablePdfProtections_();

            document.getElementById('pdfLoadingText').textContent = 'Opening chapter...';
            document.getElementById('pdfLoading').classList.remove('hidden');

            // Decode into local buffer only; do not retain raw base64 in global memory
            const binary = atob(res.base64);
            const bytes = new Uint8Array(binary.length);
            for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
            res.base64 = '';

            if (pdfDoc) { try { await pdfDoc.destroy(); } catch (e) {} }
            pdfDoc = await pdfjsLib.getDocument({ data: bytes }).promise;
            pdfPageNum = 1;
            const slider = document.getElementById('pdfPageSlider');
            if (slider) { slider.max = String(pdfDoc.numPages); slider.value = '1'; }
            await renderPdfPage(1);
          } catch (e) {
            if (isReaderOpen()) closePdfReader();
            showToast(e.message);
          } finally {
            document.getElementById('pdfLoading').classList.add('hidden');
          }
        }
      );
    }

    function setReaderMode(mode) {
      const m = ['light', 'sepia', 'dim'].includes(mode) ? mode : 'light';
      readerMode = m;
      localStorage.setItem('sd_reader_mode', m);
      const dlg = document.getElementById('pdfReaderDialog');
      if (dlg) dlg.setAttribute('data-read-mode', m);
      document.querySelectorAll('.pdf-mode-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.rm === m);
      });
    }

    function jumpToPdfPage(rawVal) {
      if (!pdfDoc) return;
      const num = parseInt(rawVal, 10);
      const input = document.getElementById('pdfPageJumpInput');
      if (isNaN(num)) {
        if (input) input.value = String(pdfPageNum);
        return;
      }
      const clamped = Math.max(1, Math.min(pdfDoc.numPages, num));
      if (input) input.value = String(clamped);
      if (clamped !== pdfPageNum) {
        pdfPageNum = clamped;
        renderPdfPage(pdfPageNum);
      }
    }

    function onPdfSliderInput(val) {
      const num = Math.max(1, parseInt(val, 10) || 1);
      const input = document.getElementById('pdfPageJumpInput');
      if (input) input.value = String(num);
      const sub = document.getElementById('pdfSubtitleText');
      if (sub && pdfDoc) sub.textContent = `Protected E-Book • Page ${num} of ${pdfDoc.numPages}`;
    }

    function onPdfSliderChange(val) {
      jumpToPdfPage(val);
    }

    function drawForensicWatermark_(ctx, width, height, text, outputScale) {
      const safeText = String(text || 'Protected Account').slice(0, 96);
      const stamp = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
      const line = `Samutkarsh Digital • ${safeText} • ${stamp}`;

      ctx.save();
      const fontSize = Math.max(11, Math.min(22, Math.round(width / 44)));
      ctx.font = `700 ${fontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
      ctx.fillStyle = 'rgba(100, 116, 139, 0.21)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const stepX = Math.max(250 * outputScale, ctx.measureText(line).width + 85 * outputScale);
      const stepY = Math.max(155 * outputScale, fontSize * 8.5);
      const diag = Math.hypot(width, height);

      ctx.rotate(-Math.PI / 6);
      for (let row = -Math.ceil(diag / stepY); row <= Math.ceil((diag * 1.6) / stepY); row++) {
        const y = row * stepY;
        const offset = (Math.abs(row) % 2) * (stepX / 2);
        for (let x = -diag + offset; x < diag * 1.6; x += stepX) {
          ctx.fillText(line, x, y);
        }
      }
      ctx.restore();
    }

    function updateLiveWatermark_() {
      const wm = document.getElementById('pdfLiveWatermark');
      if (!wm || !isReaderOpen()) return;
      const now = new Date().toLocaleTimeString('en-IN', { hour12: false });
      const shortId = (profile && profile.email) ? profile.email : pdfWatermarkText;
      wm.textContent = `${shortId} • ${now}`;
      const topPct = 10 + Math.floor(Math.random() * 70);
      const leftPct = 6 + Math.floor(Math.random() * 52);
      wm.style.top = `${topPct}%`;
      wm.style.left = `${leftPct}%`;
    }

    async function renderPdfPage(num) {
      if (!pdfDoc || !isReaderOpen()) return;
      if (pdfRenderTask) {
        try { pdfRenderTask.cancel(); } catch (e) {}
        pdfRenderTask = null;
      }

      const loadingEl = document.getElementById('pdfLoading');
      document.getElementById('pdfLoadingText').textContent = `Rendering page ${num}...`;
      loadingEl.classList.remove('hidden');

      try {
        const page = await pdfDoc.getPage(num);
        const viewportEl = document.getElementById('pdfViewport');
        const canvas = document.getElementById('pdfCanvas');
        const ctx = canvas.getContext('2d', { alpha: false });

        const baseVp = page.getViewport({ scale: 1 });
        const horizontalPad = window.innerWidth < 640 ? 6 : 24;
        const availWidth = Math.max(260, viewportEl.clientWidth - horizontalPad);
        const defaultWidth = window.innerWidth >= 1100 ? Math.min(availWidth, 1060) : availWidth;
        const fitScale = defaultWidth / baseVp.width;

        const cssVp = page.getViewport({ scale: fitScale * pdfZoom });
        const MAX_CANVAS_PIXELS = 12000000;
        let outputScale = Math.min(window.devicePixelRatio || 1, 2.5);
        let renderVp = page.getViewport({ scale: fitScale * pdfZoom * outputScale });

        if (renderVp.width * renderVp.height > MAX_CANVAS_PIXELS) {
          outputScale = Math.max(1, outputScale * Math.sqrt(MAX_CANVAS_PIXELS / (renderVp.width * renderVp.height)));
          renderVp = page.getViewport({ scale: fitScale * pdfZoom * outputScale });
        }

        canvas.width = Math.floor(renderVp.width);
        canvas.height = Math.floor(renderVp.height);
        canvas.style.width = `${Math.floor(cssVp.width)}px`;
        canvas.style.height = `${Math.floor(cssVp.height)}px`;

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        pdfRenderTask = page.render({ canvasContext: ctx, viewport: renderVp });
        await pdfRenderTask.promise;
        pdfRenderTask = null;

        // Burn tiled forensic watermark directly into rendered PDF pixels
        drawForensicWatermark_(ctx, canvas.width, canvas.height, pdfWatermarkText, outputScale);

        document.getElementById('pdfPageInfo').textContent = `/ ${pdfDoc.numPages}`;
        const jumpInput = document.getElementById('pdfPageJumpInput');
        if (jumpInput) { jumpInput.max = String(pdfDoc.numPages); jumpInput.value = String(num); }
        const slider = document.getElementById('pdfPageSlider');
        if (slider) { slider.max = String(pdfDoc.numPages); slider.value = String(num); }
        const pct = Math.round((num / Math.max(1, pdfDoc.numPages)) * 100);
        const pFill = document.getElementById('pdfProgressFill');
        if (pFill) pFill.style.width = `${pct}%`;
        const sub = document.getElementById('pdfSubtitleText');
        if (sub) sub.textContent = `Protected E-Book • Page ${num} of ${pdfDoc.numPages} (${pct}%)`;
        document.getElementById('pdfPrevBtn').disabled = num <= 1;
        document.getElementById('pdfNextBtn').disabled = num >= pdfDoc.numPages;
        document.getElementById('pdfZoomLabel').textContent = Math.abs(pdfZoom - 1) < 0.02 ? 'Fit' : `${Math.round(pdfZoom * 100)}%`;

        const stage = document.getElementById('pdfCanvasStage');
        if (stage && !prefersReducedMotion_()) {
          stage.classList.remove('pdf-page-enter');
          void stage.offsetWidth;
          stage.classList.add('pdf-page-enter');
        }

        viewportEl.scrollTop = 0;
        if (pdfZoom <= 1.02) viewportEl.scrollLeft = 0;
      } catch (e) {
        if (!e || e.name !== 'RenderingCancelledException') {
          showReaderToast('Could not render page. Try again.');
        }
      } finally {
        loadingEl.classList.add('hidden');
      }
    }

    function changePdfPage(delta) {
      if (!pdfDoc) return;
      const next = pdfPageNum + delta;
      if (next >= 1 && next <= pdfDoc.numPages) {
        pdfPageNum = next;
        renderPdfPage(pdfPageNum);
      }
    }

    function adjustPdfZoom(delta) {
      const next = Math.max(0.75, Math.min(3.0, Math.round((pdfZoom + delta) * 100) / 100));
      if (next === pdfZoom) return;
      pdfZoom = next;
      renderPdfPage(pdfPageNum);
    }

    function resetPdfZoom() {
      pdfZoom = 1.0;
      renderPdfPage(pdfPageNum);
    }

    async function toggleNativeFullscreen() {
      const dlg = document.getElementById('pdfReaderDialog');
      pdfIgnoreBlurUntil = Date.now() + 1500;
      try {
        if (!document.fullscreenElement) {
          await dlg.requestFullscreen();
        } else {
          await document.exitFullscreen();
        }
      } catch (e) {
        showReaderToast('Fullscreen mode is already active inside the app.');
      }
    }

    function closePdfReader() {
      pdfIgnoreBlurUntil = Date.now() + 1000;
      const dlg = document.getElementById('pdfReaderDialog');
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
      if (dlg && dlg.open) {
        dlg.close();
      } else {
        cleanupPdfReader_();
      }
    }

    function cleanupPdfReader_() {
      document.body.classList.remove('pdf-reader-open');
      disablePdfProtections_();
      if (pdfRenderTask) { try { pdfRenderTask.cancel(); } catch (e) {} pdfRenderTask = null; }
      if (pdfDoc) { try { pdfDoc.destroy(); } catch (e) {} pdfDoc = null; }
      const canvas = document.getElementById('pdfCanvas');
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.width = 0; canvas.height = 0;
        canvas.style.width = ''; canvas.style.height = '';
      }
      currentPdfAllowDownload = false;
      currentChapterKey = '';
      currentPdfFileName = '';
      dismissSecurityCurtain();
    }

    async function downloadCurrentPdf() {
      if (inFlightActions.has('pdf_download')) return;
      const isPro = !!(profile && profile.plan === 'PRO' && profile.allowPdfDownload && currentPdfAllowDownload);
      if (!isPro) {
        closePdfReader();
        openPlansModal();
        showToast('PDF download is enabled only for Pro members (₹349).');
        return;
      }

      const btn = document.getElementById('pdfDownloadBtn');
      const loadingEl = document.getElementById('pdfLoading');
      const loadingText = document.getElementById('pdfLoadingText');
      inFlightActions.add('pdf_download');
      pdfIgnoreBlurUntil = Date.now() + 4000;
      const restoreBtn = setBtnBusy_(btn, 'Saving...');
      loadingText.textContent = 'Preparing PDF download...';
      loadingEl.classList.remove('hidden');

      try {
        let dlRes;
        try {
          dlRes = await apiCall('authorizePdfDownload', { chapterKey: currentChapterKey });
        } catch (err) {
          // Backwards compatibility if older Code.gs without authorizePdfDownload is still deployed
          if (/unknown action/i.test(String(err.message || ''))) {
            dlRes = await apiCall('getChapterPdf', { chapterKey: currentChapterKey });
            if (!dlRes.allowDownload) {
              throw new Error('PDF download is enabled only for Pro members (₹349).');
            }
          } else {
            throw err;
          }
        }

        const binary = atob(dlRes.base64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        const blob = new Blob([bytes], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = dlRes.fileName || currentPdfFileName || 'Master_Notes.pdf';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        showReaderToast('Downloading Master Notes PDF...');
      } catch (e) {
        if (isReaderOpen()) showReaderToast(e.message || 'Download blocked.');
        else showToast(e.message || 'Download blocked.');
      } finally {
        loadingEl.classList.add('hidden');
        restoreBtn();
        inFlightActions.delete('pdf_download');
      }
    }

    /* ---------------- ANTI-SCREENSHOT SCRAMBLE + 2-STRIKE 5H SUSPENSION ---------------- */
    function localStrikeStorageKey_() {
      return 'sd_local_sec_' + String((profile && profile.email) || 'anon').toLowerCase().replace(/[^a-z0-9]/g, '_');
    }

    function readLocalStrike_() {
      try {
        const raw = localStorage.getItem(localStrikeStorageKey_());
        if (!raw) return { strikeCount: 0, suspendedUntil: '', lastStrikeReason: '' };
        const obj = JSON.parse(raw);
        if (obj.suspendedUntil && new Date(obj.suspendedUntil).getTime() <= Date.now()) {
          localStorage.removeItem(localStrikeStorageKey_());
          return { strikeCount: 0, suspendedUntil: '', lastStrikeReason: '' };
        }
        return obj;
      } catch (e) {
        return { strikeCount: 0, suspendedUntil: '', lastStrikeReason: '' };
      }
    }

    function saveLocalStrike_(obj) {
      try { localStorage.setItem(localStrikeStorageKey_(), JSON.stringify(obj)); } catch (e) {}
    }

    function clearLocalStrike_() {
      try { localStorage.removeItem(localStrikeStorageKey_()); } catch (e) {}
    }

    function getEffectiveSuspension_() {
      const hasServerSuspField = !!(profile && Object.prototype.hasOwnProperty.call(profile, 'suspended'));
      const serverSusp = !!(profile && profile.suspended && profile.suspendedUntil && new Date(profile.suspendedUntil).getTime() > Date.now());
      if (serverSusp) {
        return {
          suspended: true,
          strikeCount: Number(profile.strikeCount || STRIKE_LIMIT),
          suspendedUntil: profile.suspendedUntil,
          lastStrikeReason: profile.lastStrikeReason || 'Repeated screenshot attempt',
          adminWhatsapp: profile.adminWhatsapp || ADMIN_WHATSAPP
        };
      }
      const loc = readLocalStrike_();
      const locSusp = !!(loc.suspendedUntil && new Date(loc.suspendedUntil).getTime() > Date.now());
      const recentLocalStrike = (Date.now() - lastStrikeTriggerMs) < 8000;
      if (hasServerSuspField && !profile.suspended && Number(profile.strikeCount || 0) === 0 && !recentLocalStrike) {
        if (locSusp || Number(loc.strikeCount || 0) > 0) clearLocalStrike_();
        return {
          suspended: false,
          strikeCount: 0,
          suspendedUntil: '',
          lastStrikeReason: '',
          adminWhatsapp: profile.adminWhatsapp || ADMIN_WHATSAPP
        };
      }
      if (locSusp) {
        return {
          suspended: true,
          strikeCount: Number(loc.strikeCount || STRIKE_LIMIT),
          suspendedUntil: loc.suspendedUntil,
          lastStrikeReason: loc.lastStrikeReason || 'Repeated screenshot attempt',
          adminWhatsapp: (profile && profile.adminWhatsapp) || ADMIN_WHATSAPP
        };
      }
      return {
        suspended: false,
        strikeCount: Math.max(Number((profile && profile.strikeCount) || 0), Number(loc.strikeCount || 0)),
        suspendedUntil: '',
        lastStrikeReason: (profile && profile.lastStrikeReason) || loc.lastStrikeReason || '',
        adminWhatsapp: (profile && profile.adminWhatsapp) || ADMIN_WHATSAPP
      };
    }

    function scrambleString_(str) {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*?!';
      return String(str || '').split('').map((ch, i) => {
        if (ch === ' ') return ' ';
        const idx = (ch.charCodeAt(0) * 7 + i * 13 + Math.floor(Math.random() * chars.length)) % chars.length;
        return chars[idx];
      }).join('');
    }

    function populateScrambleOverlay_() {
      const ov = document.getElementById('pdfScrambleOverlay');
      if (!ov) return;
      const email = (profile && profile.email) ? profile.email : 'PROTECTED_USER';
      const modes = ['mir', 'inv', 'both'];
      const phrases = [
        'COPYRIGHT PROTECTED',
        'SCREENSHOT BLOCKED',
        'DO NOT COPY NOTES',
        'SAMUTKARSH DIGITAL',
        email,
        'CRIMINAL OFFENCE'
      ];
      let html = '';
      for (let i = 0; i < 42; i++) {
        const cls = modes[i % 3];
        const base = phrases[i % phrases.length];
        const mixed = (i % 2 === 0) ? base.split('').reverse().join('') : scrambleString_(base);
        html += `<div class="pdf-scramble-cell ${cls}">${mixed}</div>`;
      }
      ov.innerHTML = html;
    }

    function engageSecurityCurtain_(title, msg, badgeText, autoDismissMs) {
      if (!isReaderOpen()) return;
      populateScrambleOverlay_();
      document.getElementById('pdfViewport').classList.add('is-shielded');
      document.getElementById('pdfScrambleOverlay')?.classList.add('active');
      document.getElementById('pdfCurtainTitle').textContent = title || 'Did you try to screenshot?';
      document.getElementById('pdfCurtainMsg').textContent = msg || 'Copying copyrighted material without permission is a criminal offence.';
      const badgeEl = document.getElementById('pdfCurtainBadge');
      if (badgeEl) badgeEl.textContent = badgeText || 'SECURITY SHIELD';
      document.getElementById('pdfSecurityCurtain').classList.remove('hidden');
      clearTimeout(pdfShieldTimeout);
      if (autoDismissMs) {
        pdfShieldTimeout = setTimeout(() => {
          if (!document.hidden && document.hasFocus()) dismissSecurityCurtain();
        }, autoDismissMs);
      }
    }

    function dismissSecurityCurtain() {
      clearTimeout(pdfShieldTimeout);
      pdfIgnoreBlurUntil = Date.now() + 350;
      document.getElementById('pdfViewport')?.classList.remove('is-shielded');
      document.getElementById('pdfScrambleOverlay')?.classList.remove('active');
      document.getElementById('pdfSecurityCurtain')?.classList.add('hidden');
    }

    function formatCountdown_(ms) {
      const totalSec = Math.max(0, Math.floor(ms / 1000));
      const h = String(Math.floor(totalSec / 3600)).padStart(2, '0');
      const m = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
      const s = String(totalSec % 60).padStart(2, '0');
      return `${h}:${m}:${s}`;
    }

    function setAppInert_(isInert) {
      ['topQuotaStrip', 'mobileBottomNav'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.inert = isInert;
      });
      const hdr = document.querySelector('header');
      if (hdr) hdr.inert = isInert;
      const ctr = document.querySelector('.container');
      if (ctr) ctr.inert = isInert;
    }

    function showSuspendedLock_(suspInfo) {
      if (isReaderOpen()) closePdfReader();
      closePlansModal();
      const overlay = document.getElementById('suspendedOverlay');
      if (!overlay) return;
      const wa = suspInfo.adminWhatsapp || ADMIN_WHATSAPP;
      const untilIso = suspInfo.suspendedUntil || new Date(Date.now() + SUSPENSION_HOURS * 3600000).toISOString();
      const untilMs = new Date(untilIso).getTime();

      document.getElementById('suspWaNumber').textContent = wa;
      const emailTxt = (profile && profile.email) ? profile.email : 'Student';
      document.getElementById('suspWaLink').href = `https://wa.me/91${wa}?text=${encodeURIComponent(`Hello Admin, my Samutkarsh Digital account (${emailTxt}) is suspended for 5 hours. Please review.`)}`;

      const reasonEl = document.getElementById('suspReason');
      if (suspInfo.lastStrikeReason) {
        reasonEl.textContent = `Reason: ${suspInfo.lastStrikeReason}`;
        reasonEl.classList.remove('hidden');
      } else {
        reasonEl.classList.add('hidden');
      }

      const unlockDate = new Date(untilMs);
      document.getElementById('suspUnlockAt').textContent = `Unlocks at ${unlockDate.toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: true })} IST`;

      overlay.classList.remove('hidden');
      setAppInert_(true);
      document.getElementById('desktopNav')?.classList.add('hidden');
      document.getElementById('mobileBottomNav')?.classList.add('hidden');
      document.getElementById('topQuotaStrip')?.classList.add('hidden');

      clearInterval(suspTimerInterval);
      const tick = () => {
        const left = untilMs - Date.now();
        if (left <= 0) {
          clearInterval(suspTimerInterval);
          suspTimerInterval = null;
          clearLocalStrike_();
          hideSuspendedLock_();
          if (token) checkSuspensionStatus();
          return;
        }
        document.getElementById('suspCountdown').textContent = formatCountdown_(left);
      };
      tick();
      suspTimerInterval = setInterval(tick, 1000);
    }

    function hideSuspendedLock_() {
      clearInterval(suspTimerInterval);
      suspTimerInterval = null;
      document.getElementById('suspendedOverlay')?.classList.add('hidden');
      setAppInert_(false);
    }

    async function copyAdminWhatsapp() {
      const num = document.getElementById('suspWaNumber').textContent.trim() || ADMIN_WHATSAPP;
      try {
        await navigator.clipboard.writeText(num);
        showToast(`Admin WhatsApp number copied: ${num}`);
      } catch (e) {
        showToast(`WhatsApp Admin: ${num}`);
      }
    }

    async function checkSuspensionStatus(btn) {
      if (!token) return;
      const restore = btn ? setBtnBusy_(btn, 'Checking...') : () => {};
      try {
        const res = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ action: 'getProfile', token, payload: {} })
        });
        const data = await res.json();
        if (!data.ok) {
          showToast(data.error || 'Could not check status.');
          return;
        }
        profile = data.profile;
        if (profile.suspended) {
          showSuspendedLock_(profile);
          showToast('Account is still suspended. Contact admin on WhatsApp.');
        } else {
          profile._serverRevoked = true;
          clearLocalStrike_();
          hideSuspendedLock_();
          updateHeaderAndUsage();
          showView('homeView');
          showToast('Your suspension has been revoked! Welcome back.');
        }
      } catch (e) {
        showToast('Network error while checking status.');
      } finally {
        restore();
      }
    }

    async function recordScreenshotStrike_(reason) {
      const now = Date.now();
      if (now - lastStrikeTriggerMs < 2500) return;
      lastStrikeTriggerMs = now;

      // Immediate optimistic local update so content locks instantly even mid-request
      const cur = getEffectiveSuspension_();
      const optimisticStrikes = Math.min(STRIKE_LIMIT, cur.strikeCount + 1);
      const optimisticSuspend = optimisticStrikes >= STRIKE_LIMIT;
      const optUntil = optimisticSuspend ? new Date(now + SUSPENSION_HOURS * 3600000).toISOString() : '';

      saveLocalStrike_({
        strikeCount: optimisticStrikes,
        suspendedUntil: optUntil,
        lastStrikeReason: reason
      });

      if (optimisticSuspend) {
        showSuspendedLock_({
          suspended: true,
          strikeCount: optimisticStrikes,
          suspendedUntil: optUntil,
          lastStrikeReason: reason,
          adminWhatsapp: (profile && profile.adminWhatsapp) || ADMIN_WHATSAPP
        });
      } else {
        engageSecurityCurtain_(
          'Did you try to screenshot?',
          `Copying copyrighted material without permission is a criminal offence. Strike ${optimisticStrikes} of ${STRIKE_LIMIT} recorded on ${profile?.email || 'your account'}. One more attempt will suspend your account for 5 hours.`,
          `STRIKE ${optimisticStrikes} OF ${STRIKE_LIMIT}`,
          0
        );
      }

      if (!token) return;
      try {
        const res = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ action: 'reportScreenshotStrike', token, payload: { reason } })
        });
        const data = await res.json();
        if (data.ok && data.profile) {
          profile = data.profile;
          saveLocalStrike_({
            strikeCount: Number(profile.strikeCount || 0),
            suspendedUntil: profile.suspendedUntil || '',
            lastStrikeReason: profile.lastStrikeReason || reason
          });
          if (profile.suspended) {
            showSuspendedLock_(profile);
          }
        }
      } catch (e) {
        // Silent fallback — local state still protects immediately
      }
    }

    function isSecurityCurtainOpen_() {
      const el = document.getElementById('pdfSecurityCurtain');
      return !!(el && !el.classList.contains('hidden'));
    }

    function onPdfVisibilityChange_() {
      if (!isReaderOpen() || !document.hidden) return;
      if (Date.now() < pdfIgnoreBlurUntil || isSecurityCurtainOpen_()) return;
      recordScreenshotStrike_('Screen switched or capture detected while reading Master Notes');
    }

    function onPdfWindowBlur_() {
      if (!isReaderOpen()) return;
      if (Date.now() < pdfIgnoreBlurUntil || isSecurityCurtainOpen_()) return;
      // OS screenshot tools (ChromeOS Screen Capture, Win+Shift+S, Mac Cmd+Shift+3/4/5) intercept keys before Chrome and fire window.blur
      recordScreenshotStrike_('Screenshot / screen capture or focus loss detected in E-book Reader');
    }

    function onPdfWindowFocus_() {
      // Never auto-resume — student must read the copyright warning and tap "I Understand — Resume Reading"
    }

    function onPdfPageHide_() {
      if (!isReaderOpen()) return;
      if (Date.now() < pdfIgnoreBlurUntil || isSecurityCurtainOpen_()) return;
      recordScreenshotStrike_('Page hidden or capture overlay triggered in E-book Reader');
    }

    function onPdfBeforePrint_(e) {
      if (!isReaderOpen()) return;
      if (e && e.preventDefault) e.preventDefault();
      recordScreenshotStrike_('Print attempt in E-book Reader');
    }

    function onPdfKeyDown_(e) {
      if (!isReaderOpen()) return;
      const key = String(e.key || '');
      const code = String(e.code || '');
      const kc = Number(e.keyCode || 0);
      const lower = key.toLowerCase();
      const ctrlOrMeta = e.ctrlKey || e.metaKey;

      const isPrintScreen = key === 'PrintScreen' || code === 'PrintScreen' || key === 'Snapshot' || code === 'Snapshot' || kc === 44;
      const isMacShot = e.metaKey && e.shiftKey && ['3', '4', '5'].includes(key);
      const isWinSnip = e.metaKey && e.shiftKey && lower === 's';
      const isF5 = key === 'F5' || code === 'F5' || kc === 116;
      const isChromeOsShot = (e.ctrlKey && isF5) || (e.metaKey && e.shiftKey && isF5) || (e.altKey && e.shiftKey && key === '5') || (e.ctrlKey && e.shiftKey && lower === 's');
      const isPrintOrSave = ctrlOrMeta && (lower === 'p' || lower === 's');
      const isCopyOrViewSrc = ctrlOrMeta && (lower === 'u' || lower === 'c');
      const isDevTools = key === 'F12' || kc === 123 || (ctrlOrMeta && e.shiftKey && ['i', 'j', 'c'].includes(lower));

      if (isPrintScreen || isMacShot || isWinSnip || isChromeOsShot) {
        e.preventDefault();
        e.stopPropagation();
        navigator.clipboard?.writeText('').catch(() => {});
        recordScreenshotStrike_(`Screenshot shortcut detected (${key || code || kc})`);
        return;
      }

      if (isPrintOrSave) {
        e.preventDefault();
        e.stopPropagation();
        recordScreenshotStrike_(lower === 'p' ? 'Print shortcut (Ctrl/Cmd+P) in E-book Reader' : 'Save shortcut (Ctrl/Cmd+S) in E-book Reader');
        return;
      }

      if (isCopyOrViewSrc || isDevTools) {
        e.preventDefault();
        engageSecurityCurtain_(
          'Did you try to screenshot?',
          'Copying copyrighted material without permission is a criminal offence. Copy, inspect, and source shortcuts are blocked.',
          'ACTION BLOCKED',
          0
        );
        return;
      }

      if (document.activeElement && document.activeElement.id === 'pdfPageJumpInput') return;
      if (key === 'ArrowRight' || key === 'PageDown') { e.preventDefault(); changePdfPage(1); }
      else if (key === 'ArrowLeft' || key === 'PageUp') { e.preventDefault(); changePdfPage(-1); }
      else if (key === '+' || key === '=') { e.preventDefault(); adjustPdfZoom(0.25); }
      else if (key === '-') { e.preventDefault(); adjustPdfZoom(-0.25); }
      else if (key === '0') { e.preventDefault(); resetPdfZoom(); }
    }

    function onPdfKeyUp_(e) {
      if (!isReaderOpen()) return;
      const key = String(e.key || '');
      const code = String(e.code || '');
      const kc = Number(e.keyCode || 0);
      if (key === 'PrintScreen' || code === 'PrintScreen' || key === 'Snapshot' || code === 'Snapshot' || kc === 44) {
        navigator.clipboard?.writeText('').catch(() => {});
        recordScreenshotStrike_('PrintScreen key detected');
      }
    }

    function onPdfResize_() {
      clearTimeout(pdfResizeTimer);
      pdfResizeTimer = setTimeout(() => {
        if (isReaderOpen() && pdfDoc) renderPdfPage(pdfPageNum);
      }, 180);
    }

    function enablePdfProtections_() {
      updateLiveWatermark_();
      clearInterval(pdfWatermarkTimer);
      pdfWatermarkTimer = setInterval(updateLiveWatermark_, 5000);

      document.addEventListener('visibilitychange', onPdfVisibilityChange_);
      window.addEventListener('blur', onPdfWindowBlur_);
      window.addEventListener('focus', onPdfWindowFocus_);
      window.addEventListener('pagehide', onPdfPageHide_);
      window.addEventListener('beforeprint', onPdfBeforePrint_);
      window.addEventListener('keydown', onPdfKeyDown_, true);
      window.addEventListener('keyup', onPdfKeyUp_, true);
      window.addEventListener('resize', onPdfResize_);

      if (navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia && !origGetDisplayMedia) {
        origGetDisplayMedia = navigator.mediaDevices.getDisplayMedia.bind(navigator.mediaDevices);
        navigator.mediaDevices.getDisplayMedia = function () {
          if (isReaderOpen()) {
            recordScreenshotStrike_('Screen recording / capture attempted');
            return Promise.reject(new DOMException('Screen capture is disabled for protected notes.', 'NotAllowedError'));
          }
          return origGetDisplayMedia.apply(navigator.mediaDevices, arguments);
        };
      }
    }

    function disablePdfProtections_() {
      clearInterval(pdfWatermarkTimer); pdfWatermarkTimer = null;
      clearTimeout(pdfToastTimer);
      clearTimeout(pdfShieldTimeout);
      clearTimeout(pdfResizeTimer);

      document.removeEventListener('visibilitychange', onPdfVisibilityChange_);
      window.removeEventListener('blur', onPdfWindowBlur_);
      window.removeEventListener('focus', onPdfWindowFocus_);
      window.removeEventListener('pagehide', onPdfPageHide_);
      window.removeEventListener('beforeprint', onPdfBeforePrint_);
      window.removeEventListener('keydown', onPdfKeyDown_, true);
      window.removeEventListener('keyup', onPdfKeyUp_, true);
      window.removeEventListener('resize', onPdfResize_);
    }

    function initPdfReaderEvents_() {
      const dlg = document.getElementById('pdfReaderDialog');
      const vp = document.getElementById('pdfViewport');
      const stage = document.getElementById('pdfCanvasStage');

      dlg.addEventListener('close', cleanupPdfReader_);
      document.addEventListener('fullscreenchange', () => {
        const fsBtn = document.getElementById('pdfNativeFsBtn');
        if (fsBtn) fsBtn.textContent = document.fullscreenElement ? '🗗' : '⛶';
        if (isReaderOpen() && pdfDoc) onPdfResize_();
      });

      let pinchStartDist = 0, pinchScaleFactor = 1;
      let swipeStartX = 0, swipeStartY = 0, swipeTracking = false, lastTapTime = 0;

      vp.addEventListener('touchstart', (e) => {
        if (e.touches.length === 2) {
          swipeTracking = false;
          pinchStartDist = Math.hypot(
            e.touches[1].clientX - e.touches[0].clientX,
            e.touches[1].clientY - e.touches[0].clientY
          );
          pinchScaleFactor = 1;
        } else if (e.touches.length === 1) {
          swipeStartX = e.touches[0].clientX;
          swipeStartY = e.touches[0].clientY;
          swipeTracking = true;
        }
      }, { passive: true });

      vp.addEventListener('touchmove', (e) => {
        if (e.touches.length === 2 && pinchStartDist > 0) {
          const dist = Math.hypot(
            e.touches[1].clientX - e.touches[0].clientX,
            e.touches[1].clientY - e.touches[0].clientY
          );
          pinchScaleFactor = Math.max(0.6, Math.min(2.6, dist / pinchStartDist));
          stage.style.transform = `scale(${pinchScaleFactor})`;
        }
      }, { passive: true });

      vp.addEventListener('touchend', (e) => {
        if (pinchStartDist > 0 && e.touches.length < 2) {
          stage.style.transform = '';
          const nextZoom = Math.max(0.75, Math.min(3.0, Math.round(pdfZoom * pinchScaleFactor * 20) / 20));
          pinchStartDist = 0;
          if (Math.abs(nextZoom - pdfZoom) >= 0.05) {
            pdfZoom = nextZoom;
            renderPdfPage(pdfPageNum);
          }
          return;
        }

        if (swipeTracking && e.changedTouches.length === 1) {
          const endX = e.changedTouches[0].clientX;
          const endY = e.changedTouches[0].clientY;
          const dx = endX - swipeStartX;
          const dy = endY - swipeStartY;
          swipeTracking = false;

          if (Math.abs(dx) < 12 && Math.abs(dy) < 12) {
            const now = Date.now();
            if (now - lastTapTime < 280) {
              pdfZoom = pdfZoom < 1.35 ? 1.75 : 1.0;
              renderPdfPage(pdfPageNum);
              lastTapTime = 0;
            } else {
              lastTapTime = now;
            }
            return;
          }

          if (pdfZoom <= 1.05 && Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) {
            if (dx < 0) changePdfPage(1);
            else changePdfPage(-1);
          }
        }
      }, { passive: true });
    }

    async function startChapterTest(isRegenerate, btn) {
      const subj = document.getElementById('cwSubject').value, chSel = document.getElementById('cwChapter');
      const chapterKey = chSel.value, chapterName = chSel.options[chSel.selectedIndex]?.dataset?.name || '';
      if (!chapterKey) return showToast('Select a chapter first.');

      await runLockedAction_(
        'chapter_action',
        btn || (isRegenerate ? document.getElementById('btnRegenTest') : document.getElementById('btnStartTest')),
        isRegenerate ? 'Crafting Set...' : 'Preparing Test...',
        {
          overlay: true,
          overlayTitle: 'AI Guru is reviewing this chapter...',
          overlaySub: 'Checking syllabus weightage & board-style questions.',
          inlineBoxId: 'cwInlineStatus',
          inlineTextId: 'cwInlineStatusText',
          disableControls: ['cwSubject', 'cwChapter', 'btnMasterNotes', 'btnStartTest', 'btnTodaysNotes', 'btnRegenTest']
        },
        async () => {
          const startedAt = Date.now();
          const pacer = await paceWithStages_(
            startedAt,
            2100,
            [
              { step: 'AI Guru • Step 1/3', title: 'Reviewing chapter syllabus...', sub: 'Checking key concepts & board PYQ patterns.', pct: 24 },
              { step: 'AI Guru • Step 2/3', title: 'Crafting 35 practice MCQs...', sub: 'Balancing easy, medium & board-trap questions.', pct: 62 },
              { step: 'AI Guru • Step 3/3', title: 'Adding quick explanations...', sub: 'Polishing your personalised test set.', pct: 90 }
            ],
            (st) => {
              updateLoaderStage_(st.title, st.sub, st.pct, st.step);
              const inlineText = document.getElementById('cwInlineStatusText');
              if (inlineText) inlineText.textContent = st.title;
            }
          );
          try {
            const res = await apiCall('getChapterMcqs', { subject: subj, chapterKey, chapterName, regenerate: isRegenerate });
            await pacer.finish();
            if (res.profile) { profile = res.profile; updateHeaderAndUsage(); }
            cwScore = 0;
            cwCurrentIdx = 0;
            cwAnswerMap = {};
            currentCwQuestions = res.questions || [];
            currentCwMeta = { subject: subj, chapterKey, chapterName, batchNumber: res.batchNumber || 1 };
            document.getElementById('cwTestHeading').innerHTML = `${chapterName} (Set #${res.batchNumber}) <span class="ai-prepared-tag">✨ AI Guru Set</span>`;
            document.getElementById('cwScore').textContent = `Score: 0 / ${currentCwQuestions.length}`;
            document.getElementById('cwMcqWrap').classList.remove('hidden');
            const listEl = document.getElementById('cwQuestionsList');
            listEl.innerHTML = currentCwQuestions.map((q, idx) => `
              <div class="q-card ${idx === 0 ? 'ai-reveal' : 'hidden'}" id="cwq-${idx}">
                <div class="q-header"><strong>Q${idx + 1} of ${currentCwQuestions.length}</strong>${q.pyqTag ? `<span class="badge badge-pyq">${q.pyqTag}</span>` : ''}</div>
                <div class="q-text">${q.q}</div>
                ${(q.options || []).map((opt, oi) => `<button class="opt-btn" onclick="answerCw(${idx},${oi},${q.correctIndex},this)">${String.fromCharCode(65 + oi)}. ${opt}</button>`).join('')}
                <div class="ai-guru-box hidden" id="cwexp-${idx}"><strong>AI Guru:</strong> ${q.aiGuruExplanation || ''}${q.examTip ? `<div style="margin-top:6px;"><em>💡 Exam Tip:</em> ${q.examTip}</div>` : ''}</div>
              </div>`).join('');
            renderMath(listEl);
            renderCwNavigator_();
            document.getElementById('cwMcqWrap').scrollIntoView({ behavior: 'smooth', block: 'start' });
          } catch (e) { pacer.cancel(); showToast(e.message); }
        }
      );
    }

    function renderCwNavigator_() {
      const total = currentCwQuestions.length;
      if (!total) return;
      cwCurrentIdx = Math.max(0, Math.min(total - 1, cwCurrentIdx));
      currentCwQuestions.forEach((_, idx) => {
        const el = document.getElementById('cwq-' + idx);
        if (!el) return;
        const isCur = idx === cwCurrentIdx;
        el.classList.toggle('hidden', !isCur);
        if (isCur) {
          el.classList.remove('ai-reveal');
          void el.offsetWidth;
          el.classList.add('ai-reveal');
        }
      });
      const answeredCount = Object.keys(cwAnswerMap).length;
      document.getElementById('cwQPosLabel').textContent = `Question ${cwCurrentIdx + 1} of ${total}`;
      document.getElementById('cwAnsweredLabel').textContent = `Answered: ${answeredCount} / ${total}`;
      document.getElementById('cwNavCounter').textContent = `${cwCurrentIdx + 1} / ${total}`;
      document.getElementById('cwProgressFill').style.width = `${Math.round(((cwCurrentIdx + 1) / total) * 100)}%`;

      const prevBtn = document.getElementById('cwPrevBtn');
      const nextBtn = document.getElementById('cwNextBtn');
      prevBtn.disabled = cwCurrentIdx === 0;
      if (cwCurrentIdx === total - 1) {
        nextBtn.textContent = 'Finish & View Report 📝';
      } else {
        nextBtn.textContent = 'Next Question →';
      }

      const pal = document.getElementById('cwPaletteGrid');
      pal.innerHTML = currentCwQuestions.map((_, idx) => {
        const status = cwAnswerMap[idx];
        const cls = [
          'pal-btn',
          status === 'right' ? 'pal-right' : (status === 'wrong' ? 'pal-wrong' : ''),
          idx === cwCurrentIdx ? 'pal-current' : ''
        ].filter(Boolean).join(' ');
        return `<button type="button" class="${cls}" onclick="jumpCw(${idx})">${idx + 1}</button>`;
      }).join('');
    }

    function jumpCw(idx) {
      cwCurrentIdx = idx;
      renderCwNavigator_();
      document.getElementById('cwMcqWrap').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function navigateCw(delta) {
      const total = currentCwQuestions.length;
      if (!total) return;
      if (delta > 0 && cwCurrentIdx === total - 1) {
        generateNotes(document.getElementById('btnTodaysNotes'), 'chapter');
        return;
      }
      cwCurrentIdx = Math.max(0, Math.min(total - 1, cwCurrentIdx + delta));
      renderCwNavigator_();
    }

    // ---------------- ZERO-TOKEN LOCAL SOLVED MCQ HISTORY & REPORT ----------------
    function getHistoryStorageKey_() {
      const id = (profile && profile.email ? String(profile.email).toLowerCase().trim() : 'guest').replace(/[^a-z0-9@._-]/g, '_');
      return `sd_mcq_history_${id}`;
    }

    function getSolvedHistory_() {
      try {
        const raw = localStorage.getItem(getHistoryStorageKey_());
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch (e) { return []; }
    }

    function setSolvedHistory_(items) {
      try {
        localStorage.setItem(getHistoryStorageKey_(), JSON.stringify(items.slice(0, 300)));
      } catch (e) {}
    }

    function saveMcqAttempt_(entry) {
      const items = getSolvedHistory_();
      const fingerprint = `${entry.mode}|${entry.chapterKey || entry.subject}|${entry.setLabel || ''}|${String(entry.q || '').slice(0, 120)}`;
      const existingIdx = items.findIndex(x => x.fp === fingerprint);
      const record = { ...entry, fp: fingerprint, solvedAt: entry.solvedAt || new Date().toISOString() };
      if (existingIdx !== -1) {
        if (!record.explanation && items[existingIdx].explanation) record.explanation = items[existingIdx].explanation;
        if (!record.examTip && items[existingIdx].examTip) record.examTip = items[existingIdx].examTip;
        items.splice(existingIdx, 1);
      }
      items.unshift(record);
      setSolvedHistory_(items);
      updateHeaderAndUsage();
    }

    function updateCompAttemptExplanation_(q, exp) {
      const items = getSolvedHistory_();
      const fpPrefix = `COMP|${q.subject || currentCompMeta.subject}|Round ${currentCompMeta.roundNum}|${String(q.q || '').slice(0, 120)}`;
      const idx = items.findIndex(x => x.fp === fpPrefix || (x.mode === 'COMP' && x.q === q.q));
      if (idx === -1) return;
      const parts = [];
      if (exp.summary) parts.push(exp.summary);
      if (exp.optionBreakdown) parts.push(exp.optionBreakdown);
      items[idx].explanation = parts.join(' ');
      if (exp.examTip) items[idx].examTip = exp.examTip;
      setSolvedHistory_(items);
    }

    function clearSolvedHistory() {
      const items = getSolvedHistory_();
      if (!items.length) return showToast('No saved MCQ history yet.');
      setSolvedHistory_([]);
      updateHeaderAndUsage();
      renderSolvedNotesReport_(activeReportScope);
      showToast('Solved MCQ history cleared.');
    }

    function answerCw(qIdx, chosen, correct, btnEl) {
      const card = document.getElementById('cwq-' + qIdx); if (card.dataset.answered) return; card.dataset.answered = '1';
      card.querySelectorAll('.opt-btn')[correct]?.classList.add('correct');
      const isCorrect = chosen === correct;
      cwAnswerMap[qIdx] = isCorrect ? 'right' : 'wrong';
      if (isCorrect) cwScore++; else btnEl.classList.add('wrong');
      document.getElementById('cwScore').textContent = `Score: ${cwScore} / ${currentCwQuestions.length || document.querySelectorAll('#cwQuestionsList .q-card').length}`;
      const expEl = document.getElementById('cwexp-' + qIdx);
      expEl.classList.remove('hidden');
      expEl.classList.add('ai-reveal');
      renderMath(expEl);
      renderCwNavigator_();

      const q = currentCwQuestions[qIdx];
      if (q) {
        saveMcqAttempt_({
          mode: 'CHAPTER',
          subject: currentCwMeta.subject,
          chapterKey: currentCwMeta.chapterKey,
          chapterName: currentCwMeta.chapterName,
          setLabel: `Set #${currentCwMeta.batchNumber}`,
          q: q.q,
          options: q.options || [],
          selectedIndex: chosen,
          correctIndex: correct,
          isCorrect,
          pyqTag: q.pyqTag || '',
          explanation: q.aiGuruExplanation || '',
          examTip: q.examTip || ''
        });
      }
    }

    function filterReportItems_(allItems, scope, chapterKey) {
      const todayStr = new Date().toISOString().slice(0, 10);
      if (scope === 'chapter' && chapterKey) {
        return allItems.filter(x => x.chapterKey === chapterKey);
      }
      if (scope === 'today') {
        return allItems.filter(x => String(x.solvedAt || '').slice(0, 10) === todayStr);
      }
      if (scope === 'wrong') {
        return allItems.filter(x => !x.isCorrect);
      }
      return allItems;
    }

    function buildImprovementInsights_(items) {
      const total = items.length;
      const wrong = items.filter(x => !x.isCorrect);
      const correct = total - wrong.length;
      const acc = total ? Math.round((correct / total) * 100) : 0;
      const pyqs = items.filter(x => x.pyqTag);
      const pyqWrong = pyqs.filter(x => !x.isCorrect);

      // Per-chapter/subject breakdown
      const groups = {};
      items.forEach(item => {
        const key = item.chapterName || `${item.subject || 'General'} (${item.setLabel || 'Practice'})`;
        if (!groups[key]) groups[key] = { label: key, subject: item.subject || '', total: 0, right: 0, wrong: 0 };
        groups[key].total++;
        if (item.isCorrect) groups[key].right++;
        else groups[key].wrong++;
      });
      const breakdown = Object.values(groups)
        .map(g => ({ ...g, pct: Math.round((g.right / g.total) * 100) }))
        .sort((a, b) => a.pct - b.pct || b.wrong - a.wrong);

      const tips = [];
      const weakest = breakdown[0];
      if (wrong.length === 0) {
        tips.push('<strong>Excellent accuracy (100%)!</strong> Every question in this view was answered right — try a fresh 35-Q set or the next Comprehensive Round to build speed.');
      } else {
        if (weakest && weakest.wrong > 0 && breakdown.length > 1) {
          tips.push(`<strong>Top focus area:</strong> <em>${weakest.label}</em> (${weakest.pct}% accuracy, ${weakest.wrong} wrong). Re-read its Master Notes before your next test.`);
        } else if (acc < 60) {
          tips.push(`<strong>Foundation check (${acc}%):</strong> Slow down and revise Sagar Sir's Master Notes for this chapter first, then re-attempt the missed questions below.`);
        } else if (acc < 85) {
          tips.push(`<strong>Good base (${acc}%):</strong> You're close to board-ready! Read the <em>Why it was wrong</em> notes below carefully so you stop losing easy marks.`);
        } else {
          tips.push(`<strong>Strong command (${acc}%):</strong> Only ${wrong.length} tiny slip(s) left. Note those tricky points once and move ahead confidently.`);
        }

        if (pyqWrong.length > 0) {
          tips.push(`<strong>Board PYQ alert:</strong> You missed <strong>${pyqWrong.length} past board question${pyqWrong.length > 1 ? 's' : ''}</strong>. Mark these high-priority — SSC often repeats the same concept!`);
        }

        const formulaRegex = /\$|\\frac|\\sqrt|\^|_|[=×÷%]/;
        const formulaWrong = wrong.filter(x => formulaRegex.test(String(x.q || '') + ' ' + String((x.options || [])[x.correctIndex] || ''))).length;
        if (formulaWrong >= 2 && formulaWrong / wrong.length >= 0.4) {
          tips.push(`<strong>Formula / calculation pattern:</strong> ${formulaWrong} of your ${wrong.length} mistakes involve formulas, symbols, or numbers. Write the formula on rough paper first and double-check signs/units before tapping.`);
        }

        const yearRegex = /\b(18|19|20)\d{2}\b/;
        const dateWrong = wrong.filter(x => yearRegex.test(String(x.q || '') + ' ' + String((x.options || [])[x.correctIndex] || ''))).length;
        if (dateWrong >= 2) {
          tips.push(`<strong>Dates &amp; timeline recall:</strong> You missed ${dateWrong} year/date-based questions. Group key years into a quick 5-line timeline sheet to lock them in.`);
        }

        tips.push(`<strong>3-step revision plan:</strong> (1) Cover the wrong answers below and try recalling the right option aloud. (2) Note each missed trap in your rough book. (3) Re-open <em>Mistakes Only</em> tomorrow before starting a new test.`);
      }

      const gradeBadge = acc >= 90 ? 'A+ BOARD READY' : (acc >= 75 ? 'A STRONG PACE' : (acc >= 55 ? 'B DEVELOPING' : 'FOCUS CHAPTER'));
      const priorityGap = wrong.length === 0
        ? 'No gaps found in this view — try a fresh 35-Q set or next Round to test speed under time pressure.'
        : (weakest && breakdown.length > 1
            ? `<strong>${weakest.label}</strong> (${weakest.pct}% accuracy, ${weakest.wrong} wrong) needs your first revision slot.`
            : (pyqWrong.length > 0
                ? `${pyqWrong.length} past board PYQ question${pyqWrong.length > 1 ? 's' : ''} missed — SSC frequently repeats these exact concepts.`
                : `Re-read the ${wrong.length} highlighted question${wrong.length > 1 ? 's' : ''} and compare your pick with the correct option.`));

      const formulaRegex = /\$|\\frac|\\sqrt|\^|_|[=×÷%]/;
      const formulaWrong = wrong.filter(x => formulaRegex.test(String(x.q || '') + ' ' + String((x.options || [])[x.correctIndex] || ''))).length;
      const yearRegex = /\b(18|19|20)\d{2}\b/;
      const dateWrong = wrong.filter(x => yearRegex.test(String(x.q || '') + ' ' + String((x.options || [])[x.correctIndex] || ''))).length;
      let patternDiagnosis = 'Solid balanced recall across question types — keep revising carefully to avoid silly misreads.';
      if (wrong.length > 0) {
        if (formulaWrong >= 2 && formulaWrong / wrong.length >= 0.35) {
          patternDiagnosis = `<strong>${formulaWrong}/${wrong.length}</strong> mistakes involve formulas, signs, or calculations. Always write the formula first in rough work before selecting.`;
        } else if (dateWrong >= 2) {
          patternDiagnosis = `<strong>${dateWrong}/${wrong.length}</strong> mistakes are year/date-based. Create a 5-line timeline box in the Notes section below.`;
        } else if (pyqWrong.length >= 2) {
          patternDiagnosis = `<strong>${pyqWrong.length}/${wrong.length}</strong> mistakes came from Board PYQs — practice reading key words like <em>NOT, except, incorrect</em> carefully.`;
        } else {
          patternDiagnosis = `Mostly concept-confusion slips between two close options. Focus on <strong>why</strong> each wrong option fails.`;
        }
      }

      const actionPlan = acc < 60
        ? 'Day 1: Re-read Master Notes • Day 2: Revise wrong Qs below • Day 3: Retry a fresh 35-Q set.'
        : (acc < 85
            ? 'Day 1: Tick off every wrong Q below • Day 2: Solve Comprehensive Round • Day 5: Quick cheat-table check.'
            : 'Day 1: Lock the tricky PYQs • Day 3: Full-syllabus Round for speed • Exam morning: 5-min error table recap.');

      return { total, correct, wrong: wrong.length, acc, pyqTotal: pyqs.length, pyqRight: pyqs.length - pyqWrong.length, breakdown, tips, gradeBadge, priorityGap, patternDiagnosis, actionPlan };
    }

    function renderReportQCard_(item, idx, isWrong) {
      const opts = item.options || [];
      const label = [item.subject, item.chapterName || item.setLabel].filter(Boolean).join(' • ');
      const pickedLetter = opts[item.selectedIndex] !== undefined ? String.fromCharCode(65 + item.selectedIndex) : '—';
      const rightLetter = opts[item.correctIndex] !== undefined ? String.fromCharCode(65 + item.correctIndex) : '—';

      const optionsHtml = opts.length
        ? `<div class="rpt-opts-list">${opts.map((opt, oi) => {
            const isRightOpt = oi === item.correctIndex;
            const isPickedWrong = isWrong && oi === item.selectedIndex;
            const cls = isRightOpt ? 'opt-right' : (isPickedWrong ? 'opt-wrong' : '');
            const tag = isRightOpt
              ? '<span class="rpt-opt-tag right">✓ Correct</span>'
              : (isPickedWrong ? '<span class="rpt-opt-tag wrong">✗ Your Pick</span>' : '');
            return `<div class="rpt-opt-item ${cls}"><span><strong>${String.fromCharCode(65 + oi)}.</strong> ${opt}</span>${tag}</div>`;
          }).join('')}</div>`
        : '';

      let whyHtml = '';
      if (item.explanation) {
        whyHtml = `<strong>${isWrong ? 'Concept &amp; Detailed Solution:' : 'Concept &amp; Quick Recap:'}</strong> ${item.explanation}`;
      } else if (isWrong) {
        whyHtml = `<strong>Solution Guide:</strong> You selected <strong>Option ${pickedLetter}</strong>, while the correct board answer is <strong>Option ${rightLetter}</strong>. Re-check the key difference between ${pickedLetter} and ${rightLetter} in your textbook, or tap <em>Ask AI Guru Explanation</em> inside the Comprehensive round to auto-save a step-by-step solution here.`;
      } else {
        whyHtml = `<strong>Correct Recall!</strong> You picked <strong>Option ${rightLetter}</strong> accurately — mark it confident and move on.`;
      }
      if (item.examTip) {
        whyHtml += `<div class="rpt-tip-line"><strong>💡 Board Exam Tip:</strong> ${item.examTip}</div>`;
      }

      return `
        <div class="rpt-q-card ${isWrong ? 'wrong' : 'right'}">
          <div class="rpt-q-head">
            <span><strong>Q${idx + 1}.</strong> ${label ? `• ${label}` : ''}</span>
            <span>${item.pyqTag ? `<span class="badge badge-pyq">${item.pyqTag}</span>` : ''} ${isWrong ? '<strong style="color:#dc2626;">✗ Needs Revision</strong>' : '<strong style="color:#16a34a;">✓ Mastered</strong>'}</span>
          </div>
          <div class="rpt-q-text">${item.q || ''}</div>
          ${optionsHtml}
          <div class="rpt-why-box">${whyHtml}</div>
          <div class="rpt-check-row">
            <span>Your Pick: <strong>${pickedLetter}</strong> &nbsp;|&nbsp; Correct Answer: <strong>${rightLetter}</strong></span>
            ${isWrong ? '<span class="rpt-checkbox"><span class="rpt-checkbox-sq"></span>Revised &amp; Understood</span>' : '<span>Confidence: High</span>'}
          </div>
        </div>`;
    }

    function switchReportScope(scope, btn) {
      activeReportScope = scope;
      document.querySelectorAll('#reportFilterBar .report-pill').forEach(p => {
        p.classList.toggle('active', p.dataset.scope === scope);
      });
      renderSolvedNotesReport_(scope);
    }

    function renderSolvedNotesReport_(scope) {
      const chSel = document.getElementById('cwChapter');
      const chapterKey = chSel?.value || '';
      const chapterName = chSel?.options[chSel.selectedIndex]?.dataset?.name || '';
      const allItems = getSolvedHistory_();
      const filtered = filterReportItems_(allItems, scope, chapterKey);

      const scopeTitleMap = {
        chapter: chapterName ? `${chapterName} — Revision Workbook` : 'Chapter Solved MCQ Workbook',
        today: "Today's Solved MCQs (All Subjects)",
        wrong: 'Priority Mistakes Workbook (All Wrong MCQs)',
        all: 'Complete Solved MCQ Revision Workbook'
      };
      document.getElementById('notesTitle').innerHTML = `${scopeTitleMap[scope] || "Today's Solved MCQ Report"} <span class="ai-prepared-tag">0-Token Report</span>`;

      document.querySelectorAll('#reportFilterBar .report-pill').forEach(p => {
        p.classList.toggle('active', p.dataset.scope === scope);
      });

      const bodyEl = document.getElementById('notesBody');
      if (!filtered.length) {
        const hint = allItems.length > 0
          ? 'No MCQs match this filter yet — try switching to <strong>Today (All)</strong>, <strong>Mistakes Only</strong>, or <strong>All Recent</strong> above!'
          : 'Solve a few questions in a <strong>35-Q Chapter Test</strong> or <strong>Comprehensive Round</strong> first — every question you answer is saved here automatically (using <strong>0 AI tokens</strong>) to build your personal revision workbook PDF.';
        bodyEl.innerHTML = `<div class="rpt-empty">${hint}</div>`;
        return;
      }

      const stats = buildImprovementInsights_(filtered);
      const wrongItems = filtered.filter(x => !x.isCorrect);
      const rightItems = filtered.filter(x => x.isCorrect);
      const todayDisplay = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
      const stuName = profile?.name || 'Student';

      const breakdownHtml = stats.breakdown.length > 0
        ? `<div class="ch-breakdown">${stats.breakdown.slice(0, 8).map(g => {
            const cls = g.pct >= 80 ? 'good' : (g.pct >= 55 ? 'mid' : '');
            const statusLbl = g.pct >= 80 ? 'Strong' : (g.pct >= 55 ? 'Developing' : 'Weak');
            return `<div class="ch-row">
              <span style="font-weight:700; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${g.label}">${g.label}</span>
              <div class="ch-bar-track"><div class="ch-bar-fill ${cls}" style="width:${Math.max(4, g.pct)}%;"></div></div>
              <span style="font-family:'JetBrains Mono',monospace; font-weight:700;">${g.right}/${g.total} (${g.pct}% · ${statusLbl})</span>
            </div>`;
          }).join('')}</div>`
        : '';

      const cheatTableHtml = wrongItems.length
        ? `<div class="ai-section-reveal" style="animation-delay:280ms;">
            <div class="report-sec-title"><span>⚡ Morning-of-Exam Error Cheat Table</span><span class="badge badge-pyq">${wrongItems.length} Key Checks</span></div>
            <div class="rpt-table-wrap">
              <table class="rpt-table">
                <thead><tr><th>#</th><th>Topic &amp; Question</th><th>Your Pick</th><th>Right Ans</th><th>Done</th></tr></thead>
                <tbody>
                  ${wrongItems.map((it, i) => {
                    const opts = it.options || [];
                    const topic = it.chapterName || it.subject || 'Practice';
                    const qShort = String(it.q || '').slice(0, 95) + (String(it.q || '').length > 95 ? '…' : '');
                    const picked = opts[it.selectedIndex] !== undefined ? `${String.fromCharCode(65 + it.selectedIndex)}` : '—';
                    const right = opts[it.correctIndex] !== undefined ? `${String.fromCharCode(65 + it.correctIndex)}. ${opts[it.correctIndex]}` : '—';
                    return `<tr><td><strong>${i + 1}</strong></td><td><div style="font-size:0.68rem; opacity:0.7; font-weight:700;">${topic}</div>${qShort}</td><td style="color:#dc2626; font-weight:700;">${picked}</td><td style="color:#16a34a; font-weight:700;">${right}</td><td><span class="rpt-checkbox-sq"></span></td></tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>`
        : '';

      bodyEl.innerHTML = `
        <div class="report-hero ai-section-reveal" style="animation-delay:0ms;">
          <div class="report-hero-top">
            <div>
              <div class="report-brand">Samutkarsh Digital • SSC 2027 Coaching Revision Workbook</div>
              <div style="font-size:1.12rem; font-weight:800; margin-top:3px;">${scopeTitleMap[scope] || 'Revision Workbook'}</div>
              <div class="report-meta">Student: <strong>${stuName}</strong> &nbsp;•&nbsp; Date: ${todayDisplay} &nbsp;•&nbsp; Personal Mistake &amp; Mastery Sheet</div>
            </div>
            <span class="badge ${stats.acc >= 75 ? 'badge-pro' : 'badge-pyq'}">${stats.gradeBadge}</span>
          </div>
          <div class="report-stats-grid">
            <div class="report-stat"><div class="report-stat-val">${stats.total}</div><div class="report-stat-lbl">Questions Solved</div></div>
            <div class="report-stat"><div class="report-stat-val" style="color:${stats.acc >= 75 ? 'var(--success)' : (stats.acc >= 50 ? 'var(--warn)' : 'var(--danger)')};">${stats.acc}%</div><div class="report-stat-lbl">Accuracy Rate</div></div>
            <div class="report-stat"><div class="report-stat-val" style="color:var(--danger);">${stats.wrong}</div><div class="report-stat-lbl">Wrong / To Revise</div></div>
            <div class="report-stat"><div class="report-stat-val">${stats.pyqTotal ? `${stats.pyqRight}/${stats.pyqTotal}` : stats.correct}</div><div class="report-stat-lbl">${stats.pyqTotal ? 'Board PYQ Score' : 'Correct Answers'}</div></div>
          </div>
        </div>

        <div class="coach-box ai-section-reveal" style="animation-delay:90ms;">
          <div class="coach-title">🎯 Personal Performance Diagnosis &amp; Improvement Coach</div>
          <div class="coach-grid">
            <div class="coach-mini"><div class="coach-mini-head">1. Priority Gap</div>${stats.priorityGap}</div>
            <div class="coach-mini"><div class="coach-mini-head">2. Mistake Pattern</div>${stats.patternDiagnosis}</div>
            <div class="coach-mini"><div class="coach-mini-head">3. 7-Day Action Plan</div>${stats.actionPlan}</div>
          </div>
          ${breakdownHtml}
        </div>

        ${wrongItems.length ? `
          <div class="ai-section-reveal" style="animation-delay:180ms;">
            <div class="report-sec-title"><span>✗ Section A — Priority Revision Booklet (Wrong Questions)</span><span class="badge badge-pyq">${wrongItems.length} Qs</span></div>
            ${wrongItems.map((it, i) => renderReportQCard_(it, i, true)).join('')}
          </div>` : ''}

        ${cheatTableHtml}

        ${rightItems.length ? `
          <div class="ai-section-reveal" style="animation-delay:320ms;">
            <div class="report-sec-title"><span>✓ Section B — Quick Recap (Questions You Got Right)</span><span class="badge badge-pro">${rightItems.length} Qs</span></div>
            ${rightItems.map((it, i) => renderReportQCard_(it, i, false)).join('')}
          </div>` : ''}

        <div class="rpt-lined-notes ai-section-reveal" style="animation-delay:380ms;">
          <div style="font-size:0.84rem; font-weight:800; margin-bottom:4px;">✍️ My Rough Notes / Formulas to Remember Before Exams</div>
          <div class="rpt-lined-row"></div>
          <div class="rpt-lined-row"></div>
          <div class="rpt-lined-row"></div>
          <div class="rpt-lined-row"></div>
        </div>`;

      renderMath(bodyEl);
    }

    async function generateNotes(btn, forcedScope) {
      const chSel = document.getElementById('cwChapter');
      const chapterKey = chSel?.value || '';
      const allItems = getSolvedHistory_();

      let scope = forcedScope || (chapterKey ? 'chapter' : 'today');
      if (!forcedScope && scope === 'chapter' && filterReportItems_(allItems, 'chapter', chapterKey).length === 0) {
        if (filterReportItems_(allItems, 'today', chapterKey).length > 0) scope = 'today';
        else if (allItems.length > 0) scope = 'all';
      }
      activeReportScope = scope;

      await runLockedAction_(
        'notes_report',
        btn || document.getElementById('btnTodaysNotes'),
        'Building Report...',
        {
          overlay: true,
          overlayTitle: 'Collecting your solved MCQs...',
          overlaySub: 'Creating your organized mistake & improvement sheet.',
          inlineBoxId: 'cwInlineStatus',
          inlineTextId: 'cwInlineStatusText',
          disableControls: ['cwSubject', 'cwChapter', 'btnMasterNotes', 'btnStartTest', 'btnTodaysNotes', 'btnRegenTest']
        },
        async () => {
          const startedAt = Date.now();
          const pacer = await paceWithStages_(
            startedAt,
            1350,
            [
              { step: 'Smart Report • Step 1/3', title: 'Collecting your solved MCQs...', sub: 'Matching your answers with correct keys.', pct: 30 },
              { step: 'Smart Report • Step 2/3', title: 'Finding where you can improve...', sub: 'Checking weak topics, PYQs & patterns.', pct: 68 },
              { step: 'Smart Report • Step 3/3', title: 'Formatting your printable sheet...', sub: 'Ready to revise & save as PDF!', pct: 92 }
            ],
            (st) => {
              updateLoaderStage_(st.title, st.sub, st.pct, st.step);
              const inlineText = document.getElementById('cwInlineStatusText');
              if (inlineText) inlineText.textContent = st.title;
            }
          );
          try {
            await pacer.finish();
            renderSolvedNotesReport_(scope);
            document.getElementById('todaysNotesWrap').classList.remove('hidden');
            document.getElementById('todaysNotesWrap').scrollIntoView({ behavior: 'smooth', block: 'start' });
          } catch (e) { pacer.cancel(); showToast(e.message); }
        }
      );
    }

    async function openSolvedReportFromComp(btn) {
      showView('chapterView');
      const allItems = getSolvedHistory_();
      const scope = allItems.some(x => !x.isCorrect) ? 'wrong' : 'today';
      await generateNotes(btn, scope);
    }

    function printNotesOrMock() {
      if (!profile || !profile.allowPdfDownload) {
        openPlansModal();
        return showToast('Saving & printing PDFs unlocks on Pro Pass (₹349). Viewing here is free!');
      }
      document.body.classList.add('printing-notes');
      const cleanup = () => document.body.classList.remove('printing-notes');
      window.addEventListener('afterprint', cleanup, { once: true });
      setTimeout(() => {
        window.print();
        setTimeout(cleanup, 1200);
      }, 60);
    }
    function openComprehensive() { showView('compView'); }

    async function loadCompRound(roundNum, btn) {
      const subject = document.getElementById('compSubject').value;
      const roundButtons = Array.from(document.querySelectorAll('#compRoundBar button'));

      await runLockedAction_(
        'comp_round',
        btn,
        `Preparing R${roundNum}...`,
        {
          overlay: true,
          overlayTitle: `Preparing ${subject} — Round ${roundNum}...`,
          overlaySub: 'Assembling full-syllabus board-level questions.',
          inlineBoxId: 'compInlineStatus',
          inlineTextId: 'compInlineStatusText',
          disableControls: [document.getElementById('compSubject'), ...roundButtons].map(el => el.id).filter(Boolean).length
            ? ['compSubject']
            : null
        },
        async () => {
          setGroupDisabled_('#compRoundBar button, #compSubject', true);
          const startedAt = Date.now();
          const pacer = await paceWithStages_(
            startedAt,
            1450,
            [
              { step: 'AI Practice • Step 1/2', title: `Assembling ${subject} Round ${roundNum}...`, sub: 'Pulling mixed chapter MCQs & PYQ tags.', pct: 35 },
              { step: 'AI Practice • Step 2/2', title: 'Preparing question set...', sub: 'Formatting math equations cleanly.', pct: 86 }
            ],
            (st) => {
              updateLoaderStage_(st.title, st.sub, st.pct, st.step);
              const inlineText = document.getElementById('compInlineStatusText');
              if (inlineText) inlineText.textContent = st.title;
            }
          );
          try {
            const res = await apiCall('getCompRound', { subject, roundNum });
            await pacer.finish();
            currentCompQuestions = res.questions || [];
            currentCompMeta = { subject, roundNum };
            compCurrentIdx = 0;
            compAnswerMap = {};
            document.getElementById('compHeading').innerHTML = `${subject} — Round ${roundNum} (${currentCompQuestions.length} Qs) <span class="ai-prepared-tag">Ready</span>`;
            document.querySelectorAll('#compRoundBar button[data-round]').forEach(rb => {
              rb.classList.toggle('is-in-use', Number(rb.dataset.round) === Number(roundNum));
            });
            document.getElementById('compQuestionsWrap').classList.remove('hidden');
            const listEl = document.getElementById('compQuestionsList');
            listEl.innerHTML = currentCompQuestions.map((q, idx) => `
              <div class="q-card ${idx === 0 ? 'ai-reveal' : 'hidden'}" id="compq-${idx}">
                <div class="q-header"><strong>Q${idx + 1} of ${currentCompQuestions.length}</strong>${q.pyqTag ? `<span class="badge badge-pyq">${q.pyqTag}</span>` : ''}</div>
                <div class="q-text">${q.q}</div>
                ${(q.options || []).map((opt, oi) => `<button class="opt-btn" onclick="answerComp(${idx},${oi},${q.correctIndex},this)">${String.fromCharCode(65 + oi)}. ${opt}</button>`).join('')}
                <button class="btn btn-outline btn-sm no-print" style="margin-top:6px;" onclick="askCompAiGuru(${idx},this)">✨ Ask AI Guru Explanation</button>
                <div class="ai-guru-box hidden" id="compexp-${idx}"></div>
              </div>`).join('');
            renderMath(listEl);
            renderCompNavigator_();
            document.getElementById('compQuestionsWrap').scrollIntoView({ behavior: 'smooth', block: 'start' });
          } catch (e) { pacer.cancel(); showToast(e.message); }
          finally { setGroupDisabled_('#compRoundBar button, #compSubject', false); }
        }
      );
    }

    function renderCompNavigator_() {
      const total = currentCompQuestions.length;
      if (!total) return;
      compCurrentIdx = Math.max(0, Math.min(total - 1, compCurrentIdx));
      currentCompQuestions.forEach((_, idx) => {
        const el = document.getElementById('compq-' + idx);
        if (!el) return;
        const isCur = idx === compCurrentIdx;
        el.classList.toggle('hidden', !isCur);
        if (isCur) {
          el.classList.remove('ai-reveal');
          void el.offsetWidth;
          el.classList.add('ai-reveal');
        }
      });
      const answeredCount = Object.keys(compAnswerMap).length;
      document.getElementById('compQPosLabel').textContent = `Question ${compCurrentIdx + 1} of ${total}`;
      document.getElementById('compAnsweredLabel').textContent = `Answered: ${answeredCount} / ${total}`;
      document.getElementById('compNavCounter').textContent = `${compCurrentIdx + 1} / ${total}`;
      document.getElementById('compProgressFill').style.width = `${Math.round(((compCurrentIdx + 1) / total) * 100)}%`;

      document.getElementById('compPrevBtn').disabled = compCurrentIdx === 0;
      document.getElementById('compNextBtn').textContent = compCurrentIdx === total - 1
        ? 'Finish & View Report 📝'
        : 'Next Question →';

      const pal = document.getElementById('compPaletteGrid');
      pal.innerHTML = currentCompQuestions.map((_, idx) => {
        const status = compAnswerMap[idx];
        const cls = [
          'pal-btn',
          status === 'right' ? 'pal-right' : (status === 'wrong' ? 'pal-wrong' : ''),
          idx === compCurrentIdx ? 'pal-current' : ''
        ].filter(Boolean).join(' ');
        return `<button type="button" class="${cls}" onclick="jumpComp(${idx})">${idx + 1}</button>`;
      }).join('');
    }

    function jumpComp(idx) {
      compCurrentIdx = idx;
      renderCompNavigator_();
      document.getElementById('compQuestionsWrap').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function navigateComp(delta) {
      const total = currentCompQuestions.length;
      if (!total) return;
      if (delta > 0 && compCurrentIdx === total - 1) {
        openSolvedReportFromComp(document.getElementById('compNextBtn'));
        return;
      }
      compCurrentIdx = Math.max(0, Math.min(total - 1, compCurrentIdx + delta));
      renderCompNavigator_();
    }

    function answerComp(qIdx, chosen, correct, btnEl) {
      const card = document.getElementById('compq-' + qIdx); if (card.dataset.answered) return; card.dataset.answered = '1';
      card.querySelectorAll('.opt-btn')[correct]?.classList.add('correct');
      const isCorrect = chosen === correct;
      compAnswerMap[qIdx] = isCorrect ? 'right' : 'wrong';
      if (!isCorrect) btnEl.classList.add('wrong');
      renderCompNavigator_();

      const q = currentCompQuestions[qIdx];
      if (q) {
        saveMcqAttempt_({
          mode: 'COMP',
          subject: q.subject || currentCompMeta.subject,
          chapterKey: '',
          chapterName: '',
          setLabel: `Round ${currentCompMeta.roundNum}`,
          q: q.q,
          options: q.options || [],
          selectedIndex: chosen,
          correctIndex: correct,
          isCorrect,
          pyqTag: q.pyqTag || '',
          explanation: '',
          examTip: ''
        });
      }
    }

    async function askCompAiGuru(idx, btn) {
      const q = currentCompQuestions[idx]; if (!q) return;
      const lockKey = `comp_ai_${q.qId || idx}`;
      if (inFlightActions.has(lockKey)) return;
      inFlightActions.add(lockKey);
      const box = document.getElementById('compexp-' + idx);
      const restoreBtn = setBtnBusy_(btn, 'AI Guru thinking...');
      const startedAt = Date.now();
      box.innerHTML = `
        <div class="ai-thinking-card">
          <div class="ai-thinking-head">
            <span class="ai-dots" aria-hidden="true"><span></span><span></span><span></span></span>
            <span id="compthink-${idx}">AI Guru is analyzing this question...</span>
          </div>
          <div class="ai-shimmer-line" style="width:94%;"></div>
          <div class="ai-shimmer-line" style="width:76%;"></div>
          <div class="ai-shimmer-line" style="width:52%;"></div>
        </div>`;
      box.classList.remove('hidden');
      const pacer = await paceWithStages_(
        startedAt,
        1450,
        [
          'AI Guru is analyzing this question...',
          'Writing a clear step-by-step explanation...'
        ],
        (msg) => {
          const tEl = document.getElementById('compthink-' + idx);
          if (tEl) tEl.textContent = msg;
        }
      );
      try {
        const res = await apiCall('getCompAiGuru', { subject: q.subject, qId: q.qId, q: q.q, options: q.options, correctIndex: q.correctIndex });
        await pacer.finish();
        if (res.profile) { profile = res.profile; updateHeaderAndUsage(); }
        const exp = res.explanation || {};
        box.innerHTML = `
          <div class="ai-section-reveal" style="animation-delay:0ms;"><strong>✨ AI Guru:</strong> ${exp.summary || ''}</div>
          ${exp.optionBreakdown ? `<div class="ai-section-reveal" style="margin-top:7px; animation-delay:160ms;">${exp.optionBreakdown}</div>` : ''}
          ${exp.examTip ? `<div class="ai-section-reveal" style="margin-top:7px; animation-delay:320ms;"><em>Exam Tip:</em> ${exp.examTip}</div>` : ''}`;
        updateCompAttemptExplanation_(q, exp);
        renderMath(box); btn.classList.add('hidden');
      } catch (e) {
        pacer.cancel();
        box.classList.add('hidden');
        box.innerHTML = '';
        showToast(e.message);
        restoreBtn();
      } finally {
        inFlightActions.delete(lockKey);
      }
    }

    function exportCompMockPdf() { if (!profile || !profile.allowPdfDownload) { openPlansModal(); return showToast('Mock PDF export unlocks on Pro (₹349).'); } window.print(); }

    /* ---------------- PLANS & CASHFREE v3 ---------------- */
    function openPlansModal() {
      const isPro = !!(profile && profile.plan === 'PRO');
      document.getElementById('planAddonsSection')?.classList.toggle('hidden', isPro);
      document.getElementById('proActiveNotice')?.classList.toggle('hidden', !isPro);
      document.getElementById('plansModal').classList.remove('hidden');
    }
    function closePlansModal() { document.getElementById('plansModal').classList.add('hidden'); }
    function selectPlanTile(el) {
      document.querySelectorAll('.plan-tile').forEach(t => t.classList.remove('selected'));
      el.classList.add('selected'); selectedPlanCode = el.dataset.code;
      const amtEl = document.getElementById('payAmountText');
      const lblEl = document.getElementById('payPlanLabel');
      if (amtEl) amtEl.textContent = '₹' + el.dataset.price;
      if (lblEl) lblEl.textContent = el.dataset.label || el.dataset.code;
    }

    async function startCashfreeCheckout() {
      const btn = document.getElementById('cashfreePayBtn');
      await runLockedAction_(
        'cashfree_checkout',
        btn,
        'Opening Cashfree...',
        {
          overlay: true,
          overlayTitle: 'Connecting to Cashfree...',
          overlaySub: 'Creating your secure payment session.'
        },
        async () => {
          try {
            const returnUrl = window.location.origin + window.location.pathname;
            const order = await apiCall('createCashfreeOrder', { itemCode: selectedPlanCode, returnUrl });
            if (!window.Cashfree) throw new Error('Cashfree SDK failed to load.');
            const cf = window.Cashfree({ mode: order.env === 'production' ? 'production' : 'sandbox' });
            await cf.checkout({
              paymentSessionId: order.paymentSessionId,
              redirectTarget: '_self'
            });
          } catch (e) { showToast(e.message); }
        }
      );
    }

    async function submitUpiVerification() {
      const utr = document.getElementById('utrInput').value.trim();
      if (!utr) return showToast('Enter 12-digit UTR.');
      const btn = document.getElementById('verifyPayBtn');
      await runLockedAction_(
        'upi_verify',
        btn,
        'Verifying UTR...',
        {
          overlay: true,
          overlayTitle: 'Verifying UPI Payment...',
          overlaySub: 'Checking HDFC payment confirmation email.'
        },
        async () => {
          try {
            await apiCall('verifyPayment', { itemCode: selectedPlanCode, utr });
            closePlansModal(); document.getElementById('utrInput').value = ''; chaptersData = [];
            showToast('Activated!');
          } catch (e) { showToast(e.message); }
        }
      );
    }

    window.addEventListener('load', async () => {
      initPdfReaderEvents_();
      setTimeout(() => document.getElementById('splash').classList.add('hidden'), 1200);
      const params = new URLSearchParams(window.location.search);
      const cfOrderId = params.get('cf_order_id');
      if (token) {
        showGlobalLoader_(
          cfOrderId ? 'Verifying Cashfree Payment...' : 'Loading your account...',
          cfOrderId ? 'Activating your plan — please wait.' : 'Syncing your study progress.'
        );
        try {
          const res = await apiCall('getProfile'); profile = res.profile; updateHeaderAndUsage();
          const effSusp = getEffectiveSuspension_();
          if (effSusp.suspended) {
            showSuspendedLock_(effSusp);
          } else {
            showView('homeView');
            if (cfOrderId) {
              const vRes = await apiCall('verifyCashfreeOrder', { orderId: cfOrderId });
              window.history.replaceState({}, document.title, window.location.pathname);
              chaptersData = [];
              showToast(vRes.activated ? `${vRes.activated} activated!` : 'Subscription active!');
            }
          }
        } catch (e) { logout(); }
        finally { hideGlobalLoader_(); }
      } else { showView('authView'); }
    });
  </script>
</body>
</html>
