/* ═══════════════════════════════════════════════════════════════
   LISTE FAMILLES PAGE
   ═══════════════════════════════════════════════════════════════ */

(function injectLFCSS() {
  if (document.getElementById('lf-style')) return;
  const s = document.createElement('style');
  s.id = 'lf-style';
  s.textContent = `
/* ── LAYOUT ─────────────────────────────────────────────────── */
.lf-layout {
  display:grid; grid-template-columns:1fr 268px; gap:16px;
  flex:1; overflow:hidden; min-height:0;
}
.lf-card {
  background:var(--c-surface); border-radius:var(--r-lg);
  border:1px solid var(--c-border); box-shadow:0 1px 3px rgba(0,0,0,.06);
  display:flex; flex-direction:column; overflow:hidden;
}

/* ── LIST PANEL HEADER ───────────────────────────────────────── */
.lf-panel-header {
  padding:14px 20px; border-bottom:1px solid var(--c-border-light);
  display:flex; align-items:center; justify-content:space-between; flex-shrink:0;
}
.lf-panel-header-left { display:flex; align-items:center; gap:10px; }
.lf-section-icon {
  width:34px; height:34px; border-radius:var(--r-sm);
  background:var(--c-primary-light); color:var(--c-primary);
  display:flex; align-items:center; justify-content:center;
}
.lf-section-icon .material-icons-outlined { font-size:18px; }
.lf-section-title { font-size:14px; font-weight:600; color:var(--c-text-1); }
.lf-section-count {
  font-size:11px; color:var(--c-text-4);
  background:var(--c-bg); padding:2px 8px;
  border-radius:50px; border:1px solid var(--c-border);
}
.lf-search-box {
  display:flex; align-items:center; gap:6px;
  padding:0 10px; height:32px; background:var(--c-bg);
  border:1px solid var(--c-border); border-radius:var(--r-sm);
  min-width:200px;
}
.lf-search-box .material-icons-outlined { font-size:15px; color:var(--c-text-4); flex-shrink:0; }
.lf-search-box input {
  border:none; background:transparent; outline:none;
  font-family:inherit; font-size:12px; color:var(--c-text-2); width:100%;
}
.lf-search-box input::placeholder { color:var(--c-text-4); }

/* ── ACTIVE FILTER CHIPS ─────────────────────────────────────── */
.lf-chips-bar {
  padding:8px 20px; display:flex; align-items:center; gap:6px;
  border-bottom:1px solid var(--c-border-light); flex-wrap:wrap;
  background:#FAFBFF; flex-shrink:0;
}
.lf-chips-label { font-size:11px; color:var(--c-text-4); }
.lf-chip {
  display:inline-flex; align-items:center; gap:4px; padding:3px 8px;
  border-radius:50px; font-size:11px; font-weight:500;
  background:var(--c-primary-light); color:var(--c-primary); cursor:pointer;
}
.lf-chip .material-icons-outlined { font-size:13px; opacity:.6; }
.lf-chip .material-icons-outlined:hover { opacity:1; }

/* ── TABLE HEADER ────────────────────────────────────────────── */
.lf-tbl-head {
  display:grid; grid-template-columns:176px 1fr 1fr;
  padding:8px 20px; background:var(--c-bg);
  border-bottom:2px solid var(--c-border); flex-shrink:0;
}
.lf-th {
  font-size:11px; font-weight:700; color:var(--c-text-3);
  text-transform:uppercase; letter-spacing:.6px;
  display:flex; align-items:center; gap:4px; cursor:pointer; user-select:none;
}
.lf-th:hover { color:var(--c-text-2); }
.lf-th.sorted { color:var(--c-primary); }
.lf-th .material-icons-outlined { font-size:14px; opacity:.6; }
.lf-th.sorted .material-icons-outlined { opacity:1; }

/* ── TABLE BODY ──────────────────────────────────────────────── */
.lf-tbl-body { flex:1; overflow-y:auto; }
.lf-tbl-body::-webkit-scrollbar { width:4px; }
.lf-tbl-body::-webkit-scrollbar-thumb { background:var(--c-border); border-radius:4px; }

.lf-row-group { border-bottom:1px solid var(--c-border-light); }
.lf-row-group:hover .lf-fam-row     { background:#FAFBFF; }
.lf-row-group:hover .lf-children-row { background:#F5F6FF; }

.lf-fam-row {
  display:grid; grid-template-columns:176px 1fr 1fr;
  cursor:pointer; transition:background .1s;
}
.lf-status-cell {
  padding:10px 16px; display:flex; align-items:center;
  gap:12px; border-right:1px solid var(--c-border-light);
}
.lf-fam-avatar {
  width:38px; height:38px; border-radius:50%;
  display:flex; align-items:center; justify-content:center;
  font-weight:800; font-size:13px; color:white; flex-shrink:0;
  box-shadow:0 0 0 3px white,0 0 0 4px rgba(0,0,0,.07);
}
.lf-status-info { display:flex; flex-direction:column; gap:3px; }
.lf-badge {
  display:inline-flex; align-items:center; gap:4px;
  padding:3px 8px; border-radius:50px;
  font-size:10px; font-weight:700; letter-spacing:.3px;
}
.lf-badge::before { content:''; width:5px; height:5px; border-radius:50%; background:currentColor; }
.lf-badge-ok  { color:#065F46; background:#ECFDF5; }
.lf-badge-wip { color:#92400E; background:#FFFBEB; }
.lf-badge-err { color:#991B1B; background:#FEF2F2; }
.lf-fam-id { font-size:10px; color:var(--c-text-4); font-weight:500; display:flex; align-items:center; gap:3px; }

.lf-fam-cell { padding:12px 20px; display:flex; flex-direction:column; justify-content:center; }
.lf-resp-name { font-size:13px; font-weight:600; color:var(--c-text-1); line-height:1.3; }
.lf-resp-name:hover { color:var(--c-primary); text-decoration:underline; }
.lf-resp-meta { margin-top:4px; display:flex; flex-direction:column; gap:2px; }
.lf-resp-line { font-size:11px; color:var(--c-text-4); display:flex; align-items:center; gap:4px; }
.lf-resp-line .material-icons-outlined { font-size:12px; }

/* ── CHILDREN ROW ────────────────────────────────────────────── */
.lf-children-row {
  padding:6px 20px 10px 208px;
  display:flex; align-items:center; gap:8px; flex-wrap:wrap;
  background:#FAFBFF; border-top:1px solid var(--c-border-light);
  transition:background .1s;
}
.lf-children-label {
  font-size:10px; font-weight:700; color:var(--c-text-4);
  text-transform:uppercase; letter-spacing:.5px; margin-right:4px;
}
.lf-child-chip {
  display:inline-flex; align-items:center; gap:6px;
  padding:4px 10px; background:white; border:1px solid var(--c-border);
  border-radius:50px; font-size:11px; color:var(--c-text-2);
  cursor:pointer; transition:all .15s; white-space:nowrap;
}
.lf-child-chip:hover { border-color:var(--c-primary); color:var(--c-primary); background:var(--c-primary-light); }
.lf-child-initial {
  width:18px; height:18px; border-radius:50%;
  background:var(--c-primary-light); color:var(--c-primary);
  display:flex; align-items:center; justify-content:center;
  font-size:9px; font-weight:800; flex-shrink:0;
}
.lf-presta { display:flex; gap:3px; }
.lf-presta-dot {
  width:18px; height:18px; border-radius:4px;
  background:var(--c-primary-light); color:var(--c-primary);
  display:flex; align-items:center; justify-content:center;
}
.lf-presta-dot .material-icons-outlined { font-size:11px; }
.lf-demande-badge {
  padding:2px 6px; border-radius:50px; font-size:10px; font-weight:700;
  background:#FFFBEB; color:#92400E;
}

/* ── FOOTER / PAGINATION ─────────────────────────────────────── */
.lf-footer {
  padding:10px 20px; border-top:1px solid var(--c-border);
  display:flex; align-items:center; justify-content:space-between; flex-shrink:0;
}
.lf-results-info { font-size:11px; color:var(--c-text-4); }
.lf-results-info strong { color:var(--c-text-2); font-weight:600; }
.lf-pagination { display:flex; align-items:center; gap:4px; }
.lf-page-btn {
  min-width:30px; height:30px; padding:0 6px; border-radius:var(--r-sm);
  display:flex; align-items:center; justify-content:center;
  font-size:12px; font-weight:500; cursor:pointer;
  border:1px solid var(--c-border); background:white; color:var(--c-text-3);
  transition:all .15s;
}
.lf-page-btn:hover { border-color:var(--c-primary); color:var(--c-primary); }
.lf-page-btn.active { background:var(--c-primary); border-color:var(--c-primary); color:white; }
.lf-page-btn .material-icons-outlined { font-size:15px; }
.lf-per-page { display:flex; align-items:center; gap:6px; font-size:11px; color:var(--c-text-4); }
.lf-per-page select {
  border:1px solid var(--c-border); border-radius:var(--r-sm);
  background:white; padding:3px 6px; font-size:11px;
  color:var(--c-text-2); font-family:inherit; outline:none; cursor:pointer;
}

/* ── FILTER PANEL ────────────────────────────────────────────── */
.lf-filter-header {
  padding:14px 16px; border-bottom:1px solid var(--c-border-light);
  display:flex; align-items:center; justify-content:space-between; flex-shrink:0;
}
.lf-filter-icon {
  width:34px; height:34px; border-radius:var(--r-sm);
  background:#F0FDFA; color:#0D9488;
  display:flex; align-items:center; justify-content:center;
}
.lf-filter-icon .material-icons-outlined { font-size:18px; }
.lf-filter-body {
  flex:1; overflow-y:auto; padding:16px;
  display:flex; flex-direction:column; gap:14px;
}
.lf-filter-body::-webkit-scrollbar { width:3px; }
.lf-filter-body::-webkit-scrollbar-thumb { background:var(--c-border); border-radius:3px; }
.lf-ff { display:flex; flex-direction:column; gap:5px; }
.lf-fl {
  font-size:11px; font-weight:600; color:var(--c-text-2);
  text-transform:uppercase; letter-spacing:.4px;
}
.lf-fi, .lf-fs {
  height:34px; border:1.5px solid var(--c-border); border-radius:var(--r-sm);
  padding:0 10px; font-family:inherit; font-size:12px;
  color:var(--c-text-2); background:white; outline:none;
  transition:border .15s,box-shadow .15s; width:100%;
}
.lf-fi:focus, .lf-fs:focus { border-color:var(--c-primary); box-shadow:0 0 0 3px rgba(13,91,190,.08); }
.lf-fi::placeholder { color:var(--c-text-4); }
.lf-fs { appearance:none; cursor:pointer;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath fill='%239CA3AF' d='M0 0l5 6 5-6z'/%3E%3C/svg%3E");
  background-repeat:no-repeat; background-position:right 10px center; padding-right:28px;
}
.lf-form-row { display:grid; grid-template-columns:1fr 1fr; gap:8px; }
.lf-filter-footer {
  padding:12px 16px; border-top:1px solid var(--c-border-light);
  display:flex; gap:8px; flex-shrink:0;
}
`;
  document.head.appendChild(s);
})();

