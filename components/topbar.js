/* ═══════════════════════════════════════════════════════════════
   TOPBAR — Breadcrumb + Open tabs bar
   ═══════════════════════════════════════════════════════════════ */

const Topbar = (() => {

  // Breadcrumb segments per route prefix
  const BREADCRUMBS = {
    '/dashboard':           [{ label: 'Accueil' }],
    '/familles/new':        [{ label: 'Dossiers', route: '/familles' }, { label: 'Nouvelle famille' }],
    '/familles/':           [{ label: 'Dossiers', route: '/familles' }, { label: 'Famille', dynamic: true }],
    '/familles':            [{ label: 'Dossiers' }],
    '/individu/':           [{ label: 'Dossiers', route: '/familles' }, { label: 'Individu', dynamic: true }],
    '/individus':           [{ label: 'Individus' }],
    '/enfants':             [{ label: 'Enfants' }],
    '/regie':               [{ label: 'Régie' }],
    '/rapports':            [{ label: 'Rapports' }],
  };

  function _getBreadcrumbs(route) {
    // Exact match first
    if (BREADCRUMBS[route]) return BREADCRUMBS[route];
    // Prefix match (longest first)
    const keys = Object.keys(BREADCRUMBS).sort((a, b) => b.length - a.length);
    for (const key of keys) {
      if (route.startsWith(key)) {
        const crumbs = BREADCRUMBS[key];
        // Replace dynamic label with actual data
        return crumbs.map(c => {
          if (!c.dynamic) return c;
          const famille = State.get('famille');
          const individu = State.get('individu');
          if (individu && route.startsWith('/individu/')) return { label: `${individu.prenom} ${individu.nom}` };
          if (famille) return { label: famille.nom };
          return c;
        });
      }
    }
    return [{ label: 'Definet' }];
  }

  function renderTopbar() {
    const el = document.getElementById('topbar');
    if (!el) return;

    const route  = State.get('route') || '/dashboard';
    const crumbs = _getBreadcrumbs(route);
    const user   = State.get('user') || { initiales: 'SB', nom: 'Utilisateur' };
    const org    = State.get('organisme') || MockData.organismes[0];

    const crumbHtml = crumbs.map((c, i) => {
      const isLast = i === crumbs.length - 1;
      const sep = i > 0 ? `<span class="bc-sep material-icons-outlined" style="font-size:16px">chevron_right</span>` : '';
      if (isLast) return `${sep}<span class="bc-item current">${c.label}</span>`;
      const click = c.route ? `onclick="Router.go('${c.route}')"` : '';
      return `${sep}<span class="bc-item" ${click}>${c.label}</span>`;
    }).join('');

    el.innerHTML = `
      <div class="breadcrumb">${crumbHtml}</div>
      <div class="topbar-right">

        <!-- Organisme selector -->
        <div class="org-selector" id="org-selector">
          <div class="org-trigger" id="org-trigger">
            <div class="org-icon"><span class="material-icons-outlined">home</span></div>
            <span class="org-name" id="org-name">${org.nom}</span>
            <span class="org-caret"><span class="material-icons-outlined">expand_more</span></span>
          </div>
          <div class="org-dropdown" id="org-dropdown" style="display:none">
            <div class="org-dropdown-hdr">Changer d'organisme</div>
            ${MockData.organismes.map(o => `
              <div class="org-option${o.id === org.id ? ' current' : ''}" data-org-id="${o.id}">
                <span class="org-option-dot"></span>
                ${o.nom}
              </div>`).join('')}
          </div>
        </div>

        <div class="topbar-icon" title="Aide">
          <span class="material-icons-outlined">help_outline</span>
        </div>
        <div class="topbar-icon" title="Messagerie" style="position:relative"
             onclick="Nav.openMessagerie()" id="topbar-msg-btn">
          <span class="material-icons-outlined">forum</span>
          <span class="topbar-msg-badge" id="topbar-msg-badge" hidden>3</span>
        </div>
        <div class="topbar-icon" title="Notifications" style="position:relative" onclick="Notifications.toggle(event)">
          <span class="material-icons-outlined">notifications</span>
          <span class="topbar-notif-badge"></span>
        </div>
        <div class="topbar-avatar" title="${user.nom}">${user.initiales}</div>
      </div>
    `;

    _bindOrgSelector(el);
  }

  function _bindOrgSelector(topbar) {
    const trigger  = topbar.querySelector('#org-trigger');
    const dropdown = topbar.querySelector('#org-dropdown');
    if (!trigger || !dropdown) return;

    trigger.addEventListener('click', e => {
      e.stopPropagation();
      const open = dropdown.style.display === 'none';
      dropdown.style.display = open ? 'block' : 'none';
      trigger.classList.toggle('open', open);
    });

    dropdown.querySelectorAll('.org-option').forEach(opt => {
      opt.addEventListener('click', e => {
        e.stopPropagation();
        const id  = parseInt(opt.dataset.orgId);
        const org = MockData.organismes.find(o => o.id === id);
        if (!org) return;
        State.set('organisme', org);
        dropdown.style.display = 'none';
        trigger.classList.remove('open');
        topbar.querySelector('#org-name').textContent = org.nom;
        dropdown.querySelectorAll('.org-option').forEach(o =>
          o.classList.toggle('current', parseInt(o.dataset.orgId) === id)
        );
        Utils.toast(`Organisme : ${org.nom}`, 'success');
      });
    });

    document.addEventListener('click', function closeOrg(e) {
      if (!topbar.querySelector('#org-selector')?.contains(e.target)) {
        dropdown.style.display = 'none';
        trigger.classList.remove('open');
        document.removeEventListener('click', closeOrg);
      }
    });
  }

  function renderTabsBar() {
    // Insert tabs-bar after topbar if not present
    let tabsBar = document.querySelector('.tabs-bar');
    if (!tabsBar) {
      tabsBar = document.createElement('div');
      tabsBar.className = 'tabs-bar';
      const topbar = document.getElementById('topbar');
      topbar.insertAdjacentElement('afterend', tabsBar);
    }

    const tabs = State.get('tabs');
    const activeId = State.get('activeTabId');

    if (!tabs.length) {
      tabsBar.hidden = true;
      return;
    }

    tabsBar.hidden = false;
    tabsBar.innerHTML = tabs.map(tab => `
      <div class="tab-item ${tab.id === activeId ? 'active' : ''}"
           data-tab-id="${tab.id}"
           onclick="Topbar.activateTab('${tab.id}', '${tab.route}')">
        ${tab.icon ? `<span class="material-icons-outlined tab-icon">${tab.icon}</span>` : ''}
        <span class="truncate" style="max-width:140px">${tab.label}</span>
        ${tab.closable !== false ? `
          <span class="tab-close" onclick="event.stopPropagation(); Topbar.closeTab('${tab.id}')">
            <span class="material-icons-outlined">close</span>
          </span>` : ''}
      </div>
    `).join('');
  }

  function activateTab(id, route) {
    State.set('activeTabId', id);
    Router.go(route);
  }

  function closeTab(id) {
    State.closeTab(id);
    renderTabsBar();
  }

  function render() {
    renderTopbar();
    renderTabsBar();
  }

  // Re-render on state changes
  State.on('route',       render);
  State.on('tabs',        renderTabsBar);
  State.on('activeTabId', renderTabsBar);
  State.on('famille',     renderTopbar);
  State.on('individu',    renderTopbar);

  return { render, activateTab, closeTab };
})();
