/* ═══════════════════════════════════════════════════════════════
   NAV — Helper: open a famille/individu tab and navigate
   ═══════════════════════════════════════════════════════════════ */

const Nav = {
  openFamille(famille) {
    State.set('famille', famille);
    const tab = {
      id: `famille-${famille.id}`,
      label: `${famille.nom}`,
      icon: 'folder_shared',
      route: `/familles/${famille.id}`,
      closable: true,
    };
    State.openTab(tab);
    Router.go(tab.route);
  },

  // Route dispatcher — always opens a tab with the given label/icon
  go(route, label, icon) {
    if (label) {
      const id = 'nav-' + route.replace(/\//g, '-').replace(/^-/, '');
      State.openTab({ id, label, icon: icon || 'article', route, closable: true });
    }
    Router.go(route);
  },

  openMessagerie() {
    const tab = {
      id: 'messagerie',
      label: 'Messagerie',
      icon: 'forum',
      route: '/messagerie',
      closable: true,
    };
    State.openTab(tab);
    Router.go('/messagerie');
  },

  openEnfant(enfant, famille) {
    State.set('enfant', enfant);
    if (famille) State.set('famille', famille);
    const tab = {
      id: `enfant-${enfant.id}`,
      label: `${enfant.prenom} ${enfant.nom}`,
      icon: 'child_care',
      route: `/enfant/${enfant.id}`,
      closable: true,
    };
    State.openTab(tab);
    Router.go(tab.route);
  },

  openIndividu(individu) {
    State.set('individu', individu);
    const tab = {
      id: `individu-${individu.id}`,
      label: `${individu.prenom} ${individu.nom}`,
      icon: 'person',
      route: `/individu/${individu.id}`,
      closable: true,
    };
    State.openTab(tab);
    Router.go(tab.route);
  },
};
