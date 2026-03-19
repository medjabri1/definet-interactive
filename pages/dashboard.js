/* ═══════════════════════════════════════════════════════════════
   DASHBOARD PAGE
   ═══════════════════════════════════════════════════════════════ */

(function injectDashCSS() {
  if (document.getElementById('dash-style')) return;
  const s = document.createElement('style');
  s.id = 'dash-style';
  s.textContent = `
/* ── KPI CARDS ─────────────────────────────────────────────── */
.kpi-row { display:grid; grid-template-columns:repeat(7,1fr); gap:10px; }
.kpi-card {
  background:var(--c-surface); border:1px solid var(--c-border);
  border-radius:var(--r-lg); padding:14px 14px 12px;
  cursor:pointer; transition:all .15s; position:relative; overflow:hidden;
}
.kpi-card:hover { box-shadow:var(--shadow-md,0 4px 12px rgba(0,0,0,.08)); transform:translateY(-1px); }
.kpi-card::after {
  content:''; position:absolute; bottom:0; left:0; right:0;
  height:3px; border-radius:0 0 var(--r-lg) var(--r-lg);
}
.kpi-card.kpi-blue::after   { background:var(--c-primary); }
.kpi-card.kpi-teal::after   { background:#0097A7; }
.kpi-card.kpi-brown::after  { background:#A0522D; }
.kpi-card.kpi-purple::after { background:var(--c-purple); }
.kpi-card.kpi-info::after   { background:#0091C2; }
.kpi-card.kpi-red::after    { background:var(--c-error); }
.kpi-card.kpi-green::after  { background:#1A9E5C; }
.kpi-icon {
  width:32px; height:32px; border-radius:var(--r-md);
  display:flex; align-items:center; justify-content:center; margin-bottom:10px;
}
.kpi-icon .material-icons-outlined { font-size:17px; }
.kpi-card.kpi-blue   .kpi-icon { background:var(--c-primary-light); }
.kpi-card.kpi-blue   .kpi-icon .material-icons-outlined { color:var(--c-primary); }
.kpi-card.kpi-teal   .kpi-icon { background:#E0F5F7; }
.kpi-card.kpi-teal   .kpi-icon .material-icons-outlined { color:#0097A7; }
.kpi-card.kpi-brown  .kpi-icon { background:#F5EDE8; }
.kpi-card.kpi-brown  .kpi-icon .material-icons-outlined { color:#A0522D; }
.kpi-card.kpi-purple .kpi-icon { background:var(--c-purple-light); }
.kpi-card.kpi-purple .kpi-icon .material-icons-outlined { color:var(--c-purple); }
.kpi-card.kpi-info   .kpi-icon { background:#E0F4FA; }
.kpi-card.kpi-info   .kpi-icon .material-icons-outlined { color:#0091C2; }
.kpi-card.kpi-red    .kpi-icon { background:var(--c-error-light); }
.kpi-card.kpi-red    .kpi-icon .material-icons-outlined { color:var(--c-error); }
.kpi-card.kpi-green  .kpi-icon { background:var(--c-success-light); }
.kpi-card.kpi-green  .kpi-icon .material-icons-outlined { color:var(--c-success); }
.kpi-value { font-size:22px; font-weight:700; color:var(--c-text-1); line-height:1; }
.kpi-label { font-size:11px; color:var(--c-text-3); font-weight:500;
             text-transform:uppercase; letter-spacing:.04em; margin-top:4px; }
.kpi-sub   { font-size:11px; color:var(--c-text-3); margin-top:3px; }
.kpi-trend { display:flex; align-items:center; gap:3px; margin-top:6px;
             font-size:11px; font-weight:600; }
.kpi-trend.up   { color:var(--c-success); }
.kpi-trend.down { color:var(--c-error); }
.kpi-trend .material-icons-outlined { font-size:12px; }

/* ── ACTIVITY ─────────────────────────────────────────────── */
.act-item {
  display:flex; align-items:flex-start; gap:12px; padding:10px 16px;
  border-bottom:1px solid var(--c-border-light); transition:background .1s; cursor:pointer;
}
.act-item:last-child { border-bottom:none; }
.act-item:hover { background:var(--c-bg); }
.act-dot { width:8px; height:8px; border-radius:50%; margin-top:5px; flex-shrink:0; }
.act-dot.blue   { background:var(--c-primary); }
.act-dot.green  { background:var(--c-success); }
.act-dot.orange { background:var(--c-warning); }
.act-dot.red    { background:var(--c-error); }
.act-dot.teal   { background:#0097A7; }
.act-content { flex:1; min-width:0; }
.act-title { font-size:12px; font-weight:500; color:var(--c-text-2);
             white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.act-meta  { font-size:11px; color:var(--c-text-4); margin-top:2px; }
.act-date  { font-size:11px; color:var(--c-text-4); white-space:nowrap; flex-shrink:0; }

/* ── FAVORIS ──────────────────────────────────────────────── */
.fav-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:8px; padding:12px; }
.fav-item {
  display:flex; flex-direction:column; align-items:center; gap:6px;
  padding:10px 6px; border-radius:var(--r-md); cursor:pointer;
  transition:background .1s; border:1px solid transparent;
}
.fav-item:hover { background:var(--c-bg); border-color:var(--c-border); }
.fav-item.fav-add { border:1.5px dashed var(--c-border); }
.fav-item.fav-add:hover { border-color:var(--c-primary); background:var(--c-primary-light); }
.fav-icon { width:36px; height:36px; border-radius:var(--r-md);
            display:flex; align-items:center; justify-content:center; }
.fav-icon .material-icons-outlined { font-size:18px; }
.fav-name { font-size:10px; font-weight:500; color:var(--c-text-3);
            text-align:center; line-height:1.3; max-width:56px; }

/* ── DOS ITEMS ────────────────────────────────────────────── */
.dos-item {
  display:flex; align-items:center; gap:10px; padding:9px 16px;
  border-bottom:1px solid var(--c-border-light); cursor:pointer; transition:background .1s;
}
.dos-item:last-child { border-bottom:none; }
.dos-item:hover { background:var(--c-bg); }
.dos-avatar {
  width:32px; height:32px; border-radius:50%; background:var(--c-primary-light);
  display:flex; align-items:center; justify-content:center;
  font-size:12px; font-weight:600; color:var(--c-primary); flex-shrink:0;
}
.dos-name  { flex:1; font-size:12px; font-weight:500; color:var(--c-text-2); }
.dos-badge { font-size:11px; font-weight:600; padding:2px 7px; border-radius:50px; }
.dos-badge.ok  { background:var(--c-success-light); color:var(--c-success); }
.dos-badge.wip { background:var(--c-warning-light); color:var(--c-warning); }
.dos-badge.err { background:var(--c-error-light); color:var(--c-error); }
.dos-date { font-size:11px; color:var(--c-text-4); }

/* ── ÉTAT DOSSIERS ────────────────────────────────────────── */
.etat-item {
  display:flex; align-items:center; gap:10px; padding:9px 16px;
  border-bottom:1px solid var(--c-border-light);
}
.etat-item:last-child { border-bottom:none; }
.etat-dot { width:10px; height:10px; border-radius:50%; flex-shrink:0; }
.etat-label { flex:1; font-size:12px; color:var(--c-text-2); }
.etat-bar-wrap { width:80px; height:5px; background:var(--c-border); border-radius:50px; overflow:hidden; }
.etat-bar { height:100%; border-radius:50px; }
.etat-count { font-size:12px; font-weight:600; color:var(--c-text-1); width:28px; text-align:right; }

/* ── FLASH ITEMS ──────────────────────────────────────────── */
.flash-item {
  padding:10px 16px; border-bottom:1px solid var(--c-border-light);
  cursor:pointer; transition:background .1s;
}
.flash-item:last-child { border-bottom:none; }
.flash-item:hover { background:var(--c-bg); }
.flash-header { display:flex; align-items:center; gap:6px; margin-bottom:4px; }
.flash-tag {
  font-size:10px; font-weight:700; padding:1px 6px; border-radius:50px;
  text-transform:uppercase; letter-spacing:.05em;
}
.flash-tag.new       { background:var(--c-primary-light); color:var(--c-primary); }
.flash-tag.important { background:var(--c-error-light); color:var(--c-error); }
.flash-tag.info      { background:#E0F4FA; color:#0091C2; }
.flash-date  { font-size:11px; color:var(--c-text-4); margin-left:auto; }
.flash-title { font-size:12px; font-weight:500; color:var(--c-text-2); line-height:1.4; }
.flash-excerpt { font-size:11px; color:var(--c-text-3); margin-top:3px; line-height:1.4;
                 display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }

/* ── FRÉQUENTATION ────────────────────────────────────────── */
.freq-body { padding:12px 16px; }
.freq-summary { display:flex; align-items:center; justify-content:center; gap:20px; padding:12px 0 16px; }
.freq-circle { display:flex; flex-direction:column; align-items:center; gap:4px; }
.circle-wrap { position:relative; width:64px; height:64px; }
.circle-svg  { transform:rotate(-90deg); }
.circle-bg   { fill:none; stroke:var(--c-border); stroke-width:6; }
.circle-fill { fill:none; stroke-width:6; stroke-linecap:round; }
.circle-fill.fc-blue  { stroke:var(--c-primary); }
.circle-fill.fc-green { stroke:var(--c-success); }
.circle-fill.fc-teal  { stroke:#0097A7; }
.circle-text { position:absolute; inset:0; display:flex; align-items:center;
               justify-content:center; font-size:13px; font-weight:700; color:var(--c-text-1); }
.freq-label  { font-size:11px; color:var(--c-text-3); font-weight:500; text-align:center; }
.freq-list-item { display:flex; align-items:center; gap:8px; padding:6px 0;
                  border-top:1px solid var(--c-border-light); }
.freq-item-name { font-size:11px; color:var(--c-text-2); font-weight:500;
                  width:80px; flex-shrink:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.freq-bar-wrap  { flex:1; height:5px; background:var(--c-border); border-radius:50px; overflow:hidden; }
.freq-bar       { height:100%; border-radius:50px; }
.freq-pct       { font-size:11px; font-weight:600; color:var(--c-text-3); width:28px; text-align:right; }

/* ── BILAN CAF ────────────────────────────────────────────── */
.bilan-row {
  display:flex; align-items:center; gap:10px; padding:9px 16px;
  border-bottom:1px solid var(--c-border-light);
}
.bilan-row:last-child { border-bottom:none; }
.bilan-label { flex:1; font-size:12px; color:var(--c-text-2); }
.bilan-val   { font-size:12px; font-weight:600; color:var(--c-text-1); }
.bilan-chip  { font-size:10px; font-weight:600; padding:1px 6px; border-radius:50px;
               background:var(--c-success-light); color:var(--c-success); }

/* ── ADD WIDGET BTN ───────────────────────────────────────── */
.add-widget-btn {
  display:flex; align-items:center; gap:8px; padding:12px 16px;
  border:1.5px dashed var(--c-border); border-radius:var(--r-lg);
  background:transparent; cursor:pointer; width:100%; transition:all .15s;
}
.add-widget-btn:hover { border-color:var(--c-primary); background:var(--c-primary-light); }
.add-widget-btn:hover .awb-label { color:var(--c-primary); }
.add-widget-btn:hover .awb-icon  { background:var(--c-primary); }
.awb-icon {
  width:28px; height:28px; border-radius:var(--r-md); background:var(--c-border);
  display:flex; align-items:center; justify-content:center; transition:background .15s;
}
.awb-icon .material-icons-outlined { font-size:14px; color:var(--c-text-3); }
.add-widget-btn:hover .awb-icon .material-icons-outlined { color:white; }
.awb-label { font-size:12px; font-weight:500; color:var(--c-text-3); }

/* ── WIDGET HEADER (shared) ───────────────────────────────── */
.widget-hdr {
  display:flex; align-items:center; gap:8px; padding:13px 16px;
  border-bottom:1px solid var(--c-border-light);
}
.widget-hdr-title { font-size:13px; font-weight:600; color:var(--c-text-1); flex:1; }
.widget-hdr-badge {
  background:var(--c-primary-light); color:var(--c-primary);
  font-size:11px; font-weight:600; padding:2px 8px; border-radius:50px;
}
.widget-action-btn {
  display:flex; align-items:center; gap:4px; padding:5px 10px;
  border:1px solid var(--c-border); border-radius:var(--r-md);
  font-size:11px; font-weight:500; color:var(--c-text-3);
  cursor:pointer; background:none; transition:background .1s;
}
.widget-action-btn:hover { background:var(--c-bg); color:var(--c-text-2); }
.widget-action-btn .material-icons-outlined { font-size:13px; }
`;
  document.head.appendChild(s);
})();

