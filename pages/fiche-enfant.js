/* ═══════════════════════════════════════════════════════════════
   FICHE ENFANT PAGE
   ═══════════════════════════════════════════════════════════════ */

(function injectFicheEnfantCSS() {
  if (document.getElementById('fe-style')) return;
  const s = document.createElement('style');
  s.id = 'fe-style';
  s.textContent = `

.fe-page { display:flex; flex-direction:column; height:100%; overflow:hidden; }

/* ── HERO (matches synthèse famille exactly) ─────────────────── */
.fe-hero {
  background: linear-gradient(135deg, var(--c-primary-dark), var(--c-primary));
  padding: 20px 24px 0; flex-shrink: 0;
}
.fe-hero-top {
  display: flex; align-items: center; gap: 16px;
}
.fe-hero-info { flex: 1; }
.fe-hero-name { font-size: 22px; font-weight: 800; color: white; }
.fe-hero-sub {
  font-size: 13px; color: rgba(255,255,255,.75);
  margin-top: 4px; display: flex; gap: 16px; flex-wrap: wrap; align-items: center;
}
.fe-hero-sub .material-icons-outlined { font-size: 14px; vertical-align: middle; }
.fe-hero-right { display: flex; flex-direction: column; align-items: flex-end; gap: 8px; }
.fe-hero-btns  { display: flex; gap: 6px; }

/* Pills anchored at bottom of hero */
.fe-hero-pills { display: flex; align-items: center; gap: 6px; padding: 14px 0 0; }
.fe-pill {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 5px 12px; border-radius: 8px 8px 0 0;
  font-size: 11px; font-weight: 600;
}
.fe-pill .material-icons-outlined { font-size: 13px; }
.fe-pill-ok   { background: rgba(52,211,153,.22); color: #6EE7B7; }
.fe-pill-warn { background: rgba(251,191,36,.22);  color: #FCD34D; }
.fe-pill-muted{ background: rgba(255,255,255,.1);  color: rgba(255,255,255,.65); }

/* ── STATS STRIP (same icon size/radius as synthèse) ─────────── */
.fe-stats {
  display: flex; background: var(--c-surface);
  border-bottom: 1px solid var(--c-border); flex-shrink: 0;
}
.fe-stat {
  display: flex; align-items: center; gap: 11px;
  padding: 12px 20px; flex: 1;
  border-right: 1px solid var(--c-border-light);
}
.fe-stat:last-child { border-right: none; }
.fe-stat-icon {
  width: 32px; height: 32px; border-radius: var(--r-md);
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.fe-stat-icon .material-icons-outlined { font-size: 16px; }
.fe-si-blue   { background: var(--c-primary-light);  color: var(--c-primary); }
.fe-si-pink   { background: var(--c-purple-light);   color: var(--c-purple); }
.fe-si-amber  { background: var(--c-warning-light);  color: var(--c-warning); }
.fe-si-purple { background: var(--c-purple-light);   color: var(--c-purple); }
.fe-si-green  { background: var(--c-success-light);  color: var(--c-success); }
.fe-si-red    { background: var(--c-error-light);    color: var(--c-error); }
.fe-stat-label { font-size: 10px; font-weight: 700; color: var(--c-text-4); text-transform: uppercase; letter-spacing: .05em; }
.fe-stat-value { font-size: 13px; font-weight: 600; color: var(--c-text-1); }

/* ── SCROLLABLE BODY ─────────────────────────────────────────── */
.fe-body { flex: 1; overflow-y: auto; padding: 16px; background: var(--c-bg); }
.fe-body::-webkit-scrollbar { width: 4px; }
.fe-body::-webkit-scrollbar-thumb { background: var(--c-border); border-radius: 4px; }

/* ── GRID ROWS (2-col, mirrors Angular grid-row) ─────────────── */
.fe-grid-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px; }
.fe-full-row { margin-bottom: 12px; }

/* ── SECTION SUB-LABEL (matches synthèse exactly) ────────────── */
.fe-sub-label {
  font-size: 10px; font-weight: 700; color: var(--c-text-4);
  text-transform: uppercase; letter-spacing: .06em; margin-bottom: 8px;
}

/* ── READ-ONLY FIELDS ────────────────────────────────────────── */
.fe-fields { padding: 13px 18px; display: flex; flex-direction: column; gap: 10px; }
.fe-fields-2 { padding: 13px 18px; display: grid; grid-template-columns: 1fr 1fr; gap: 10px 20px; }
.fe-field { display: flex; flex-direction: column; gap: 3px; }
.fe-field-label { font-size: 10px; font-weight: 700; color: var(--c-text-4); text-transform: uppercase; letter-spacing: .05em; }
.fe-field-value { font-size: 13px; color: var(--c-text-1); font-weight: 500; }
.fe-field-value.empty { color: var(--c-text-4); font-style: italic; font-weight: 400; }

/* ── CHIPS ───────────────────────────────────────────────────── */
.fe-chips { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 3px; }
.fe-chip { display: inline-flex; align-items: center; padding: 3px 9px; border-radius: var(--r-sm); font-size: 11px; font-weight: 600; }
.fe-chip-blue   { background: var(--c-primary-light); color: var(--c-primary); }
.fe-chip-green  { background: var(--c-success-light); color: var(--c-success); }
.fe-chip-yellow { background: var(--c-warning-light); color: var(--c-warning); }
.fe-chip-purple { background: var(--c-purple-light);  color: var(--c-purple); }
.fe-chip-empty  { color: var(--c-text-4); font-style: italic; font-size: 12px; }

/* ── CHECKBOX DISPLAY ────────────────────────────────────────── */
.fe-checkbox-row {
  display: flex; align-items: center; gap: 8px;
  font-size: 13px; color: var(--c-text-2);
  padding: 10px 18px; border-bottom: 1px solid var(--c-border-light);
}
.fe-checkbox-row:last-child { border-bottom: none; }
.fe-chk {
  width: 16px; height: 16px; border-radius: 4px; border: 1.5px solid;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.fe-chk.on  { background: var(--c-primary); border-color: var(--c-primary); color: white; }
.fe-chk.off { border-color: var(--c-border); color: transparent; }
.fe-chk .material-icons-outlined { font-size: 11px; }

/* ── LIST ROWS (maladies, vaccins, liens) ────────────────────── */
.fe-list-empty { padding: 20px 18px; font-size: 12px; color: var(--c-text-4); font-style: italic; text-align: center; }
.fe-list-row {
  display: flex; align-items: center; gap: 10px;
  padding: 10px 18px; border-bottom: 1px solid var(--c-border-light); font-size: 13px;
}
.fe-list-row:last-child { border-bottom: none; }
.fe-list-dot { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; }
.fe-list-main { flex: 1; color: var(--c-text-1); font-weight: 500; }
.fe-list-sub  { font-size: 11px; color: var(--c-text-4); margin-top: 1px; }
.fe-list-badge {
  padding: 2px 8px; border-radius: var(--r-sm); font-size: 10px; font-weight: 700;
}
.fe-lb-ok   { background: var(--c-success-light); color: var(--c-success); }
.fe-lb-warn { background: var(--c-warning-light); color: var(--c-warning); }
.fe-lb-gray { background: var(--c-bg); color: var(--c-text-3); border: 1px solid var(--c-border); }

/* ── TIMED (hide del btn until hover, like synthèse) ─────────── */
.fe-tbl-del {
  background: none; border: none; cursor: pointer; color: var(--c-text-4);
  padding: 4px; border-radius: var(--r-sm);
  display: flex; align-items: center; opacity: 0; transition: all .15s;
}
.data-table tbody tr:hover .fe-tbl-del { opacity: 1; }
.fe-tbl-del:hover { color: var(--c-error); background: var(--c-error-light); }
.fe-tbl-del .material-icons-outlined { font-size: 15px; }
`;
  document.head.appendChild(s);
})();