var ListeFamillesPage = {

  _search: '',
  _filter: 'tous',
  _sort:   'nom',
  _activeFilters: [],

  render(outlet) {
    ListeFamillesPage._search  = '';
    ListeFamillesPage._filter  = 'tous';
    ListeFamillesPage._sort    = 'nom';
    ListeFamillesPage._activeFilters = [];

    outlet.innerHTML = `
      <!-- Page header -->
      <div class="page-header">
        <div>
          <div style="display:flex;align-items:center;gap:4px;font-size:11px;color:var(--c-text-4);margin-bottom:4px">
            <span>Accueil</span>
            <span class="material-icons-outlined" style="font-size:13px;color:var(--c-border)">chevron_right</span>
            <span>Dossiers</span>
            <span class="material-icons-outlined" style="font-size:13px;color:var(--c-border)">chevron_right</span>
            <span style="color:var(--c-text-2)">Familles</span>
          </div>
          <div class="page-title">Familles</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <button class="btn btn-ghost btn-sm">
            <span class="material-icons-outlined">print</span>Imprimer
          </button>
          <button class="btn btn-ghost btn-sm">
            <span class="material-icons-outlined">download</span>Exporter
          </button>
          <button class="btn btn-primary" onclick="Router.go('/familles/new')">
            <span class="material-icons-outlined">add</span>Nouvelle famille
          </button>
        </div>
      </div>

      <!-- 2-col layout -->
      <div class="lf-layout">

        <!-- LIST PANEL -->
        <div class="lf-card">

          <!-- Header -->
          <div class="lf-panel-header">
            <div class="lf-panel-header-left">
              <div class="lf-section-icon">
                <span class="material-icons-outlined">folder_shared</span>
              </div>
              <span class="lf-section-title">Familles</span>
              <span class="lf-section-count" id="lf-count">—</span>
            </div>
            <div class="lf-search-box">
              <span class="material-icons-outlined">search</span>
              <input id="lf-search" type="text" placeholder="Rechercher…">
            </div>
          </div>

          <!-- Active filter chips -->
          <div class="lf-chips-bar" id="lf-chips-bar">
            <span class="lf-chips-label">Filtres :</span>
            <div id="lf-chips"></div>
          </div>

          <!-- Column headers -->
          <div class="lf-tbl-head">
            <div class="lf-th sorted" onclick="ListeFamillesPage._setSort('nom')">
              Dossier <span class="material-icons-outlined" id="lf-sort-icon-nom">arrow_upward</span>
            </div>
            <div class="lf-th" onclick="ListeFamillesPage._setSort('r1')">
              Responsable 1 <span class="material-icons-outlined">unfold_more</span>
            </div>
            <div class="lf-th" onclick="ListeFamillesPage._setSort('r2')">
              Responsable 2 <span class="material-icons-outlined">unfold_more</span>
            </div>
          </div>

          <!-- Rows -->
          <div class="lf-tbl-body" id="lf-body"></div>

          <!-- Footer -->
          <div class="lf-footer">
            <div class="lf-results-info" id="lf-footer-info">—</div>
            <div class="lf-pagination" id="lf-pagination"></div>
            <div class="lf-per-page">
              Par page
              <select onchange="ListeFamillesPage._refresh()">
                <option>20</option><option>50</option><option>100</option>
              </select>
            </div>
          </div>

        </div><!-- /list-panel -->

        <!-- FILTER PANEL -->
        <div class="lf-card">
          <div class="lf-filter-header">
            <div style="display:flex;align-items:center;gap:10px">
              <div class="lf-filter-icon">
                <span class="material-icons-outlined">tune</span>
              </div>
              <span class="lf-section-title">Filtres</span>
            </div>
            <span class="material-icons-outlined" style="color:var(--c-text-4);cursor:pointer;font-size:18px">keyboard_arrow_right</span>
          </div>
          <div class="lf-filter-body">
            <div class="lf-ff">
              <label class="lf-fl">Établissement</label>
              <select class="lf-fs" id="lf-f-etablissement">
                <option value="">Tous les établissements</option>
                <option value="selected">Établissement sélectionné</option>
              </select>
            </div>
            <div class="lf-ff">
              <label class="lf-fl">Référence</label>
              <input class="lf-fi" id="lf-f-ref" placeholder="ex. FAM-2024-0042">
            </div>
            <div class="lf-form-row">
              <div class="lf-ff">
                <label class="lf-fl">Statut</label>
                <select class="lf-fs" id="lf-f-statut">
                  <option value="tous">Tout</option>
                  <option value="en_cours">En cours</option>
                  <option value="complet">Complet</option>
                  <option value="incomplet">Incomplet</option>
                </select>
              </div>
              <div class="lf-ff">
                <label class="lf-fl">Épinglé</label>
                <select class="lf-fs">
                  <option>Tous</option><option>Oui</option><option>Non</option>
                </select>
              </div>
            </div>
            <div class="lf-ff">
              <label class="lf-fl">Nom de naissance</label>
              <input class="lf-fi" id="lf-f-nom" placeholder="Rechercher par nom…">
            </div>
            <div class="lf-ff">
              <label class="lf-fl">Email</label>
              <input class="lf-fi" id="lf-f-email" type="email" placeholder="ex. contact@exemple.fr">
            </div>
            <div class="lf-ff">
              <label class="lf-fl">Téléphone</label>
              <input class="lf-fi" id="lf-f-tel" type="tel" placeholder="ex. 06 12 34 56 78">
            </div>
          </div>
          <div class="lf-filter-footer">
            <button class="btn btn-primary" style="flex:1" onclick="ListeFamillesPage._applyFilters()">
              <span class="material-icons-outlined">search</span>Rechercher
            </button>
            <button class="btn btn-ghost" style="padding:0 10px" title="Réinitialiser" onclick="ListeFamillesPage._resetFilters()">
              <span class="material-icons-outlined">refresh</span>
            </button>
          </div>
        </div><!-- /filter-panel -->

      </div><!-- /lf-layout -->
    `;

    document.getElementById('lf-search').addEventListener('input', Utils.debounce(() => {
      ListeFamillesPage._search = document.getElementById('lf-search').value.trim().toLowerCase();
      ListeFamillesPage._refresh();
    }, 200));

    ListeFamillesPage._refresh();
  },

  _setSort(key) {
    ListeFamillesPage._sort = key;
    ListeFamillesPage._refresh();
  },

  _applyFilters() {
    const statut = document.getElementById('lf-f-statut').value;
    const nom    = document.getElementById('lf-f-nom').value.trim().toLowerCase();
    const etabId = document.getElementById('lf-f-etablissement').value;

    ListeFamillesPage._filter = statut;
    ListeFamillesPage._refresh();

    // Update chips
    const chips = [];
    const statutLabels = { en_cours: 'En cours', complet: 'Complet', incomplet: 'Incomplet' };
    if (statut !== 'tous') chips.push({ label: `Statut : ${statutLabels[statut] || statut}`, key: 'statut' });
    if (etabId === 'selected') {
      const org = State.get('organisme');
      chips.push({ label: `Établissement : ${org ? org.nom : 'sélectionné'}`, key: 'etablissement' });
    }
    ListeFamillesPage._activeFilters = chips;
    ListeFamillesPage._renderChips();
  },

  _resetFilters() {
    document.getElementById('lf-f-statut').value        = 'tous';
    document.getElementById('lf-f-ref').value           = '';
    document.getElementById('lf-f-nom').value           = '';
    document.getElementById('lf-f-email').value         = '';
    document.getElementById('lf-f-tel').value           = '';
    document.getElementById('lf-f-etablissement').value = '';
    ListeFamillesPage._filter = 'tous';
    ListeFamillesPage._activeFilters = [];
    ListeFamillesPage._renderChips();
    ListeFamillesPage._refresh();
  },

  _renderChips() {
    const chips  = ListeFamillesPage._activeFilters;
    const bar    = document.getElementById('lf-chips-bar');
    const cont   = document.getElementById('lf-chips');
    if (!bar || !cont) return;
    bar.style.display = chips.length ? '' : 'none';
    cont.innerHTML = chips.map(c => `
      <div class="lf-chip" onclick="ListeFamillesPage._removeChip('${c.key}')">
        ${c.label}
        <span class="material-icons-outlined">close</span>
      </div>`).join('');
  },

  _removeChip(key) {
    ListeFamillesPage._activeFilters = ListeFamillesPage._activeFilters.filter(c => c.key !== key);
    if (key === 'statut')       { ListeFamillesPage._filter = 'tous'; document.getElementById('lf-f-statut').value = 'tous'; }
    if (key === 'etablissement') { document.getElementById('lf-f-etablissement').value = ''; }
    ListeFamillesPage._renderChips();
    ListeFamillesPage._refresh();
  },

  _refresh() {
    const search = ListeFamillesPage._search;
    const filter = ListeFamillesPage._filter;
    const sort   = ListeFamillesPage._sort || 'nom';
    let etabId = (document.getElementById('lf-f-etablissement') || {}).value || '';
    if (etabId === 'selected') {
      const org = State.get('organisme');
      etabId = org ? String(org.id) : '';
    }

    let data = [...MockData.familles];

    if (filter !== 'tous') data = data.filter(f => f.statut === filter);
    if (etabId) data = data.filter(f => String(f.organisme_id) === etabId);
    if (search) {
      data = data.filter(f =>
        f.nom.toLowerCase().includes(search) ||
        (f.prenom_r1 || '').toLowerCase().includes(search) ||
        (f.prenom_r2 || '').toLowerCase().includes(search) ||
        f.reference.toLowerCase().includes(search) ||
        (f.adresse || '').toLowerCase().includes(search)
      );
    }

    data.sort((a, b) => {
      if (sort === 'nom') return a.nom.localeCompare(b.nom);
      if (sort === 'r1')  return (a.prenom_r1 + a.nom).localeCompare(b.prenom_r1 + b.nom);
      if (sort === 'r2')  return (a.prenom_r2 || '').localeCompare(b.prenom_r2 || '');
      if (sort === 'date') return new Date(b.date_creation) - new Date(a.date_creation);
      return 0;
    });

    // Update count
    const countEl = document.getElementById('lf-count');
    if (countEl) countEl.textContent = `${data.length} résultat${data.length > 1 ? 's' : ''}`;

    const infoEl = document.getElementById('lf-footer-info');
    if (infoEl) infoEl.innerHTML = `Affichage <strong>1–${data.length}</strong> sur <strong>${data.length}</strong>`;

    // Pagination (static for now)
    const pagEl = document.getElementById('lf-pagination');
    if (pagEl) pagEl.innerHTML = `
      <button class="lf-page-btn"><span class="material-icons-outlined">chevron_left</span></button>
      <button class="lf-page-btn active">1</button>
      <button class="lf-page-btn"><span class="material-icons-outlined">chevron_right</span></button>`;

    // Update column header sort indicators
    ['nom','r1','r2'].forEach(k => {
      const el = document.getElementById(`lf-sort-icon-${k}`);
      const th = el && el.parentElement;
      if (!th) return;
      th.classList.toggle('sorted', k === sort);
    });

    // Render rows
    const body = document.getElementById('lf-body');
    if (!body) return;

    if (!data.length) {
      body.innerHTML = `
        <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;
                    padding:60px;color:var(--c-text-4);gap:12px">
          <span class="material-icons-outlined" style="font-size:48px;opacity:.3">search_off</span>
          <div style="font-size:13px">Aucun résultat pour ces critères</div>
        </div>`;
      return;
    }

    const avatarColors = ['#8B3D9B','#D97706','#059669','#DC2626','#0D5BBE','#7C3AED'];

    body.innerHTML = data.map((f, i) => {
      const initials = (f.prenom_r1[0] + f.nom[0]).toUpperCase();
      const bg       = avatarColors[i % avatarColors.length];
      const badge    = f.statut === 'actif'
        ? '<span class="lf-badge lf-badge-ok">Complet</span>'
        : '<span class="lf-badge lf-badge-err">Incomplet</span>';
      const enfants  = MockData.enfants[f.id] || [];

      const r1Cell = `
        <div class="lf-fam-cell" onclick="event.stopPropagation();Nav.openIndividu({id:1,prenom:'${f.prenom_r1}',nom:'${f.nom}'})">
          <span class="lf-resp-name">${f.nom} ${f.prenom_r1}</span>
          <div class="lf-resp-meta">
            <span class="lf-resp-line">
              <span class="material-icons-outlined">location_on</span>${f.adresse}
            </span>
            ${f.mobile_r1 ? `<span class="lf-resp-line">
              <span class="material-icons-outlined">call</span>${f.mobile_r1}
            </span>` : ''}
          </div>
        </div>`;

      const r2Cell = f.prenom_r2 ? `
        <div class="lf-fam-cell" onclick="event.stopPropagation();Nav.openIndividu({id:2,prenom:'${f.prenom_r2}',nom:'${f.nom}'})">
          <span class="lf-resp-name">${f.nom} ${f.prenom_r2}</span>
          <div class="lf-resp-meta">
            ${f.mobile_r2 ? `<span class="lf-resp-line">
              <span class="material-icons-outlined">call</span>${f.mobile_r2}
            </span>` : ''}
          </div>
        </div>` : `
        <div class="lf-fam-cell">
          <span style="font-size:12px;color:var(--c-text-4);font-style:italic">Non renseigné</span>
        </div>`;

      const childChips = enfants.map((e, ei) => `
        <div class="lf-child-chip" onclick="event.stopPropagation(); Nav.openEnfant(MockData.enfants[${f.id}][${ei}], MockData.familles.find(x=>x.id===${f.id}))">
          <div class="lf-child-initial">E${ei + 1}</div>
          ${e.prenom} (${e.sexe}) · ${e.age} ans
        </div>`).join('');

      return `
        <div class="lf-row-group">
          <div class="lf-fam-row" onclick="Nav.openFamille(MockData.familles.find(f=>f.id===${f.id}))">
            <div class="lf-status-cell">
              <div class="lf-fam-avatar" style="background:${bg}">${initials}</div>
              <div class="lf-status-info">
                ${badge}
                <span class="lf-fam-id">${f.reference}</span>
              </div>
            </div>
            ${r1Cell}
            ${r2Cell}
          </div>
          ${enfants.length ? `
          <div class="lf-children-row">
            <span class="lf-children-label">Enfants</span>
            ${childChips}
          </div>` : ''}
        </div>`;
    }).join('');

    // Hide chips bar if no active filters
    const bar = document.getElementById('lf-chips-bar');
    if (bar) bar.style.display = ListeFamillesPage._activeFilters.length ? '' : 'none';
  },
};
