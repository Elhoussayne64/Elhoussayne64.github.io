// WinTab Suite Homepage — Interactive Task View Demo, Command Palette & Theme Controller

(() => {
  const THEME_KEY = 'wintab_suite_theme';

  const DEMO_TABS = [
    {
      id: 1,
      windowId: 1,
      windowName: 'Current Window',
      title: 'WinTab Product Roadmap & Q4 Specs — Notion',
      domain: 'notion.so',
      badge: 'Work',
      badgeClass: 'cat-work',
      category: 'work',
      pinned: true,
      audio: false,
      active: true,
      color: '#0078d4',
      letter: 'N'
    },
    {
      id: 2,
      windowId: 1,
      windowName: 'Current Window',
      title: 'Elhoussayne64/wintab · Pull Request #42 · Privacy Hardening',
      domain: 'github.com',
      badge: 'Dev',
      badgeClass: 'cat-dev',
      category: 'dev',
      pinned: true,
      audio: false,
      active: false,
      color: '#6d28d9',
      letter: 'G'
    },
    {
      id: 3,
      windowId: 1,
      windowName: 'Current Window',
      title: 'Chrome Extensions Manifest V3 — Service Worker Lifecycle',
      domain: 'developer.chrome.com',
      badge: 'Dev',
      badgeClass: 'cat-dev',
      category: 'dev',
      pinned: false,
      audio: false,
      active: false,
      color: '#0284c7',
      letter: 'C'
    },
    {
      id: 4,
      windowId: 1,
      windowName: 'Current Window',
      title: 'Lo-fi Focus Beats for Deep Coding — Live Stream',
      domain: 'youtube.com',
      badge: 'Media',
      badgeClass: 'cat-media',
      category: 'media',
      pinned: false,
      audio: true,
      active: false,
      color: '#dc2626',
      letter: 'Y'
    },
    {
      id: 5,
      windowId: 2,
      windowName: 'Window 2 · Design & Analytics',
      title: 'WinTab Fluent Glass Kit — Figma Design System',
      domain: 'figma.com',
      badge: 'Work',
      badgeClass: 'cat-work',
      category: 'work',
      pinned: false,
      audio: false,
      active: false,
      color: '#059669',
      letter: 'F'
    },
    {
      id: 6,
      windowId: 2,
      windowName: 'Window 2 · Design & Analytics',
      title: 'PostHog Project 809771 — Opt-In Feature Usage Overview',
      domain: 'us.posthog.com',
      badge: 'Work',
      badgeClass: 'cat-work',
      category: 'work',
      pinned: false,
      audio: false,
      active: false,
      color: '#d97706',
      letter: 'P'
    },
    {
      id: 7,
      windowId: 2,
      windowName: 'Window 2 · Design & Analytics',
      title: 'WebGPU & CSS Backdrop Filter Benchmarks',
      domain: 'web.dev',
      badge: 'Dev',
      badgeClass: 'cat-dev',
      category: 'dev',
      pinned: false,
      audio: false,
      active: false,
      color: '#2563eb',
      letter: 'W'
    },
    {
      id: 8,
      windowId: 2,
      windowName: 'Window 2 · Design & Analytics',
      title: 'Ambient Synthwave Radio — Focus Session',
      domain: 'music.youtube.com',
      badge: 'Media',
      badgeClass: 'cat-media',
      category: 'media',
      pinned: false,
      audio: true,
      active: false,
      color: '#be185d',
      letter: 'M'
    }
  ];

  const PALETTE_COMMANDS = [
    { icon: '💼', title: 'Switch Workspace: Engineering Sprint', cat: 'Workspace', run: () => applyDemoFilter('dev', 'all') },
    { icon: '🎬', title: 'Filter Playing Audio Tabs', cat: 'Filter', run: () => applyDemoFilter('audio', 'all') },
    { icon: '📌', title: 'Filter Pinned Tabs Only', cat: 'Filter', run: () => applyDemoFilter('pinned', 'all') },
    { icon: '🪟', title: 'Show Current Window Tabs', cat: 'Scope', run: () => applyDemoFilter(state.filter, 'current') },
    { icon: '🌐', title: 'Show All Windows Tabs', cat: 'Scope', run: () => applyDemoFilter(state.filter, 'all') },
    { icon: '🌓', title: 'Toggle Light / Dark Fluent Theme', cat: 'Appearance', run: () => toggleTheme() },
    { icon: '🛡️', title: 'Open Privacy Policy', cat: 'Documentation', run: () => { window.location.href = './privacy.html'; } }
  ];

  const state = {
    filter: 'all',
    scope: 'all',
    query: '',
    selectedId: 1
  };

  function applyTheme(theme) {
    const isLight = theme === 'light';
    if (isLight) {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    const icon = document.getElementById('theme-icon');
    const label = document.getElementById('theme-label');
    if (icon) icon.textContent = isLight ? '🌙' : '☀️';
    if (label) label.textContent = isLight ? 'Dark' : 'Light';
    try {
      localStorage.setItem(THEME_KEY, isLight ? 'light' : 'dark');
    } catch {
      // Ignore storage restrictions
    }
  }

  function toggleTheme() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    applyTheme(isLight ? 'dark' : 'light');
  }

  function initTheme() {
    let saved = 'dark';
    try {
      saved = localStorage.getItem(THEME_KEY) || 'dark';
    } catch {
      saved = 'dark';
    }
    applyTheme(saved);
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.addEventListener('click', toggleTheme);
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getFilteredTabs() {
    const q = state.query.trim().toLowerCase();
    return DEMO_TABS.filter((tab) => {
      if (state.scope === 'current' && tab.windowId !== 1) return false;
      if (state.filter === 'audio' && !tab.audio) return false;
      if (state.filter === 'pinned' && !tab.pinned) return false;
      if (['work', 'dev', 'media'].includes(state.filter) && tab.category !== state.filter) return false;
      if (q) {
        return tab.title.toLowerCase().includes(q) || tab.domain.toLowerCase().includes(q);
      }
      return true;
    });
  }

  function renderDemo() {
    const wrap = document.getElementById('demo-grid-wrap');
    const countLabel = document.getElementById('demo-count-label');
    const statusEl = document.getElementById('demo-status');
    if (!wrap) return;

    const tabs = getFilteredTabs();
    const groups = new Map();
    for (const tab of tabs) {
      if (!groups.has(tab.windowName)) groups.set(tab.windowName, []);
      groups.get(tab.windowName).push(tab);
    }

    if (countLabel) {
      const winCount = groups.size || 0;
      countLabel.textContent = `${tabs.length} matching tab${tabs.length === 1 ? '' : 's'} across ${winCount} window${winCount === 1 ? '' : 's'}`;
    }

    if (tabs.length === 0) {
      wrap.innerHTML = '<div style="text-align:center; padding:56px 16px; color:var(--text-muted);">No demo tabs match that filter. Try clearing search or choosing <strong>All Tabs</strong>.</div>';
      return;
    }

    let html = '';
    for (const [winName, items] of groups.entries()) {
      html += `<div class="demo-window-label">${escapeHtml(winName)} (${items.length})</div>`;
      html += '<div class="demo-grid">';
      for (const tab of items) {
        const selected = tab.id === state.selectedId ? ' is-selected' : '';
        html += `
          <button class="tab-card${selected}" type="button" data-tab-id="${tab.id}">
            <div class="tab-card-header">
              <div class="tab-card-meta">
                <span class="tab-favicon" style="background:${tab.color};">${escapeHtml(tab.letter)}</span>
                <span class="tab-domain">${escapeHtml(tab.domain)}</span>
              </div>
              <div class="tab-badges">
                ${tab.pinned ? '<span title="Pinned">📌</span>' : ''}
                ${tab.audio ? '<span title="Playing audio">🔊</span>' : ''}
                ${tab.active ? '<span class="mini-badge">ACTIVE</span>' : `<span class="mini-badge ${tab.badgeClass}">${escapeHtml(tab.badge)}</span>`}
              </div>
            </div>
            <div class="tab-preview">
              <div class="tab-title">${escapeHtml(tab.title)}</div>
              <div class="tab-wireframe" aria-hidden="true">
                <span class="wire-bar" style="width:48%;"></span>
                <span class="wire-bar" style="width:26%;"></span>
                <span class="wire-bar" style="width:14%;"></span>
              </div>
            </div>
          </button>
        `;
      }
      html += '</div>';
    }

    wrap.innerHTML = html;

    wrap.querySelectorAll('.tab-card').forEach((card) => {
      card.addEventListener('click', () => {
        const id = Number(card.getAttribute('data-tab-id'));
        state.selectedId = id;
        const picked = DEMO_TABS.find((t) => t.id === id);
        if (picked && statusEl) {
          statusEl.textContent = `Focused: "${picked.domain}" (${picked.windowName})`;
        }
        renderDemo();
      });
    });
  }

  function applyDemoFilter(filter, scope) {
    state.filter = filter;
    state.scope = scope;
    document.querySelectorAll('#demo-filters .filter-pill').forEach((pill) => {
      pill.classList.toggle('active', pill.getAttribute('data-filter') === filter);
    });
    document.querySelectorAll('.scope-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-scope') === scope);
    });
    renderDemo();
  }

  function initShowcase() {
    const searchInput = document.getElementById('demo-search');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.query = e.target.value;
        renderDemo();
      });
    }

    document.querySelectorAll('#demo-filters .filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        applyDemoFilter(pill.getAttribute('data-filter') || 'all', state.scope);
      });
    });

    document.querySelectorAll('.scope-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyDemoFilter(state.filter, btn.getAttribute('data-scope') || 'all');
      });
    });

    const modeDemoBtn = document.getElementById('mode-demo-btn');
    const modeShotBtn = document.getElementById('mode-shot-btn');
    const demoView = document.getElementById('demo-view');
    const shotView = document.getElementById('shot-view');

    if (modeDemoBtn && modeShotBtn && demoView && shotView) {
      modeDemoBtn.addEventListener('click', () => {
        modeDemoBtn.classList.add('active');
        modeShotBtn.classList.remove('active');
        demoView.classList.remove('hidden');
        shotView.classList.add('hidden');
      });
      modeShotBtn.addEventListener('click', () => {
        modeShotBtn.classList.add('active');
        modeDemoBtn.classList.remove('active');
        shotView.classList.remove('hidden');
        demoView.classList.add('hidden');
      });
    }

    renderDemo();
  }

  function initCommandPalette() {
    const modal = document.getElementById('palette-modal');
    const input = document.getElementById('palette-input');
    const list = document.getElementById('palette-list');
    const trigger = document.getElementById('open-palette-demo');
    if (!modal || !input || !list) return;

    function renderCommands(q = '') {
      const needle = q.trim().toLowerCase();
      const filtered = PALETTE_COMMANDS.filter((c) => !needle || c.title.toLowerCase().includes(needle) || c.cat.toLowerCase().includes(needle));
      list.innerHTML = filtered.map((cmd, idx) => `
        <button class="palette-row${idx === 0 ? ' active' : ''}" type="button" data-cmd-idx="${PALETTE_COMMANDS.indexOf(cmd)}">
          <span class="palette-row-left">
            <span>${cmd.icon}</span>
            <span>${escapeHtml(cmd.title)}</span>
          </span>
          <span class="palette-row-cat">${escapeHtml(cmd.cat)}</span>
        </button>
      `).join('');

      list.querySelectorAll('.palette-row').forEach((row) => {
        row.addEventListener('click', () => {
          const idx = Number(row.getAttribute('data-cmd-idx'));
          const cmd = PALETTE_COMMANDS[idx];
          closePalette();
          if (cmd) cmd.run();
        });
      });
    }

    function openPalette() {
      modal.classList.remove('hidden');
      input.value = '';
      renderCommands('');
      setTimeout(() => input.focus(), 10);
    }

    function closePalette() {
      modal.classList.add('hidden');
    }

    if (trigger) trigger.addEventListener('click', openPalette);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closePalette();
    });
    input.addEventListener('input', () => renderCommands(input.value));

    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (modal.classList.contains('hidden')) openPalette();
        else closePalette();
      } else if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closePalette();
      } else if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
        const search = document.getElementById('demo-search');
        if (search) {
          e.preventDefault();
          search.focus();
        }
      }
    });
  }

  function initFaqAndMobileMenu() {
    document.querySelectorAll('.faq-q').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        if (item) item.classList.toggle('open');
      });
    });

    const menuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    if (menuBtn && navLinks) {
      menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
      navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => navLinks.classList.remove('open'));
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initShowcase();
    initCommandPalette();
    initFaqAndMobileMenu();
  });
})();
