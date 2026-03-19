/* ═══════════════════════════════════════════════════════════════
   DÉTAIL / ÉDITION FAMILLE PAGE  —  /familles/:id/:tab
   ═══════════════════════════════════════════════════════════════ */

var DetailFamillePage = {

  _tab:     'etatcivil',
  _famille: null,
  _outlet:  null,
  _editing: false,

  // ── Entry point ──────────────────────────────────────────────
  render(outlet, params) {
    DetailFamillePage._outlet  = outlet;
    DetailFamillePage._editing = false;

    const id     = parseInt(params.familleId);
    const tab    = params.tab || 'etatcivil';
    const famille = MockData.familles.find(f => f.id === id) || MockData.familles[0];

    DetailFamillePage._famille = famille;
    DetailFamillePage._tab     = (tab === 'edition') ? 'etatcivil' : tab;

    State.set('famille', famille);
    DetailFamillePage._paint();
  },

  // ── Full re-render ────────────────────────────────────────────
  _paint() {
    const f   = DetailFamillePage._famille;
    const tab = DetailFamillePage._tab;
    const out = DetailFamillePage._outlet;
    if (!out || !f) return;

    const TABS = [
      { key: 'etatcivil',   label: 'État civil',    icon: 'badge' },
      { key: 'contacts',    label: 'Contacts',       icon: 'contact_phone' },
      { key: 'professions', label: 'Professions',    icon: 'work' },
      { key: 'revenus',     label: 'Revenus / QF',   icon: 'calculate' },
      { key: 'ressources',  label: 'Ressources',     icon: 'account_balance_wallet' },
      { key: 'doublons',    label: 'Doublons',       icon: 'content_copy' },
      { key: 'parametres',  label: 'Paramètres',     icon: 'settings' },
    ];

    out.innerHTML = `
      <!-- Page header -->
      <div class="page-header" style="flex-wrap:wrap;gap:8px">
        <div>
          <div style="font-size:11px;color:var(--c-text-4);font-weight:500;margin-bottom:4px;display:flex;align-items:center;gap:4px">
            <span style="cursor:pointer;color:var(--c-primary)" onclick="Router.go('/familles')">Familles</span>
            <span class="material-icons-outlined" style="font-size:14px">chevron_right</span>
            <span style="cursor:pointer;color:var(--c-primary)" onclick="Router.go('/familles/${f.id}')">
              ${f.prenom_r1} ${f.nom}
            </span>
            <span class="material-icons-outlined" style="font-size:14px">chevron_right</span>
            <span>Édition</span>
          </div>
          <div class="page-title">Modifier le dossier</div>
          <div class="page-sub">${f.reference} · ${f.prenom_r1} ${f.nom}</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;margin-left:auto">
          <button class="btn btn-ghost" onclick="Router.go('/familles/${f.id}')">
            <span class="material-icons-outlined">arrow_back</span>Retour synthèse
          </button>
          ${DetailFamillePage._editing ? `
            <button class="btn btn-ghost" onclick="DetailFamillePage._cancelEdit()">Annuler</button>
            <button class="btn btn-primary" onclick="DetailFamillePage._saveEdit()">
              <span class="material-icons-outlined">save</span>Enregistrer
            </button>` : `
            <button class="btn btn-primary" onclick="DetailFamillePage._startEdit()">
              <span class="material-icons-outlined">edit</span>Modifier
            </button>`}
        </div>
      </div>

      <!-- Tab bar -->
      <div class="bloc" style="padding:0;overflow:visible">
        <div style="display:flex;border-bottom:1px solid var(--c-border);padding:0 20px;background:var(--c-surface)">
          ${TABS.map(t => `
            <div onclick="DetailFamillePage._switchTab('${t.key}')"
                 style="display:flex;align-items:center;gap:6px;padding:12px 16px;cursor:pointer;
                        font-size:13px;font-weight:600;border-bottom:2px solid ${t.key === tab ? 'var(--c-primary)' : 'transparent'};
                        color:${t.key === tab ? 'var(--c-primary)' : 'var(--c-text-3)'};
                        transition:all var(--t-fast)">
              <span class="material-icons-outlined" style="font-size:15px">${t.icon}</span>${t.label}
            </div>`).join('')}
        </div>

        <div style="padding:20px">
          ${DetailFamillePage._renderTab(tab)}
        </div>
      </div>

      <!-- Bottom action bar (when editing) -->
      ${DetailFamillePage._editing ? `
        <div class="wizard-footer">
          <div style="font-size:13px;color:var(--c-warning);display:flex;align-items:center;gap:6px">
            <span class="material-icons-outlined" style="font-size:16px">edit</span>
            Mode édition actif — les modifications ne seront sauvegardées qu'après confirmation.
          </div>
          <div style="margin-left:auto;display:flex;gap:8px">
            <button class="btn btn-ghost" onclick="DetailFamillePage._cancelEdit()">Annuler</button>
            <button class="btn btn-primary" onclick="DetailFamillePage._saveEdit()">
              <span class="material-icons-outlined">save</span>Enregistrer
            </button>
          </div>
        </div>` : ''}
    `;
  },

  _switchTab(key) {
    DetailFamillePage._tab = key;
    DetailFamillePage._paint();
  },

  // ── Edit mode ─────────────────────────────────────────────────
  _startEdit() {
    DetailFamillePage._editing = true;
    DetailFamillePage._paint();
  },

  _cancelEdit() {
    DetailFamillePage._editing = false;
    DetailFamillePage._paint();
  },

  _saveEdit() {
    const f   = DetailFamillePage._famille;
    const tab = DetailFamillePage._tab;
    const g   = id => { const el = document.getElementById(id); return el ? el.value.trim() : ''; };

    if (tab === 'etatcivil') {
      const prenom = g('df-prenom-r1');
      const nom    = g('df-nom');
      if (!prenom || !nom) {
        Utils.toast('Prénom et nom du responsable 1 sont obligatoires', 'warning');
        return;
      }
      f.prenom_r1 = prenom;
      f.nom       = nom.toUpperCase();
      f.prenom_r2 = g('df-prenom-r2') || null;
      f.adresse   = [g('df-adresse'), g('df-cp'), g('df-ville')].filter(Boolean).join(', ') || f.adresse;
      f.num_caf   = g('df-num-caf');
      f.regime    = g('df-regime');
    }

    if (tab === 'ressources') {
      const res = (MockData.ressources[f.id] || [])[0];
      if (res) {
        res.revenus_r1  = parseFloat(g('df-rev-r1'))  || res.revenus_r1;
        res.revenus_r2  = parseFloat(g('df-rev-r2'))  || res.revenus_r2;
        res.annexe_r1   = parseFloat(g('df-ann-mt'))  || res.annexe_r1;
        res.total       = res.revenus_r1 + res.revenus_r2 + res.annexe_r1;
        const parts     = parseFloat(g('df-parts'))   || 1;
        res.qf          = Math.round(res.total / (parts * 12));
        f.qf            = res.qf;
        res.debut       = g('df-debut') || res.debut;
        res.fin         = g('df-fin')   || res.fin;
      }
    }

    if (tab === 'parametres') {
      f.statut = g('df-statut') || f.statut;
    }

    // Update state so topbar refreshes
    State.set('famille', { ...f });

    DetailFamillePage._editing = false;
    DetailFamillePage._paint();
    Utils.toast('Dossier mis à jour', 'success');
  },

  // ── Tab dispatcher ─────────────────────────────────────────────
  _renderTab(tab) {
    switch (tab) {
      case 'etatcivil':   return DetailFamillePage._tabEtatCivil();
      case 'contacts':    return DetailFamillePage._tabContacts();
      case 'professions': return DetailFamillePage._tabProfessions();
      case 'revenus':     return DetailFamillePage._tabRevenus();
      case 'ressources':  return DetailFamillePage._tabRessources();
      case 'doublons':    return DetailFamillePage._tabDoublons();
      case 'parametres':  return DetailFamillePage._tabParametres();
      default:            return '';
    }
  },

  // ════════════════════════════════════════════════════════════
  // TAB 1 — État civil
  // ════════════════════════════════════════════════════════════
  _tabEtatCivil() {
    const f    = DetailFamillePage._famille;
    const edit = DetailFamillePage._editing;
    const ro   = edit ? '' : ' readonly';

    // Parse address parts best-effort
    const addrParts = (f.adresse || '').split(',').map(s => s.trim());
    const adresse   = addrParts[0] || '';
    const cpVille   = addrParts[1] || '';
    const cp        = cpVille.match(/^\d{5}/) ? cpVille.match(/^\d{5}/)[0] : '';
    const ville     = cpVille.replace(cp, '').trim();

    return `
      <!-- R1 -->
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
        <div style="display:flex;align-items:center;gap:10px">
          <div class="avatar md blue">${(f.prenom_r1[0]+f.nom[0]).toUpperCase()}</div>
          <div>
            <div style="font-size:15px;font-weight:700;color:var(--c-text-1)">${f.prenom_r1} ${f.nom}</div>
            <span class="resp-badge r1"><span class="material-icons-outlined">person</span>Responsable 1</span>
          </div>
        </div>
        ${!edit ? `
          <button class="btn btn-ghost btn-sm"
                  onclick="Nav.openIndividu({id:1,prenom:'${f.prenom_r1}',nom:'${f.nom}'})">
            <span class="material-icons-outlined">open_in_new</span>Fiche individu
          </button>` : ''}
      </div>

      <div class="form-grid fg-4" style="margin-bottom:20px">
        <div class="form-field">
          <label>Prénom *</label>
          <input class="input${edit?'':' input-readonly'}" id="df-prenom-r1" type="text"
                 value="${f.prenom_r1}"${ro}>
        </div>
        <div class="form-field">
          <label>Nom de famille *</label>
          <input class="input${edit?'':' input-readonly'}" id="df-nom" type="text"
                 value="${f.nom}"${ro}>
        </div>
        <div class="form-field">
          <label>Régime</label>
          ${edit ? `
            <select class="input" id="df-regime">
              ${['Régime général','MSA','RSA','Autre'].map(v =>
                `<option ${f.regime===v?'selected':''}>${v}</option>`).join('')}
            </select>` : `
            <input class="input input-readonly" id="df-regime" value="${f.regime}" readonly>`}
        </div>
        <div class="form-field">
          <label>N° Allocataire CAF</label>
          <input class="input${edit?'':' input-readonly'}" id="df-num-caf" type="text"
                 value="${f.num_caf || ''}"${ro} style="font-family:monospace">
        </div>
      </div>

      <!-- Responsable 2 -->
      <div style="border-top:1px solid var(--c-border-light);padding-top:16px;margin-bottom:16px">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px">
          ${f.prenom_r2 ? `
            <div class="avatar md purple">${(f.prenom_r2[0]+f.nom[0]).toUpperCase()}</div>
            <div>
              <div style="font-size:15px;font-weight:700;color:var(--c-text-1)">${f.prenom_r2} ${f.nom}</div>
              <span class="resp-badge r2"><span class="material-icons-outlined">person</span>Responsable 2</span>
            </div>
            ${!edit ? `
              <button class="btn btn-ghost btn-sm" style="margin-left:auto"
                      onclick="Nav.openIndividu({id:2,prenom:'${f.prenom_r2}',nom:'${f.nom}'})">
                <span class="material-icons-outlined">open_in_new</span>Fiche individu
              </button>` : ''}` : `
            <span class="material-icons-outlined" style="color:var(--c-text-4)">person_add</span>
            <span style="font-size:13px;color:var(--c-text-4)">Responsable 2 (optionnel)</span>`}
        </div>
        <div class="form-grid fg-4">
          <div class="form-field">
            <label>Prénom R2</label>
            <input class="input${edit?'':' input-readonly'}" id="df-prenom-r2" type="text"
                   value="${f.prenom_r2 || ''}"${ro} placeholder="${edit ? 'Optionnel' : '—'}">
          </div>
        </div>
      </div>

      <!-- Adresse -->
      <div style="border-top:1px solid var(--c-border-light);padding-top:16px">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:14px">
          <span class="material-icons-outlined" style="color:var(--c-text-4);font-size:18px">home</span>
          <span style="font-size:13px;font-weight:600;color:var(--c-text-2)">Adresse de résidence</span>
        </div>
        <div class="form-grid fg-4">
          <div class="form-field fg-span2">
            <label>Adresse</label>
            <input class="input${edit?'':' input-readonly'}" id="df-adresse" type="text"
                   value="${adresse}"${ro}>
          </div>
          <div class="form-field">
            <label>Code postal</label>
            <input class="input${edit?'':' input-readonly'}" id="df-cp" type="text"
                   value="${cp}"${ro}>
          </div>
          <div class="form-field">
            <label>Ville</label>
            <input class="input${edit?'':' input-readonly'}" id="df-ville" type="text"
                   value="${ville}"${ro}>
          </div>
        </div>
      </div>`;
  },

  // ════════════════════════════════════════════════════════════
  // TAB 2 — Ressources
  // ════════════════════════════════════════════════════════════
  _tabRessources() {
    const f    = DetailFamillePage._famille;
    const edit = DetailFamillePage._editing;
    const ro   = edit ? '' : ' readonly';
    const res  = (MockData.ressources[f.id] || [])[0];

    if (!res) {
      return `
        <div class="empty-state" style="padding:48px">
          <span class="material-icons-outlined">calculate</span>
          <div class="empty-state-title">Aucune ressource déclarée</div>
          <div class="empty-state-sub">Les ressources seront renseignées lors de la première déclaration</div>
          ${edit ? `<button class="btn btn-primary" style="margin-top:12px">
            <span class="material-icons-outlined">add</span>Déclarer les ressources
          </button>` : ''}
        </div>`;
    }

    const total = res.revenus_r1 + res.revenus_r2 + (res.annexe_r1 || 0);
    const parts = total > 0 && res.qf > 0 ? (total / (res.qf * 12)).toFixed(1) : 1;

    return `
      <div class="form-grid fg-4" style="margin-bottom:20px">
        <div class="form-field">
          <label>Revenus R1 (annuel €)</label>
          <input class="input${edit?'':' input-readonly'}" id="df-rev-r1" type="number"
                 value="${res.revenus_r1}"${ro} oninput="${edit?'DetailFamillePage._liveQF()':''}">
        </div>
        <div class="form-field">
          <label>Revenus R2 (annuel €)</label>
          <input class="input${edit?'':' input-readonly'}" id="df-rev-r2" type="number"
                 value="${res.revenus_r2 || 0}"${ro} oninput="${edit?'DetailFamillePage._liveQF()':''}">
        </div>
        <div class="form-field">
          <label>Annexe (${res.annexe_r1_lib || 'Allocations'}) €</label>
          <input class="input${edit?'':' input-readonly'}" id="df-ann-mt" type="number"
                 value="${res.annexe_r1 || 0}"${ro} oninput="${edit?'DetailFamillePage._liveQF()':''}">
        </div>
        <div class="form-field">
          <label>Nombre de parts</label>
          <input class="input${edit?'':' input-readonly'}" id="df-parts" type="number"
                 value="${parts}" min="0.5" step="0.5"${ro} oninput="${edit?'DetailFamillePage._liveQF()':''}">
        </div>
      </div>

      <div style="border-top:1px solid var(--c-border-light);padding-top:16px;margin-bottom:20px">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:14px">
          <span class="material-icons-outlined" style="color:var(--c-primary);font-size:18px">calculate</span>
          <span style="font-size:13px;font-weight:600;color:var(--c-text-2)">Quotient familial calculé</span>
        </div>
        <div class="form-grid fg-4">
          <div class="form-field">
            <label>Total revenus (annuel)</label>
            <input class="input input-readonly" id="df-total" type="text"
                   value="${Utils.formatEuro(total)}" readonly>
          </div>
          <div class="form-field">
            <label>QF mensuel</label>
            <input class="input input-readonly" id="df-qf" type="text"
                   value="${Utils.formatEuro(res.qf)}" readonly
                   style="font-weight:700;color:var(--c-primary)">
          </div>
        </div>
      </div>

      <div style="border-top:1px solid var(--c-border-light);padding-top:16px">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:14px">
          <span class="material-icons-outlined" style="color:var(--c-text-4);font-size:18px">date_range</span>
          <span style="font-size:13px;font-weight:600;color:var(--c-text-2)">Période de validité</span>
        </div>
        <div class="form-grid fg-4">
          <div class="form-field">
            <label>Date de début</label>
            <input class="input${edit?'':' input-readonly'}" id="df-debut" type="date"
                   value="${res.debut || ''}"${ro}>
          </div>
          <div class="form-field">
            <label>Date de fin</label>
            <input class="input${edit?'':' input-readonly'}" id="df-fin" type="date"
                   value="${res.fin || ''}"${ro}>
          </div>
        </div>
      </div>`;
  },

  _liveQF() {
    const v = id => parseFloat(document.getElementById(id)?.value) || 0;
    const total = v('df-rev-r1') + v('df-rev-r2') + v('df-ann-mt');
    const parts = parseFloat(document.getElementById('df-parts')?.value) || 1;
    const qf    = parts > 0 ? Math.round(total / (parts * 12)) : 0;
    const tEl = document.getElementById('df-total');
    const qEl = document.getElementById('df-qf');
    if (tEl) tEl.value = Utils.formatEuro(total);
    if (qEl) qEl.value = Utils.formatEuro(qf);
  },

  // ════════════════════════════════════════════════════════════
  // TAB 3 — Paramètres
  // ════════════════════════════════════════════════════════════
  _tabParametres() {
    const f    = DetailFamillePage._famille;
    const edit = DetailFamillePage._editing;

    return `
      <div class="form-grid fg-4">
        <div class="form-field">
          <label>Référence dossier</label>
          <input class="input input-readonly" value="${f.reference}" readonly
                 style="font-family:monospace">
        </div>
        <div class="form-field">
          <label>Date de création</label>
          <input class="input input-readonly" value="${Utils.formatDate(f.date_creation)}" readonly>
        </div>
        <div class="form-field">
          <label>Statut du dossier</label>
          ${edit ? `
            <select class="input" id="df-statut">
              ${['actif','inactif','attente'].map(s =>
                `<option value="${s}" ${f.statut===s?'selected':''}>${Utils.capitalize(s)}</option>`
              ).join('')}
            </select>` : `
            <div style="padding-top:4px">${Utils.statutBadge(f.statut)}</div>
            <input type="hidden" id="df-statut" value="${f.statut}">`}
        </div>
      </div>

      <div style="border-top:1px solid var(--c-border-light);padding-top:20px;margin-top:8px">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px">
          <span class="material-icons-outlined" style="color:var(--c-error);font-size:18px">warning_amber</span>
          <span style="font-size:13px;font-weight:600;color:var(--c-text-2)">Zone de danger</span>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button class="btn btn-ghost btn-sm"
                  onclick="Utils.toast('Archivage en cours…','info')" ${!edit?'disabled':''}>
            <span class="material-icons-outlined">archive</span>Archiver le dossier
          </button>
          <button class="btn btn-danger btn-sm"
                  onclick="DetailFamillePage._confirmDelete()" ${!edit?'disabled':''}>
            <span class="material-icons-outlined">delete_outline</span>Supprimer le dossier
          </button>
        </div>
        ${!edit ? `
          <div style="font-size:11px;color:var(--c-text-4);margin-top:10px">
            Activez le mode édition pour accéder aux actions de gestion du dossier.
          </div>` : ''}
      </div>`;
  },

  // ════════════════════════════════════════════════════════════
  // TAB — Contacts
  // ════════════════════════════════════════════════════════════
  _tabContacts() {
    const f        = DetailFamillePage._famille;
    const edit     = DetailFamillePage._editing;
    const contacts = MockData.contacts[f.id] || [];

    return `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
        <div>
          <div style="font-size:15px;font-weight:700;color:var(--c-text-1)">Contacts de la famille</div>
          <div style="font-size:12px;color:var(--c-text-4);margin-top:2px">Personnes autorisées à récupérer les enfants ou à contacter</div>
        </div>
        <button class="btn btn-primary btn-sm" onclick="Utils.toast('Ajouter un contact…','info')">
          ${Utils.icon('add')} Ajouter un contact
        </button>
      </div>

      ${contacts.length ? `
        <div style="display:flex;flex-direction:column;gap:12px">
          ${contacts.map((c, i) => `
            <div class="bloc" style="padding:0">
              <div style="display:flex;align-items:center;gap:14px;padding:14px 18px">
                <!-- Avatar -->
                <div style="width:44px;height:44px;border-radius:50%;flex-shrink:0;
                            background:${c.genre==='F'?'var(--c-purple-light)':'var(--c-primary-light)'};
                            color:${c.genre==='F'?'var(--c-purple)':'var(--c-primary)'};
                            display:flex;align-items:center;justify-content:center;
                            font-size:15px;font-weight:700">
                  ${(c.prenom[0]+c.nom[0]).toUpperCase()}
                </div>

                <!-- Info -->
                <div style="flex:1;min-width:0">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
                    <span style="font-size:14px;font-weight:700;color:var(--c-text-1)">${c.prenom} ${c.nom}</span>
                    ${Utils.chip(c.genre==='F'?'Féminin':'Masculin', c.genre==='F'?'purple':'blue')}
                    <span style="font-size:11px;font-weight:600;padding:2px 8px;border-radius:99px;
                                 background:var(--c-bg);border:1px solid var(--c-border-light);
                                 color:var(--c-text-2)">${c.qualite}</span>
                  </div>
                  <div style="display:flex;gap:16px;flex-wrap:wrap;font-size:12px;color:var(--c-text-3)">
                    ${c.mobile ? `<span><span class="material-icons-outlined" style="font-size:13px;vertical-align:middle">phone_iphone</span> ${c.mobile}</span>` : ''}
                    ${c.fixe   ? `<span><span class="material-icons-outlined" style="font-size:13px;vertical-align:middle">phone</span> ${c.fixe}</span>` : ''}
                  </div>
                </div>

                <!-- Flags -->
                <div style="display:flex;gap:10px;align-items:center;flex-shrink:0">
                  <div style="display:flex;flex-direction:column;align-items:center;gap:3px">
                    <div style="width:28px;height:28px;border-radius:50%;
                                background:${c.a_contacter?'var(--c-primary-light)':'var(--c-border-light)'};
                                display:flex;align-items:center;justify-content:center">
                      <span class="material-icons-outlined" style="font-size:15px;
                            color:${c.a_contacter?'var(--c-primary)':'var(--c-text-4)'}">
                        ${c.a_contacter?'check':'close'}
                      </span>
                    </div>
                    <span style="font-size:10px;color:var(--c-text-4)">À contacter</span>
                  </div>
                  <div style="display:flex;flex-direction:column;align-items:center;gap:3px">
                    <div style="width:28px;height:28px;border-radius:50%;
                                background:${c.autorisee?'var(--c-success-light)':'var(--c-border-light)'};
                                display:flex;align-items:center;justify-content:center">
                      <span class="material-icons-outlined" style="font-size:15px;
                            color:${c.autorisee?'var(--c-success)':'var(--c-text-4)'}">
                        ${c.autorisee?'verified':'cancel'}
                      </span>
                    </div>
                    <span style="font-size:10px;color:var(--c-text-4)">Autorisé</span>
                  </div>
                </div>

                <!-- Actions -->
                <div style="display:flex;gap:4px;flex-shrink:0">
                  <button class="icon-btn" title="Modifier" onclick="Utils.toast('Modifier le contact…','info')">
                    <span class="material-icons-outlined">edit</span>
                  </button>
                  <button class="icon-btn danger" title="Supprimer" onclick="Utils.toast('Supprimer le contact…','info')">
                    <span class="material-icons-outlined">delete_outline</span>
                  </button>
                </div>
              </div>
            </div>`).join('')}
        </div>` : `
        <div class="empty-state" style="padding:48px">
          ${Utils.icon('contact_phone')}
          <div class="empty-state-title">Aucun contact renseigné</div>
          <div class="empty-state-sub">Cliquez sur "Ajouter un contact" pour ajouter une personne de confiance</div>
        </div>`}
    `;
  },

  // ════════════════════════════════════════════════════════════
  // TAB — Professions
  // ════════════════════════════════════════════════════════════
  _tabProfessions() {
    const f    = DetailFamillePage._famille;
    const edit = DetailFamillePage._editing;
    const pros = (MockData.professions && MockData.professions[f.id]) || {};

    // Read-mode: build a label→value row using string concatenation (avoids nested template literal issues)
    function _row(icon, label, value) {
      if (!value) return '';
      return '<div style="display:flex;align-items:flex-start;gap:10px;padding:7px 0;border-bottom:1px solid var(--c-border-light)">'
           + '<span class="material-icons-outlined" style="font-size:15px;color:var(--c-text-4);margin-top:1px;flex-shrink:0">' + icon + '</span>'
           + '<span style="font-size:12px;color:var(--c-text-4);min-width:160px;flex-shrink:0">' + label + '</span>'
           + '<span style="font-size:13px;font-weight:500;color:var(--c-text-1)">' + value + '</span>'
           + '</div>';
    }

    function _section(label) {
      return '<div style="font-size:10px;font-weight:700;color:var(--c-text-4);text-transform:uppercase;letter-spacing:.06em;padding:12px 0 4px">' + label + '</div>';
    }

    const _respPro = (num, prenom) => {
      const p     = pros['r' + num] || {};
      const color = num === 1 ? 'var(--c-primary)' : 'var(--c-purple)';
      const bg    = num === 1 ? 'var(--c-primary-light)' : 'var(--c-purple-light)';
      const init  = (prenom[0] + f.nom[0]).toUpperCase();

      // ── READ MODE ──────────────────────────────────────────
      if (!edit) {
        const adresseFull = [p.rue, p.complement, p.batiment, p.lieudit].filter(Boolean).join(', ');
        const locFull     = [p.code_postal, p.ville].filter(Boolean).join(' ');

        let situationRows = _row('badge', 'CSP', p.csp)
                          + _row('work', 'Profession', p.profession)
                          + _row('business', 'Employeur', p.employeur)
                          + _row('schedule', 'Horaires', p.horaires);

        let adresseRows = '';
        if (adresseFull || locFull) {
          adresseRows = _section('Adresse professionnelle')
                      + _row('location_on', 'Adresse', adresseFull)
                      + _row('markunread_mailbox', 'CP / Ville', locFull);
        }

        let contactRows = '';
        if (p.tel_portable || p.tel_fixe || p.email) {
          contactRows = _section('Contact professionnel')
                      + _row('phone_iphone', 'Tél. portable', p.tel_portable)
                      + _row('phone', 'Tél. fixe', p.tel_fixe)
                      + _row('email', 'Email professionnel', p.email);
        }

        return `
          <div class="bloc" style="padding:0">
            <div style="display:flex;align-items:center;gap:12px;padding:14px 18px;
                        border-bottom:1px solid var(--c-border-light)">
              <div style="width:36px;height:36px;border-radius:50%;background:${bg};color:${color};
                          display:flex;align-items:center;justify-content:center;
                          font-size:13px;font-weight:700;flex-shrink:0">${init}</div>
              <div style="flex:1">
                <div style="font-size:14px;font-weight:700;color:var(--c-text-1)">${prenom} ${f.nom}</div>
                <div style="font-size:11px;color:var(--c-text-4)">Responsable ${num}</div>
              </div>
              <button class="icon-btn" title="Modifier" onclick="DetailFamillePage._startEdit()">
                <span class="material-icons-outlined">edit</span>
              </button>
            </div>
            <div style="padding:4px 18px 10px">
              ${_section('Situation professionnelle')}
              ${situationRows || '<div style="font-size:12px;color:var(--c-text-4);padding:8px 0">Aucune information professionnelle renseignée</div>'}
              ${adresseRows}
              ${contactRows}
            </div>
          </div>`;
      }

      // ── EDIT MODE ──────────────────────────────────────────
      return `
        <div class="bloc" style="padding:0;margin-bottom:16px">
          <div style="display:flex;align-items:center;gap:12px;padding:14px 18px;
                      border-bottom:1px solid var(--c-border-light)">
            <div style="width:36px;height:36px;border-radius:50%;background:${bg};color:${color};
                        display:flex;align-items:center;justify-content:center;
                        font-size:13px;font-weight:700;flex-shrink:0">${init}</div>
            <div>
              <div style="font-size:14px;font-weight:700;color:var(--c-text-1)">${prenom} ${f.nom}</div>
              <div style="font-size:11px;color:var(--c-text-4)">Responsable ${num}</div>
            </div>
          </div>
          <div style="padding:16px 18px">
            <div style="font-size:10px;font-weight:700;color:var(--c-text-4);text-transform:uppercase;
                        letter-spacing:.06em;margin-bottom:10px">Situation professionnelle</div>
            <div class="form-grid fg-2" style="margin-bottom:16px">
              <div class="form-field">
                <label>CSP</label>
                <input class="input" id="df-pro-csp-r${num}" value="${p.csp || ''}" placeholder="Saisir ou rechercher…">
              </div>
              <div class="form-field">
                <label>Profession</label>
                <input class="input" id="df-pro-prof-r${num}" value="${p.profession || ''}" placeholder="Intitulé du poste…">
              </div>
              <div class="form-field">
                <label>Employeur</label>
                <input class="input" id="df-pro-emp-r${num}" value="${p.employeur || ''}">
              </div>
              <div class="form-field">
                <label>Horaires</label>
                <input class="input" id="df-pro-hor-r${num}" value="${p.horaires || ''}" placeholder="Ex: Lun-Ven 9h-18h">
              </div>
            </div>
            <div style="font-size:10px;font-weight:700;color:var(--c-text-4);text-transform:uppercase;
                        letter-spacing:.06em;margin-bottom:10px;padding-top:4px;
                        border-top:1px solid var(--c-border-light)">Adresse professionnelle</div>
            <div class="form-grid fg-4" style="margin-bottom:16px">
              <div class="form-field fg-span2">
                <label>N° et voie</label>
                <input class="input" id="df-pro-rue-r${num}" value="${p.rue || ''}">
              </div>
              <div class="form-field">
                <label>Complément</label>
                <input class="input" id="df-pro-comp-r${num}" value="${p.complement || ''}">
              </div>
              <div class="form-field">
                <label>Bâtiment</label>
                <input class="input" id="df-pro-bat-r${num}" value="${p.batiment || ''}">
              </div>
              <div class="form-field">
                <label>Code postal</label>
                <input class="input" id="df-pro-cp-r${num}" value="${p.code_postal || ''}">
              </div>
              <div class="form-field">
                <label>Ville</label>
                <input class="input" id="df-pro-ville-r${num}" value="${p.ville || ''}">
              </div>
            </div>
            <div style="font-size:10px;font-weight:700;color:var(--c-text-4);text-transform:uppercase;
                        letter-spacing:.06em;margin-bottom:10px;padding-top:4px;
                        border-top:1px solid var(--c-border-light)">Contact professionnel</div>
            <div class="form-grid fg-3">
              <div class="form-field">
                <label>Tél. portable</label>
                <input class="input" id="df-pro-mob-r${num}" value="${p.tel_portable || ''}">
              </div>
              <div class="form-field">
                <label>Tél. fixe</label>
                <input class="input" id="df-pro-fix-r${num}" value="${p.tel_fixe || ''}">
              </div>
              <div class="form-field">
                <label>Email professionnel</label>
                <input class="input" type="email" id="df-pro-mail-r${num}" value="${p.email || ''}">
              </div>
            </div>
          </div>
        </div>`;
    };

    if (!edit) {
      const cols = f.prenom_r2 ? 2 : 1;
      return `
        <div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:16px;align-items:start">
          ${_respPro(1, f.prenom_r1)}
          ${f.prenom_r2 ? _respPro(2, f.prenom_r2) : ''}
        </div>
      `;
    }

    return `
      <div>
        ${_respPro(1, f.prenom_r1)}
        ${f.prenom_r2 ? _respPro(2, f.prenom_r2) : ''}
      </div>
    `;
  },

  // ════════════════════════════════════════════════════════════
  // TAB — Revenus / QF
  // ════════════════════════════════════════════════════════════
  _tabRevenus() {
    const f      = DetailFamillePage._famille;
    const revenus = MockData.revenus ? (MockData.revenus[f.id] || []) : [];

    const _formatEuro = n => new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(n);

    return `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
        <div>
          <div style="font-size:15px;font-weight:700;color:var(--c-text-1)">Périodes de revenus</div>
          <div style="font-size:12px;color:var(--c-text-4);margin-top:2px">Revenus déclarés et quotient familial calculé</div>
        </div>
        <button class="btn btn-primary btn-sm" onclick="Utils.toast('Ajouter une période de revenus…','info')">
          ${Utils.icon('add')} Ajouter une période
        </button>
      </div>

      ${revenus.length ? revenus.map((rev, ri) => `
        <div class="bloc" style="padding:0;margin-bottom:12px" id="df-rev-bloc-${ri}">

          <!-- Summary row (always visible) -->
          <div style="display:flex;align-items:center;gap:12px;padding:14px 18px;cursor:pointer"
               onclick="DetailFamillePage._toggleRevenu(${ri})">
            <div class="bloc-icon blue" style="flex-shrink:0">
              <span class="material-icons-outlined">calendar_today</span>
            </div>
            <div style="flex:1">
              <div style="font-size:13px;font-weight:700;color:var(--c-text-1)">
                ${Utils.formatDate(rev.periode_debut)} → ${Utils.formatDate(rev.periode_fin)}
              </div>
              <div style="display:flex;gap:14px;margin-top:4px;flex-wrap:wrap">
                <span style="font-size:11px;color:var(--c-text-4)">Montant : <strong style="color:var(--c-text-1)">${_formatEuro(rev.montant)}</strong></span>
                <span style="font-size:11px;color:var(--c-text-4)">Parts : <strong style="color:var(--c-text-1)">${rev.nb_parts}</strong></span>
                <span style="font-size:11px;color:var(--c-text-4)">QF mensuel : <strong style="color:var(--c-primary)">${_formatEuro(rev.quotient)}</strong></span>
              </div>
            </div>
            ${rev.declare ? Utils.chip('Déclaré','green') : Utils.chip('Non déclaré','blue')}
            <div style="display:flex;gap:4px">
              <button class="icon-btn" title="Modifier" onclick="event.stopPropagation();Utils.toast('Modifier la période…','info')">
                <span class="material-icons-outlined">edit</span>
              </button>
              <button class="icon-btn danger" title="Supprimer" onclick="event.stopPropagation();Utils.toast('Supprimer la période…','info')">
                <span class="material-icons-outlined">delete_outline</span>
              </button>
              <span class="material-icons-outlined" style="font-size:18px;color:var(--c-text-4);align-self:center">expand_more</span>
            </div>
          </div>

          <!-- Expandable details -->
          <div id="df-rev-detail-${ri}" style="display:none;border-top:1px solid var(--c-border-light)">

            <!-- Déclaration status -->
            <div style="padding:14px 18px;border-bottom:1px solid var(--c-border-light);
                        background:var(--c-bg);display:flex;align-items:center;gap:12px">
              <label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer;color:var(--c-text-2)">
                <input type="checkbox" ${rev.declare?'checked':''} style="accent-color:var(--c-primary)">
                Déclaré
              </label>
              ${rev.date_refus ? `
                <div style="font-size:12px;color:var(--c-error)">
                  ${Utils.icon('event_busy')} Date de refus : <strong>${Utils.formatDate(rev.date_refus)}</strong>
                </div>` : ''}
            </div>

            <div style="padding:16px 18px;display:flex;flex-direction:column;gap:20px">

              <!-- Responsables amounts -->
              <div>
                <div style="font-size:11px;font-weight:700;color:var(--c-text-4);text-transform:uppercase;
                            letter-spacing:.06em;margin-bottom:10px">Revenus par responsable</div>
                <div style="display:flex;flex-direction:column;gap:8px">
                  ${rev.responsables.map(r => `
                    <div style="display:flex;align-items:center;gap:10px;padding:10px 14px;
                                background:var(--c-bg);border-radius:var(--r-md)">
                      <span style="font-size:13px;color:var(--c-text-2);flex:1">${r.titre}</span>
                      <span style="font-size:14px;font-weight:700;color:var(--c-text-1)">${_formatEuro(r.montant)}</span>
                    </div>`).join('')}
                </div>
              </div>

              <!-- Revenus annexes -->
              ${rev.revenus_annexes.length ? `
                <div>
                  <div style="font-size:11px;font-weight:700;color:var(--c-text-4);text-transform:uppercase;
                              letter-spacing:.06em;margin-bottom:10px">Revenus annexes</div>
                  <div style="display:flex;flex-direction:column;gap:8px">
                    ${rev.revenus_annexes.map(a => `
                      <div style="display:flex;align-items:center;gap:10px;padding:10px 14px;
                                  background:var(--c-bg);border-radius:var(--r-md)">
                        <span style="font-size:13px;color:var(--c-text-2);flex:1">${a.libelle}</span>
                        <span style="font-size:14px;font-weight:700;color:var(--c-text-1)">${_formatEuro(a.montant)}</span>
                      </div>`).join('')}
                  </div>
                </div>` : ''}

              <!-- Quotient familial -->
              <div>
                <div style="font-size:11px;font-weight:700;color:var(--c-text-4);text-transform:uppercase;
                            letter-spacing:.06em;margin-bottom:10px">Quotient familial</div>
                <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:10px">
                  ${[
                    { label: 'Total revenus', value: _formatEuro(rev.qf.total), color: 'var(--c-text-1)' },
                    { label: 'Nb parts',      value: rev.qf.nb_parts,           color: 'var(--c-text-1)' },
                    { label: 'QF mensuel',    value: _formatEuro(rev.qf.quotient), color: 'var(--c-primary)' },
                    { label: 'QC (CAF)',       value: _formatEuro(rev.qf.qc),   color: 'var(--c-success)' },
                  ].map(s => `
                    <div style="padding:12px 14px;background:var(--c-bg);border-radius:var(--r-md);text-align:center">
                      <div style="font-size:16px;font-weight:800;color:${s.color}">${s.value}</div>
                      <div style="font-size:11px;color:var(--c-text-4);margin-top:3px">${s.label}</div>
                    </div>`).join('')}
                </div>
              </div>

              <!-- Validité -->
              <div style="display:flex;align-items:center;gap:8px;padding:10px 14px;
                          background:var(--c-bg);border-radius:var(--r-md);font-size:12px;color:var(--c-text-2)">
                ${Utils.icon('date_range')}
                <span>Validité : </span>
                <strong>${Utils.formatDate(rev.validite.debut)}</strong>
                <span>→</span>
                <strong>${Utils.formatDate(rev.validite.fin)}</strong>
              </div>

            </div>
          </div>
        </div>`).join('') : `
        <div class="empty-state" style="padding:48px">
          ${Utils.icon('calculate')}
          <div class="empty-state-title">Aucune période de revenus</div>
          <div class="empty-state-sub">Cliquez sur "Ajouter une période" pour déclarer les revenus</div>
        </div>`}
    `;
  },

  _toggleRevenu(idx) {
    const el = document.getElementById(`df-rev-detail-${idx}`);
    if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
    const arrow = document.querySelector(`#df-rev-bloc-${idx} .material-icons-outlined[style*="expand_more"]`);
    if (arrow) arrow.textContent = el?.style.display === 'block' ? 'expand_less' : 'expand_more';
  },

  // ════════════════════════════════════════════════════════════
  // TAB — Doublons
  // ════════════════════════════════════════════════════════════
  _tabDoublons() {
    const f   = DetailFamillePage._famille;
    const all = MockData.doublons ? (MockData.doublons[f.id] || []) : [];

    const FILTERS = [
      { code: 'meme_responsable', label: 'Même responsable', checked: true },
      { code: 'meme_nom',         label: 'Même nom',         checked: false, disabled: false },
      { code: 'meme_prenom',      label: 'Même prénom',      checked: false, disabled: false },
      { code: 'meme_adresse',     label: 'Même adresse',     checked: false, disabled: false },
      { code: 'meme_mail',        label: 'Même email',       checked: false, disabled: false },
    ];

    const SECTIONS = [
      { rMatch: 1, rWith: 1, title: 'R1 de cette famille ↔ R1 d\'une autre famille' },
      { rMatch: 1, rWith: 2, title: 'R1 de cette famille ↔ R2 d\'une autre famille' },
      { rMatch: 2, rWith: 1, title: 'R2 de cette famille ↔ R1 d\'une autre famille' },
      { rMatch: 2, rWith: 2, title: 'R2 de cette famille ↔ R2 d\'une autre famille' },
    ];

    const _sectionHtml = (rMatch, rWith, title) => {
      const items = all.filter(d => d.responsable_match === rMatch && d.responsable_matched_with === rWith);
      return `
        <div class="bloc" style="padding:0;margin-bottom:12px">
          <div class="bloc-header">
            <div class="bloc-icon ${items.length?'orange':''}">
              <span class="material-icons-outlined">content_copy</span>
            </div>
            <span class="bloc-title">${title}</span>
            ${items.length ? `<span class="bloc-count" style="background:var(--c-warning-light);color:var(--c-warning);margin-left:auto">${items.length} doublon${items.length>1?'s':''}</span>` : `<span style="margin-left:auto;font-size:12px;color:var(--c-text-4)">Aucun doublon</span>`}
          </div>
          ${items.length ? `
            <table class="data-table">
              <thead><tr><th>Référence</th><th>Responsable 1</th><th>Responsable 2</th><th>Adresse</th><th>Statut</th><th></th></tr></thead>
              <tbody>
                ${items.map(d => `
                  <tr style="cursor:pointer" onclick="Nav.openFamille({id:${d.id},nom:'${d.nom}',prenom_r1:'${d.prenom_r1}'})">
                    <td><span style="font-family:monospace;font-size:12px">${d.reference}</span></td>
                    <td style="font-weight:600">${d.prenom_r1} ${d.nom}</td>
                    <td>${d.prenom_r2 ? d.prenom_r2+' '+d.nom : '<span style="color:var(--c-text-4)">—</span>'}</td>
                    <td style="font-size:12px;color:var(--c-text-3)">${d.adresse}</td>
                    <td>${Utils.statutBadge(d.statut)}</td>
                    <td>
                      <button class="icon-btn" onclick="event.stopPropagation();Nav.openFamille({id:${d.id},nom:'${d.nom}',prenom_r1:'${d.prenom_r1}'})">
                        <span class="material-icons-outlined">open_in_new</span>
                      </button>
                    </td>
                  </tr>`).join('')}
              </tbody>
            </table>` : `
            <div style="padding:20px 18px;font-size:13px;color:var(--c-text-4);display:flex;align-items:center;gap:8px">
              ${Utils.icon('check_circle')} Aucun doublon détecté pour cette combinaison
            </div>`}
        </div>`;
    };

    return `
      <!-- Filter bar -->
      <div class="bloc" style="padding:16px 18px;margin-bottom:16px">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:14px">
          <span class="material-icons-outlined" style="font-size:16px;color:var(--c-text-4)">filter_list</span>
          <span style="font-size:12px;font-weight:700;color:var(--c-text-2)">Critères de recherche</span>
        </div>
        <div style="display:flex;gap:16px;flex-wrap:wrap;margin-bottom:14px">
          ${FILTERS.map((fil, i) => `
            <label style="display:flex;align-items:center;gap:6px;font-size:13px;
                          cursor:${fil.disabled?'not-allowed':'pointer'};
                          color:${fil.disabled?'var(--c-text-4)':'var(--c-text-1)'}">
              <input type="checkbox" id="df-dup-f-${fil.code}"
                     ${fil.checked?'checked':''} ${fil.disabled?'disabled':''}
                     style="accent-color:var(--c-primary)">
              ${fil.label}
            </label>`).join('')}
        </div>
        <div style="display:flex;gap:8px">
          <button class="btn btn-primary btn-sm" onclick="DetailFamillePage._searchDoublons()">
            ${Utils.icon('search')} Rechercher des doublons
          </button>
          <button class="btn btn-ghost btn-sm" onclick="DetailFamillePage._resetDoublons()">
            ${Utils.icon('refresh')} Réinitialiser
          </button>
        </div>
      </div>

      <!-- Results summary -->
      ${all.length ? `
        <div class="infobanner warning" style="margin-bottom:12px">
          ${Utils.icon('warning_amber')} <strong>${all.length} doublon(s) potentiel(s)</strong> trouvé(s) pour ce dossier. Vérifiez et fusionnez si nécessaire.
        </div>` : `
        <div class="infobanner success" style="margin-bottom:12px">
          ${Utils.icon('check_circle')} Aucun doublon détecté avec les critères actuels.
        </div>`}

      <!-- 4 sections -->
      ${SECTIONS.map(s => _sectionHtml(s.rMatch, s.rWith, s.title)).join('')}
    `;
  },

  _searchDoublons() {
    Utils.toast('Recherche de doublons en cours…', 'info');
    setTimeout(() => Utils.toast('3 doublons potentiels trouvés', 'warning'), 800);
  },

  _resetDoublons() {
    document.querySelectorAll('[id^="df-dup-f-"]').forEach((el, i) => {
      el.checked = i === 0;
    });
  },

  _confirmDelete() {
    const f       = DetailFamillePage._famille;
    const enfants = MockData.enfants[f.id] || [];
    const contacts = MockData.contacts[f.id] || [];
    const comptes  = MockData.comptes[f.id] || [];
    const factures = comptes.reduce((n, c) => n + c.lignes.filter(l => l.type === 'facture').length, 0);
    const membres  = [...[{prenom:f.prenom_r1,nom:f.nom,sexe:f.sexe_r1,dob:f.dob_r1,inscriptions:2,autre_famille:false}], ...(f.prenom_r2?[{prenom:f.prenom_r2,nom:f.nom,sexe:f.sexe_r2,dob:f.dob_r2,inscriptions:0,autre_famille:false}]:[]), ...enfants.map(e=>({prenom:e.prenom,nom:e.nom,sexe:e.sexe,dob:e.date_naissance,inscriptions:1,autre_famille:false}))];

    // Inject modal
    if (!document.getElementById('df-del-css')) {
      const s = document.createElement('style');
      s.id = 'df-del-css';
      s.textContent = `.df-del-overlay{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:900;display:flex;align-items:center;justify-content:center;animation:sfp-fade-in .15s ease}.df-del-modal{background:var(--c-surface);border-radius:var(--r-lg);box-shadow:0 20px 60px rgba(0,0,0,.3);width:560px;max-width:calc(100vw - 32px);max-height:85vh;display:flex;flex-direction:column;overflow:hidden;animation:sfp-slide-up .18s ease}`;
      document.head.appendChild(s);
    }
    const root = document.createElement('div');
    root.id = 'df-del-root';
    root.innerHTML = `
      <div class="df-del-overlay" onclick="document.getElementById('df-del-root').remove()">
        <div class="df-del-modal" onclick="event.stopPropagation()">
          <!-- Header -->
          <div style="display:flex;align-items:center;gap:12px;padding:18px 20px;
                      border-bottom:1px solid var(--c-border-light);background:var(--c-error-light)">
            <div class="bloc-icon" style="background:var(--c-error-light);flex-shrink:0">
              <span class="material-icons-outlined" style="color:var(--c-error)">delete_forever</span>
            </div>
            <div style="flex:1">
              <div style="font-size:15px;font-weight:700;color:var(--c-error)">Supprimer le dossier</div>
              <div style="font-size:12px;color:var(--c-text-4)">${f.reference} · ${f.prenom_r1} ${f.nom}</div>
            </div>
            <button class="icon-btn" onclick="document.getElementById('df-del-root').remove()">
              <span class="material-icons-outlined">close</span>
            </button>
          </div>

          <!-- Body scrollable -->
          <div style="overflow-y:auto;flex:1;padding:20px;display:flex;flex-direction:column;gap:16px">

            <!-- Stats summary -->
            <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px">
              <div style="padding:12px 14px;background:var(--c-bg);border-radius:var(--r-md);text-align:center">
                <div style="font-size:22px;font-weight:800;color:${factures>0?'var(--c-error)':'var(--c-success)'}">${factures}</div>
                <div style="font-size:11px;color:var(--c-text-4)">Factures</div>
              </div>
              <div style="padding:12px 14px;background:var(--c-bg);border-radius:var(--r-md);text-align:center">
                <div style="font-size:22px;font-weight:800;color:var(--c-text-1)">${membres.length}</div>
                <div style="font-size:11px;color:var(--c-text-4)">Membres</div>
              </div>
              <div style="padding:12px 14px;background:var(--c-bg);border-radius:var(--r-md);text-align:center">
                <div style="font-size:22px;font-weight:800;color:var(--c-text-1)">${contacts.length}</div>
                <div style="font-size:11px;color:var(--c-text-4)">Contacts</div>
              </div>
            </div>

            ${factures > 0 ? `
              <div class="infobanner error" style="margin:0">
                ${Utils.icon('warning_amber')} Ce dossier possède <strong>${factures} facture(s)</strong> — la suppression est bloquée.
              </div>` : ''}

            <!-- Members list -->
            <div class="bloc" style="padding:0">
              <div class="bloc-header">
                <div class="bloc-icon" style="background:var(--c-error-light)">
                  <span class="material-icons-outlined" style="color:var(--c-error)">group</span>
                </div>
                <span class="bloc-title">Membres (${membres.length})</span>
              </div>
              <table class="data-table">
                <thead><tr><th>Membre</th><th>Genre</th><th>Date naissance</th><th>Inscriptions</th><th>Autre famille</th></tr></thead>
                <tbody>
                  ${membres.map(m => `
                    <tr>
                      <td><div style="font-weight:600;color:var(--c-text-1)">${m.prenom} ${m.nom}</div></td>
                      <td>${Utils.chip(m.sexe==='F'?'F':'M', m.sexe==='F'?'purple':'blue')}</td>
                      <td style="font-size:12px;color:var(--c-text-3)">${Utils.formatDate(m.dob)}</td>
                      <td>${m.inscriptions > 0 ? Utils.chip(m.inscriptions+' inscr.','orange') : '<span style="color:var(--c-text-4);font-size:12px">—</span>'}</td>
                      <td>${m.autre_famille ? Utils.chip('Oui','green') : Utils.chip('Non','gray')}</td>
                    </tr>`).join('')}
                </tbody>
              </table>
            </div>

            <!-- Delete responsables checkbox -->
            <label style="display:flex;align-items:center;gap:10px;padding:12px 14px;
                          background:var(--c-bg);border-radius:var(--r-md);cursor:pointer;font-size:13px">
              <input type="checkbox" id="df-del-respo" checked style="accent-color:var(--c-error);width:16px;height:16px">
              <span style="color:var(--c-text-1);font-weight:500">Supprimer également les responsables du dossier</span>
            </label>
          </div>

          <!-- Footer -->
          <div style="display:flex;gap:8px;justify-content:flex-end;padding:14px 20px;
                      border-top:1px solid var(--c-border-light);background:var(--c-bg)">
            <button class="btn btn-ghost" onclick="document.getElementById('df-del-root').remove()">Annuler</button>
            <button class="btn btn-danger" onclick="DetailFamillePage._executeDelete(${factures})"
                    ${factures > 0 ? 'disabled style="opacity:.5;cursor:not-allowed"' : ''}>
              <span class="material-icons-outlined" style="font-size:16px">delete_forever</span>
              Supprimer définitivement
            </button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(root);
  },

  _executeDelete(factures) {
    if (factures > 0) { Utils.toast('Suppression impossible : des factures existent pour ce dossier', 'error'); return; }
    const f = DetailFamillePage._famille;
    const deleteRespo = document.getElementById('df-del-respo')?.checked;
    document.getElementById('df-del-root')?.remove();
    MockData.familles = MockData.familles.filter(x => x.id !== f.id);
    Utils.toast(`Dossier ${f.reference} supprimé${deleteRespo ? ' avec ses responsables' : ''}`, 'success');
    Router.go('/familles');
  },
};

/* ── Detail page CSS (injected once) ──────────────────────────── */
(function injectDetailCSS() {
  if (document.getElementById('detail-famille-style')) return;
  const s = document.createElement('style');
  s.id = 'detail-famille-style';
  s.textContent = `
    .input-readonly { background:var(--c-bg) !important; cursor:default; }
    .resp-badge {
      display:inline-flex; align-items:center; gap:4px;
      font-size:10px; font-weight:700; text-transform:uppercase;
      letter-spacing:.05em; padding:2px 8px; border-radius:99px;
    }
    .resp-badge.r1 { background:var(--c-primary-light); color:var(--c-primary); }
    .resp-badge.r2 { background:var(--c-purple-light);  color:var(--c-purple);  }
    .resp-header {
      display:flex; align-items:center; justify-content:space-between;
      padding:12px 18px; border-bottom:1px solid var(--c-border-light);
    }
    .resp-header-actions { display:flex; gap:8px; }
  `;
  document.head.appendChild(s);
})();
