/* ═══════════════════════════════════════════════════════════════
   APP — Bootstrap entry point
   ═══════════════════════════════════════════════════════════════ */

// Stubs for pages not yet implemented (avoids JS errors)
['DetailsBancairesPage','DetailsComptesPage'
].forEach(name => {
  if (!window[name]) {
    window[name] = {
      render(outlet) {
        outlet.innerHTML = `
          <div class="empty-state">
            <span class="material-icons-outlined">construction</span>
            <div class="empty-state-title">Page en cours de développement</div>
            <div class="empty-state-sub">${name}</div>
          </div>`;
      }
    };
  }
});

// Stubs for components not yet implemented
['Accordion'].forEach(name => {
  if (!window[name]) window[name] = {};
});

document.addEventListener('DOMContentLoaded', () => {
  // Init sidenav (renders into #sidenav once app shell is visible)
  State.on('route', (route) => {
    if (route !== '/login') Sidenav.render();
  });

  // Set default organisme
  if (!State.get('organisme')) State.set('organisme', MockData.organismes[0]);

  // Init notifications badge counts
  Notifications.init();

  // Boot router — starts on #/login if no hash
  Router.init();
});
