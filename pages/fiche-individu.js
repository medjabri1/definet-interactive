/* ═══════════════════════════════════════════════════════════════
   FICHE INDIVIDU PAGE
   Tabs: Général · Coordonnées · Ressources · Organismes · Protocoles · Notes
   ═══════════════════════════════════════════════════════════════ */

var FicheIndividuPage = {

  _tab:     'general',
  _editing: false,   // état civil edit mode
  _individu: null,
  _famille:  null,

  render(outlet, params) {
    FicheIndividuPage._tab     = 'general';
    FicheIndividuPage._editing = false;

    // Resolve individu + famille from State (set by Nav.openIndividu)
    const individu = State.get('individu') || { id: 1, prenom: 'Marie', nom: 'DUPONT' };
    const famille  = State.get('famille')  || MockData.familles.find(f => f.id === 1);
    FicheIndividuPage._individu = individu;
    FicheIndividuPage._famille  = famille;

    Stepper.remove();

    outlet.innerHTML = `
      <div class="ind-page" id="ind-page">
        ${FicheIndividuPage._headerHTML()}
        ${FicheIndividuPage._tabsBarHTML()}
        <div id="ind-panel" class="page-body">
          ${FicheIndividuPage._renderPanel('general')}
        </div>
      </div>`;

    FicheIndividuPage._injectCSS();
  },

  // ─── Header ────────────────────────────────────────────────────
  _headerHTML() {
    const ind = FicheIndividuPage._individu;
    const fam = FicheIndividuPage._famille;
    const role    = ind.id === 1 ? 'R1' : 'R2';
    const prenom  = role === 'R1' ? (fam?.prenom_r1 || ind.prenom) : (fam?.prenom_r2 || ind.prenom);
    const nom     = fam?.nom || ind.nom;
    const initials= (prenom[0] + nom[0]).toUpperCase();
    const sexe    = role === 'R1' ? 'F' : 'M'; // demo default
    const age     = 43;
    const dob     = '15/03/1982';
    const numCaf  = fam?.num_caf || '—';
    const adresse = fam?.adresse || '—';
    const regime  = fam?.regime  || '—';
    const editMode = FicheIndividuPage._editing;

    return `
      <div class="ind-header">
        <div class="ind-header-top">
          <div class="ind-photo">
            ${initials}
            <div class="ind-photo-overlay">
              <span class="material-icons-outlined">photo_camera</span>
            </div>
          </div>
          <div class="ind-info">
            <div class="ind-name">
              ${prenom} ${nom}
              ${role === 'R1' ? '<span class="ind-birth-name">(née MARTIN)</span>' : ''}
            </div>
            <div class="ind-sub">
              <span class="ind-civi">${role === 'R1' ? 'Madame' : 'Monsieur'}</span>
              <span class="badge ${sexe === 'F' ? 'badge-f' : 'badge-m'}">${sexe === 'F' ? 'Femme' : 'Homme'}</span>
              <span class="badge badge-actif">
                <span class="material-icons-outlined">check_circle</span>
                ${sexe === 'F' ? 'Active' : 'Actif'}
              </span>
              <span class="ind-dob">
                <span class="material-icons-outlined">cake</span>
                ${dob} · ${age} ans
              </span>
              <span class="ind-caf">N° CAF : ${numCaf}</span>
            </div>
          </div>
          ${editMode
            ? `<div class="ind-edit-badge">
                 <span class="material-icons-outlined">edit</span>
                 Mode édition
               </div>`
            : ''}
          <div class="ind-actions">
            ${!editMode
              ? `<button class="h-btn" onclick="FicheIndividuPage._toggleEdit()">
                   <span class="material-icons-outlined">edit</span>Modifier
                 </button>`
              : ''}
            <div class="h-icon-btn" title="Imprimer" onclick="Utils.toast('Impression…','info')">
              <span class="material-icons-outlined">print</span>
            </div>
            <div class="h-icon-btn" title="Plus d'actions">
              <span class="material-icons-outlined">more_vert</span>
            </div>
          </div>
        </div>
        <div class="ind-tags">
          <span class="ind-tag">
            <span class="material-icons-outlined">family_restroom</span>
            Famille ${nom} — ${role}
          </span>
          <span class="ind-tag">
            <span class="material-icons-outlined">home</span>
            ${adresse}
          </span>
          <span class="ind-tag">
            <span class="material-icons-outlined">account_balance</span>
            ${regime}
          </span>
          <span class="ind-tag">
            <span class="material-icons-outlined">child_care</span>
            ${fam?.nbenfants || 0} enfant${fam?.nbenfants !== 1 ? 's' : ''}
          </span>
        </div>
      </div>`;
  },

  // ─── Tabs bar ──────────────────────────────────────────────────
  _tabsBarHTML() {
    const tabs = [
      { key: 'general',     icon: 'person',                  label: 'Général' },
      { key: 'coordonnees', icon: 'location_on',             label: 'Coordonnées' },
      { key: 'ressources',  icon: 'account_balance_wallet',  label: 'Ressources' },
      { key: 'organismes',  icon: 'business',                label: 'Organismes' },
      { key: 'protocoles',  icon: 'medical_services',        label: 'Protocoles' },
      { key: 'notes',       icon: 'notes',                   label: 'Notes', badge: 3 },
    ];
    const active = FicheIndividuPage._tab;
    return `
      <div class="page-tabs">
        ${tabs.map(t => `
          <div class="p-tab ${t.key === active ? 'active' : ''}"
               onclick="FicheIndividuPage._switchTab('${t.key}')">
            <span class="material-icons-outlined">${t.icon}</span>
            ${t.label}
            ${t.badge ? `<span class="tab-badge">${t.badge}</span>` : ''}
          </div>`).join('')}
      </div>`;
  },

  _switchTab(key) {
    FicheIndividuPage._tab     = key;
    FicheIndividuPage._editing = false;
    FicheIndividuPage._rerender();
  },

  // ─── Panel dispatcher ─────────────────────────────────────────
  _renderPanel(key) {
    switch (key) {
      case 'general':     return FicheIndividuPage._renderGeneral();
      case 'coordonnees': return FicheIndividuPage._renderCoordonnees();
      case 'ressources':  return FicheIndividuPage._renderRessources();
      case 'organismes':  return FicheIndividuPage._renderOrganismes();
      case 'protocoles':  return FicheIndividuPage._renderProtocoles();
      case 'notes':       return FicheIndividuPage._renderNotes();
      default:            return '';
    }
  },

  // ─── Tab: Général ─────────────────────────────────────────────
  _renderGeneral() {
    const fam = FicheIndividuPage._famille;
    const ind = FicheIndividuPage._individu;
    const role   = ind.id === 1 ? 'R1' : 'R2';
    const prenom = role === 'R1' ? fam?.prenom_r1 : fam?.prenom_r2;
    const enfants= MockData.enfants[fam?.id] || [];
    const inscriptions = (MockData.inscriptions[fam?.id] || []).filter(i => i.statut === 'active');

    if (FicheIndividuPage._editing) {
      return FicheIndividuPage._renderEtatCivilEdit(fam, role, prenom);
    }

    return `
      <div class="content-grid">

        <!-- État civil -->
        <div class="bloc">
          <div class="bloc-header">
            <div class="bloc-icon"><span class="material-icons-outlined">badge</span></div>
            <span class="bloc-title">État civil</span>
            <div class="bloc-action" onclick="FicheIndividuPage._toggleEdit()">
              <span class="material-icons-outlined">edit</span>Modifier
            </div>
          </div>
          <div class="field-grid">
            <div class="field">
              <div class="field-label">Civilité</div>
              <div class="field-value">${role === 'R1' ? 'Madame' : 'Monsieur'}</div>
            </div>
            <div class="field">
              <div class="field-label">Genre</div>
              <div class="field-value">${role === 'R1' ? 'Féminin' : 'Masculin'}</div>
            </div>
            <div class="field">
              <div class="field-label">Nom de famille</div>
              <div class="field-value">${fam?.nom || '—'}</div>
            </div>
            <div class="field">
              <div class="field-label">Nom de naissance</div>
              <div class="field-value">${role === 'R1' ? 'MARTIN' : '—'}</div>
            </div>
            <div class="field">
              <div class="field-label">Prénom</div>
              <div class="field-value">${prenom || '—'}</div>
            </div>
            <div class="field">
              <div class="field-label">Autres prénoms</div>
              <div class="field-value">${role === 'R1' ? 'Anne, Sophie' : '<span class="field-value empty">—</span>'}</div>
            </div>
            <div class="field">
              <div class="field-label">Date de naissance</div>
              <div class="field-value">
                ${role === 'R1' ? '15/03/1982' : '22/07/1979'}
                <span style="color:var(--c-text-4);font-size:11px">
                  (${role === 'R1' ? 43 : 46} ans)
                </span>
              </div>
            </div>
            <div class="field">
              <div class="field-label">Lieu de naissance</div>
              <div class="field-value">${role === 'R1' ? 'Lyon (69)' : 'Paris (75)'}</div>
            </div>
            <div class="field">
              <div class="field-label">N° Allocataire CAF</div>
              <div class="field-value mono">${fam?.num_caf || '—'}</div>
            </div>
            <div class="field">
              <div class="field-label">Régime CAF</div>
              <div class="field-value">
                ${Utils.chip(fam?.regime || 'Régime général', 'blue')}
              </div>
            </div>
          </div>
        </div>

        <!-- Right column -->
        <div style="display:flex;flex-direction:column;gap:16px">

          <!-- Rôles familiaux -->
          <div class="bloc">
            <div class="bloc-header">
              <div class="bloc-icon"><span class="material-icons-outlined">family_restroom</span></div>
              <span class="bloc-title">Rôles familiaux</span>
            </div>
            <div class="kv-row">
              <span class="kv-key"><span class="material-icons-outlined">group</span>Famille</span>
              <span class="kv-val">${Utils.chip('Famille ' + (fam?.nom || '—'), 'blue')}</span>
            </div>
            <div class="kv-row">
              <span class="kv-key"><span class="material-icons-outlined">star</span>Rôle</span>
              <span class="kv-val">${Utils.chip('Responsable ' + role + ' (' + role + ')', 'blue')}</span>
            </div>
            <div class="kv-row">
              <span class="kv-key"><span class="material-icons-outlined">child_care</span>Enfants</span>
              <span class="kv-val">
                ${enfants.length
                  ? enfants.map(e => Utils.chip(`${e.prenom} · ${e.age} ans`, 'orange')).join('')
                  : '<span style="font-size:12px;color:var(--c-text-4)">Aucun enfant</span>'}
              </span>
            </div>
          </div>

          <!-- Inscriptions actives -->
          <div class="bloc">
            <div class="bloc-header">
              <div class="bloc-icon success"><span class="material-icons-outlined">event_available</span></div>
              <span class="bloc-title">Inscriptions actives</span>
              <div class="bloc-action" onclick="FicheIndividuPage._switchTab('notes')">
                <span class="material-icons-outlined">chevron_right</span>Voir tout
              </div>
            </div>
            ${inscriptions.length
              ? inscriptions.map(i => `
                  <div class="kv-row">
                    <span class="kv-key">
                      <span class="material-icons-outlined">child_care</span>${i.enfant}
                    </span>
                    <span class="kv-val">${Utils.chip(i.prestation, 'green')}</span>
                  </div>`).join('')
              : `<div style="padding:14px 16px;font-size:12px;color:var(--c-text-4)">
                   Aucune inscription active
                 </div>`}
          </div>

        </div>
      </div>`;
  },

  // ─── État civil edit form ──────────────────────────────────────
  _renderEtatCivilEdit(fam, role, prenom) {
    const enfants = MockData.enfants[fam?.id] || [];
    const inscriptions = (MockData.inscriptions[fam?.id] || []).filter(i => i.statut === 'active');
    return `
      <div class="content-grid">

        <!-- Edit form -->
        <div class="bloc" style="border-color:var(--c-primary);box-shadow:0 0 0 3px rgba(13,91,190,.10)">
          <div class="bloc-header" style="background:var(--c-primary-light)">
            <div class="bloc-icon"><span class="material-icons-outlined">edit</span></div>
            <span class="bloc-title" style="color:var(--c-primary)">État civil — Modification en cours</span>
          </div>
          <div class="form-grid fg-3">
            <div class="form-field">
              <label>Civilité *</label>
              <select class="input">
                <option ${role === 'R1' ? 'selected' : ''}>Madame</option>
                <option ${role === 'R2' ? 'selected' : ''}>Monsieur</option>
              </select>
            </div>
            <div class="form-field">
              <label>Genre *</label>
              <select class="input">
                <option ${role === 'R1' ? 'selected' : ''}>Féminin</option>
                <option ${role === 'R2' ? 'selected' : ''}>Masculin</option>
              </select>
            </div>
            <div class="form-field">
              <label>Régime CAF</label>
              <select class="input">
                <option selected>${fam?.regime || 'Régime général'}</option>
                <option>MSA</option>
                <option>RSA</option>
                <option>Autre</option>
              </select>
            </div>
            <div class="form-field">
              <label>Nom de famille *</label>
              <input class="input" id="fi-nom" type="text" value="${fam?.nom || ''}">
            </div>
            <div class="form-field">
              <label>Nom de naissance</label>
              <input class="input" type="text" value="${role === 'R1' ? 'MARTIN' : ''}">
            </div>
            <div class="form-field">
              <label>Prénom *</label>
              <input class="input" id="fi-prenom" type="text" value="${prenom || ''}">
            </div>
            <div class="form-field">
              <label>Autres prénoms</label>
              <input class="input" type="text" value="${role === 'R1' ? 'Anne, Sophie' : ''}">
            </div>
            <div class="form-field">
              <label>Date de naissance *</label>
              <input class="input" type="date" value="${role === 'R1' ? '1982-03-15' : '1979-07-22'}">
            </div>
            <div class="form-field">
              <label>Lieu de naissance</label>
              <input class="input" type="text" value="${role === 'R1' ? 'Lyon' : 'Paris'}">
            </div>
            <div class="form-field">
              <label>N° Allocataire CAF</label>
              <input class="input" type="text" value="${fam?.num_caf || ''}" style="font-family:monospace">
            </div>
            <div class="form-field">
              <label>Code PIN</label>
              <input class="input" type="password" value="12345">
            </div>
            <div class="form-field" style="align-items:flex-end">
              <label>&nbsp;</label>
              <div style="display:flex;align-items:center;gap:6px;height:36px">
                <input type="checkbox" id="fi-actif" checked
                       style="width:16px;height:16px;accent-color:var(--c-primary)">
                <label for="fi-actif"
                       style="text-transform:none;font-size:var(--fs-sm);font-weight:500;color:var(--c-text-1)">
                  Individu actif
                </label>
              </div>
            </div>
          </div>
          <div class="form-actions">
            <span style="font-size:11px;color:var(--c-text-4)">* Champs obligatoires</span>
            <button class="btn btn-ghost" onclick="FicheIndividuPage._cancelEdit()">Annuler</button>
            <button class="btn btn-primary" onclick="FicheIndividuPage._saveEtatCivil()">
              <span class="material-icons-outlined">save</span>Enregistrer
            </button>
          </div>
        </div>

        <!-- Right column (dimmed) -->
        <div style="display:flex;flex-direction:column;gap:16px;opacity:.5;pointer-events:none">
          <div class="bloc">
            <div class="bloc-header">
              <div class="bloc-icon"><span class="material-icons-outlined">family_restroom</span></div>
              <span class="bloc-title">Rôles familiaux</span>
            </div>
            <div class="kv-row">
              <span class="kv-key"><span class="material-icons-outlined">group</span>Famille</span>
              <span class="kv-val">${Utils.chip('Famille ' + (fam?.nom || '—'), 'blue')}</span>
            </div>
            <div class="kv-row">
              <span class="kv-key"><span class="material-icons-outlined">star</span>Rôle</span>
              <span class="kv-val">${Utils.chip('Responsable ' + role + ' (' + role + ')', 'blue')}</span>
            </div>
          </div>
          <div class="bloc">
            <div class="bloc-header">
              <div class="bloc-icon success"><span class="material-icons-outlined">event_available</span></div>
              <span class="bloc-title">Inscriptions actives</span>
            </div>
            ${inscriptions.slice(0, 2).map(i => `
              <div class="kv-row">
                <span class="kv-key"><span class="material-icons-outlined">child_care</span>${i.enfant}</span>
                <span class="kv-val">${Utils.chip(i.prestation, 'green')}</span>
              </div>`).join('')}
          </div>
        </div>

      </div>`;
  },

  _toggleEdit() {
    FicheIndividuPage._editing = true;
    FicheIndividuPage._tab = 'general';
    FicheIndividuPage._rerender();
  },

  _cancelEdit() {
    FicheIndividuPage._editing = false;
    FicheIndividuPage._rerender();
  },

  _saveEtatCivil() {
    Utils.toast('État civil enregistré', 'success');
    FicheIndividuPage._editing = false;
    FicheIndividuPage._rerender();
  },

  _rerender() {
    const outlet = document.getElementById('router-outlet');
    if (!outlet) return;
    // Rebuild without resetting state (use _paint instead of render)
    outlet.innerHTML = `
      <div class="ind-page" id="ind-page">
        ${FicheIndividuPage._headerHTML()}
        ${FicheIndividuPage._tabsBarHTML()}
        <div id="ind-panel" class="page-body">
          ${FicheIndividuPage._renderPanel(FicheIndividuPage._tab)}
        </div>
      </div>`;
  },

  // ─── Tab: Coordonnées ─────────────────────────────────────────
  _renderCoordonnees() {
    const fam = FicheIndividuPage._famille;
    const contacts = MockData.contacts[fam?.id] || [];
    const adresseParts = (fam?.adresse || '').split(', ');
    const rue = adresseParts[0] || '—';
    const villeInfo = adresseParts[1] || '';
    const cp   = villeInfo.split(' ')[0] || '—';
    const ville= villeInfo.split(' ').slice(1).join(' ') || '—';

    return `
      <div class="content-grid">

        <!-- Adresse -->
        <div class="bloc">
          <div class="bloc-header">
            <div class="bloc-icon"><span class="material-icons-outlined">home</span></div>
            <span class="bloc-title">Adresse de résidence</span>
            <div class="bloc-action" onclick="Utils.toast('Modification adresse…','info')">
              <span class="material-icons-outlined">edit</span>Modifier
            </div>
          </div>
          <div class="field-grid">
            <div class="field full">
              <div class="field-label">Adresse</div>
              <div class="field-value">${rue}</div>
            </div>
            <div class="field">
              <div class="field-label">Code postal</div>
              <div class="field-value">${cp}</div>
            </div>
            <div class="field">
              <div class="field-label">Ville</div>
              <div class="field-value">${ville}</div>
            </div>
            <div class="field">
              <div class="field-label">Département</div>
              <div class="field-value">${ville} (${cp.substring(0,2)})</div>
            </div>
            <div class="field">
              <div class="field-label">Pays</div>
              <div class="field-value">France</div>
            </div>
          </div>
        </div>

        <!-- Coordonnées de contact -->
        <div class="bloc">
          <div class="bloc-header">
            <div class="bloc-icon"><span class="material-icons-outlined">phone</span></div>
            <span class="bloc-title">Coordonnées de contact</span>
            <div class="bloc-action" onclick="Utils.toast('Modification contact…','info')">
              <span class="material-icons-outlined">edit</span>Modifier
            </div>
          </div>
          <div class="kv-row">
            <span class="kv-key"><span class="material-icons-outlined">phone</span>Téléphone</span>
            <span class="kv-val link">01 42 56 78 90</span>
          </div>
          <div class="kv-row">
            <span class="kv-key"><span class="material-icons-outlined">smartphone</span>Mobile</span>
            <span class="kv-val link">06 12 34 56 78</span>
          </div>
          <div class="kv-row">
            <span class="kv-key"><span class="material-icons-outlined">email</span>E-mail</span>
            <span class="kv-val link">${(fam?.prenom_r1 || 'marie').toLowerCase()}.${(fam?.nom || 'dupont').toLowerCase()}@gmail.com</span>
          </div>
          <div class="kv-row">
            <span class="kv-key"><span class="material-icons-outlined">lock</span>Code PIN</span>
            <span class="kv-val mono">•••••</span>
          </div>
        </div>

        <!-- Contacts tiers — full width -->
        <div class="bloc col-full">
          <div class="bloc-header">
            <div class="bloc-icon warn"><span class="material-icons-outlined">emergency</span></div>
            <span class="bloc-title">Contacts &amp; tiers autorisés</span>
            <span style="margin-left:auto;font-size:11px;color:var(--c-text-4)">${contacts.length} contact${contacts.length !== 1 ? 's' : ''}</span>
            <button class="btn btn-ghost btn-sm" style="margin-left:10px"
                    onclick="Utils.toast('Ajout contact…','info')">
              <span class="material-icons-outlined">add</span>Ajouter
            </button>
          </div>
          <table class="data-table">
            <thead>
              <tr>
                <th></th>
                <th>Nom / Prénom</th>
                <th>Lien de parenté</th>
                <th>Téléphone</th>
                <th>Autorisé à prendre en charge</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${contacts.map(c => {
                const ini = (c.prenom[0] + c.nom[0]).toUpperCase();
                const sexeCls = c.sexe === 'F' ? 'f' : 'm';
                const chipColor = c.sexe === 'F' ? 'purple' : 'blue';
                return `
                  <tr>
                    <td>
                      <div class="mini-avatar ${sexeCls}">${ini}</div>
                    </td>
                    <td><div class="cell-name">${c.prenom} ${c.nom}</div></td>
                    <td>${Utils.chip(c.qualite, chipColor)}</td>
                    <td>${c.telephone}</td>
                    <td>
                      <span class="material-icons-outlined"
                            style="font-size:18px;color:${c.autorisee ? 'var(--c-success)' : 'var(--c-text-4)'}">
                        ${c.autorisee ? 'check_circle' : 'radio_button_unchecked'}
                      </span>
                    </td>
                    <td>
                      <div style="display:flex;gap:4px">
                        <button class="icon-btn" onclick="Utils.toast('Modifier contact','info')">
                          <span class="material-icons-outlined">edit</span>
                        </button>
                        <button class="icon-btn danger" onclick="Utils.toast('Supprimer contact','warning')">
                          <span class="material-icons-outlined">delete_outline</span>
                        </button>
                      </div>
                    </td>
                  </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>

      </div>`;
  },

  // ─── Tab: Ressources ──────────────────────────────────────────
  _renderRessources() {
    const fam = FicheIndividuPage._famille;
    const res = MockData.ressources[fam?.id]?.[0];

    const rows = [
      { source: 'Salaires',              type: 'Emploi',     annuel: res?.revenus_r1 || 24000,  chip: 'blue'   },
      { source: 'Allocations CAF',       type: 'Prestation', annuel: res?.annexe_r1  || 3200,   chip: 'orange' },
      { source: 'Aide au logement (APL)',type: 'Prestation', annuel: 1800,                       chip: 'orange' },
    ];
    const total = rows.reduce((s, r) => s + r.annuel, 0);

    return `
      <div class="content-grid">

        <!-- Ressources full-width -->
        <div class="bloc col-full">
          <div class="bloc-header">
            <div class="bloc-icon success"><span class="material-icons-outlined">account_balance_wallet</span></div>
            <span class="bloc-title">Détail des ressources</span>
            <span style="font-size:11px;color:var(--c-text-4);margin-left:8px">Année de référence : 2024</span>
            <button class="btn btn-ghost btn-sm" style="margin-left:auto"
                    onclick="Utils.toast('Ajout ressource…','info')">
              <span class="material-icons-outlined">add</span>Ajouter
            </button>
          </div>
          <table class="data-table">
            <thead>
              <tr>
                <th>Source de revenus</th>
                <th>Type</th>
                <th style="text-align:right">Montant annuel (€)</th>
                <th style="text-align:right">Montant mensuel (€)</th>
                <th>Mise à jour</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${rows.map(r => `
                <tr>
                  <td style="font-weight:600;color:var(--c-text-1)">${r.source}</td>
                  <td>${Utils.chip(r.type, r.chip)}</td>
                  <td style="text-align:right;font-weight:600;font-family:monospace;font-size:13px;color:var(--c-success)">
                    ${Utils.formatEuro(r.annuel)}
                  </td>
                  <td style="text-align:right;font-weight:600;font-family:monospace;font-size:13px;color:var(--c-success)">
                    ${Utils.formatEuro(r.annuel / 12)}
                  </td>
                  <td style="font-size:11px;color:var(--c-text-4)">15/01/2025</td>
                  <td>
                    <div style="display:flex;gap:4px">
                      <button class="icon-btn"><span class="material-icons-outlined">edit</span></button>
                      <button class="icon-btn danger"><span class="material-icons-outlined">delete_outline</span></button>
                    </div>
                  </td>
                </tr>`).join('')}
              <tr class="total-row">
                <td colspan="2" style="font-weight:700">Total</td>
                <td style="text-align:right;font-weight:700;font-family:monospace;font-size:13px">
                  ${Utils.formatEuro(total)}
                </td>
                <td style="text-align:right;font-weight:700;font-family:monospace;font-size:13px">
                  ${Utils.formatEuro(total / 12)}
                </td>
                <td colspan="2"></td>
              </tr>
            </tbody>
          </table>
        </div>

        ${FicheIndividuPage._renderOrganismesBloc()}
        ${FicheIndividuPage._renderProtocolesBloc()}

      </div>`;
  },

  // ─── Tab: Organismes ──────────────────────────────────────────
  _renderOrganismes() {
    return `<div class="content-grid">${FicheIndividuPage._renderOrganismesBloc()}</div>`;
  },

  _renderOrganismesBloc() {
    return `
      <div class="bloc">
        <div class="bloc-header">
          <div class="bloc-icon"><span class="material-icons-outlined">business</span></div>
          <span class="bloc-title">Organismes affiliés</span>
          <button class="btn btn-ghost btn-sm" style="margin-left:auto"
                  onclick="Utils.toast('Ajout organisme…','info')">
            <span class="material-icons-outlined">add</span>Ajouter
          </button>
        </div>
        <div class="organisme-item">
          <div class="org-logo">CAF</div>
          <div class="org-info">
            <div class="org-name">CAF de Paris</div>
            <div class="org-meta">Caisse d'Allocations Familiales · Paris (75)</div>
          </div>
          <div class="org-num">2 82 03 75 XXX XXX 92</div>
          <button class="icon-btn"><span class="material-icons-outlined">edit</span></button>
        </div>
        <div class="organisme-item">
          <div class="org-logo cpam">CPAM</div>
          <div class="org-info">
            <div class="org-name">CPAM de Paris</div>
            <div class="org-meta">Assurance Maladie · Régime général</div>
          </div>
          <div class="org-num">2 82 03 75 002 012 89</div>
          <button class="icon-btn"><span class="material-icons-outlined">edit</span></button>
        </div>
        <div class="organisme-item">
          <div class="org-logo mut">MUT</div>
          <div class="org-info">
            <div class="org-name">Mutuelle Familiale</div>
            <div class="org-meta">Mutuelle complémentaire · Contrat collectif</div>
          </div>
          <div class="org-num">MUT-2024-00892</div>
          <button class="icon-btn"><span class="material-icons-outlined">edit</span></button>
        </div>
      </div>`;
  },

  // ─── Tab: Protocoles ──────────────────────────────────────────
  _renderProtocoles() {
    return `<div class="content-grid">${FicheIndividuPage._renderProtocolesBloc()}</div>`;
  },

  _renderProtocolesBloc() {
    return `
      <div class="bloc">
        <div class="bloc-header">
          <div class="bloc-icon warn"><span class="material-icons-outlined">medical_services</span></div>
          <span class="bloc-title">Protocoles de soins</span>
          <button class="btn btn-ghost btn-sm" style="margin-left:auto"
                  onclick="Utils.toast('Ajout protocole…','info')">
            <span class="material-icons-outlined">add</span>Ajouter
          </button>
        </div>
        <div class="proto-item">
          <span class="material-icons-outlined" style="color:var(--c-text-4);font-size:20px">description</span>
          <div style="flex:1">
            <div style="font-size:var(--fs-sm);font-weight:600;color:var(--c-text-1)">Protocole allergie arachides</div>
            <div style="font-size:11px;color:var(--c-text-4)">Valide jusqu'au 30/06/2026 · Dr Lefebvre</div>
          </div>
          <span class="proto-badge actif">Actif</span>
          <button class="icon-btn" onclick="Utils.toast('Téléchargement…','info')">
            <span class="material-icons-outlined">download</span>
          </button>
        </div>
        <div class="proto-item">
          <span class="material-icons-outlined" style="color:var(--c-text-4);font-size:20px">description</span>
          <div style="flex:1">
            <div style="font-size:var(--fs-sm);font-weight:600;color:var(--c-text-1)">Ordonnance asthme</div>
            <div style="font-size:11px;color:var(--c-text-4)">Expiré le 31/12/2024 · Dr Martin</div>
          </div>
          <span class="proto-badge expire">Expiré</span>
          <button class="icon-btn" onclick="Utils.toast('Téléchargement…','info')">
            <span class="material-icons-outlined">download</span>
          </button>
        </div>
      </div>`;
  },

  // ─── Tab: Notes ───────────────────────────────────────────────
  _renderNotes() {
    const notes = [
      { auteur: 'Sophie BERNARD', initiales: 'SB', date: '14/03/2026', cat: 'Administratif', catColor: 'blue',
        texte: 'Mise à jour des ressources pour le renouvellement du QF. Documents transmis par email.' },
      { auteur: 'Sophie BERNARD', initiales: 'SB', date: '20/01/2026', cat: 'Contact', catColor: 'green',
        texte: 'Appel téléphonique concernant l\'inscription de Lucas au périscolaire. RDV fixé le 25/01.' },
      { auteur: 'Marc LEFEVRE',   initiales: 'ML', date: '05/12/2025', cat: 'Alerte', catColor: 'orange',
        texte: 'Relance envoyée pour les documents manquants (justificatif de domicile, attestation CAF).' },
    ];

    const catColors = { 'Administratif': 'blue', 'Contact': 'green', 'Alerte': 'orange', 'Social': 'purple' };

    return `
      <div style="display:flex;flex-direction:column;gap:16px">

        <!-- Add note form -->
        <div class="bloc">
          <div class="bloc-header">
            <div class="bloc-icon"><span class="material-icons-outlined">add_comment</span></div>
            <span class="bloc-title">Ajouter une note</span>
          </div>
          <div style="padding:14px 18px;display:flex;flex-direction:column;gap:10px">
            <div style="display:flex;gap:10px">
              <div class="form-field" style="width:180px">
                <label>Catégorie</label>
                <select class="input" id="note-cat">
                  <option>Administratif</option>
                  <option>Contact</option>
                  <option>Alerte</option>
                  <option>Social</option>
                </select>
              </div>
            </div>
            <div class="form-field">
              <label>Note</label>
              <textarea class="input" id="note-text" rows="3"
                        style="height:72px;resize:none"
                        placeholder="Saisir une note…"></textarea>
            </div>
            <div style="display:flex;justify-content:flex-end">
              <button class="btn btn-primary" onclick="FicheIndividuPage._addNote()">
                <span class="material-icons-outlined">send</span>Enregistrer
              </button>
            </div>
          </div>
        </div>

        <!-- Note history -->
        <div class="bloc">
          <div class="bloc-header">
            <div class="bloc-icon purple"><span class="material-icons-outlined">history</span></div>
            <span class="bloc-title">Historique des notes</span>
            <span class="bloc-count">${notes.length}</span>
          </div>
          ${notes.map(n => `
            <div class="note-item">
              <div class="note-meta">
                <div class="note-author">
                  <div class="note-av">${n.initiales}</div>
                  <span class="note-author-name">${n.auteur}</span>
                </div>
                <span class="note-date">${n.date}</span>
              </div>
              <div>
                ${Utils.chip(n.cat, n.catColor)}
              </div>
              <div class="note-text" style="margin-top:6px">${n.texte}</div>
            </div>`).join('')}
        </div>

      </div>`;
  },

  _addNote() {
    const text = document.getElementById('note-text')?.value?.trim();
    if (!text) { Utils.toast('Saisir une note avant d\'enregistrer', 'warning'); return; }
    document.getElementById('note-text').value = '';
    Utils.toast('Note enregistrée', 'success');
  },

  // ─── CSS (injected once) ──────────────────────────────────────
  _injectCSS() {
    if (document.getElementById('fiche-individu-style')) return;
    const style = document.createElement('style');
    style.id = 'fiche-individu-style';
    style.textContent = `
      .ind-page { display: flex; flex-direction: column; }

      .ind-header { background: var(--c-primary); padding: 24px 28px 0; flex-shrink: 0; }
      .ind-header-top { display: flex; align-items: flex-start; gap: 20px; padding-bottom: 20px; }
      .ind-photo {
        width: 72px; height: 72px; border-radius: var(--r-full);
        background: rgba(255,255,255,.22); border: 2.5px solid rgba(255,255,255,.4);
        display: flex; align-items: center; justify-content: center;
        color: white; font-size: 24px; font-weight: 700; flex-shrink: 0;
        cursor: pointer; position: relative; overflow: hidden;
      }
      .ind-photo-overlay {
        position: absolute; inset: 0; background: rgba(0,0,0,.4);
        display: flex; align-items: center; justify-content: center;
        opacity: 0; transition: opacity .15s;
      }
      .ind-photo:hover .ind-photo-overlay { opacity: 1; }
      .ind-photo-overlay .material-icons-outlined { font-size: 20px; color: white; }

      .ind-info { flex: 1; min-width: 0; }
      .ind-name {
        font-size: var(--fs-2xl); font-weight: 700; color: white;
        display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
      }
      .ind-birth-name { font-size: var(--fs-md); color: rgba(255,255,255,.65); font-weight: 400; font-style: italic; }
      .ind-sub { display: flex; align-items: center; gap: 8px; margin-top: 6px; flex-wrap: wrap; }
      .ind-civi { font-size: var(--fs-sm); color: rgba(255,255,255,.75); }
      .ind-dob { font-size: var(--fs-sm); color: rgba(255,255,255,.7); display: flex; align-items: center; gap: 4px; }
      .ind-dob .material-icons-outlined { font-size: 13px; }
      .ind-caf {
        font-size: var(--fs-sm); color: rgba(255,255,255,.65); font-family: monospace;
        background: rgba(0,0,0,.2); padding: 2px 9px; border-radius: var(--r-sm);
      }

      .badge-f    { background: rgba(236,215,255,.22); color: #E9D5FF; padding: 3px 10px; border-radius: var(--r-full); font-size: 11px; font-weight: 600; display: inline-flex; align-items: center; gap: 3px; }
      .badge-m    { background: rgba(186,230,255,.20); color: #BAE6FD; padding: 3px 10px; border-radius: var(--r-full); font-size: 11px; font-weight: 600; display: inline-flex; align-items: center; gap: 3px; }
      .badge-actif { background: rgba(26,158,92,.28); color: #A7F3D0; padding: 3px 10px; border-radius: var(--r-full); font-size: 11px; font-weight: 600; display: inline-flex; align-items: center; gap: 3px; }
      .badge-actif .material-icons-outlined { font-size: 11px; }

      .ind-edit-badge {
        display: flex; align-items: center; gap: 6px; padding: 6px 14px;
        background: rgba(255,255,255,.15); border-radius: var(--r-md); margin-right: 8px;
        font-size: 12px; color: rgba(255,255,255,.9); font-weight: 500;
      }
      .ind-edit-badge .material-icons-outlined { font-size: 15px; color: rgba(255,255,255,.8); }

      .ind-actions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }

      .h-btn {
        display: flex; align-items: center; gap: 6px; padding: 8px 14px;
        border: 1.5px solid rgba(255,255,255,.35); border-radius: var(--r-md);
        color: white; font-size: var(--fs-sm); font-weight: 500; cursor: pointer;
        background: rgba(255,255,255,.12); font-family: var(--font);
      }
      .h-btn:hover { background: rgba(255,255,255,.22); }
      .h-btn .material-icons-outlined { font-size: 16px; }
      .h-icon-btn {
        width: 36px; height: 36px; border-radius: var(--r-md); display: flex;
        align-items: center; justify-content: center;
        border: 1.5px solid rgba(255,255,255,.3); background: rgba(255,255,255,.12);
        cursor: pointer; color: white;
      }
      .h-icon-btn:hover { background: rgba(255,255,255,.22); }
      .h-icon-btn .material-icons-outlined { font-size: 18px; }

      .ind-tags { display: flex; align-items: center; gap: 6px; padding-bottom: 12px; flex-wrap: wrap; }
      .ind-tag {
        display: flex; align-items: center; gap: 4px; padding: 3px 10px 3px 7px;
        background: rgba(255,255,255,.14); border-radius: var(--r-full);
        font-size: 11px; color: rgba(255,255,255,.8); cursor: pointer;
      }
      .ind-tag:hover { background: rgba(255,255,255,.22); }
      .ind-tag .material-icons-outlined { font-size: 12px; color: rgba(255,255,255,.55); }

      .page-tabs {
        background: var(--c-primary-dark); display: flex; align-items: center;
        padding: 0 8px; flex-shrink: 0; overflow-x: auto;
      }
      .p-tab {
        display: flex; align-items: center; gap: 5px; padding: 11px 16px;
        color: rgba(255,255,255,.6); font-size: var(--fs-sm); font-weight: 500;
        cursor: pointer; border-bottom: 2.5px solid transparent;
        transition: all .15s; white-space: nowrap;
      }
      .p-tab:hover { color: rgba(255,255,255,.9); }
      .p-tab.active { color: white; border-bottom-color: white; }
      .p-tab .material-icons-outlined { font-size: 15px; }
      .tab-badge {
        font-size: 10px; font-weight: 700; padding: 1px 6px;
        border-radius: var(--r-full); background: rgba(255,255,255,.20); color: white;
      }

      .field-grid { display: grid; grid-template-columns: 1fr 1fr; }
      .field { padding: 10px 16px; border-bottom: 1px solid var(--c-border-light); }
      .field:nth-child(odd) { border-right: 1px solid var(--c-border-light); }
      .field.full { grid-column: 1/-1; border-right: none; }
      .field-label { font-size: 10px; font-weight: 600; color: var(--c-text-4); text-transform: uppercase; letter-spacing: .05em; margin-bottom: 3px; }
      .field-value { font-size: var(--fs-sm); font-weight: 500; color: var(--c-text-1); }
      .field-value.empty { color: var(--c-text-4); font-weight: 400; font-style: italic; }
      .field-value.mono  { font-family: monospace; font-size: 13px; }

      .content-grid   { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
      .col-full       { grid-column: 1 / -1; }

      .mini-avatar    { width: 30px; height: 30px; border-radius: var(--r-full); display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; }
      .mini-avatar.m  { background: var(--c-primary-light); color: var(--c-primary); }
      .mini-avatar.f  { background: var(--c-purple-light); color: var(--c-purple); }
      .cell-name      { font-weight: 600; color: var(--c-text-1); }

      .total-row td { background: var(--c-primary-light); font-weight: 700; color: var(--c-primary); border-top: 2px solid var(--c-primary-mid) !important; }

      .organisme-item { display: flex; align-items: center; gap: 12px; padding: 11px 16px; border-bottom: 1px solid var(--c-border-light); }
      .organisme-item:last-child { border-bottom: none; }
      .org-logo { width: 38px; height: 38px; border-radius: var(--r-md); background: var(--c-primary-light); display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 800; color: var(--c-primary); flex-shrink: 0; }
      .org-logo.cpam { background: var(--c-info-light); color: var(--c-info); }
      .org-logo.mut  { background: var(--c-success-light); color: var(--c-success); }
      .org-info { flex: 1; }
      .org-name { font-size: var(--fs-sm); font-weight: 600; color: var(--c-text-1); }
      .org-meta { font-size: 11px; color: var(--c-text-4); margin-top: 1px; }
      .org-num  { font-family: monospace; font-size: var(--fs-sm); color: var(--c-text-3); }

      .proto-item { display: flex; align-items: center; gap: 12px; padding: 11px 16px; border-bottom: 1px solid var(--c-border-light); }
      .proto-item:last-child { border-bottom: none; }
      .proto-badge { padding: 3px 10px; border-radius: var(--r-full); font-size: 11px; font-weight: 600; }
      .proto-badge.actif  { background: var(--c-success-light); color: var(--c-success); }
      .proto-badge.expire { background: var(--c-error-light); color: var(--c-error); }

      .note-item { padding: 14px 18px; border-bottom: 1px solid var(--c-border-light); }
      .note-item:last-child { border-bottom: none; }
      .note-meta { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; }
      .note-author { display: flex; align-items: center; gap: 6px; }
      .note-av { width: 24px; height: 24px; border-radius: var(--r-full); background: var(--c-primary); color: white; font-size: 10px; font-weight: 700; display: flex; align-items: center; justify-content: center; }
      .note-author-name { font-size: var(--fs-sm); font-weight: 600; color: var(--c-text-1); }
      .note-date { font-size: 11px; color: var(--c-text-4); margin-left: auto; }
      .note-text { font-size: var(--fs-sm); color: var(--c-text-2); line-height: 1.55; }

      .fg-3 { grid-template-columns: 1fr 1fr 1fr !important; }
    `;
    document.head.appendChild(style);
  },
};