var FicheEnfantPage = {
  _enfant:  null,
  _famille: null,

  render(outlet, params) {
    const enfant  = State.get('enfant')  || null;
    const famille = State.get('famille') || null;
    FicheEnfantPage._enfant  = enfant;
    FicheEnfantPage._famille = famille;

    if (!enfant) {
      outlet.innerHTML = `<div style="padding:48px;text-align:center;color:var(--c-text-4)">Enfant introuvable.</div>`;
      return;
    }

    outlet.innerHTML = `
      <div class="fe-page">
        ${FicheEnfantPage._heroHTML()}
        ${FicheEnfantPage._statsHTML()}
        <div class="fe-body">
          <div class="fe-full-row">${FicheEnfantPage._inscriptionsCardHTML()}</div>
          <div class="fe-grid-row">
            ${FicheEnfantPage._detailsCardHTML()}
            ${FicheEnfantPage._maladiesCardHTML()}
          </div>
          <div class="fe-grid-row">
            ${FicheEnfantPage._regimesCardHTML()}
            ${FicheEnfantPage._traitementCardHTML()}
          </div>
          <div class="fe-grid-row">
            ${FicheEnfantPage._santeCardHTML()}
            ${FicheEnfantPage._vaccinationsCardHTML()}
          </div>
          <div class="fe-grid-row">
            ${FicheEnfantPage._liensParenteCardHTML()}
            ${FicheEnfantPage._residenceCardHTML()}
          </div>
        </div>
      </div>`;
  },

  /* ── HERO ─────────────────────────────────────────────────── */
  _heroHTML() {
    const e   = FicheEnfantPage._enfant;
    const fam = FicheEnfantPage._famille;
    const famNom = fam ? fam.nom : 'Famille';
    const famId  = fam ? fam.id  : '';

    const vaccinPill = e.vaccins_a_jour
      ? `<span class="fe-pill fe-pill-ok"><span class="material-icons-outlined">vaccines</span>Vacciné(e) — à jour</span>`
      : `<span class="fe-pill fe-pill-warn"><span class="material-icons-outlined">vaccines</span>Vaccins non à jour</span>`;

    return `
      <div class="fe-hero">
        <div class="fe-hero-top">
          <div class="avatar xl" style="background:rgba(255,255,255,.2);color:white;font-size:24px">
            ${(e.prenom[0] + e.nom[0]).toUpperCase()}
          </div>
          <div class="fe-hero-info">
            <div class="fe-hero-name">${e.prenom} ${e.nom}</div>
            <div class="fe-hero-sub">
              <span><span class="material-icons-outlined">tag</span>${e.id}</span>
              <span onclick="Router.go('/familles')" style="cursor:pointer">
                <span class="material-icons-outlined">folder_shared</span>Familles
              </span>
              <span class="material-icons-outlined" style="font-size:13px;color:rgba(255,255,255,.4)">chevron_right</span>
              <span onclick="Router.go('/familles/${famId}')" style="cursor:pointer">
                ${famNom}
              </span>
              <span class="material-icons-outlined" style="font-size:13px;color:rgba(255,255,255,.4)">chevron_right</span>
              <span style="color:white">${e.prenom} ${e.nom}</span>
            </div>
          </div>
          <div class="fe-hero-right">
            ${Utils.statutBadge ? Utils.statutBadge('actif') : ''}
            <div class="fe-hero-btns">
              <button class="btn btn-sm" style="background:rgba(255,255,255,.15);color:white;border:none">
                <span class="material-icons-outlined">edit</span>Modifier
              </button>
              <button class="btn btn-sm" style="background:rgba(255,255,255,.15);color:white;border:none">
                <span class="material-icons-outlined">more_vert</span>
              </button>
            </div>
          </div>
        </div>
        <div class="fe-hero-pills">
          ${vaccinPill}
          <span class="fe-pill fe-pill-muted"><span class="material-icons-outlined">check</span>Droit à l'image</span>
          <span class="fe-pill fe-pill-muted"><span class="material-icons-outlined">check</span>Autorisation de sortie</span>
          <span class="fe-pill fe-pill-muted"><span class="material-icons-outlined">check</span>Soins d'urgence</span>
        </div>
      </div>`;
  },

  /* ── STATS STRIP ──────────────────────────────────────────── */
  _statsHTML() {
    const e   = FicheEnfantPage._enfant;
    const fam = FicheEnfantPage._famille;
    const dob = e.date_naissance
      ? new Date(e.date_naissance).toLocaleDateString('fr-FR', { day:'2-digit', month:'short', year:'numeric' })
      : '—';
    const sexeLabel = e.sexe === 'M' ? 'Garçon' : e.sexe === 'F' ? 'Fille' : '—';
    const sexeIcon  = e.sexe === 'M' ? 'fe-si-blue' : 'fe-si-pink';
    const qf = fam ? fam.qf : null;

    return `
      <div class="fe-stats">
        <div class="fe-stat">
          <div class="fe-stat-icon fe-si-blue"><span class="material-icons-outlined">cake</span></div>
          <div><div class="fe-stat-label">Âge</div><div class="fe-stat-value">${e.age ? e.age + ' ans' : '—'}</div></div>
        </div>
        <div class="fe-stat">
          <div class="fe-stat-icon ${sexeIcon}"><span class="material-icons-outlined">wc</span></div>
          <div><div class="fe-stat-label">Genre</div><div class="fe-stat-value">${sexeLabel}</div></div>
        </div>
        <div class="fe-stat">
          <div class="fe-stat-icon fe-si-amber"><span class="material-icons-outlined">event</span></div>
          <div><div class="fe-stat-label">Date de naissance</div><div class="fe-stat-value">${dob}</div></div>
        </div>
        <div class="fe-stat">
          <div class="fe-stat-icon fe-si-purple"><span class="material-icons-outlined">account_balance_wallet</span></div>
          <div><div class="fe-stat-label">Quotient familial</div><div class="fe-stat-value">${qf ? qf.toLocaleString('fr-FR') + ' €' : '—'}</div></div>
        </div>
        <div class="fe-stat">
          <div class="fe-stat-icon ${e.vaccins_a_jour ? 'fe-si-green' : 'fe-si-red'}"><span class="material-icons-outlined">vaccines</span></div>
          <div><div class="fe-stat-label">Vaccins</div><div class="fe-stat-value">${e.vaccins_a_jour ? 'À jour' : 'Non à jour'}</div></div>
        </div>
      </div>`;
  },

  /* ── HELPER: card header ──────────────────────────────────── */
  _cardHead(iconClass, icon, title, actionBtn = '') {
    return `
      <div class="bloc-header">
        <div class="bloc-icon ${iconClass}"><span class="material-icons-outlined">${icon}</span></div>
        <span class="bloc-title">${title}</span>
        ${actionBtn}
      </div>`;
  },

  _addBtn() {
    return `<button class="btn btn-primary btn-sm"><span class="material-icons-outlined">add</span>Ajouter</button>`;
  },

  /* ── SECTION 1 : DÉTAILS ──────────────────────────────────── */
  _detailsCardHTML() {
    const e = FicheEnfantPage._enfant;
    const dob = e.date_naissance
      ? new Date(e.date_naissance).toLocaleDateString('fr-FR', { day:'2-digit', month:'long', year:'numeric' })
      : null;
    const val = v => v
      ? `<span class="fe-field-value">${v}</span>`
      : `<span class="fe-field-value empty">Non renseigné</span>`;

    const droits      = ['Droit à l\'image', 'Autorisation de sortie', 'Soins d\'urgence'];
    const prestations = ['Accueil périscolaire', 'Restauration scolaire'];

    return `
      <div class="bloc">
        ${FicheEnfantPage._cardHead('', 'person', 'Détails')}
        <div class="fe-fields-2">
          <div class="fe-field"><span class="fe-field-label">Prénom</span>${val(e.prenom)}</div>
          <div class="fe-field"><span class="fe-field-label">Nom</span>${val(e.nom)}</div>
          <div class="fe-field"><span class="fe-field-label">Genre</span>${val(e.sexe === 'M' ? 'Garçon' : e.sexe === 'F' ? 'Fille' : null)}</div>
          <div class="fe-field"><span class="fe-field-label">Date de naissance</span>${val(dob)}</div>
          <div class="fe-field" style="grid-column:1/-1"><span class="fe-field-label">Lieu de naissance</span>${val(e.lieu_naissance)}</div>
          <div class="fe-field" style="grid-column:1/-1">
            <span class="fe-field-label">Droits</span>
            <div class="fe-chips">${droits.map(d => `<span class="fe-chip fe-chip-blue">${d}</span>`).join('')}</div>
          </div>
          <div class="fe-field" style="grid-column:1/-1">
            <span class="fe-field-label">Prestations</span>
            <div class="fe-chips">${prestations.map(p => `<span class="fe-chip fe-chip-purple">${p}</span>`).join('')}</div>
          </div>
        </div>
      </div>`;
  },

  /* ── SECTION 2 : MALADIES ─────────────────────────────────── */
  _maladiesCardHTML() {
    const maladies = [
      { nom: 'Asthme',                date: '2022-03-15' },
      { nom: 'Allergie aux arachides', date: '2020-06-01' },
    ];
    const rows = maladies.length
      ? maladies.map(m => `
          <div class="fe-list-row">
            <div class="fe-list-dot" style="background:var(--c-error)"></div>
            <div style="flex:1">
              <div class="fe-list-main">${m.nom}</div>
              ${m.date ? `<div class="fe-list-sub">Diagnostiqué le ${new Date(m.date).toLocaleDateString('fr-FR')}</div>` : ''}
            </div>
          </div>`).join('')
      : `<div class="fe-list-empty">Aucune maladie enregistrée</div>`;

    return `
      <div class="bloc">
        ${FicheEnfantPage._cardHead('error', 'coronavirus', 'Maladies', FicheEnfantPage._addBtn())}
        ${rows}
      </div>`;
  },

  /* ── SECTION 3 : RÉGIMES ──────────────────────────────────── */
  _regimesCardHTML() {
    const e = FicheEnfantPage._enfant;
    const alimentaires  = e.regime_alimentaire  || [];
    const medicamenteux = e.regime_medicamenteux || [];
    const autres        = e.regime_autres        || [];

    const chipList = (arr, cls) => arr.length
      ? `<div class="fe-chips">${arr.map(r => `<span class="fe-chip ${cls}">${r}</span>`).join('')}</div>`
      : `<span class="fe-chip-empty">Aucun</span>`;

    return `
      <div class="bloc">
        ${FicheEnfantPage._cardHead('success', 'restaurant', 'Régimes')}
        <div class="fe-fields" style="gap:12px">
          <div class="fe-field"><span class="fe-field-label">Alimentaires</span>${chipList(alimentaires, 'fe-chip-green')}</div>
          <div class="fe-field"><span class="fe-field-label">Médicamenteux</span>${chipList(medicamenteux, 'fe-chip-yellow')}</div>
          <div class="fe-field"><span class="fe-field-label">Autres</span>${chipList(autres, 'fe-chip-purple')}</div>
        </div>
      </div>`;
  },

  /* ── SECTION 4 : TRAITEMENT ───────────────────────────────── */
  _traitementCardHTML() {
    const suitTraitement = false;
    const val = v => v
      ? `<span class="fe-field-value">${v}</span>`
      : `<span class="fe-field-value empty">Non renseigné</span>`;

    return `
      <div class="bloc">
        ${FicheEnfantPage._cardHead('warn', 'medication', 'Traitement')}
        <div class="fe-checkbox-row">
          <div class="fe-chk ${suitTraitement ? 'on' : 'off'}"><span class="material-icons-outlined">check</span></div>
          L'enfant suit un traitement médical
        </div>
        <div class="fe-fields" style="opacity:${suitTraitement ? 1 : .45}">
          <div class="fe-field"><span class="fe-field-label">Difficultés de santé</span>${val(null)}</div>
          <div class="fe-field"><span class="fe-field-label">Recommandations</span>${val(null)}</div>
        </div>
      </div>`;
  },

  /* ── SECTION 5 : SANTÉ ────────────────────────────────────── */
  _santeCardHTML() {
    const protocole = false;
    const val = v => v
      ? `<span class="fe-field-value">${v}</span>`
      : `<span class="fe-field-value empty">Non renseigné</span>`;

    return `
      <div class="bloc">
        ${FicheEnfantPage._cardHead('teal', 'health_and_safety', 'Santé')}
        <div class="fe-fields-2">
          <div class="fe-field"><span class="fe-field-label">Médecin traitant</span>${val(null)}</div>
          <div class="fe-field"><span class="fe-field-label">Téléphone</span>${val(null)}</div>
          <div class="fe-field"><span class="fe-field-label">Compagnie d'assurance</span>${val(null)}</div>
          <div class="fe-field"><span class="fe-field-label">N° assurance</span>${val(null)}</div>
          <div class="fe-field"><span class="fe-field-label">Situation de handicap</span>${val('Non')}</div>
          <div class="fe-field">
            <span class="fe-field-label">Protocole individuel</span>
            <div style="display:flex;align-items:center;gap:6px;margin-top:4px">
              <div class="fe-chk ${protocole ? 'on' : 'off'}" style="width:14px;height:14px;border-radius:3px"><span class="material-icons-outlined">check</span></div>
              <span class="fe-field-value">${protocole ? 'Oui' : 'Non'}</span>
            </div>
          </div>
        </div>
      </div>`;
  },

  /* ── SECTION 6 : VACCINATIONS ─────────────────────────────── */
  _vaccinationsCardHTML() {
    const e = FicheEnfantPage._enfant;
    const vaccinations = e.vaccins_a_jour ? [
      { nom: 'ROR',  injection: '3ème injection', date: '2022-09-10', a_jour: true  },
      { nom: 'DTP',  injection: '2ème injection', date: '2023-04-05', a_jour: true  },
    ] : [];

    const rows = vaccinations.length
      ? vaccinations.map(v => `
          <div class="fe-list-row">
            <div class="fe-list-dot" style="background:var(--c-success)"></div>
            <div style="flex:1">
              <div class="fe-list-main">${v.nom} — <span style="font-weight:400;color:var(--c-text-4)">${v.injection}</span></div>
              <div class="fe-list-sub">${new Date(v.date).toLocaleDateString('fr-FR')}</div>
            </div>
            <span class="fe-list-badge ${v.a_jour ? 'fe-lb-ok' : 'fe-lb-warn'}">${v.a_jour ? 'À jour' : 'À faire'}</span>
          </div>`).join('')
      : `<div class="fe-list-empty">Aucune vaccination enregistrée</div>`;

    return `
      <div class="bloc">
        ${FicheEnfantPage._cardHead('', 'vaccines', 'Vaccinations', FicheEnfantPage._addBtn())}
        ${rows}
      </div>`;
  },

  /* ── SECTION 7 : LIENS DE PARENTÉ ────────────────────────── */
  _liensParenteCardHTML() {
    const fam = FicheEnfantPage._famille;
    const liens = fam ? [
      { responsable: `${fam.nom} ${fam.prenom_r1}`, lien: 'Mère' },
      ...(fam.prenom_r2 ? [{ responsable: `${fam.nom} ${fam.prenom_r2}`, lien: 'Père' }] : []),
    ] : [];

    const rows = liens.length
      ? liens.map(l => `
          <div class="fe-list-row">
            <div class="fe-list-dot" style="background:var(--c-primary)"></div>
            <div class="fe-list-main">${l.responsable}</div>
            <span class="fe-list-badge fe-lb-gray">${l.lien}</span>
          </div>`).join('')
      : `<div class="fe-list-empty">Aucun lien renseigné</div>`;

    return `
      <div class="bloc">
        ${FicheEnfantPage._cardHead('purple', 'people', 'Liens de parenté', FicheEnfantPage._addBtn())}
        ${rows}
      </div>`;
  },

  /* ── SECTION 8 : RÉSIDENCE ────────────────────────────────── */
  _residenceCardHTML() {
    const fam = FicheEnfantPage._famille;
    const val = v => v
      ? `<span class="fe-field-value">${v}</span>`
      : `<span class="fe-field-value empty">Non renseigné</span>`;

    return `
      <div class="bloc">
        ${FicheEnfantPage._cardHead('warn', 'home', 'Résidence habituelle',
          `<button class="btn btn-ghost btn-sm"><span class="material-icons-outlined">edit</span>Modifier</button>`)}
        <div class="fe-fields-2">
          <div class="fe-field" style="grid-column:1/-1"><span class="fe-field-label">Nom / Prénom</span>${val(fam ? `${fam.nom} ${fam.prenom_r1}` : null)}</div>
          <div class="fe-field" style="grid-column:1/-1"><span class="fe-field-label">Complément d'identité</span>${val(null)}</div>
          <div class="fe-field"><span class="fe-field-label">Bâtiment</span>${val(null)}</div>
          <div class="fe-field"><span class="fe-field-label">N° et voie</span>${val(fam ? fam.adresse.split(',')[0] : null)}</div>
          <div class="fe-field"><span class="fe-field-label">Lieu-dit</span>${val(null)}</div>
          <div class="fe-field"><span class="fe-field-label">Code postal / Ville</span>${val(fam ? fam.adresse.split(',')[1]?.trim() : null)}</div>
          <div class="fe-field"><span class="fe-field-label">Pays</span>${val('France')}</div>
        </div>
      </div>`;
  },

  /* ── SECTION 9 : INSCRIPTIONS (full-width) ────────────────── */
  _inscriptionsCardHTML() {
    const inscriptions = [
      { ref:'INSC-2024-001', entree:'01/09/2024', sortie:'30/06/2025', type:'Régulier',    prestation:'Accueil périscolaire',  tarif:'QF A', debiteur:'Famille', preleve:'Oui', prix:'4,80 €', prise:'0 %',  active:true  },
      { ref:'INSC-2024-002', entree:'01/09/2024', sortie:'30/06/2025', type:'Régulier',    prestation:'Restauration scolaire', tarif:'QF A', debiteur:'Famille', preleve:'Oui', prix:'3,20 €', prise:'0 %',  active:true  },
      { ref:'INSC-2023-088', entree:'01/09/2023', sortie:'30/06/2024', type:'Occasionnel', prestation:'Centre de loisirs',     tarif:'QF B', debiteur:'CAF',     preleve:'Non', prix:'8,50 €', prise:'30 %', active:false },
    ];

    const rows = inscriptions.map(item => `
      <tr>
        <td style="font-family:monospace;font-size:11px;color:var(--c-text-4)">${item.ref}</td>
        <td>${item.entree}</td>
        <td>${item.sortie}</td>
        <td>${Utils.chip(item.active ? 'Actif' : 'Clôturé', item.active ? 'green' : 'gray')}</td>
        <td>${item.type}</td>
        <td style="color:var(--c-primary);font-weight:500;cursor:pointer">${item.prestation}</td>
        <td>${item.tarif}</td>
        <td>${item.debiteur}</td>
        <td>${item.preleve}</td>
        <td style="font-weight:600;color:var(--c-text-1)">${item.prix}</td>
        <td>${item.prise}</td>
        <td><button class="icon-btn danger fe-tbl-del"><span class="material-icons-outlined">delete_outline</span></button></td>
      </tr>`).join('');

    return `
      <div class="bloc">
        <div class="bloc-header">
          <div class="bloc-icon"><span class="material-icons-outlined">assignment</span></div>
          <span class="bloc-title">Prestations &amp; Inscriptions</span>
          <span class="bloc-count">${inscriptions.length}</span>
          <div style="margin-left:auto;display:flex;gap:6px">
            <button class="btn btn-ghost btn-sm"><span class="material-icons-outlined">calendar_month</span>Calendrier</button>
            <button class="btn btn-primary btn-sm"><span class="material-icons-outlined">add</span>Ajouter</button>
          </div>
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th>Référence</th><th>Entrée</th><th>Sortie</th><th>Statut</th>
              <th>Type</th><th>Prestation</th><th>Tarif</th><th>Débiteur</th>
              <th>Prélevé</th><th>Prix</th><th>Prise en charge</th><th></th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
  },
};