var DashboardPage = {

  render(outlet) {
    const data  = MockData.dashboard;

    outlet.innerHTML = `
      <!-- KPI row -->
      <div class="kpi-row" id="dash-stats"></div>

      <!-- Main content + side column -->
      <div style="display:flex;gap:16px;align-items:flex-start">

        <!-- MAIN COLUMN -->
        <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:16px">

          <!-- Activité + Favoris -->
          <div style="display:grid;grid-template-columns:1fr 220px;gap:16px">

            <!-- Activité récente -->
            <div class="bloc">
              <div class="widget-hdr">
                <span class="widget-hdr-title">Activité récente</span>
                <span class="widget-hdr-badge">${data.activites.length}</span>
                <button class="widget-action-btn">
                  <span class="material-icons-outlined">filter_list</span> Filtrer
                </button>
              </div>
              <div id="dash-activity"></div>
            </div>

            <!-- Favoris -->
            <div class="bloc">
              <div class="widget-hdr">
                <span class="widget-hdr-title">Favoris</span>
              </div>
              <div class="fav-grid">
                ${[
                  { label:'Familles',     icon:'folder_shared',   bg:'#EBF2FC', fg:'#0D5BBE', route:'/familles' },
                  { label:'Inscriptions', icon:'event_available', bg:'#EDE9FD', fg:'#7C3AED', route:'/familles' },
                  { label:'Règlements',   icon:'payments',        bg:'#FEF4E0', fg:'#E88C00', route:'/familles' },
                  { label:'Rapports',     icon:'bar_chart',       bg:'#E8F5E9', fg:'#2E7D32', route:'/familles' },
                  { label:'Impayés',      icon:'warning_amber',   bg:'#FDECEA', fg:'#D93025', route:'/familles' },
                  { label:'Individus',    icon:'people',          bg:'#E0F5F7', fg:'#0097A7', route:'/familles' },
                  { label:'Dossiers',     icon:'description',     bg:'#E6F6EE', fg:'#1A9E5C', route:'/familles' },
                  { label:'Ajouter',      icon:'add',             bg:'transparent', fg:'#9CA3AF', route:null, add:true },
                ].map(a => `
                  <div class="fav-item ${a.add ? 'fav-add' : ''}"
                       onclick="${a.route ? `Router.go('${a.route}')` : "Utils.toast('Personnalisation…','info')"}">
                    <div class="fav-icon" style="background:${a.bg}">
                      <span class="material-icons-outlined" style="color:${a.fg}">${a.icon}</span>
                    </div>
                    <span class="fav-name">${a.label}</span>
                  </div>`).join('')}
              </div>
            </div>
          </div>

          <!-- Dossiers récents + État dossiers -->
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">

            <!-- Dossiers récents -->
            <div class="bloc">
              <div class="widget-hdr">
                <span class="widget-hdr-title">Dossiers récents</span>
                <span class="widget-hdr-badge">5</span>
                <button class="widget-action-btn" onclick="Router.go('/familles')">
                  <span class="material-icons-outlined">visibility</span> Voir tout
                </button>
              </div>
              <div id="dash-recent"></div>
            </div>

            <!-- État des dossiers -->
            <div class="bloc">
              <div class="widget-hdr">
                <span class="widget-hdr-title">État des dossiers</span>
              </div>
              ${[
                { label:'Actifs',     count:924, pct:74, color:'#1A9E5C' },
                { label:'En cours',   count:218, pct:18, color:'#E88C00' },
                { label:'Impayés',    count:83,  pct:7,  color:'#D93025' },
                { label:'Archivés',   count:23,  pct:2,  color:'#9CA3AF' },
              ].map(e => `
                <div class="etat-item">
                  <div class="etat-dot" style="background:${e.color}"></div>
                  <div class="etat-label">${e.label}</div>
                  <div class="etat-bar-wrap"><div class="etat-bar" style="width:${e.pct}%;background:${e.color}"></div></div>
                  <div class="etat-count">${e.count}</div>
                </div>`).join('')}
            </div>
          </div>

          <!-- Add widget -->
          <button class="add-widget-btn" onclick="Utils.toast('Personnalisation des widgets…','info')">
            <div class="awb-icon"><span class="material-icons-outlined">add</span></div>
            <span class="awb-label">Ajouter un widget</span>
          </button>

        </div><!-- end content-main -->

        <!-- SIDE COLUMN (264px) -->
        <div style="width:264px;flex-shrink:0;display:flex;flex-direction:column;gap:16px">

          <!-- Infos flash -->
          <div class="bloc">
            <div class="widget-hdr">
              <span class="widget-hdr-title">Infos flash</span>
              <span class="widget-hdr-badge">3</span>
            </div>
            ${[
              { tag:'new',       tagLabel:'Nouveau',   date:'15 mars', title:'Mise à jour module Inscriptions v3.2', excerpt:'La gestion des inscriptions périscolaires bénéficie de nouveaux filtres avancés.' },
              { tag:'important', tagLabel:'Important', date:'12 mars', title:'Maintenance programmée ce weekend',    excerpt:"Interruption samedi de 2h à 4h pour migration base de données." },
              { tag:'info',      tagLabel:'Info',      date:'10 mars', title:'Nouvelle procédure CAF en vigueur',   excerpt:'Les formulaires de bilan CAF ont été mis à jour selon les nouvelles directives 2026.' },
            ].map(f => `
              <div class="flash-item">
                <div class="flash-header">
                  <span class="flash-tag ${f.tag}">${f.tagLabel}</span>
                  <span class="flash-date">${f.date}</span>
                </div>
                <div class="flash-title">${f.title}</div>
                <div class="flash-excerpt">${f.excerpt}</div>
              </div>`).join('')}
          </div>

          <!-- Fréquentation -->
          <div class="bloc">
            <div class="widget-hdr">
              <span class="widget-hdr-title">Fréquentation</span>
              <button class="widget-action-btn" onclick="Utils.toast('Détail fréquentation…','info')">
                <span class="material-icons-outlined">chevron_right</span> Détail
              </button>
            </div>
            <div class="freq-body">
              <div class="freq-summary">
                ${[
                  { pct:76, label:'Périscolaire', cls:'fc-blue'  },
                  { pct:55, label:'Restauration', cls:'fc-green' },
                  { pct:35, label:'Centre loisirs',cls:'fc-teal' },
                ].map(c => {
                  const circ = 163.36;
                  const offset = +(circ * (1 - c.pct / 100)).toFixed(1);
                  return `
                    <div class="freq-circle">
                      <div class="circle-wrap">
                        <svg class="circle-svg" width="64" height="64" viewBox="0 0 64 64">
                          <circle class="circle-bg" cx="32" cy="32" r="26"/>
                          <circle class="circle-fill ${c.cls}" cx="32" cy="32" r="26"
                            stroke-dasharray="${circ}" stroke-dashoffset="${offset}"/>
                        </svg>
                        <div class="circle-text">${c.pct}%</div>
                      </div>
                      <div class="freq-label">${c.label}</div>
                    </div>`;
                }).join('')}
              </div>
              ${[
                { name:'Maternelles',  pct:82, cls:'fc-blue'  },
                { name:'Élémentaires', pct:69, cls:'fc-green' },
                { name:'Collège',      pct:41, cls:'fc-teal'  },
              ].map(b => `
                <div class="freq-list-item">
                  <div class="freq-item-name">${b.name}</div>
                  <div class="freq-bar-wrap">
                    <div class="freq-bar" style="width:${b.pct}%;background:${b.cls==='fc-blue'?'var(--c-primary)':b.cls==='fc-green'?'var(--c-success)':'#0097A7'}"></div>
                  </div>
                  <div class="freq-pct">${b.pct}%</div>
                </div>`).join('')}
            </div>
          </div>

          <!-- Bilan CAF -->
          <div class="bloc">
            <div class="widget-hdr">
              <span class="widget-hdr-title">Bilan CAF</span>
              <span style="font-size:11px;color:var(--c-text-4)">Exercice 2026</span>
            </div>
            ${[
              { label:'Familles allocataires', val:'1 024', chip:'+3%' },
              { label:'Aides accordées',        val:'89 240 €', chip:null },
              { label:'Dossiers traités',        val:'847 / 1 024', chip:null },
            ].map(b => `
              <div class="bilan-row">
                <div class="bilan-label">${b.label}</div>
                <div class="bilan-val">${b.val}</div>
                ${b.chip ? `<span class="bilan-chip">${b.chip}</span>` : ''}
              </div>`).join('')}
          </div>

        </div><!-- end content-side -->
      </div>
    `;

    DashboardPage._renderStats(data.stats);
    DashboardPage._renderActivity(data.activites);
    DashboardPage._renderRecent();
  },

  _renderStats(stats) {
    const colorMap = {
      blue:   'kpi-blue',
      teal:   'kpi-teal',
      brown:  'kpi-brown',
      purple: 'kpi-purple',
      info:   'kpi-info',
      red:    'kpi-red',
      green:  'kpi-green',
    };
    document.getElementById('dash-stats').innerHTML = stats.map(s => {
      const cls = colorMap[s.color] || 'kpi-blue';
      const trendUp = s.trend && !s.trend.startsWith('−') && !s.trend.startsWith('-');
      return `
        <div class="kpi-card ${cls}">
          <div class="kpi-icon">
            <span class="material-icons-outlined">${s.icon}</span>
          </div>
          <div class="kpi-value">${s.value.toLocaleString('fr-FR')}</div>
          <div class="kpi-label">${s.label}</div>
          ${s.sub ? `<div class="kpi-sub">${s.sub}</div>` : ''}
          ${s.trend ? `
            <div class="kpi-trend ${trendUp ? 'up' : 'down'}">
              <span class="material-icons-outlined">${trendUp ? 'trending_up' : 'trending_down'}</span>
              ${s.trend}
            </div>` : ''}
        </div>`;
    }).join('');
  },

  _renderActivity(activites) {
    document.getElementById('dash-activity').innerHTML = activites.map(a => `
      <div class="act-item">
        <div class="act-dot ${a.color || 'blue'}"></div>
        <div class="act-content">
          <div class="act-title">${a.action}</div>
          <div class="act-meta">par ${a.par || '—'} · ${a.section || ''}</div>
        </div>
        <div class="act-date">${a.heure}</div>
      </div>`).join('');
  },

  _renderRecent() {
    const familles = MockData.familles.slice(0, 5);
    const avatarBgs = ['#EBF2FC','#EDE9FD','#FEF4E0','#E8F5E9','#FDECEA'];
    const avatarFgs = ['#0D5BBE','#7C3AED','#E88C00','#2E7D32','#D93025'];
    const dates = ['17 mars','16 mars','15 mars','14 mars','13 mars'];
    document.getElementById('dash-recent').innerHTML = familles.map((f, i) => {
      const initials = (f.prenom_r1[0] + f.nom[0]).toUpperCase();
      const membres  = [f.prenom_r1, ...(f.prenom_r2 ? [f.prenom_r2] : [])].join(', ');
      const badgeCls = f.statut === 'actif' ? 'ok' : 'wip';
      const badgeLbl = f.statut === 'actif' ? 'Actif' : 'Inactif';
      return `
        <div class="dos-item"
             onclick="Nav.openFamille(MockData.familles.find(f=>f.id===${f.id}))">
          <div class="dos-avatar"
               style="background:${avatarBgs[i]};color:${avatarFgs[i]}">${initials}</div>
          <div class="dos-name">${f.nom} — ${membres}</div>
          <span class="dos-badge ${badgeCls}">${badgeLbl}</span>
          <div class="dos-date">${dates[i]}</div>
        </div>`;
    }).join('');
  },
};
