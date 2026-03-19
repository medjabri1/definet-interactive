/* ═══════════════════════════════════════════════════════════════
   SIDENAV — Left navigation bar (collapsible)
   Source: ms-organisation/src/database/_dbjson/reel/Organisation/Menu.json
   ═══════════════════════════════════════════════════════════════ */

const Sidenav = (() => {

  const NAV_ITEMS = [
    {
      id: 'dossiers', icon: 'folder_shared', label: 'Dossiers', route: '/familles',
      children: [
        { id: 'familles',               icon: 'folder_shared', label: 'Familles',               route: '/familles' },
        { id: 'individus',              icon: 'people',         label: 'Individus',              route: '/individus' },
        { id: 'inscriptions-activites', icon: 'how_to_reg',     label: 'Inscriptions activités', route: '/inscriptions-activites' },
        { id: 'demandes-inscriptions',  icon: 'assignment',     label: 'Demandes inscriptions',  route: '/demandes-inscriptions' },
        { id: 'admissions',             icon: 'verified',       label: 'Admissions',             route: '/admissions' },
      ]
    },
    {
      id: 'presences', icon: 'event_available', label: 'Présences', route: '/presences',
      children: [
        { id: 'agendas-mensuels',       icon: 'calendar_month', label: 'Agendas mensuels',       route: '/agendas-mensuels' },
        { id: 'presences-journees',     icon: 'today',          label: 'Présences journées',     route: '/presences-journees' },
        { id: 'presences-globales',     icon: 'grid_view',      label: 'Présences globales',     route: '/presences-globales' },
        { id: 'horaires-alsh',          icon: 'schedule',       label: 'Horaires ALSH',          route: '/horaires-alsh' },
        { id: 'horaires-journaliers',   icon: 'access_time',    label: 'Horaires journaliers',   route: '/horaires-journaliers' },
      ]
    },
    {
      id: 'factures', icon: 'receipt_long', label: 'Factures', route: '/factures',
      children: [
        { id: 'facturation',      icon: 'receipt',          label: 'Facturation',      route: '/facturation' },
        { id: 'calcul-facture',   icon: 'calculate',        label: 'Calcul facture',   route: '/calcul-facture' },
        { id: 'editions-fact',    icon: 'print',            label: 'Éditions',         route: '/editions-factures' },
        { id: 'prelevements',     icon: 'account_balance',  label: 'Prélèvements',     route: '/prelevements' },
        { id: 'titres',           icon: 'description',      label: 'Titres',           route: '/titres' },
        { id: 'regularisations',  icon: 'tune',             label: 'Régularisations',  route: '/regularisations' },
        { id: 'recouvrement',     icon: 'payments',         label: 'Recouvrement',     route: '/recouvrement' },
      ]
    },
    {
      id: 'editions', icon: 'print', label: 'Éditions', route: '/editions',
      children: [
        { id: 'ed-familles',          icon: 'folder_shared',  label: 'Familles',            route: '/editions/familles' },
        { id: 'ed-individus',         icon: 'people',         label: 'Individus',           route: '/editions/individus' },
        { id: 'ed-scolaires',         icon: 'school',         label: 'Scolaires',           route: '/editions/scolaires' },
        { id: 'ed-admissions',        icon: 'verified',       label: 'Admissions',          route: '/editions/admissions' },
        { id: 'ed-activites',         icon: 'sports',         label: 'Activités',           route: '/editions/activites' },
        { id: 'ed-regies',            icon: 'store',          label: 'Régies',              route: '/editions/regies' },
        { id: 'ed-reglement',         icon: 'gavel',          label: 'Règlement',           route: '/editions/reglement' },
        { id: 'ed-demande-insc',      icon: 'assignment',     label: 'Demande inscription', route: '/editions/demande-inscription' },
      ]
    },
    null, // divider
    {
      id: 'params', icon: 'settings', label: 'Paramètres', route: '/params',
      children: [
        { id: 'p-organisation',        icon: 'business',              label: 'Organisation',         route: '/params/organisation' },
        { id: 'p-etablissement',       icon: 'apartment',             label: 'Établissement',        route: '/params/etablissement' },
        { id: 'p-regie-fact',          icon: 'receipt_long',          label: 'Régie facturation',    route: '/params/regie-facturation' },
        { id: 'p-regie-encaiss',       icon: 'payments',              label: 'Régie encaissement',   route: '/params/regie-encaissement' },
        { id: 'p-prestations',         icon: 'category',              label: 'Prestations',          route: '/params/prestations' },
        { id: 'p-tarifs',              icon: 'sell',                  label: 'Tarifs',               route: '/params/tarifs' },
        { id: 'p-calendriers',         icon: 'calendar_today',        label: 'Calendriers',          route: '/params/calendriers' },
        { id: 'p-profils',             icon: 'manage_accounts',       label: 'Profils',              route: '/params/profils' },
        { id: 'p-utilisateurs',        icon: 'person',                label: 'Utilisateurs',         route: '/params/utilisateurs' },
        { id: 'p-tablettes',           icon: 'tablet',                label: 'Tablettes',            route: '/params/tablettes' },
        { id: 'p-referentiels',        icon: 'list',                  label: 'Référentiels',         route: '/params/referentiels' },
        { id: 'p-admin-profils',       icon: 'admin_panel_settings',  label: 'Admin profils',        route: '/params/admin-profils' },
        { id: 'p-infos-flash',         icon: 'flash_on',              label: 'Infos flash',          route: '/params/infos-flash' },
        { id: 'p-perso-editions',      icon: 'brush',                 label: 'Perso. éditions',      route: '/params/perso-editions' },
        { id: 'p-perso-graphique',     icon: 'palette',               label: 'Perso. graphique',     route: '/params/perso-graphique' },
        { id: 'p-archivage',           icon: 'archive',               label: 'Archivage',            route: '/params/archivage' },
        { id: 'p-maj-logiciel',        icon: 'system_update',         label: 'Mise à jour',          route: '/params/maj-logiciel' },
        { id: 'p-reglementation',      icon: 'policy',                label: 'Réglementation',       route: '/params/reglementation' },
      ]
    },
    {
      id: 'demarches', icon: 'family_restroom', label: 'Démarches', route: '/demarches',
      children: [
        { id: 'dem-paiements',         icon: 'payments',         label: 'Paiements',             route: '/demarches/paiements' },
        { id: 'dem-prelev-sepa',       icon: 'account_balance',  label: 'Prélèv. SEPA',          route: '/demarches/prelev-sepa' },
        { id: 'dem-coordonnees',       icon: 'contact_mail',     label: 'Coordonnées',           route: '/demarches/coordonnees' },
        { id: 'dem-pre-inscriptions',  icon: 'app_registration', label: 'Pré-inscriptions',      route: '/demarches/pre-inscriptions' },
        { id: 'dem-annulations',       icon: 'cancel',           label: 'Demandes annulation',   route: '/demarches/annulations' },
        { id: 'dem-desinscriptions',   icon: 'person_remove',    label: 'Désinscriptions',       route: '/demarches/desinscriptions' },
        { id: 'dem-insc-scolaires',    icon: 'school',           label: 'Inscriptions scolaires',route: '/demarches/inscriptions-scolaires' },
        { id: 'dem-renvoi-id',         icon: 'key',              label: 'Renvoi identifiants',   route: '/demarches/renvoi-identifiants' },
        { id: 'dem-pre-insc-creche',   icon: 'crib',             label: 'Pré-inscr. crèche',     route: '/demarches/pre-inscriptions-creche' },
        { id: 'dem-ouverture-cptes',   icon: 'add_circle',       label: 'Ouverture comptes',     route: '/demarches/ouverture-comptes' },
      ]
    },
    {
      id: 'statistiques', icon: 'bar_chart', label: 'Statistiques', route: '/statistiques',
      children: [
        { id: 'stat-tarifs',           icon: 'sell',        label: 'Tarifs',          route: '/statistiques/tarifs' },
        { id: 'stat-motifs-absences',  icon: 'event_busy',  label: 'Motifs absences', route: '/statistiques/motifs-absences' },
        { id: 'stat-csp',              icon: 'groups',      label: 'CSP',             route: '/statistiques/csp' },
      ]
    },
  ];

  function render() {
    const el = document.getElementById('sidenav');
    if (!el) return;

    const openGroups = State.get('navOpenGroups') || {};

    el.innerHTML = `
      <div class="snav-brand" onclick="Router.go('/dashboard')" title="Definet">
        <div class="sidenav-logo">D</div>
        <span class="snav-name">Definet</span>
      </div>

      ${NAV_ITEMS.map(item => {
        if (!item) return `<div class="nav-divider"></div>`;

        if (item.children) {
          const isOpen = !!openGroups[item.id];
          return `
            <div class="nav-item nav-group${isOpen ? ' open' : ''}" id="nav-${item.id}"
                 data-route="${item.route}"
                 data-tooltip="${item.label}"
                 onclick="Sidenav.handleGroupClick('${item.id}', '${item.route}', '${item.label}', '${item.icon}')">
              <span class="material-icons-outlined">${item.icon}</span>
              <span class="nav-label">${item.label}</span>
              <span class="nav-group-arrow material-icons-outlined">expand_more</span>
            </div>
            <div class="nav-sub-items${isOpen ? ' open' : ''}" id="nav-sub-${item.id}">
              ${item.children.map(child => `
                <div class="nav-sub-item" id="nav-${child.id}"
                     data-route="${child.route}"
                     onclick="Sidenav._collapse();Nav.go('${child.route}','${child.label}','${child.icon}')">
                  <span class="material-icons-outlined">${child.icon}</span>
                  <span class="nav-label">${child.label}</span>
                </div>`).join('')}
            </div>`;
        }

        return `
          <div class="nav-item" id="nav-${item.id}"
               data-route="${item.route}"
               data-tooltip="${item.label}"
               onclick="Nav.go('${item.route}','${item.label}','${item.icon}')">
            <span class="material-icons-outlined">${item.icon}</span>
            <span class="nav-label">${item.label}</span>
          </div>`;
      }).join('')}

      <div class="nav-bottom">
        <button class="nav-toggle" onclick="Sidenav.toggle()" title="Réduire / Agrandir">
          <span class="material-icons-outlined">chevron_right</span>
        </button>
      </div>
    `;

    const navExpanded = State.get('navExpanded') ?? true;
    el.classList.toggle('expanded', navExpanded);
    _updateActive();
  }

  function toggle() {
    const el = document.getElementById('sidenav');
    if (!el) return;
    const expanded = el.classList.toggle('expanded');
    State.set('navExpanded', expanded);
  }

  function _collapse() {
    const el = document.getElementById('sidenav');
    if (el) { el.classList.remove('expanded'); State.set('navExpanded', false); }
  }

  function handleGroupClick(id) {
    const el = document.getElementById('sidenav');
    if (el && el.classList.contains('expanded')) {
      toggleGroup(id);
    } else {
      el.classList.add('expanded');
      State.set('navExpanded', true);
      toggleGroup(id);
    }
  }

  function toggleGroup(id) {
    const groups  = State.get('navOpenGroups') || {};
    const opening = !groups[id];

    // Close all groups first
    Object.keys(groups).forEach(k => {
      groups[k] = false;
      const s = document.getElementById(`nav-sub-${k}`);
      const i = document.getElementById(`nav-${k}`);
      if (s) s.classList.remove('open');
      if (i) i.classList.remove('open');
    });

    // Open the clicked one (unless it was already open)
    groups[id] = opening;
    State.set('navOpenGroups', groups);
    const subEl  = document.getElementById(`nav-sub-${id}`);
    const itemEl = document.getElementById(`nav-${id}`);
    if (subEl)  subEl.classList.toggle('open',  opening);
    if (itemEl) itemEl.classList.toggle('open', opening);
  }

  function _updateActive() {
    const route = State.get('route') || '';

    Utils.qsa('.nav-item, .nav-sub-item').forEach(el => {
      const r = el.dataset.route;
      el.classList.toggle('active', r && route.startsWith(r) && r !== '/');
    });

    // Mark group active if any child is active
    Utils.qsa('.nav-group').forEach(el => {
      const groupId = el.id.replace('nav-', '');
      const sub = document.getElementById(`nav-sub-${groupId}`);
      if (!sub) return;
      el.classList.toggle('group-active', !!sub.querySelector('.nav-sub-item.active'));
    });
  }

  function toggleTheme() {
    const current = State.get('theme');
    const next = current === 'azur' ? 'green' : 'azur';
    State.set('theme', next);
    document.getElementById('app-shell').classList.toggle('theme-green', next === 'green');
    Utils.toast(next === 'green' ? 'Thème Printemps activé' : 'Thème Azur activé', 'info');
  }

  State.on('route', _updateActive);

  return { render, toggle, handleGroupClick, toggleTheme, _collapse };
})();
