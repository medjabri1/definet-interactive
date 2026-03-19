/* ═══════════════════════════════════════════════════════════════
   CRÉATION FAMILLE — 7-step wizard
   ═══════════════════════════════════════════════════════════════ */

var CreationFamillePage = {

  _step: 1,
  _outlet: null,
  _data: {},

  // ── Entry point ──────────────────────────────────────────────
  render(outlet) {
    CreationFamillePage._outlet = outlet;
    CreationFamillePage._step   = 1;
    CreationFamillePage._data   = {
      civilite_r1: 'Madame', nom: '', nom_naissance: '', prenom_r1: '', prenom_r2: '',
      dob_r1: '', lieu_naissance_r1: '', mobile_r1: '', fixe_r1: '', email_r1: '',
      adresse: '', cp: '', ville: '', pays: 'France',
      allocataire: true, regime_caf: 'Régime général', num_caf: '',
      revenus_r1: 0, revenus_r2: 0, annexe_lib: 'Allocations', annexe_montant: 0,
      nb_parts: 1, date_debut: '', date_fin: '',
      enfants: [], contacts: [], documents: [],
      inscriptions: [
        { id: 1, date_insc: '2025-01-10', entree: '2025-02-01', sortie: '', type: 'Régulière',     prestation: 'Crèche Soleil',   tarif: 'Tarif QF',      debiteur: 'R1', statut: 'active' },
        { id: 2, date_insc: '2025-01-10', entree: '2025-02-01', sortie: '', type: 'Régulière',     prestation: 'Périscolaire',    tarif: 'Tarif QF',      debiteur: 'R1', statut: 'active' },
        { id: 3, date_insc: '2025-01-10', entree: '2025-02-01', sortie: '', type: 'Occasionnelle', prestation: 'ALSH Mercredi',   tarif: 'Tarif horaire', debiteur: 'R2', statut: 'active' },
      ],
    };
    CreationFamillePage._paint();
  },

  // ── Re-render current step ────────────────────────────────────
  _paint() {
    const step = CreationFamillePage._step;
    const outlet = CreationFamillePage._outlet;
    if (!outlet) return;

    Stepper.render(step);

    outlet.innerHTML = `
      <div class="wizard-page">
        <div class="page-header">
          <div>
            <div class="page-title">Nouveau dossier famille</div>
            <div class="page-sub">Étape ${step} sur 7 — ${Stepper.STEPS[step-1].label}</div>
          </div>
        </div>
        <div id="wizard-body">
          ${CreationFamillePage._renderStep(step)}
        </div>
        ${CreationFamillePage._footer(step)}
      </div>`;
  },

  goToStep(n) {
    CreationFamillePage._collectCurrentStep();
    CreationFamillePage._step = n;
    CreationFamillePage._paint();
  },

  // ── Collect form values before leaving a step ─────────────────
  _collectCurrentStep() {
    const d = CreationFamillePage._data;
    const g = id => { const el = document.getElementById(id); return el ? el.value : ''; };
    const chk = id => { const el = document.getElementById(id); return el ? el.checked : false; };
    const step = CreationFamillePage._step;

    if (step === 1) {
      d.civilite_r1 = g('w-civi'); d.nom = g('w-nom'); d.nom_naissance = g('w-nom-naiss');
      d.prenom_r1 = g('w-prenom'); d.prenom_r2 = g('w-prenom-r2');
      d.dob_r1 = g('w-dob'); d.lieu_naissance_r1 = g('w-lieu');
      d.mobile_r1 = g('w-mobile'); d.fixe_r1 = g('w-fixe'); d.email_r1 = g('w-email');
      d.adresse = g('w-adresse'); d.cp = g('w-cp'); d.ville = g('w-ville');
      d.num_caf = g('w-num-caf'); d.regime_caf = g('w-regime');
    }
    if (step === 3) {
      d.revenus_r1 = parseFloat(g('w-rev-r1')) || 0;
      d.revenus_r2 = parseFloat(g('w-rev-r2')) || 0;
      d.annexe_lib = g('w-ann-lib'); d.annexe_montant = parseFloat(g('w-ann-mt')) || 0;
      d.nb_parts = parseFloat(g('w-parts')) || 1;
    }
  },

  // ── Navigation ────────────────────────────────────────────────
  _next() {
    if (CreationFamillePage._step < 7) {
      CreationFamillePage._collectCurrentStep();
      CreationFamillePage._step++;
      CreationFamillePage._paint();
    }
  },
  _prev() {
    if (CreationFamillePage._step > 1) {
      CreationFamillePage._collectCurrentStep();
      CreationFamillePage._step--;
      CreationFamillePage._paint();
    }
  },
  _quit() {
    Utils.confirm(
      'Quitter la création ? Les données saisies seront perdues.',
      () => { Stepper.remove(); Router.go('/familles'); },
      { title: 'Quitter la création', confirmLabel: 'Quitter', danger: true }
    );
  },
  _finish() {
    const d = CreationFamillePage._data;
    if (!d.prenom_r1 || !d.nom) {
      Utils.toast('Veuillez renseigner au minimum le prénom et nom du responsable 1', 'warning');
      return;
    }
    // Add to MockData
    const newId = Math.max(...MockData.familles.map(f => f.id)) + 1;
    const ref   = 'FAM-' + new Date().getFullYear() + '-' + String(newId).padStart(4, '0');
    const rev   = d.revenus_r1 + d.revenus_r2 + d.annexe_montant;
    const qf    = d.nb_parts > 0 ? Math.round(rev / (d.nb_parts * 12)) : 0;
    MockData.familles.push({
      id: newId, nom: d.nom.toUpperCase(), prenom_r1: d.prenom_r1, prenom_r2: d.prenom_r2 || null,
      nbenfants: d.enfants.length, qf, statut: 'actif', reference: ref,
      regime: d.regime_caf, num_caf: d.num_caf,
      adresse: [d.adresse, d.cp, d.ville].filter(Boolean).join(', ') || '—',
      date_creation: new Date().toISOString().slice(0,10),
    });
    Utils.toast(`Dossier ${ref} créé avec succès`, 'success');
    Stepper.remove();
    const fam = MockData.familles.find(f => f.id === newId);
    Nav.openFamille(fam);
  },

  // ── Step dispatcher ───────────────────────────────────────────
  _renderStep(n) {
    switch(n) {
      case 1: return CreationFamillePage._step1();
      case 2: return CreationFamillePage._step2();
      case 3: return CreationFamillePage._step3();
      case 4: return CreationFamillePage._step4();
      case 5: return CreationFamillePage._step5();
      case 6: return CreationFamillePage._step6();
      case 7: return CreationFamillePage._step7();
      default: return '';
    }
  },

  // ── Footer nav buttons ────────────────────────────────────────
  _footer(step) {
    const isFirst = step === 1;
    const isLast  = step === 7;
    return `
      <div class="wizard-footer">
        <button class="btn btn-danger" onclick="CreationFamillePage._quit()">
          <span class="material-icons-outlined">close</span>Quitter
        </button>
        <div style="display:flex;gap:8px;margin-left:auto">
          ${!isFirst ? `
            <button class="btn btn-ghost" onclick="CreationFamillePage._prev()">
              <span class="material-icons-outlined">chevron_left</span>Précédent
            </button>` : ''}
          ${!isLast ? `
            <button class="btn btn-primary" onclick="CreationFamillePage._next()">
              Suivant<span class="material-icons-outlined">chevron_right</span>
            </button>` : `
            <button class="btn btn-primary" onclick="CreationFamillePage._finish()" style="background:var(--c-success)">
              <span class="material-icons-outlined">check</span>Terminer &amp; enregistrer
            </button>`}
        </div>
      </div>`;
  },

  // ════════════════════════════════════════════════════════════
  // STEP 1 — État civil
  // ════════════════════════════════════════════════════════════
  _step1() {
    const d = CreationFamillePage._data;
    return `
      <div class="bloc">
        <div class="bloc-header">
          <div class="bloc-icon"><span class="material-icons-outlined">badge</span></div>
          <span class="bloc-title">Responsable 1 (R1) — Identité</span>
          <span class="bloc-count" style="background:var(--c-error-light);color:var(--c-error)">obligatoire</span>
        </div>
        <div class="form-grid fg-4" style="padding:18px">
          <div class="form-field">
            <label>Civilité *</label>
            <select class="input" id="w-civi">
              ${['Madame','Monsieur','Autre'].map(v => `<option ${d.civilite_r1===v?'selected':''}>${v}</option>`).join('')}
            </select>
          </div>
          <div class="form-field">
            <label>Nom de famille *</label>
            <input class="input" id="w-nom" type="text" value="${d.nom}" placeholder="DUPONT">
          </div>
          <div class="form-field">
            <label>Nom de naissance</label>
            <input class="input" id="w-nom-naiss" type="text" value="${d.nom_naissance}" placeholder="MARTIN">
          </div>
          <div class="form-field">
            <label>Prénom *</label>
            <input class="input" id="w-prenom" type="text" value="${d.prenom_r1}" placeholder="Marie">
          </div>
          <div class="form-field">
            <label>Date de naissance</label>
            <input class="input" id="w-dob" type="date" value="${d.dob_r1}">
          </div>
          <div class="form-field">
            <label>Lieu de naissance</label>
            <input class="input" id="w-lieu" type="text" value="${d.lieu_naissance_r1}" placeholder="Lyon (69)">
          </div>
          <div class="form-field">
            <label>Mobile</label>
            <input class="input" id="w-mobile" type="tel" value="${d.mobile_r1}" placeholder="06 XX XX XX XX">
          </div>
          <div class="form-field">
            <label>Téléphone fixe</label>
            <input class="input" id="w-fixe" type="tel" value="${d.fixe_r1}" placeholder="01 XX XX XX XX">
          </div>
          <div class="form-field fg-span2">
            <label>Adresse e-mail</label>
            <input class="input" id="w-email" type="email" value="${d.email_r1}" placeholder="prenom.nom@email.fr">
          </div>
        </div>

        <div class="section-divider">
          <div class="section-divider-line"></div>
          <div class="section-divider-label">
            <span class="material-icons-outlined">home</span>Adresse de résidence
          </div>
          <div class="section-divider-line"></div>
        </div>
        <div class="form-grid fg-4" style="padding:18px">
          <div class="form-field fg-span2">
            <label>Adresse *</label>
            <input class="input" id="w-adresse" type="text" value="${d.adresse}" placeholder="12 rue des Lilas">
          </div>
          <div class="form-field">
            <label>Code postal</label>
            <input class="input" id="w-cp" type="text" value="${d.cp}" placeholder="75012">
          </div>
          <div class="form-field">
            <label>Ville</label>
            <input class="input" id="w-ville" type="text" value="${d.ville}" placeholder="Paris">
          </div>
        </div>

        <div class="section-divider">
          <div class="section-divider-line"></div>
          <div class="section-divider-label">
            <span class="material-icons-outlined">account_balance</span>Régime CAF
          </div>
          <div class="section-divider-line"></div>
        </div>
        <div class="form-grid fg-4" style="padding:18px">
          <div class="form-field">
            <label>Régime</label>
            <select class="input" id="w-regime">
              ${['Régime général','MSA','RSA','Autre'].map(v => `<option ${d.regime_caf===v?'selected':''}>${v}</option>`).join('')}
            </select>
          </div>
          <div class="form-field fg-span2">
            <label>N° Allocataire CAF</label>
            <input class="input" id="w-num-caf" type="text" value="${d.num_caf}"
                   placeholder="2 82 03 75 XXX XXX 92" style="font-family:monospace">
          </div>
        </div>
      </div>

      <div class="bloc">
        <div class="bloc-header">
          <div class="bloc-icon purple"><span class="material-icons-outlined">person_add</span></div>
          <span class="bloc-title">Responsable 2 (R2) — optionnel</span>
        </div>
        <div class="form-grid fg-4" style="padding:18px">
          <div class="form-field">
            <label>Prénom</label>
            <input class="input" id="w-prenom-r2" type="text" value="${d.prenom_r2}" placeholder="Jean">
          </div>
          <div class="form-field">
            <label>Mobile</label>
            <input class="input" type="tel" placeholder="06 XX XX XX XX">
          </div>
          <div class="form-field">
            <label>Adresse e-mail</label>
            <input class="input" type="email" placeholder="prenom.nom@email.fr">
          </div>
        </div>
      </div>`;
  },

  // ════════════════════════════════════════════════════════════
  // STEP 2 — Coordonnées bancaires
  // ════════════════════════════════════════════════════════════
  _step2() {
    const d = CreationFamillePage._data;
    const r1Name = [d.prenom_r1, d.nom].filter(Boolean).join(' ') || 'Responsable 1';
    return `
      <div class="infobanner info">
        <span class="material-icons-outlined">info</span>
        <span>Les coordonnées bancaires permettent de générer les mandats de prélèvement SEPA pour chaque régie.</span>
      </div>

      <div class="bloc">
        <div class="bloc-header">
          <div class="bloc-icon"><span class="material-icons-outlined">account_balance</span></div>
          <span class="bloc-title">RIB — ${r1Name} (R1)</span>
        </div>
        <div class="form-grid fg-3" style="padding:18px">
          <div class="form-field fg-span2">
            <label>IBAN</label>
            <input class="input" id="w-iban-r1" type="text"
                   placeholder="FR76 3000 6000 0112 3456 7890 189" style="font-family:monospace">
          </div>
          <div class="form-field">
            <label>BIC</label>
            <input class="input" id="w-bic-r1" type="text" placeholder="BNPAFRPPXXX" style="font-family:monospace">
          </div>
          <div class="form-field fg-span2">
            <label>Domiciliation bancaire</label>
            <input class="input" type="text" placeholder="BNP Paribas Paris">
          </div>
        </div>

        <div class="section-divider">
          <div class="section-divider-line"></div>
          <div class="section-divider-label">
            <span class="material-icons-outlined">receipt_long</span>Mandat — Régie Petite Enfance
          </div>
          <div class="section-divider-line"></div>
        </div>
        <div class="form-grid fg-4" style="padding:18px">
          <div class="form-field">
            <label>RUM (auto-généré)</label>
            <input class="input" type="text" value="À générer" disabled style="font-family:monospace">
          </div>
          <div class="form-field">
            <label>IBAN utilisé</label>
            <select class="input"><option>IBAN R1</option><option>IBAN R2</option></select>
          </div>
          <div class="form-field">
            <label>Date d'effet</label>
            <input class="input" type="date">
          </div>
          <div class="form-field" style="justify-content:flex-end">
            <label>&nbsp;</label>
            <div style="display:flex;align-items:center;gap:6px;height:36px">
              <input type="checkbox" id="w-debiteur" checked
                     style="width:15px;height:15px;accent-color:var(--c-primary)">
              <label for="w-debiteur" style="text-transform:none;font-size:var(--fs-sm);color:var(--c-text-1)">
                Débiteur par défaut
              </label>
            </div>
          </div>
        </div>
        <div style="display:flex;gap:8px;padding:0 18px 18px;flex-wrap:wrap">
          <button class="btn btn-ghost btn-sm" onclick="Utils.toast('Impression mandat…','info')">
            <span class="material-icons-outlined">print</span>Imprimer
          </button>
          <button class="btn btn-ghost btn-sm" onclick="Utils.toast('Mandat validé','success')">
            <span class="material-icons-outlined">check_circle</span>Valider
          </button>
          <button class="btn btn-ghost btn-sm" onclick="Utils.toast('Association PDF…','info')">
            <span class="material-icons-outlined">attach_file</span>Associer PDF
          </button>
          <button class="btn btn-ghost btn-sm" onclick="Utils.toast('Suspension…','warning')">
            <span class="material-icons-outlined">pause_circle</span>Suspendre
          </button>
        </div>
      </div>`;
  },

  // ════════════════════════════════════════════════════════════
  // STEP 3 — Ressources
  // ════════════════════════════════════════════════════════════
  _step3() {
    const d = CreationFamillePage._data;
    const total = d.revenus_r1 + d.revenus_r2 + d.annexe_montant;
    const qf    = d.nb_parts > 0 ? Math.round(total / (d.nb_parts * 12)) : 0;
    return `
      <div class="bloc">
        <div class="bloc-header">
          <div class="bloc-icon success"><span class="material-icons-outlined">account_balance_wallet</span></div>
          <span class="bloc-title">Déclaration des ressources</span>
        </div>
        <div class="form-grid fg-4" style="padding:18px">
          <div class="form-field">
            <label>Revenus R1 (annuels €)</label>
            <input class="input" id="w-rev-r1" type="number" value="${d.revenus_r1}"
                   oninput="CreationFamillePage._calcQF()" placeholder="0">
          </div>
          <div class="form-field">
            <label>Revenus R2 (annuels €)</label>
            <input class="input" id="w-rev-r2" type="number" value="${d.revenus_r2}"
                   oninput="CreationFamillePage._calcQF()" placeholder="0">
          </div>
          <div class="form-field">
            <label>Libellé annexe</label>
            <input class="input" id="w-ann-lib" type="text" value="${d.annexe_lib}" placeholder="Allocations">
          </div>
          <div class="form-field">
            <label>Montant annexe (annuel €)</label>
            <input class="input" id="w-ann-mt" type="number" value="${d.annexe_montant}"
                   oninput="CreationFamillePage._calcQF()" placeholder="0">
          </div>
        </div>
      </div>

      <div class="bloc">
        <div class="bloc-header">
          <div class="bloc-icon info"><span class="material-icons-outlined">calculate</span></div>
          <span class="bloc-title">Quotient familial</span>
        </div>
        <div class="form-grid fg-4" style="padding:18px">
          <div class="form-field">
            <label>Total revenus (annuel €)</label>
            <input class="input" id="w-total" type="text" value="${Utils.formatEuro(total)}" disabled>
          </div>
          <div class="form-field">
            <label>Nombre de parts</label>
            <input class="input" id="w-parts" type="number" value="${d.nb_parts}" min="0.5" step="0.5"
                   oninput="CreationFamillePage._calcQF()">
          </div>
          <div class="form-field">
            <label>QF mensuel (calculé)</label>
            <input class="input" id="w-qf" type="text" value="${Utils.formatEuro(qf)}" disabled
                   style="font-weight:700;color:var(--c-primary)">
          </div>
        </div>
      </div>

      <div class="bloc">
        <div class="bloc-header">
          <div class="bloc-icon"><span class="material-icons-outlined">date_range</span></div>
          <span class="bloc-title">Période de validité</span>
        </div>
        <div class="form-grid fg-4" style="padding:18px">
          <div class="form-field">
            <label>Date de début *</label>
            <input class="input" id="w-deb" type="date" value="${d.date_debut}">
          </div>
          <div class="form-field">
            <label>Date de fin</label>
            <input class="input" id="w-fin" type="date" value="${d.date_fin}">
          </div>
          <div class="form-field" style="justify-content:flex-end">
            <label>&nbsp;</label>
            <button class="btn btn-ghost btn-sm" onclick="Utils.toast('Historique QF…','info')">
              <span class="material-icons-outlined">history</span>Voir l'historique
            </button>
          </div>
        </div>
      </div>`;
  },

  _calcQF() {
    const v  = id => parseFloat(document.getElementById(id)?.value) || 0;
    const total = v('w-rev-r1') + v('w-rev-r2') + v('w-ann-mt');
    const parts = parseFloat(document.getElementById('w-parts')?.value) || 1;
    const qf    = parts > 0 ? Math.round(total / (parts * 12)) : 0;
    const tEl = document.getElementById('w-total');
    const qEl = document.getElementById('w-qf');
    if (tEl) tEl.value = Utils.formatEuro(total);
    if (qEl) qEl.value = Utils.formatEuro(qf);
  },

  // ════════════════════════════════════════════════════════════
  // STEP 4 — Enfants
  // ════════════════════════════════════════════════════════════
  _step4() {
    const enfants = CreationFamillePage._data.enfants;
    const items = enfants.map((e, i) => {
      const initials = e.prenom[0].toUpperCase();
      const header = `
        <div class="avatar sm ${e.sexe === 'F' ? 'purple' : 'blue'}"
             style="flex-shrink:0">${initials}</div>
        <span style="font-weight:600;color:var(--c-text-1);flex:1">${e.prenom} ${CreationFamillePage._data.nom}</span>
        ${Utils.chip(e.sexe === 'F' ? 'Fille' : 'Garçon', e.sexe === 'F' ? 'purple' : 'blue')}
        ${e.dob ? Utils.chip(Utils.age(e.dob) + ' ans', 'orange') : ''}
        <button class="btn btn-ghost btn-sm" style="margin-right:8px"
                onclick="event.stopPropagation();CreationFamillePage._removeEnfant(${i})">
          <span class="material-icons-outlined">delete_outline</span>
        </button>`;
      const content = `
        <div class="form-grid fg-4" style="padding:18px">
          <div class="form-field">
            <label>Prénom *</label>
            <input class="input" value="${e.prenom}" onchange="CreationFamillePage._data.enfants[${i}].prenom=this.value">
          </div>
          <div class="form-field">
            <label>Genre</label>
            <select class="input" onchange="CreationFamillePage._data.enfants[${i}].sexe=this.value">
              <option ${e.sexe==='M'?'selected':''}>M</option>
              <option ${e.sexe==='F'?'selected':''}>F</option>
            </select>
          </div>
          <div class="form-field">
            <label>Date de naissance</label>
            <input class="input" type="date" value="${e.dob||''}"
                   onchange="CreationFamillePage._data.enfants[${i}].dob=this.value">
          </div>
          <div class="form-field">
            <label>Lieu de naissance</label>
            <input class="input" value="${e.lieu||''}">
          </div>
          <div class="form-field">
            <label>Vaccins à jour</label>
            <select class="input">
              <option ${e.vaccins?'selected':''} value="1">Oui</option>
              <option ${!e.vaccins?'selected':''} value="0">Non</option>
            </select>
          </div>
          <div class="form-field">
            <label>Médecin traitant</label>
            <input class="input" value="${e.medecin||''}" placeholder="Dr Martin">
          </div>
          <div class="form-field">
            <label>Régime alimentaire</label>
            <input class="input" value="${(e.regime||[]).join(', ')}" placeholder="Sans gluten, …">
          </div>
        </div>`;
      return Accordion.item({ id: `enfant-${i}`, header, content, bordered: true, open: i === enfants.length - 1 });
    }).join('');

    return `
      <div class="bloc">
        <div class="bloc-header">
          <div class="bloc-icon"><span class="material-icons-outlined">child_care</span></div>
          <span class="bloc-title">Enfants du dossier</span>
          <span class="bloc-count">${enfants.length}</span>
          <button class="btn btn-primary btn-sm" style="margin-left:auto"
                  onclick="CreationFamillePage._addEnfant()">
            <span class="material-icons-outlined">add</span>Ajouter un enfant
          </button>
        </div>
        ${enfants.length
          ? `<div style="display:flex;flex-direction:column;gap:8px;padding:12px">${items}</div>`
          : `<div class="empty-state" style="padding:32px">
               <span class="material-icons-outlined">child_care</span>
               <div class="empty-state-title">Aucun enfant pour l'instant</div>
               <div class="empty-state-sub">Cliquez sur "Ajouter un enfant" pour commencer</div>
             </div>`}
      </div>`;
  },

  _addEnfant() {
    CreationFamillePage._data.enfants.push({ prenom: 'Enfant', sexe: 'M', dob: '', vaccins: true, regime: [], lieu: '', medecin: '' });
    CreationFamillePage._paint();
  },
  _removeEnfant(i) {
    CreationFamillePage._data.enfants.splice(i, 1);
    CreationFamillePage._paint();
  },

  // ════════════════════════════════════════════════════════════
  // STEP 5 — Contacts
  // ════════════════════════════════════════════════════════════
  _step5() {
    const contacts = CreationFamillePage._data.contacts;
    return `
      <div class="bloc">
        <div class="bloc-header">
          <div class="bloc-icon warn"><span class="material-icons-outlined">emergency</span></div>
          <span class="bloc-title">Contacts &amp; tiers autorisés</span>
          <span class="bloc-count">${contacts.length}</span>
          <button class="btn btn-primary btn-sm" style="margin-left:auto"
                  onclick="CreationFamillePage._addContact()">
            <span class="material-icons-outlined">add</span>Ajouter
          </button>
        </div>
        ${contacts.length ? `
          <table class="data-table">
            <thead><tr>
              <th></th><th>Nom / Prénom</th><th>Lien</th><th>Téléphone</th>
              <th>À contacter</th><th>Autorisé</th><th></th>
            </tr></thead>
            <tbody>
              ${contacts.map((c, i) => {
                const ini = ((c.prenom||'?')[0] + (c.nom||'?')[0]).toUpperCase();
                return `<tr>
                  <td><div class="mini-avatar ${c.sexe==='F'?'f':'m'}">${ini}</div></td>
                  <td><span style="font-weight:600;color:var(--c-text-1)">${c.prenom} ${c.nom}</span></td>
                  <td>${Utils.chip(c.lien||'—', 'blue')}</td>
                  <td>${c.tel||'—'}</td>
                  <td><span class="material-icons-outlined" style="color:${c.a_contacter?'var(--c-success)':'var(--c-text-4)'}">
                    ${c.a_contacter ? 'check_circle' : 'radio_button_unchecked'}</span></td>
                  <td><span class="material-icons-outlined" style="color:${c.autorisee?'var(--c-success)':'var(--c-text-4)'}">
                    ${c.autorisee ? 'check_circle' : 'radio_button_unchecked'}</span></td>
                  <td><button class="icon-btn danger" onclick="CreationFamillePage._removeContact(${i})">
                    <span class="material-icons-outlined">delete_outline</span>
                  </button></td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>` : `
          <div class="empty-state" style="padding:32px">
            <span class="material-icons-outlined">contacts</span>
            <div class="empty-state-title">Aucun contact ajouté</div>
          </div>`}
      </div>`;
  },

  _addContact() {
    Utils.openModal(`
      <div class="modal-header">
        <span class="material-icons-outlined" style="color:var(--c-warning)">emergency</span>
        <span class="modal-title">Ajouter un contact</span>
      </div>
      <div class="modal-body">
        <div class="form-grid" style="gap:12px 16px">
          <div class="form-field"><label>Prénom *</label><input class="input" id="mc-prenom" placeholder="Christine"></div>
          <div class="form-field"><label>Nom *</label><input class="input" id="mc-nom" placeholder="PARENT"></div>
          <div class="form-field"><label>Lien de parenté</label><input class="input" id="mc-lien" placeholder="Grand-mère maternelle"></div>
          <div class="form-field"><label>Téléphone</label><input class="input" id="mc-tel" type="tel" placeholder="06 XX XX XX XX"></div>
          <div class="form-field"><label>Genre</label><select class="input" id="mc-sexe"><option value="F">Féminin</option><option value="M">Masculin</option></select></div>
          <div class="form-field">
            <label>&nbsp;</label>
            <div style="display:flex;gap:12px;height:36px;align-items:center">
              <label style="display:flex;align-items:center;gap:6px;text-transform:none;font-size:var(--fs-sm);color:var(--c-text-2)">
                <input type="checkbox" id="mc-contacter" checked style="accent-color:var(--c-primary)"> À contacter
              </label>
              <label style="display:flex;align-items:center;gap:6px;text-transform:none;font-size:var(--fs-sm);color:var(--c-text-2)">
                <input type="checkbox" id="mc-auto" checked style="accent-color:var(--c-primary)"> Autorisé
              </label>
            </div>
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-ghost" onclick="Utils.closeModal()">Annuler</button>
        <button class="btn btn-primary" onclick="CreationFamillePage._saveContact()">Ajouter</button>
      </div>`);
  },
  _saveContact() {
    const g = id => document.getElementById(id)?.value || '';
    const c = id => document.getElementById(id)?.checked || false;
    const contact = { prenom: g('mc-prenom'), nom: g('mc-nom'), lien: g('mc-lien'),
                      tel: g('mc-tel'), sexe: g('mc-sexe'), a_contacter: c('mc-contacter'), autorisee: c('mc-auto') };
    if (!contact.prenom || !contact.nom) { Utils.toast('Prénom et nom requis', 'warning'); return; }
    CreationFamillePage._data.contacts.push(contact);
    Utils.closeModal();
    CreationFamillePage._paint();
  },
  _removeContact(i) {
    CreationFamillePage._data.contacts.splice(i, 1);
    CreationFamillePage._paint();
  },

  // ════════════════════════════════════════════════════════════
  // STEP 6 — Documents
  // ════════════════════════════════════════════════════════════
  _step6() {
    const docs = CreationFamillePage._data.documents;
    return `
      <div class="upload-zone" id="w-upload-zone"
           ondragover="event.preventDefault();this.classList.add('drag-over')"
           ondragleave="this.classList.remove('drag-over')"
           ondrop="event.preventDefault();this.classList.remove('drag-over');CreationFamillePage._handleDrop(event)">
        <span class="material-icons-outlined" style="font-size:36px;color:var(--c-text-4)">cloud_upload</span>
        <div style="font-weight:600;color:var(--c-text-2)">Glisser-déposer des fichiers ici</div>
        <div style="font-size:12px;color:var(--c-text-4);margin-bottom:12px">PDF, images, Word acceptés</div>
        <label class="btn btn-ghost btn-sm" style="cursor:pointer">
          <span class="material-icons-outlined">folder_open</span>Parcourir
          <input type="file" multiple style="display:none" onchange="CreationFamillePage._handleFiles(this.files)">
        </label>
      </div>

      <div class="bloc">
        <div class="bloc-header">
          <div class="bloc-icon"><span class="material-icons-outlined">folder</span></div>
          <span class="bloc-title">Documents ajoutés</span>
          <span class="bloc-count">${docs.length}</span>
        </div>
        ${docs.length ? docs.map((d, i) => `
          <div class="doc-item">
            <span class="material-icons-outlined" style="color:var(--c-error);font-size:20px">picture_as_pdf</span>
            <div style="flex:1;min-width:0">
              <div style="font-weight:600;color:var(--c-text-1);font-size:var(--fs-sm)">${d.name}</div>
              <div style="font-size:11px;color:var(--c-text-4)">${d.size}</div>
            </div>
            ${Utils.chip(d.categorie, 'blue')}
            <button class="icon-btn danger" onclick="CreationFamillePage._removeDoc(${i})">
              <span class="material-icons-outlined">delete_outline</span>
            </button>
          </div>`).join('') : `
          <div style="padding:20px 18px;font-size:12px;color:var(--c-text-4);text-align:center">
            Aucun document ajouté
          </div>`}
      </div>`;
  },

  _handleFiles(files) {
    for (const f of files) {
      CreationFamillePage._data.documents.push({ name: f.name, size: (f.size/1024).toFixed(1)+' Ko', categorie: 'Autre' });
    }
    CreationFamillePage._paint();
  },
  _handleDrop(e) {
    CreationFamillePage._handleFiles(e.dataTransfer.files);
  },
  _removeDoc(i) {
    CreationFamillePage._data.documents.splice(i, 1);
    CreationFamillePage._paint();
  },

  // ════════════════════════════════════════════════════════════
  // STEP 7 — Inscriptions
  // ════════════════════════════════════════════════════════════
  _step7() {
    const inscs = CreationFamillePage._data.inscriptions;
    const typeColor = t => t === 'Régulière' ? 'blue' : 'orange';
    return `
      <div class="bloc">
        <div class="bloc-header">
          <div class="bloc-icon success"><span class="material-icons-outlined">event_available</span></div>
          <span class="bloc-title">Inscriptions</span>
          <span class="bloc-count">${inscs.filter(i=>i.statut==='active').length} active${inscs.filter(i=>i.statut==='active').length!==1?'s':''}</span>
          <button class="btn btn-primary btn-sm" style="margin-left:auto"
                  onclick="Utils.toast('Ajout inscription…','info')">
            <span class="material-icons-outlined">add</span>Ajouter
          </button>
        </div>
        <table class="data-table">
          <thead><tr>
            <th>Date insc.</th><th>Entrée</th><th>Sortie</th><th>Type</th>
            <th>Prestation</th><th>Tarif</th><th>Débiteur</th><th>Statut</th><th></th>
          </tr></thead>
          <tbody>
            ${inscs.map((ins, i) => `
              <tr>
                <td style="font-size:11px;color:var(--c-text-3)">${Utils.formatDate(ins.date_insc)}</td>
                <td style="font-size:11px">${Utils.formatDate(ins.entree)}</td>
                <td style="font-size:11px;color:var(--c-text-4)">${ins.sortie ? Utils.formatDate(ins.sortie) : '—'}</td>
                <td>${Utils.chip(ins.type, typeColor(ins.type))}</td>
                <td style="font-weight:600;color:var(--c-text-1)">${ins.prestation}</td>
                <td style="font-size:12px;color:var(--c-text-3)">${ins.tarif}</td>
                <td>${Utils.chip(ins.debiteur, 'blue')}</td>
                <td>${Utils.statutBadge(ins.statut)}</td>
                <td><button class="icon-btn danger" onclick="CreationFamillePage._removeInsc(${i})">
                  <span class="material-icons-outlined">delete_outline</span>
                </button></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  },

  _removeInsc(i) {
    CreationFamillePage._data.inscriptions.splice(i, 1);
    CreationFamillePage._paint();
  },
};

/* ── Wizard CSS (injected once) ──────────────────────────────── */
(function injectWizardCSS() {
  if (document.getElementById('wizard-style')) return;
  const s = document.createElement('style');
  s.id = 'wizard-style';
  s.textContent = `
    .wizard-page { display:flex; flex-direction:column; gap:16px; }
    .wizard-footer {
      display:flex; align-items:center;
      padding:14px 0 4px;
      border-top:1px solid var(--c-border);
      margin-top:4px;
    }
    .fg-4  { grid-template-columns:1fr 1fr 1fr 1fr !important; }
    .fg-3  { grid-template-columns:1fr 1fr 1fr !important; }
    .fg-span2 { grid-column:span 2; }
    .mini-avatar.f { background:var(--c-purple-light); color:var(--c-purple); }
    .mini-avatar.m { background:var(--c-primary-light); color:var(--c-primary); }
  `;
  document.head.appendChild(s);
})();
