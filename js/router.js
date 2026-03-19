/* ═══════════════════════════════════════════════════════════════
   ROUTER — Hash-based SPA router
   ═══════════════════════════════════════════════════════════════ */

const Router = (() => {

  // Route definitions: pattern → handler function name
  const ROUTES = [
    { pattern: /^\/login$/,                  page: 'LoginPage' },
    { pattern: /^\/dashboard$/,              page: 'DashboardPage' },
    { pattern: /^\/familles$/,               page: 'ListeFamillesPage' },
    { pattern: /^\/familles\/new$/,          page: 'CreationFamillePage' },
    { pattern: /^\/familles\/(\d+)$/,        page: 'SyntheseFamillePage',  param: 'familleId' },
    { pattern: /^\/familles\/(\d+)\/(.+)$/,  page: 'DetailFamillePage',    params: ['familleId','tab'] },
    { pattern: /^\/individu\/(\d+)$/,        page: 'FicheIndividuPage',    param: 'individuId' },
    { pattern: /^\/enfant\/(\d+)$/,          page: 'FicheEnfantPage',      param: 'enfantId' },
    { pattern: /^\/messagerie$/,             page: 'MessageriePage' },
  ];

  function _routeLabel(path) {
    return path
      .replace(/^\//, '')
      .split('/')
      .map(seg => seg
        .split('-')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ')
      )
      .join(' › ');
  }

  function _getRoute() {
    return decodeURIComponent(location.hash.slice(1)) || '/dashboard';
  }

  function _resolve(path) {
    for (const route of ROUTES) {
      const m = path.match(route.pattern);
      if (m) {
        const params = {};
        if (route.param)   params[route.param] = m[1];
        if (route.params)  route.params.forEach((k, i) => params[k] = m[i + 1]);
        return { page: route.page, params };
      }
    }
    return { page: null, params: { path } };
  }

  function navigate(path) {
    // Guard: redirect to login if not authenticated
    if (path !== '/login' && !State.get('user')) {
      location.hash = '#/login';
      path = '/login';           // fall through and render immediately
    }
    if (path === '/login' && State.get('user')) {
      location.hash = '#/dashboard';
      path = '/dashboard';       // fall through and render immediately
    }

    State.set('route', path);

    const outlet = document.getElementById('router-outlet');
    if (!outlet) return;

    // Show/hide shells
    document.body.className = path === '/login' ? 'is-login' : 'is-app';

    if (path !== '/login') {
      Topbar.render();
    }

    const { page, params } = _resolve(path);
    const handler = page ? window[page] : null;

    if (handler && typeof handler.render === 'function') {
      outlet.innerHTML = '';
      handler.render(outlet, params);
    } else {
      const label = _routeLabel(params.path || path);
      outlet.innerHTML = `
        <div style="
          display:flex; flex-direction:column; align-items:center; justify-content:center;
          height:100%; gap:16px; color:#6B7280; padding:48px;
        ">
          <span class="material-icons-outlined" style="font-size:52px;color:#C2D8F7;">construction</span>
          <div style="font-size:18px;font-weight:700;color:#111827;">Page en cours de développement</div>
          <div style="
            font-size:13px;color:#6B7280;background:#F4F6FA;
            border:1px solid #E4E7EF;border-radius:8px;
            padding:6px 14px;font-family:monospace;
          ">${label}</div>
          <div style="font-size:13px;color:#9CA3AF;max-width:380px;text-align:center;line-height:1.6;">
            Cette section n'est pas encore disponible dans cette version de démonstration.
          </div>
        </div>`;
    }
  }

  function go(path) {
    if (path === (location.hash.slice(1) || '/dashboard')) {
      // Same route — just re-render
      navigate(path);
      return;
    }
    location.hash = '#' + path;
  }

  function init() {
    window.addEventListener('hashchange', () => navigate(_getRoute()));
    navigate(_getRoute());
  }

  return { go, init };
})();
