/* ═══════════════════════════════════════════════════════════════
   SYNTHÈSE FAMILLE PAGE
   ═══════════════════════════════════════════════════════════════ */

var SyntheseFamillePage = {

  render(outlet, params) {
    Stepper.remove();

    const id      = parseInt(params.familleId);
    const famille = MockData.familles.find(f => f.id === id) || MockData.familles[0];
    const enfants = MockData.enfants[famille.id] || [];
    const contacts = MockData.contacts[famille.id] || [];
    const inscriptions = (MockData.inscriptions[famille.id] || []).filter(i => i.statut === 'active');
    const ressources = (MockData.ressources[famille.id] || [])[0];

    // Update state so topbar shows family name
    State.set('famille', famille);

    outlet.innerHTML = `
      <!-- Family header banner -->
      <div class="bloc" style="overflow:visible">
        <div style="background:linear-gradient(135deg,var(--c-primary-dark),var(--c-primary));
                    padding:20px 24px;border-radius:var(--r-lg) var(--r-lg) 0 0;
                    display:flex;align-items:center;gap:16px">
          <div class="avatar xl" style="background:rgba(255,255,255,.2);color:white;font-size:24px">
            ${(famille.prenom_r1[0] + famille.nom[0]).toUpperCase()}
          </div>
          <div style="flex:1">
            <div style="font-size:22px;font-weight:800;color:white">Famille ${famille.nom}</div>
            <div style="font-size:13px;color:rgba(255,255,255,.75);margin-top:4px;display:flex;gap:16px;flex-wrap:wrap">
              <span><span class="material-icons-outlined" style="font-size:14px;vertical-align:middle">tag</span> ${famille.reference}</span>
              <span><span class="material-icons-outlined" style="font-size:14px;vertical-align:middle">home</span> ${famille.adresse}</span>
              <span><span class="material-icons-outlined" style="font-size:14px;vertical-align:middle">event</span> Créé le ${Utils.formatDate(famille.date_creation)}</span>
            </div>
          </div>
          <!-- R1/R2 chips -->
          <div style="display:flex;gap:8px;margin-right:8px">
            ${[1, ...(famille.prenom_r2 ? [2] : [])].map(n => {
              const prenom = n === 1 ? famille.prenom_r1 : famille.prenom_r2;
              const init = (prenom[0] + famille.nom[0]).toUpperCase();
              return `<div style="display:flex;align-items:center;gap:8px;padding:8px 12px;
                                  background:rgba(255,255,255,.15);border-radius:var(--r-md)">
                <div style="width:28px;height:28px;border-radius:50%;
                            background:rgba(255,255,255,.25);color:white;
                            display:flex;align-items:center;justify-content:center;
                            font-size:11px;font-weight:700">${init}</div>
                <div>
                  <div style="font-size:12px;font-weight:600;color:white">${famille.nom} ${prenom}</div>
                  <div style="font-size:10px;color:rgba(255,255,255,.7)">Responsable ${n}</div>
                </div>
              </div>`;
            }).join('')}
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
            ${Utils.statutBadge(famille.statut)}
            <div style="display:flex;gap:6px">
              <button class="btn btn-sm" style="background:rgba(255,255,255,.15);color:white;border:none"
                      onclick="Router.go('/familles/${famille.id}/edition')">
                <span class="material-icons-outlined">edit</span>Détails
              </button>
              <button class="btn btn-sm" id="sfp-action-btn-${famille.id}"
                      style="background:rgba(255,255,255,.15);color:white;border:none;position:relative"
                      onclick="SyntheseFamillePage._toggleActionMenu(event,${famille.id})">
                <span class="material-icons-outlined">more_vert</span>
              </button>
            </div>
          </div>
        </div>

        <!-- In-page tabs -->
        <div style="display:flex;border-bottom:1px solid var(--c-border);padding:0 24px;background:var(--c-surface)">
          ${[
            { key:'synthese',   label:'Synthèse',    icon:'dashboard' },
            { key:'membres',    label:'Membres',     icon:'people' },
            { key:'bancaires',  label:'Bancaires',   icon:'account_balance' },
            { key:'comptes',    label:'Comptes',     icon:'receipt_long' },
            { key:'documents',  label:'Documents',   icon:'attach_file' },
          ].map((t, i) => `
            <div data-tab="${t.key}"
                 style="display:flex;align-items:center;gap:6px;padding:12px 16px;
                        font-size:13px;font-weight:600;cursor:pointer;border-bottom:2px solid transparent;
                        ${i === 0 ? 'border-bottom-color:var(--c-primary);color:var(--c-primary)' : 'color:var(--c-text-3)'};
                        transition:all var(--t-fast)"
                 onmouseover="if(!this.classList.contains('tab-active'))this.style.color='var(--c-text-2)'"
                 onmouseout="if(!this.classList.contains('tab-active'))this.style.color='var(--c-text-3)'"
                 onclick="SyntheseFamillePage._switchTab(this,'${t.key}',${famille.id})">
              <span class="material-icons-outlined" style="font-size:15px">${t.icon}</span>${t.label}
            </div>`).join('')}
        </div>
      </div>

      <!-- Tab panels -->
      <div id="sfp-synthese" data-panel="synthese">
        ${SyntheseFamillePage._renderSynthesePanel(famille, enfants, contacts, inscriptions, ressources)}
      </div>
      <div id="sfp-membres"   data-panel="membres"   hidden>${SyntheseFamillePage._renderMembresPanel(famille, enfants)}</div>
      <div id="sfp-bancaires" data-panel="bancaires" hidden>${SyntheseFamillePage._renderBancairesPanel(famille)}</div>
      <div id="sfp-comptes"   data-panel="comptes"   hidden>${SyntheseFamillePage._renderComptesPanel(famille)}</div>
      <div id="sfp-documents" data-panel="documents" hidden>${SyntheseFamillePage._renderDocumentsPanel()}</div>
    `;
  },

  _switchTab(el, key, familleId) {
    // Update tab styles
    el.parentElement.querySelectorAll('[data-tab]').forEach(t => {
      const active = t === el;
      t.style.borderBottomColor = active ? 'var(--c-primary)' : 'transparent';
      t.style.color = active ? 'var(--c-primary)' : 'var(--c-text-3)';
    });
    // Show/hide panels
    document.querySelectorAll('[data-panel]').forEach(p => {
      p.hidden = p.dataset.panel !== key;
    });
  },

  // ── SYNTHÈSE panel ──────────────────────────────────────────
  _renderSynthesePanel(f, enfants, contacts, inscriptions, ressources) {
    const bancaires = MockData.bancaire[f.id] || [];
    const comptes   = MockData.comptes[f.id]  || [];
    const messages  = (MockData.messages || {})[f.id] || null;

    // ── Membres & Responsables ──────────────────────────────
    const membresHtml = `
      <div class="bloc">
        <div class="bloc-header">
          <div class="bloc-icon"><span class="material-icons-outlined">people</span></div>
          <span class="bloc-title">Membres &amp; Responsables</span>
          <span class="bloc-count">${2 + (f.prenom_r2 ? 1 : 0) + enfants.length}</span>
          <button class="btn btn-ghost btn-sm" style="margin-left:auto"
                  onclick="SyntheseFamillePage._switchTab(document.querySelector('[data-tab=membres]'),'membres',${f.id})">
            <span class="material-icons-outlined" style="font-size:14px">open_in_new</span> Détail état civil
          </button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--c-border-light)">
          <!-- Membres -->
          <div style="padding:12px 18px;border-right:1px solid var(--c-border-light)">
            <div style="font-size:10px;font-weight:700;color:var(--c-text-4);text-transform:uppercase;letter-spacing:.06em;margin-bottom:10px">Membres</div>
            ${SyntheseFamillePage._membreItem(f.prenom_r1, f.nom, f.sexe_r1||'M', f.dob_r1, 'r1', 'R1', true, f.id, 1)}
            ${f.prenom_r2 ? SyntheseFamillePage._membreItem(f.prenom_r2, f.nom, f.sexe_r2||'M', f.dob_r2, 'r2', 'R2', true, f.id, 2) : ''}
            ${enfants.map((e, ei) => SyntheseFamillePage._membreItem(e.prenom, e.nom, e.sexe, e.date_naissance, 'enf', 'Enfant', true, f.id, null, `Nav.openEnfant(MockData.enfants[${f.id}][${ei}], MockData.familles.find(x=>x.id===${f.id}))`)).join('')}
          </div>
          <!-- Coordonnées -->
          <div style="padding:12px 18px">
            <div style="font-size:10px;font-weight:700;color:var(--c-text-4);text-transform:uppercase;letter-spacing:.06em;margin-bottom:10px">Coordonnées</div>
            ${SyntheseFamillePage._coordBlock(f, 1)}
            ${f.prenom_r2 ? SyntheseFamillePage._coordBlock(f, 2) : ''}
          </div>
        </div>
      </div>`;

    // ── Contacts ──────────────────────────────────────────
    const contactsHtml = `
      <div class="bloc">
        <div class="bloc-header">
          <div class="bloc-icon"><span class="material-icons-outlined">contact_phone</span></div>
          <span class="bloc-title">Contacts</span>
          <span class="bloc-count">${contacts.length}</span>
          <button class="btn btn-primary btn-sm" style="margin-left:auto">
            <span class="material-icons-outlined">add</span> Ajouter
          </button>
        </div>
        ${contacts.length ? `
          <table class="data-table">
            <thead><tr>
              <th>Photo</th><th>G.</th><th>Nom / Prénom</th><th>Qualité</th><th>Téléphone</th>
              <th style="text-align:center">À contacter</th><th style="text-align:center">Autorisée</th><th></th>
            </tr></thead>
            <tbody>
              ${contacts.map(c => `
                <tr>
                  <td style="width:40px">
                    <div style="width:32px;height:32px;border-radius:50%;background:var(--c-bg);
                                display:flex;align-items:center;justify-content:center">
                      <span class="material-icons-outlined" style="font-size:18px;color:var(--c-text-4)">person</span>
                    </div>
                  </td>
                  <td>
                    <div style="width:22px;height:22px;border-radius:50%;
                                background:${c.sexe==='F'?'var(--c-purple-light)':'var(--c-primary-light)'};
                                color:${c.sexe==='F'?'var(--c-purple)':'var(--c-primary)'};
                                display:flex;align-items:center;justify-content:center;
                                font-size:10px;font-weight:700">
                      ${c.sexe==='F'?'F':'H'}
                    </div>
                  </td>
                  <td style="font-weight:600;color:var(--c-text-1)">${c.nom} ${c.prenom}</td>
                  <td style="color:var(--c-text-3);font-size:12px">${c.qualite}</td>
                  <td>
                    <div style="display:flex;align-items:center;gap:6px;font-size:12px;color:var(--c-text-2)">
                      <span class="material-icons-outlined" style="font-size:14px">phone</span>
                      ${c.telephone}
                    </div>
                  </td>
                  <td style="text-align:center">
                    <div style="width:28px;height:28px;border-radius:50%;margin:0 auto;
                                background:${c.a_contacter?'var(--c-success-light)':'var(--c-border-light)'};
                                display:flex;align-items:center;justify-content:center">
                      <span class="material-icons-outlined" style="font-size:15px;color:${c.a_contacter?'var(--c-success)':'var(--c-text-4)'}">
                        ${c.a_contacter?'phone_in_talk':'phone_disabled'}
                      </span>
                    </div>
                  </td>
                  <td style="text-align:center">
                    <div style="width:28px;height:28px;border-radius:50%;margin:0 auto;
                                background:${c.autorisee?'var(--c-success-light)':'var(--c-border-light)'};
                                display:flex;align-items:center;justify-content:center">
                      <span class="material-icons-outlined" style="font-size:15px;color:${c.autorisee?'var(--c-success)':'var(--c-text-4)'}">
                        ${c.autorisee?'check_circle':'cancel'}
                      </span>
                    </div>
                  </td>
                  <td>
                    <button class="icon-btn danger"><span class="material-icons-outlined">delete_outline</span></button>
                  </td>
                </tr>`).join('')}
            </tbody>
          </table>
          <div style="padding:10px 16px;border-top:1px solid var(--c-border-light);
                      display:flex;align-items:center;gap:8px;cursor:pointer;
                      color:var(--c-primary);font-size:12px;font-weight:600"
               onmouseover="this.style.background='var(--c-bg)'" onmouseout="this.style.background=''">
            <span class="material-icons-outlined" style="font-size:16px">add</span>Ajouter un contact
          </div>` : `
          <div class="empty-state" style="padding:28px">
            ${Utils.icon('contact_phone')}<div class="empty-state-title">Aucun contact renseigné</div>
          </div>`}
      </div>`;

    // ── Revenus & Comptes row ──────────────────────────────
    const revenusHtml = `
      <div class="bloc">
        <div class="bloc-header">
          <div class="bloc-icon"><span class="material-icons-outlined">account_balance_wallet</span></div>
          <span class="bloc-title">Revenus &amp; Prélèvements</span>
          <button class="btn btn-ghost btn-sm" style="margin-left:auto"
                  onclick="SyntheseFamillePage._switchTab(document.querySelector('[data-tab=bancaires]'),'bancaires',${f.id})">
            <span class="material-icons-outlined" style="font-size:14px">open_in_new</span> Détail
          </button>
        </div>
        ${ressources ? `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:0;border-top:1px solid var(--c-border-light)">
            <!-- QF stats -->
            <div style="padding:14px 18px;border-right:1px solid var(--c-border-light)">
              <div style="font-size:10px;font-weight:700;color:var(--c-text-4);text-transform:uppercase;letter-spacing:.06em;margin-bottom:10px">Quotient familial</div>
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
                <div style="width:32px;height:32px;border-radius:var(--r-md);background:var(--c-primary-light);
                            display:flex;align-items:center;justify-content:center;flex-shrink:0">
                  <span class="material-icons-outlined" style="font-size:16px;color:var(--c-primary)">euro</span>
                </div>
                <div>
                  <div style="font-size:10px;color:var(--c-text-4)">Revenus totaux</div>
                  <div style="font-size:16px;font-weight:800;color:var(--c-primary)">${Utils.formatEuro(ressources.total)}</div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
                <div style="width:32px;height:32px;border-radius:var(--r-md);background:var(--c-success-light);
                            display:flex;align-items:center;justify-content:center;flex-shrink:0">
                  <span class="material-icons-outlined" style="font-size:16px;color:var(--c-success)">calculate</span>
                </div>
                <div>
                  <div style="font-size:10px;color:var(--c-text-4)">Quotient</div>
                  <div style="font-size:16px;font-weight:800;color:var(--c-success)">${Utils.formatEuro(ressources.qf)}</div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:10px">
                <div style="width:32px;height:32px;border-radius:var(--r-md);background:var(--c-warning-light);
                            display:flex;align-items:center;justify-content:center;flex-shrink:0">
                  <span class="material-icons-outlined" style="font-size:16px;color:var(--c-warning)">layers</span>
                </div>
                <div>
                  <div style="font-size:10px;color:var(--c-text-4)">Validité</div>
                  <div style="font-size:12px;font-weight:600;color:var(--c-text-2)">${Utils.formatDate(ressources.debut)} → ${Utils.formatDate(ressources.fin)}</div>
                </div>
              </div>
            </div>
            <!-- IBAN -->
            <div style="padding:14px 18px">
              <div style="font-size:10px;font-weight:700;color:var(--c-text-4);text-transform:uppercase;letter-spacing:.06em;margin-bottom:10px">Coordonnées bancaires</div>
              ${bancaires.map(b => `
                <div style="margin-bottom:10px;padding:10px;background:var(--c-bg);border-radius:var(--r-md)">
                  <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
                    <div class="avatar xs blue">${b.responsable.split(' ').slice(0,2).map(w=>w[0]).join('').toUpperCase()}</div>
                    <span style="font-size:12px;font-weight:600;color:var(--c-text-1)">${b.responsable.replace(/ \(R\d\)/,'')}</span>
                    ${Utils.chip('Débiteur','blue')}
                  </div>
                  <div style="font-family:monospace;font-size:11px;color:var(--c-text-2);letter-spacing:.05em">${b.iban}</div>
                </div>`).join('')}
            </div>
          </div>` : `
          <div class="empty-state" style="padding:28px">
            ${Utils.icon('account_balance_wallet')}<div class="empty-state-title">Aucune ressource déclarée</div>
          </div>`}
      </div>`;

    const comptesHtml = `
      <div class="bloc">
        <div class="bloc-header">
          <div class="bloc-icon"><span class="material-icons-outlined">account_balance</span></div>
          <span class="bloc-title">Comptes</span>
          <button class="btn btn-ghost btn-sm" style="margin-left:auto"
                  onclick="SyntheseFamillePage._switchTab(document.querySelector('[data-tab=comptes]'),'comptes',${f.id})">
            <span class="material-icons-outlined" style="font-size:14px">open_in_new</span> Détail
          </button>
        </div>
        ${comptes.length ? comptes.map(c => {
          const sc = c.solde < 0 ? 'var(--c-error)' : c.solde > 0 ? 'var(--c-success)' : 'var(--c-text-3)';
          const sdisplay = (c.solde >= 0 ? '+' : '') + new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(c.solde);
          return `
            <div style="display:flex;align-items:center;gap:12px;padding:12px 16px;
                        border-bottom:1px solid var(--c-border-light)">
              <div class="bloc-icon ${c.color}" style="flex-shrink:0;width:32px;height:32px">
                <span class="material-icons-outlined" style="font-size:16px">${c.icon}</span>
              </div>
              <div style="flex:1">
                <div style="font-size:13px;font-weight:600;color:var(--c-text-1)">${c.regie}</div>
                <div style="font-size:11px;color:var(--c-text-4)">au ${new Date().toLocaleDateString('fr-FR')}</div>
              </div>
              <div style="font-size:15px;font-weight:800;color:${sc}">${sdisplay}</div>
            </div>`;
        }).join('') : `
          <div class="empty-state" style="padding:28px">
            ${Utils.icon('account_balance')}<div class="empty-state-title">Aucun compte associé</div>
          </div>`}
      </div>`;

    // ── Documents & Messages row ───────────────────────────
    const docCategories = [
      { name: 'Attestation CAF',        count: '2 docs', status: 'ok',   icon: 'picture_as_pdf' },
      { name: 'Justificatif de domicile',count: '1 doc',  status: 'ok',   icon: 'picture_as_pdf' },
      { name: "Avis d'imposition",       count: 'Expiré', status: 'warn', icon: 'warning' },
      { name: 'Carnet de santé',         count: 'Manquant',status: 'miss', icon: 'picture_as_pdf' },
    ];
    const statusColor = { ok:'var(--c-success)', warn:'var(--c-warning)', miss:'var(--c-error)' };
    const statusBg    = { ok:'var(--c-success-light)', warn:'var(--c-warning-light)', miss:'var(--c-error-light)' };

    const documentsHtml = `
      <div class="bloc">
        <div class="bloc-header">
          <div class="bloc-icon" style="background:var(--c-error-light)">
            <span class="material-icons-outlined" style="color:var(--c-error)">description</span>
          </div>
          <span class="bloc-title">Documents</span>
          <button class="btn btn-ghost btn-sm" style="margin-left:auto"
                  onclick="SyntheseFamillePage._switchTab(document.querySelector('[data-tab=documents]'),'documents',${f.id})">
            <span class="material-icons-outlined" style="font-size:14px">open_in_new</span> Gérer
          </button>
        </div>
        ${docCategories.map(d => `
          <div style="display:flex;align-items:center;gap:12px;padding:10px 16px;
                      border-bottom:1px solid var(--c-border-light)">
            <div style="width:30px;height:30px;border-radius:var(--r-md);
                        background:${statusBg[d.status]};
                        display:flex;align-items:center;justify-content:center;flex-shrink:0">
              <span class="material-icons-outlined" style="font-size:15px;color:${statusColor[d.status]}">${d.icon}</span>
            </div>
            <div style="flex:1;font-size:13px;color:var(--c-text-1)">${d.name}</div>
            <span style="font-size:11px;font-weight:600;color:${statusColor[d.status]}">${d.count}</span>
          </div>`).join('')}
      </div>`;

    const msgs = messages || { recus: 0, envoyes: 0, dernier_recu: null, dernier_envoye: null };
    const messagesHtml = `
      <div class="bloc">
        <div class="bloc-header">
          <div class="bloc-icon" style="background:var(--c-info-light,#EBF5FE)">
            <span class="material-icons-outlined" style="color:var(--c-info,#1976D2)">chat</span>
          </div>
          <span class="bloc-title">Messages</span>
          <button class="btn btn-ghost btn-sm" style="margin-left:auto">
            <span class="material-icons-outlined" style="font-size:14px">open_in_new</span> Messagerie
          </button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1px 1fr;min-height:120px">
          <div style="padding:18px">
            <div style="font-size:10px;font-weight:700;color:var(--c-text-4);text-transform:uppercase;margin-bottom:10px">Reçus</div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
              <div style="width:34px;height:34px;border-radius:50%;background:var(--c-primary-light);
                          display:flex;align-items:center;justify-content:center;flex-shrink:0">
                <span class="material-icons-outlined" style="font-size:17px;color:var(--c-primary)">move_to_inbox</span>
              </div>
              <div>
                <div style="font-size:22px;font-weight:800;color:var(--c-primary)">${msgs.recus}</div>
                <div style="font-size:10px;color:var(--c-text-4)">messages reçus</div>
              </div>
            </div>
            ${msgs.dernier_recu ? `<div style="font-size:11px;color:var(--c-text-4)">Dernier reçu : <strong>${Utils.formatDate(msgs.dernier_recu)}</strong></div>` : ''}
          </div>
          <div style="background:var(--c-border-light)"></div>
          <div style="padding:18px">
            <div style="font-size:10px;font-weight:700;color:var(--c-text-4);text-transform:uppercase;margin-bottom:10px">Envoyés</div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
              <div style="width:34px;height:34px;border-radius:50%;background:var(--c-success-light);
                          display:flex;align-items:center;justify-content:center;flex-shrink:0">
                <span class="material-icons-outlined" style="font-size:17px;color:var(--c-success)">send</span>
              </div>
              <div>
                <div style="font-size:22px;font-weight:800;color:var(--c-success)">${msgs.envoyes}</div>
                <div style="font-size:10px;color:var(--c-text-4)">messages envoyés</div>
              </div>
            </div>
            ${msgs.dernier_envoye ? `<div style="font-size:11px;color:var(--c-text-4)">Dernier envoi : <strong>${Utils.formatDate(msgs.dernier_envoye)}</strong></div>` : ''}
          </div>
        </div>
      </div>`;

    return `
      <div style="display:flex;flex-direction:column;gap:16px;padding:16px">
        ${membresHtml}
        ${contactsHtml}
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
          ${revenusHtml}
          ${comptesHtml}
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
          ${documentsHtml}
          ${messagesHtml}
        </div>
      </div>`;
  },

  _membreItem(prenom, nom, sexe, dob, roleKey, roleLabel, clickable, familleId, respNum, customOnclick) {
    const isF = sexe === 'F';
    const color = roleKey === 'r1' ? 'var(--c-primary)' : roleKey === 'r2' ? 'var(--c-purple)' : isF ? 'var(--c-teal)' : 'var(--c-success)';
    const bgColor = roleKey === 'r1' ? 'var(--c-primary-light)' : roleKey === 'r2' ? 'var(--c-purple-light)' : isF ? 'var(--c-teal-light,#E0F5F7)' : 'var(--c-success-light)';
    const initials = (prenom[0] + nom[0]).toUpperCase();
    const ageStr = dob ? (() => {
      const d = new Date(dob);
      const age = Math.floor((Date.now() - d) / (1000*60*60*24*365.25));
      return `${age} ans · ${isF ? 'Femme' : 'Homme'} · né${isF?'e':''} le ${d.toLocaleDateString('fr-FR')}`;
    })() : '';
    const roleColors = { r1:'var(--c-primary)', r2:'var(--c-purple)', enf:'var(--c-teal,#0097A7)' };
    const roleBg    = { r1:'var(--c-primary-light)', r2:'var(--c-purple-light)', enf:'var(--c-teal-light,#E0F5F7)' };
    return `
      <div style="display:flex;align-items:center;gap:10px;padding:8px 0;
                  ${clickable ? 'cursor:pointer;' : ''}
                  border-bottom:1px solid var(--c-border-light)"
           ${clickable ? `onclick="${customOnclick || `Nav.openIndividu({id:${respNum},prenom:'${prenom}',nom:'${nom}'})`}"
             onmouseover="this.style.background='var(--c-bg)'" onmouseout="this.style.background=''"` : ''}>
        <div style="width:32px;height:32px;border-radius:50%;background:${bgColor};color:${color};
                    display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0">
          ${initials}
        </div>
        <div style="flex:1;min-width:0">
          <div style="font-size:13px;font-weight:600;color:var(--c-text-1)">${nom} ${prenom}</div>
          ${ageStr ? `<div style="font-size:11px;color:var(--c-text-4)">${ageStr}</div>` : ''}
        </div>
        <span style="font-size:10px;font-weight:700;padding:2px 7px;border-radius:10px;
                     background:${roleBg[roleKey]||roleBg.enf};color:${roleColors[roleKey]||roleColors.enf}">
          ${roleLabel}
        </span>
      </div>`;
  },

  _coordBlock(f, num) {
    const prenom = num === 1 ? f.prenom_r1 : f.prenom_r2;
    const mobile = num === 1 ? f.mobile_r1 : f.mobile_r2;
    const fixe   = num === 1 ? f.fixe_r1   : f.fixe_r2;
    const email  = num === 1 ? f.email_r1  : f.email_r2;
    const prof   = num === 1 ? f.profession_r1 : f.profession_r2;
    const dob    = num === 1 ? f.dob_r1    : f.dob_r2;
    const sexe   = num === 1 ? f.sexe_r1   : f.sexe_r2;
    const isF    = sexe === 'F';
    const color  = num === 1 ? 'var(--c-primary)' : 'var(--c-purple)';
    const bg     = num === 1 ? 'var(--c-primary-light)' : 'var(--c-purple-light)';
    const initials = (prenom[0] + f.nom[0]).toUpperCase();
    return `
      <div style="margin-bottom:12px;padding-bottom:12px;
                  ${f.prenom_r2 && num === 1 ? 'border-bottom:1px solid var(--c-border-light)' : ''}">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
          <div style="width:28px;height:28px;border-radius:50%;background:${bg};color:${color};
                      display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;flex-shrink:0">
            ${initials}
          </div>
          <div>
            <div style="font-size:12px;font-weight:700;color:var(--c-text-1)">${f.nom} ${prenom}</div>
            <div style="font-size:10px;color:var(--c-text-4)">Responsable ${num} · ${isF?'F':'M'}</div>
          </div>
        </div>
        ${mobile ? `<div style="display:flex;align-items:center;gap:8px;padding:3px 0;font-size:12px">
          <span class="material-icons-outlined" style="font-size:14px;color:var(--c-text-3)">phone_iphone</span>
          <span style="color:var(--c-text-4);min-width:60px">Portable</span>
          <span style="font-weight:500;color:var(--c-text-1)">${mobile}</span>
        </div>` : ''}
        ${fixe ? `<div style="display:flex;align-items:center;gap:8px;padding:3px 0;font-size:12px">
          <span class="material-icons-outlined" style="font-size:14px;color:var(--c-text-3)">phone</span>
          <span style="color:var(--c-text-4);min-width:60px">Fixe</span>
          <span style="font-weight:500;color:var(--c-text-1)">${fixe}</span>
        </div>` : ''}
        ${prof ? `<div style="display:flex;align-items:center;gap:8px;padding:3px 0;font-size:12px">
          <span class="material-icons-outlined" style="font-size:14px;color:var(--c-text-3)">work</span>
          <span style="color:var(--c-text-4);min-width:60px">Profession</span>
          <span style="font-weight:500;color:var(--c-text-1)">${prof}</span>
        </div>` : ''}
      </div>`;
  },

  // ── MEMBRES panel ───────────────────────────────────────────
  _renderMembresPanel(f, enfants) {
    return `<div style="display:flex;flex-direction:column;gap:16px;padding:16px">
      <div class="bloc">
        <div class="bloc-header">
          <div class="bloc-icon purple"><span class="material-icons-outlined">child_care</span></div>
          <span class="bloc-title">Enfants du dossier</span>
          <button class="btn btn-primary btn-sm" style="margin-left:auto">
            <span class="material-icons-outlined">add</span>Ajouter un enfant
          </button>
        </div>
        ${enfants.length ? `<table class="data-table">
          <thead><tr>
            <th></th><th>Prénom / Nom</th><th>Genre</th><th>Date de naissance</th><th>Âge</th><th>Régime alimentaire</th><th>Vaccins</th><th></th>
          </tr></thead>
          <tbody>
            ${enfants.map((e, ei) => `<tr style="cursor:pointer" onclick="Nav.openEnfant(MockData.enfants[${f.id}][${ei}], MockData.familles.find(x=>x.id===${f.id}))">
              <td style="width:42px;padding:10px 8px 10px 14px">
                <div class="avatar sm ${e.sexe==='F'?'purple':'blue'}">${e.prenom[0]+e.nom[0]}</div>
              </td>
              <td><div style="font-weight:600;color:var(--c-text-1)">${e.prenom} ${e.nom}</div></td>
              <td>${Utils.chip(e.sexe==='F'?'Féminin':'Masculin', e.sexe==='F'?'purple':'blue')}</td>
              <td>${Utils.formatDate(e.date_naissance)}</td>
              <td><strong>${e.age}</strong> ans</td>
              <td>${e.regime_alimentaire.length ? e.regime_alimentaire.map(r=>Utils.chip(r,'orange')).join(' ') : '<span style="color:var(--c-text-4);font-size:12px">—</span>'}</td>
              <td>${e.vaccins_a_jour ? Utils.chip('À jour','green') : Utils.chip('À mettre à jour','orange')}</td>
              <td><div style="display:flex;gap:2px">
                <button class="icon-btn"><span class="material-icons-outlined">edit</span></button>
                <button class="icon-btn danger"><span class="material-icons-outlined">delete_outline</span></button>
              </div></td>
            </tr>`).join('')}
          </tbody>
        </table>` : `<div class="empty-state" style="padding:48px">
          ${Utils.icon('child_care')}<div class="empty-state-title">Aucun enfant</div>
          <div class="empty-state-sub">Cliquez sur "Ajouter un enfant" pour commencer</div>
        </div>`}
      </div>
    </div>`;
  },

  // ── BANCAIRES panel ─────────────────────────────────────────
  _renderBancairesPanel(f) {
    const bancaires = MockData.bancaire[f.id] || [];
    // Full list of régies derived from comptes (same source of truth)
    const allRegies = (MockData.comptes[f.id] || []).map(c => ({ id: c.id, nom: c.regie, icon: c.icon, color: c.color }));

    const responsables = [
      { num: 1, prenom: f.prenom_r1 },
      ...(f.prenom_r2 ? [{ num: 2, prenom: f.prenom_r2 }] : [])
    ];
    const cols = responsables.length;

    const _respBloc = ({ num, prenom }) => {
      const color    = num === 1 ? 'var(--c-primary)' : 'var(--c-purple)';
      const bg       = num === 1 ? 'var(--c-primary-light)' : 'var(--c-purple-light)';
      const initials = (prenom[0] + f.nom[0]).toUpperCase();
      // mandats for this responsable, keyed by régie name
      const mandats  = bancaires.filter(b => b.responsable.includes(`R${num}`));
      const refBanc  = mandats[0]; // shared reference (IBAN/BIC/domiciliation)
      const mandatsByRegie = Object.fromEntries(mandats.map(m => [m.regie, m]));
      const mandatsCount = mandats.filter(m => m.rum).length;

      return `
        <div class="bloc" style="padding:0;align-self:start">

          <!-- ── Responsable header ── -->
          <div style="display:flex;align-items:center;gap:12px;padding:14px 18px;
                      border-bottom:1px solid var(--c-border-light)">
            <div style="width:36px;height:36px;border-radius:50%;background:${bg};color:${color};
                        display:flex;align-items:center;justify-content:center;
                        font-size:13px;font-weight:700;flex-shrink:0">${initials}</div>
            <div style="flex:1">
              <div style="font-size:14px;font-weight:700;color:var(--c-text-1)">${prenom} ${f.nom}</div>
              <div style="font-size:11px;color:var(--c-text-4)">Responsable ${num}</div>
            </div>
          </div>

          <!-- ── Référence bancaire ── -->
          <div style="background:var(--c-bg);padding:8px 18px;
                      display:flex;align-items:center;gap:8px;
                      border-bottom:1px solid var(--c-border-light)">
            <span style="font-size:11px;font-weight:700;color:var(--c-text-3);
                         text-transform:uppercase;letter-spacing:.06em;flex:1">Référence bancaire</span>
            <button class="icon-btn" title="Modifier" onclick="Utils.toast('Modifier la référence bancaire…','info')">
              <span class="material-icons-outlined" style="font-size:15px">edit</span>
            </button>
          </div>
          ${refBanc ? `
            <div class="form-grid fg-3" style="padding:12px 18px 4px;margin:0;
                         border-bottom:1px solid var(--c-border-light)">
              <div class="form-field">
                <label>IBAN</label>
                <input class="input mono" value="${refBanc.iban}" readonly style="font-size:11px">
              </div>
              <div class="form-field">
                <label>BIC</label>
                <input class="input mono" value="${refBanc.bic}" readonly style="font-size:11px">
              </div>
              <div class="form-field">
                <label>Domiciliation</label>
                <input class="input" value="${refBanc.domiciliation}" readonly style="font-size:11px">
              </div>
            </div>` : `
            <div style="padding:16px 18px;border-bottom:1px solid var(--c-border-light)">
              <button class="btn btn-ghost btn-sm" onclick="Utils.toast('Ajouter une référence bancaire…','info')">
                ${Utils.icon('add')} Ajouter une référence bancaire
              </button>
            </div>`}

          <!-- ── Régies header ── -->
          <div style="background:var(--c-bg);padding:8px 18px;
                      display:flex;align-items:center;gap:8px;
                      border-bottom:1px solid var(--c-border-light)">
            <span style="font-size:11px;font-weight:700;color:var(--c-text-3);
                         text-transform:uppercase;letter-spacing:.06em;flex:1">
              Régies (${mandatsCount}/${allRegies.length})
            </span>
            <button class="icon-btn" title="Historique bancaire"
                    onclick="Utils.toast('Historique bancaire…','info')">
              <span class="material-icons-outlined" style="font-size:15px">history</span>
            </button>
          </div>

          <!-- ── Régie items ── -->
          ${allRegies.map(regie => {
            const m = mandatsByRegie[regie.nom];
            const hasMandat = !!m;
            const btnDisabled = 'opacity:.4;cursor:not-allowed;pointer-events:none';
            return `
              <div style="padding:14px 18px;border-bottom:1px solid var(--c-border-light)">
                <!-- Régie name row -->
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:${hasMandat ? '12px' : '10px'}">
                  <div class="bloc-icon ${regie.color}" style="width:26px;height:26px;flex-shrink:0">
                    <span class="material-icons-outlined" style="font-size:14px">${regie.icon}</span>
                  </div>
                  <span style="font-size:13px;font-weight:700;color:var(--c-text-1);flex:1">${regie.nom}</span>
                  ${hasMandat
                    ? (m.mandat_valide ? Utils.chip('Mandat validé','green') : Utils.chip('Non validé','orange'))
                    : Utils.chip('Aucun mandat','gray')}
                </div>

                <!-- Fields (dashes if no mandat) -->
                <div class="form-grid fg-4" style="padding:0;margin-bottom:10px">
                  <div class="form-field">
                    <label>RUM</label>
                    <input class="input mono" value="${hasMandat ? m.rum : '—'}" disabled
                           style="font-size:11px;${!hasMandat?'color:var(--c-text-4)':''}">
                  </div>
                  <div class="form-field">
                    <label>IBAN</label>
                    <input class="input mono" value="${hasMandat ? m.iban.slice(0,16)+'…' : '—'}" disabled
                           style="font-size:11px;${!hasMandat?'color:var(--c-text-4)':''}">
                  </div>
                  <div class="form-field">
                    <label>BIC</label>
                    <input class="input mono" value="${hasMandat ? m.bic : '—'}" disabled
                           style="font-size:11px;${!hasMandat?'color:var(--c-text-4)':''}">
                  </div>
                  <div class="form-field">
                    <label>Date d'effet</label>
                    <input class="input" value="${hasMandat ? Utils.formatDate(m.date_effet) : '—'}" disabled
                           style="font-size:11px;${!hasMandat?'color:var(--c-text-4)':''}">
                  </div>
                </div>

                <!-- Débiteur par défaut (only when mandat exists) -->
                ${hasMandat ? `
                  <label style="display:flex;align-items:center;gap:8px;font-size:12px;
                                color:var(--c-text-2);cursor:pointer;margin-bottom:10px">
                    <input type="checkbox" ${m.debiteur_defaut ? 'checked' : ''}
                           style="accent-color:var(--c-primary)">
                    Débiteur par défaut
                  </label>` : ''}

                <!-- Action buttons -->
                <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap">
                  <button class="btn btn-ghost btn-sm" style="${hasMandat?'':''+btnDisabled}"
                          title="Imprimer le mandat" onclick="${hasMandat?'Utils.toast(\'Imprimer le mandat…\',\'info\')':''}">
                    ${Utils.icon('print')} Imprimer
                  </button>
                  <button class="btn btn-sm"
                          style="${hasMandat
                            ? (m.mandat_valide
                               ? 'background:var(--c-success-light);color:var(--c-success);border:none'
                               : 'background:var(--c-warning-light);color:var(--c-warning);border:none')
                            : 'background:var(--c-primary-light);color:var(--c-primary);border:none;font-weight:700'}"
                          onclick="SyntheseFamillePage._openValiderMandat('${regie.nom}')"
                          title="${hasMandat ? 'Valider le mandat' : 'Ajouter un mandat'}">
                    ${Utils.icon(hasMandat ? (m.mandat_valide ? 'check_circle' : 'pending') : 'add')}
                    ${hasMandat ? (m.mandat_valide ? 'Validé' : 'Valider') : 'Ajouter un mandat'}
                  </button>
                  <button class="btn btn-ghost btn-sm" style="${hasMandat?'':''+btnDisabled}"
                          title="Associer un PDF"
                          onclick="${hasMandat ? `SyntheseFamillePage._openAssocierMandat('${regie.nom}')` : ''}">
                    ${Utils.icon('attach_file')} PDF
                  </button>
                  <button class="btn btn-ghost btn-sm" style="${hasMandat?'':''+btnDisabled}"
                          title="Visualiser le mandat"
                          onclick="${hasMandat ? `SyntheseFamillePage._openVisualiserMandat('${regie.nom}')` : ''}">
                    ${Utils.icon('visibility')} Visualiser
                  </button>
                  <button class="btn btn-ghost btn-sm"
                          title="Ajouter une période de suspension"
                          onclick="Utils.toast('Ajouter une période de suspension…','info')">
                    ${Utils.icon('pause_circle')} Suspension
                  </button>
                </div>

                <!-- Périodes de suspension -->
                ${hasMandat && m.periodes_suspension && m.periodes_suspension.length ? `
                  <div style="margin-top:10px;display:flex;flex-direction:column;gap:4px">
                    ${m.periodes_suspension.map(p => `
                      <div style="display:flex;align-items:center;gap:8px;padding:7px 10px;
                                  background:var(--c-warning-light);border-radius:var(--r-md);font-size:12px">
                        <span class="material-icons-outlined" style="font-size:14px;color:var(--c-warning)">pause_circle</span>
                        <span style="color:var(--c-text-2);flex:1">${Utils.formatDate(p.debut)} → ${Utils.formatDate(p.fin)}</span>
                        <span style="color:var(--c-text-4)">${p.motif}</span>
                        <button class="icon-btn" onclick="Utils.toast('Supprimer…','info')">
                          <span class="material-icons-outlined" style="font-size:13px">close</span>
                        </button>
                      </div>`).join('')}
                  </div>` : ''}
              </div>`;
          }).join('')}

        </div>`;
    };

    return `<div style="padding:16px">
      <div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:16px;align-items:start">
        ${responsables.map(_respBloc).join('')}
      </div>
    </div>`;
  },

  // ── COMPTES panel ───────────────────────────────────────────
  _renderComptesPanel(f) {
    const comptes = MockData.comptes[f.id] || [];

    if (!comptes.length) {
      return `<div style="display:flex;flex-direction:column;gap:16px;padding:16px">
        <div class="bloc">
          <div class="bloc-header">
            <div class="bloc-icon"><span class="material-icons-outlined">receipt_long</span></div>
            <span class="bloc-title">Comptes par régie</span>
          </div>
          <div class="empty-state" style="padding:48px">
            ${Utils.icon('receipt_long')}
            <div class="empty-state-title">Aucun compte associé</div>
            <div class="empty-state-sub">Les comptes apparaîtront après la première facturation</div>
          </div>
        </div>
      </div>`;
    }

    // Global summary row
    const totalSolde = comptes.reduce((s, c) => s + c.solde, 0);
    const soldeColor = totalSolde < 0 ? 'var(--c-error)' : totalSolde > 0 ? 'var(--c-success)' : 'var(--c-text-2)';

    return `<div style="display:flex;flex-direction:column;gap:16px;padding:16px">
      <!-- Summary cards -->
      <div style="display:grid;grid-template-columns:repeat(${comptes.length},1fr);gap:12px">
        ${comptes.map(c => {
          const sc = c.solde < 0 ? 'error' : c.solde > 0 ? 'success' : 'text-4';
          const sdisplay = (c.solde > 0 ? '+' : '') + new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(c.solde);
          return `
            <div class="bloc" style="cursor:pointer;transition:box-shadow var(--t-fast)"
                 onmouseover="this.style.boxShadow='0 4px 16px rgba(0,0,0,.1)'"
                 onmouseout="this.style.boxShadow=''"
                 onclick="document.getElementById('sfp-compte-${c.id}').scrollIntoView({behavior:'smooth'})">
              <div style="padding:16px 18px">
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
                  <div class="bloc-icon ${c.color}" style="flex-shrink:0">
                    <span class="material-icons-outlined">${c.icon}</span>
                  </div>
                  <div style="font-size:13px;font-weight:600;color:var(--c-text-1);line-height:1.3">${c.regie}</div>
                </div>
                <div style="font-size:22px;font-weight:800;color:var(--c-${sc})">${sdisplay}</div>
                <div style="font-size:11px;color:var(--c-text-4);margin-top:4px">Solde actuel</div>
                <div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--c-border-light);
                            display:flex;justify-content:space-between;align-items:center">
                  <span style="font-size:11px;color:var(--c-text-4)">${c.mode_paiement}</span>
                  ${c.solde < 0
                    ? Utils.chip('Solde débiteur', 'red')
                    : c.solde > 0
                      ? Utils.chip('Avoir', 'green')
                      : Utils.chip('Soldé', 'blue')}
                </div>
              </div>
            </div>`;
        }).join('')}
      </div>

      <!-- Global balance banner -->
      <div class="infobanner ${totalSolde < 0 ? 'error' : totalSolde > 0 ? 'success' : 'info'}"
           style="margin-bottom:0">
        ${Utils.icon(totalSolde < 0 ? 'warning_amber' : 'check_circle')}
        <span>
          Solde global famille :
          <strong style="color:${soldeColor}">
            ${(totalSolde > 0 ? '+' : '') + new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(totalSolde)}
          </strong>
          ${totalSolde < 0
            ? `— <strong>${Math.abs(totalSolde).toFixed(2).replace('.',',')} €</strong> restant à régler`
            : totalSolde > 0 ? '— Avoir disponible' : '— Aucun impayé'}
        </span>
      </div>

      <!-- Per-régie detail blocs -->
      ${comptes.map(c => {
        const impayees = c.lignes.filter(l => l.type === 'facture' && l.statut === 'impayee');
        return `
          <div class="bloc" id="sfp-compte-${c.id}">
            <div class="bloc-header">
              <div class="bloc-icon ${c.color}"><span class="material-icons-outlined">${c.icon}</span></div>
              <span class="bloc-title">${c.regie}</span>
              ${impayees.length ? `
                <span class="bloc-count" style="background:var(--c-error-light);color:var(--c-error)">
                  ${impayees.length} impayé${impayees.length > 1 ? 's' : ''}
                </span>` : `
                <span class="bloc-count" style="background:var(--c-success-light);color:var(--c-success)">
                  À jour
                </span>`}
              <div style="margin-left:auto;display:flex;gap:6px">
                <button class="btn btn-ghost btn-sm" onclick="Utils.toast('Export PDF…','info')">
                  ${Utils.icon('picture_as_pdf')} Export
                </button>
                <button class="btn btn-ghost btn-sm" onclick="Utils.toast('Nouveau règlement…','info')">
                  ${Utils.icon('add')} Règlement
                </button>
              </div>
            </div>

            <table class="data-table">
              <thead><tr>
                <th>Date</th>
                <th>Libellé</th>
                <th style="text-align:right">Débit</th>
                <th style="text-align:right">Crédit</th>
                <th>Statut</th>
                <th></th>
              </tr></thead>
              <tbody>
                ${c.lignes.map(l => {
                  const isDebit = l.montant < 0;
                  const amt = new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(Math.abs(l.montant));
                  const statutMap = {
                    impayee:  ['error',   'Impayée'],
                    soldee:   ['success', 'Soldée'],
                    encaisse: ['active',  'Encaissé'],
                    attente:  ['pending', 'En attente'],
                  };
                  const [badgeCls, badgeLabel] = statutMap[l.statut] || ['info', l.statut];
                  return `
                    <tr>
                      <td style="font-size:11px;color:var(--c-text-3)">${Utils.formatDate(l.date)}</td>
                      <td>
                        <div style="display:flex;align-items:center;gap:8px">
                          <span class="material-icons-outlined" style="font-size:15px;color:var(--c-${isDebit?'error':'success'})">
                            ${isDebit ? 'remove_circle_outline' : 'add_circle_outline'}
                          </span>
                          <span style="font-size:13px;color:var(--c-text-1)">${l.libelle}</span>
                        </div>
                      </td>
                      <td style="text-align:right;font-weight:600;color:var(--c-error)">
                        ${isDebit ? amt : '—'}
                      </td>
                      <td style="text-align:right;font-weight:600;color:var(--c-success)">
                        ${!isDebit ? amt : '—'}
                      </td>
                      <td>${Utils.badge(badgeLabel, badgeCls)}</td>
                      <td>
                        <button class="icon-btn" title="Détail" onclick="Utils.toast('Détail pièce…','info')">
                          <span class="material-icons-outlined">receipt_long</span>
                        </button>
                      </td>
                    </tr>`;
                }).join('')}
              </tbody>
              <tfoot>
                <tr style="background:var(--c-bg);font-weight:700">
                  <td colspan="2" style="padding:10px 14px;font-size:12px;color:var(--c-text-3)">Solde</td>
                  <td style="text-align:right;padding:10px 14px;color:${c.solde<0?'var(--c-error)':'var(--c-success)'}">
                    ${c.solde < 0 ? new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(Math.abs(c.solde)) : '—'}
                  </td>
                  <td style="text-align:right;padding:10px 14px;color:${c.solde>0?'var(--c-success)':'var(--c-text-4)'}">
                    ${c.solde > 0 ? new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(c.solde) : '—'}
                  </td>
                  <td colspan="2"></td>
                </tr>
              </tfoot>
            </table>

            <div style="padding:12px 16px;border-top:1px solid var(--c-border-light);
                        display:flex;align-items:center;gap:16px;font-size:12px;color:var(--c-text-4)">
              <span>${Utils.icon('payment')} Dernier paiement : <strong>${Utils.formatDate(c.dernier_paiement)}</strong></span>
              ${c.echeance ? `<span>${Utils.icon('schedule')} Prochaine échéance : <strong>${Utils.formatDate(c.echeance)}</strong></span>` : ''}
            </div>
          </div>`;
      }).join('')}
    </div>`;
  },

  // ── DOCUMENTS panel ─────────────────────────────────────────
  _renderDocumentsPanel() {
    const docs = [
      { name:'Justificatif_domicile_dupont.pdf', size:'246 Ko', date:'15/03/2025', type:'pdf', category:'Justificatif domicile' },
      { name:'Avis_impots_2024.pdf',              size:'418 Ko', date:'15/03/2025', type:'pdf', category:'Avis d\'imposition' },
      { name:'Carte_caf_dupont.jpg',              size:'184 Ko', date:'15/03/2025', type:'img', category:'Attestation CAF' },
    ];
    return `<div style="display:flex;flex-direction:column;gap:16px;padding:16px">
      <div class="upload-zone" id="sfp-drop" ondragover="event.preventDefault();this.classList.add('drag-over')"
           ondragleave="this.classList.remove('drag-over')" ondrop="event.preventDefault();this.classList.remove('drag-over')">
        <span class="material-icons-outlined">upload_file</span>
        <div class="upload-title">Glisser-déposer vos fichiers ici</div>
        <div class="upload-sub">ou cliquez pour sélectionner · PDF, JPG, PNG · Max 10 Mo</div>
        <button class="btn btn-primary btn-sm" style="margin-top:4px">
          ${Utils.icon('folder_open')} Parcourir
        </button>
      </div>
      <div class="bloc">
        <div class="bloc-header">
          ${Utils.icon('folder')}
          <span class="bloc-title">Documents ajoutés</span>
          <span style="margin-left:auto;font-size:11px;color:var(--c-text-4)">${docs.length} fichiers</span>
        </div>
        ${docs.map(d => `
          <div class="doc-item">
            <div class="doc-icon ${d.type}">
              <span class="material-icons-outlined">${d.type==='pdf'?'picture_as_pdf':'image'}</span>
            </div>
            <div style="flex:1;min-width:0">
              <div class="doc-name">${d.name}</div>
              <div class="doc-meta">${d.size} · Ajouté le ${d.date}</div>
            </div>
            <span class="doc-category">${d.category}</span>
            <div style="display:flex;gap:4px;margin-left:12px">
              <button class="icon-btn"><span class="material-icons-outlined">visibility</span></button>
              <button class="icon-btn"><span class="material-icons-outlined">download</span></button>
              <button class="icon-btn danger"><span class="material-icons-outlined">delete_outline</span></button>
            </div>
          </div>`).join('')}
      </div>
    </div>`;
  },

  // ── MODAL helpers ────────────────────────────────────────────
  _injectModalCss() {
    if (document.getElementById('sfp-modal-css')) return;
    const s = document.createElement('style');
    s.id = 'sfp-modal-css';
    s.textContent = `
      .sfp-overlay {
        position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:900;
        display:flex;align-items:center;justify-content:center;
        animation:sfp-fade-in .15s ease;
      }
      @keyframes sfp-fade-in { from{opacity:0} to{opacity:1} }
      .sfp-modal {
        background:var(--c-surface);border-radius:var(--r-lg);
        box-shadow:0 20px 60px rgba(0,0,0,.25);
        width:460px;max-width:calc(100vw - 32px);
        animation:sfp-slide-up .18s ease;overflow:hidden;
      }
      .sfp-modal.lg { width:780px; }
      @keyframes sfp-slide-up { from{transform:translateY(24px);opacity:0} to{transform:none;opacity:1} }
      .sfp-modal-header {
        display:flex;align-items:center;gap:12px;
        padding:18px 20px;border-bottom:1px solid var(--c-border-light);
      }
      .sfp-modal-header .sfp-modal-title {
        flex:1;font-size:15px;font-weight:700;color:var(--c-text-1);
      }
      .sfp-modal-header .sfp-modal-sub {
        font-size:12px;color:var(--c-text-4);margin-top:2px;
      }
      .sfp-modal-body { padding:20px; }
      .sfp-modal-footer {
        display:flex;align-items:center;gap:8px;justify-content:flex-end;
        padding:14px 20px;border-top:1px solid var(--c-border-light);
        background:var(--c-bg);
      }
      .sfp-pdf-viewer {
        background:#3a3a3a;min-height:480px;display:flex;flex-direction:column;
        align-items:center;justify-content:center;gap:8px;
      }
    `;
    document.head.appendChild(s);
  },

  _closeModal() {
    const el = document.getElementById('sfp-modal-root');
    if (el) el.remove();
  },

  _showModal(html) {
    this._injectModalCss();
    this._closeModal();
    const root = document.createElement('div');
    root.id = 'sfp-modal-root';
    root.innerHTML = html;
    document.body.appendChild(root);
  },

  _openValiderMandat(regieName) {
    this._showModal(`
      <div class="sfp-overlay" onclick="SyntheseFamillePage._closeModal()">
        <div class="sfp-modal" onclick="event.stopPropagation()">
          <div class="sfp-modal-header">
            <div class="bloc-icon blue" style="flex-shrink:0">
              <span class="material-icons-outlined">check_circle</span>
            </div>
            <div>
              <div class="sfp-modal-title">Valider le mandat</div>
              <div class="sfp-modal-sub">${regieName}</div>
            </div>
            <button class="icon-btn" style="margin-left:auto" onclick="SyntheseFamillePage._closeModal()">
              <span class="material-icons-outlined">close</span>
            </button>
          </div>
          <div class="sfp-modal-body">
            <div class="form-field">
              <label>Date de signature <span style="color:var(--c-error)">*</span></label>
              <input type="date" class="input" id="sfp-val-date"
                     value="${new Date().toISOString().slice(0,10)}">
              <span class="hint">Date à laquelle le mandat a été signé par le débiteur</span>
            </div>
          </div>
          <div class="sfp-modal-footer">
            <button class="btn btn-ghost" onclick="SyntheseFamillePage._closeModal()">Annuler</button>
            <button class="btn btn-primary" onclick="SyntheseFamillePage._submitValiderMandat('${regieName}')">
              <span class="material-icons-outlined" style="font-size:16px">check</span> Enregistrer
            </button>
          </div>
        </div>
      </div>`);
  },

  _submitValiderMandat(regieName) {
    const date = document.getElementById('sfp-val-date')?.value;
    if (!date) { Utils.toast('Veuillez saisir une date de signature', 'error'); return; }
    this._closeModal();
    Utils.toast(`Mandat validé pour ${regieName} — signé le ${new Date(date).toLocaleDateString('fr-FR')}`, 'success');
  },

  _openAssocierMandat(regieName) {
    this._showModal(`
      <div class="sfp-overlay" onclick="SyntheseFamillePage._closeModal()">
        <div class="sfp-modal" onclick="event.stopPropagation()">
          <div class="sfp-modal-header">
            <div class="bloc-icon" style="flex-shrink:0;background:var(--c-info-light,#EBF5FE)">
              <span class="material-icons-outlined" style="color:var(--c-info,#1976D2)">attach_file</span>
            </div>
            <div>
              <div class="sfp-modal-title">Associer un PDF</div>
              <div class="sfp-modal-sub">${regieName}</div>
            </div>
            <button class="icon-btn" style="margin-left:auto" onclick="SyntheseFamillePage._closeModal()">
              <span class="material-icons-outlined">close</span>
            </button>
          </div>
          <div class="sfp-modal-body">
            <div class="form-field">
              <label>Fichier PDF du mandat <span style="color:var(--c-error)">*</span></label>
              <div class="upload-zone" style="padding:24px;cursor:pointer"
                   onclick="document.getElementById('sfp-assoc-file').click()"
                   ondragover="event.preventDefault();this.classList.add('drag-over')"
                   ondragleave="this.classList.remove('drag-over')"
                   ondrop="event.preventDefault();this.classList.remove('drag-over');SyntheseFamillePage._onAssocierFile(event.dataTransfer.files[0])">
                <span class="material-icons-outlined" style="font-size:32px">upload_file</span>
                <div class="upload-title" style="font-size:13px">Cliquer ou glisser un fichier</div>
                <div class="upload-sub">PDF uniquement · Max 10 Mo</div>
              </div>
              <input type="file" id="sfp-assoc-file" accept=".pdf" style="display:none"
                     onchange="SyntheseFamillePage._onAssocierFile(this.files[0])">
              <div id="sfp-assoc-preview" style="display:none;margin-top:10px;
                   display:flex;align-items:center;gap:10px;padding:10px 12px;
                   background:var(--c-bg);border-radius:var(--r-md);border:1px solid var(--c-border-light)">
                <span class="material-icons-outlined" style="color:var(--c-error)">picture_as_pdf</span>
                <span id="sfp-assoc-filename" style="font-size:12px;color:var(--c-text-1);flex:1"></span>
                <span id="sfp-assoc-filesize" style="font-size:11px;color:var(--c-text-4)"></span>
              </div>
            </div>
          </div>
          <div class="sfp-modal-footer">
            <button class="btn btn-ghost" onclick="SyntheseFamillePage._closeModal()">Annuler</button>
            <button class="btn btn-primary" onclick="SyntheseFamillePage._submitAssocierMandat('${regieName}')">
              <span class="material-icons-outlined" style="font-size:16px">save</span> Enregistrer
            </button>
          </div>
        </div>
      </div>`);
  },

  _onAssocierFile(file) {
    if (!file) return;
    const preview  = document.getElementById('sfp-assoc-preview');
    const nameEl   = document.getElementById('sfp-assoc-filename');
    const sizeEl   = document.getElementById('sfp-assoc-filesize');
    if (preview)  preview.style.display = 'flex';
    if (nameEl)   nameEl.textContent = file.name;
    if (sizeEl)   sizeEl.textContent = (file.size / 1024).toFixed(0) + ' Ko';
    document.getElementById('sfp-assoc-file')._file = file;
  },

  _submitAssocierMandat(regieName) {
    const input = document.getElementById('sfp-assoc-file');
    const file  = input?._file || input?.files?.[0];
    if (!file) { Utils.toast('Veuillez sélectionner un fichier PDF', 'error'); return; }
    this._closeModal();
    Utils.toast(`PDF associé au mandat ${regieName} — ${file.name}`, 'success');
  },

  _openVisualiserMandat(regieName) {
    this._showModal(`
      <div class="sfp-overlay" onclick="SyntheseFamillePage._closeModal()">
        <div class="sfp-modal lg" onclick="event.stopPropagation()">
          <div class="sfp-modal-header">
            <div class="bloc-icon" style="flex-shrink:0;background:var(--c-success-light)">
              <span class="material-icons-outlined" style="color:var(--c-success)">picture_as_pdf</span>
            </div>
            <div>
              <div class="sfp-modal-title">Visualiser le mandat SEPA</div>
              <div class="sfp-modal-sub">${regieName}</div>
            </div>
            <button class="icon-btn" style="margin-left:auto" onclick="SyntheseFamillePage._closeModal()">
              <span class="material-icons-outlined">close</span>
            </button>
          </div>
          <div class="sfp-modal-body" style="padding:0">
            <div class="sfp-pdf-viewer">
              <span class="material-icons-outlined" style="font-size:72px;color:#6a6a6a">description</span>
              <div style="color:#9a9a9a;font-size:14px;font-weight:600">Aperçu du mandat SEPA</div>
              <div style="color:#6a6a6a;font-size:12px">${regieName}</div>
              <div style="color:#555;font-size:11px;margin-top:4px">mandat_sepa_${regieName.toLowerCase().replace(/\s+/g,'-')}.pdf</div>
            </div>
          </div>
          <div class="sfp-modal-footer">
            <button class="btn btn-ghost" style="margin-right:auto"
                    onclick="SyntheseFamillePage._zoomPdf(-1)" title="Zoom −">
              <span class="material-icons-outlined">zoom_out</span>
            </button>
            <button class="btn btn-ghost"
                    onclick="SyntheseFamillePage._zoomPdf(1)" title="Zoom +">
              <span class="material-icons-outlined">zoom_in</span>
            </button>
            <button class="btn btn-ghost" onclick="Utils.toast('Téléchargement…','info')">
              <span class="material-icons-outlined" style="font-size:16px">download</span> Télécharger
            </button>
            <button class="btn btn-primary" onclick="SyntheseFamillePage._closeModal()">Fermer</button>
          </div>
        </div>
      </div>`);
  },

  _zoomPdf(dir) {
    // Placeholder — would adjust zoom on a real pdf-viewer
    Utils.toast(dir > 0 ? 'Zoom +' : 'Zoom −', 'info');
  },

  // ═══════════════════════════════════════════════════════════════
  //  ACTION MENU (three-dots)
  // ═══════════════════════════════════════════════════════════════
  _toggleActionMenu(event, familleId) {
    event.stopPropagation();
    document.getElementById('sfp-action-menu')?.remove();

    const notes    = (MockData.notes    && MockData.notes[familleId])    || { a_traiter: [], traitees: [] };
    const tags     = (MockData.tags     && MockData.tags[familleId])     || [];
    const nCount   = notes.a_traiter.length;
    const tCount   = tags.length;

    const badge = (n) => n
      ? '<span style="min-width:18px;height:18px;border-radius:99px;background:var(--c-primary);color:white;font-size:10px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;padding:0 5px;margin-left:auto">' + n + '</span>'
      : '';

    const ITEMS = [
      { icon: 'delete_outline',  label: 'Supprimer le dossier', action: 'supprimer', count: 0,      danger: true  },
      { icon: 'content_copy',    label: 'Doublons',             action: 'doublons',  count: 0,      danger: false },
      { icon: 'star_border',     label: 'Épingler',             action: 'epingler',  count: 0,      danger: false },
      { icon: 'note_add',        label: 'Notes',                action: 'notes',     count: nCount, danger: false },
      { icon: 'local_offer',     label: 'Étiquettes',           action: 'tags',      count: tCount, danger: false },
    ];

    const rect = event.currentTarget.getBoundingClientRect();
    const menu = document.createElement('div');
    menu.id = 'sfp-action-menu';
    menu.style.cssText = 'position:fixed;z-index:9999;background:var(--c-surface);border:1px solid var(--c-border);border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.14);min-width:220px;padding:6px 0;top:' + (rect.bottom + 6) + 'px;right:' + (window.innerWidth - rect.right) + 'px';

    menu.innerHTML = ITEMS.map(item => `
      <div onclick="SyntheseFamillePage._actionMenuClick('${item.action}',${familleId});event.stopPropagation()"
           style="display:flex;align-items:center;gap:10px;padding:9px 16px;cursor:pointer;
                  font-size:13px;font-weight:500;
                  color:${item.danger ? 'var(--c-error)' : 'var(--c-text-1)'};
                  transition:background var(--t-fast)"
           onmouseover="this.style.background='var(--c-bg)'"
           onmouseout="this.style.background='transparent'">
        <span class="material-icons-outlined" style="font-size:17px;color:${item.danger ? 'var(--c-error)' : 'var(--c-text-3)'}">${item.icon}</span>
        ${item.label}
        ${item.count ? badge(item.count) : ''}
      </div>`).join('');

    document.body.appendChild(menu);
    const close = (e) => { if (!menu.contains(e.target)) { menu.remove(); document.removeEventListener('click', close); } };
    setTimeout(() => document.addEventListener('click', close), 0);
  },

  _actionMenuClick(action, familleId) {
    document.getElementById('sfp-action-menu')?.remove();
    if      (action === 'supprimer') SyntheseFamillePage._confirmDeleteFamille(familleId);
    else if (action === 'doublons')  Router.go('/familles/' + familleId + '/doublons');
    else if (action === 'epingler')  Utils.toast('Dossier épinglé', 'success');
    else if (action === 'notes')     SyntheseFamillePage._openNotes(familleId);
    else if (action === 'tags')      SyntheseFamillePage._openTags(familleId);
  },

  // ═══════════════════════════════════════════════════════════════
  //  DELETE FAMILLE MODAL (same popup as in the edition page)
  // ═══════════════════════════════════════════════════════════════
  _confirmDeleteFamille(familleId) {
    const f        = MockData.familles.find(x => x.id === familleId) || {};
    const enfants  = MockData.enfants  ? (MockData.enfants[familleId]  || []) : [];
    const contacts = MockData.contacts ? (MockData.contacts[familleId] || []) : [];
    const comptes  = MockData.comptes  ? (MockData.comptes[familleId]  || []) : [];
    const factures = comptes.reduce((n, c) => n + c.lignes.filter(l => l.type === 'facture').length, 0);
    const membres  = [
      { prenom: f.prenom_r1, nom: f.nom, sexe: f.sexe_r1, dob: f.dob_r1, inscriptions: 2, autre_famille: false },
      ...(f.prenom_r2 ? [{ prenom: f.prenom_r2, nom: f.nom, sexe: f.sexe_r2, dob: f.dob_r2, inscriptions: 0, autre_famille: false }] : []),
      ...enfants.map(e => ({ prenom: e.prenom, nom: e.nom, sexe: e.sexe, dob: e.date_naissance, inscriptions: 1, autre_famille: false })),
    ];

    if (!document.getElementById('df-del-css')) {
      const s = document.createElement('style');
      s.id = 'df-del-css';
      s.textContent = `.df-del-overlay{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:900;display:flex;align-items:center;justify-content:center;animation:sfp-fade-in .15s ease}.df-del-modal{background:var(--c-surface);border-radius:var(--r-lg);box-shadow:0 20px 60px rgba(0,0,0,.3);width:560px;max-width:calc(100vw - 32px);max-height:85vh;display:flex;flex-direction:column;overflow:hidden;animation:sfp-slide-up .18s ease}`;
      document.head.appendChild(s);
    }

    document.getElementById('df-del-root')?.remove();
    const root = document.createElement('div');
    root.id = 'df-del-root';
    root.innerHTML = `
      <div class="df-del-overlay" onclick="document.getElementById('df-del-root').remove()">
        <div class="df-del-modal" onclick="event.stopPropagation()">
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

          <div style="overflow-y:auto;flex:1;padding:20px;display:flex;flex-direction:column;gap:16px">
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

            ${factures > 0 ? '<div class="infobanner error" style="margin:0">' + Utils.icon('warning_amber') + ' Ce dossier possède <strong>' + factures + ' facture(s)</strong> — la suppression est bloquée.</div>' : ''}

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

            <label style="display:flex;align-items:center;gap:10px;padding:12px 14px;
                          background:var(--c-bg);border-radius:var(--r-md);cursor:pointer;font-size:13px">
              <input type="checkbox" id="df-del-respo" checked style="accent-color:var(--c-error);width:16px;height:16px">
              <span style="color:var(--c-text-1);font-weight:500">Supprimer également les responsables du dossier</span>
            </label>
          </div>

          <div style="display:flex;gap:8px;justify-content:flex-end;padding:14px 20px;
                      border-top:1px solid var(--c-border-light);background:var(--c-bg)">
            <button class="btn btn-ghost" onclick="document.getElementById('df-del-root').remove()">Annuler</button>
            <button class="btn btn-danger" onclick="SyntheseFamillePage._executeDeleteFamille(${familleId},${factures})"
                    ${factures > 0 ? 'disabled style="opacity:.5;cursor:not-allowed"' : ''}>
              <span class="material-icons-outlined" style="font-size:16px">delete_forever</span>
              Supprimer définitivement
            </button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(root);
  },

  _executeDeleteFamille(familleId, factures) {
    if (factures > 0) { Utils.toast('Suppression impossible : des factures existent', 'error'); return; }
    const f = MockData.familles.find(x => x.id === familleId);
    const deleteRespo = document.getElementById('df-del-respo')?.checked;
    document.getElementById('df-del-root')?.remove();
    MockData.familles = MockData.familles.filter(x => x.id !== familleId);
    Utils.toast('Dossier ' + (f ? f.reference : '') + ' supprimé' + (deleteRespo ? ' avec ses responsables' : ''), 'success');
    Router.go('/familles');
  },

  // ═══════════════════════════════════════════════════════════════
  //  NOTES MODAL
  // ═══════════════════════════════════════════════════════════════
  _openNotes(familleId) {
    this._injectModalCss();
    SyntheseFamillePage._notesTab       = 'a_traiter';
    SyntheseFamillePage._notesFamilleId = familleId;
    document.getElementById('sfp-notes-root')?.remove();

    const famille = MockData.familles.find(f => f.id === familleId) || {};
    const root    = document.createElement('div');
    root.id       = 'sfp-notes-root';
    root.innerHTML = `
      <div class="sfp-overlay" onclick="SyntheseFamillePage._closeNotes()">
        <div class="sfp-modal lg" onclick="event.stopPropagation()" style="max-height:90vh;display:flex;flex-direction:column">
          <div class="sfp-modal-header">
            <div class="bloc-icon" style="flex-shrink:0"><span class="material-icons-outlined">notes</span></div>
            <div>
              <div class="sfp-modal-title">Notes du dossier</div>
              <div class="sfp-modal-sub">${famille.prenom_r1 || ''} ${famille.nom || ''}</div>
            </div>
            <button class="icon-btn" style="margin-left:auto" onclick="SyntheseFamillePage._closeNotes()">
              <span class="material-icons-outlined">close</span>
            </button>
          </div>
          <div id="sfp-notes-tabs" style="display:flex;border-bottom:1px solid var(--c-border);padding:0 20px;background:var(--c-surface)"></div>
          <div id="sfp-notes-list" class="sfp-modal-body" style="flex:1;overflow-y:auto"></div>
          <div style="padding:16px 20px;border-top:1px solid var(--c-border);background:var(--c-surface)">
            <div style="font-size:11px;font-weight:700;color:var(--c-text-4);text-transform:uppercase;letter-spacing:.05em;margin-bottom:8px">Ajouter une note</div>
            <textarea id="sfp-note-input" class="input" rows="3"
                      style="width:100%;resize:vertical;font-family:inherit"
                      placeholder="Saisir le contenu de la note…"></textarea>
            <div style="display:flex;justify-content:flex-end;margin-top:8px">
              <button class="btn btn-primary btn-sm" onclick="SyntheseFamillePage._addNote(${familleId})">
                <span class="material-icons-outlined">add</span> Ajouter
              </button>
            </div>
          </div>
        </div>
      </div>`;
    document.body.appendChild(root);
    SyntheseFamillePage._refreshNotesContent(familleId);
  },

  _refreshNotesContent(familleId) {
    const tabsEl = document.getElementById('sfp-notes-tabs');
    const listEl = document.getElementById('sfp-notes-list');
    if (!tabsEl || !listEl) return;

    const data = (MockData.notes && MockData.notes[familleId]) || { a_traiter: [], traitees: [] };
    const tab  = SyntheseFamillePage._notesTab || 'a_traiter';

    // Rebuild tab bar
    tabsEl.innerHTML = [{k:'a_traiter',l:'À traiter',count:data.a_traiter.length},{k:'traitees',l:'Traitées',count:data.traitees.length}].map(t =>
      '<div onclick="SyntheseFamillePage._switchNotesTab(\'' + t.k + '\',' + familleId + ')"'
      + ' style="display:flex;align-items:center;gap:6px;padding:11px 16px;cursor:pointer;font-size:13px;font-weight:600;'
      + 'border-bottom:2px solid ' + (t.k === tab ? 'var(--c-primary)' : 'transparent') + ';'
      + 'color:' + (t.k === tab ? 'var(--c-primary)' : 'var(--c-text-3)') + '">'
      + t.l
      + (t.count ? '<span style="background:' + (t.k === 'a_traiter' ? 'var(--c-warning-light)' : 'var(--c-success-light)') + ';color:' + (t.k === 'a_traiter' ? 'var(--c-warning)' : 'var(--c-success)') + ';font-size:10px;font-weight:700;padding:1px 6px;border-radius:99px">' + t.count + '</span>' : '')
      + '</div>'
    ).join('');

    // Rebuild list
    const _noteRow = (note, isTraiter) => {
      const d    = new Date(note.date_creation);
      const date = d.toLocaleDateString('fr-FR');
      const time = d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
      const by   = note.individu.prenom + ' ' + note.individu.nom;

      let traiteeInfo = '';
      if (!isTraiter && note.operateur) {
        const dt = new Date(note.date_traitement);
        traiteeInfo = '<div style="display:flex;gap:6px;margin-top:6px;font-size:11px;color:var(--c-success)">'
          + '<span class="material-icons-outlined" style="font-size:13px">check_circle</span>'
          + 'Traité par ' + note.operateur.prenom + ' ' + note.operateur.nom
          + ' · ' + dt.toLocaleDateString('fr-FR') + ' ' + dt.toLocaleTimeString('fr-FR', {hour:'2-digit',minute:'2-digit'})
          + '</div>';
      }

      const actions = isTraiter
        ? '<button class="icon-btn" title="Marquer comme traitée" onclick="SyntheseFamillePage._validateNote(' + familleId + ',' + note.id + ')" style="color:var(--c-success)"><span class="material-icons-outlined">check_circle_outline</span></button>'
          + '<button class="icon-btn danger" title="Supprimer" onclick="SyntheseFamillePage._deleteNote(' + familleId + ',' + note.id + ',true)"><span class="material-icons-outlined">delete_outline</span></button>'
        : '<button class="icon-btn danger" title="Supprimer" onclick="SyntheseFamillePage._deleteNote(' + familleId + ',' + note.id + ',false)"><span class="material-icons-outlined">delete_outline</span></button>';

      return '<div style="border:1px solid var(--c-border-light);border-radius:8px;padding:12px 14px;margin-bottom:8px">'
           + '<div style="display:flex;align-items:flex-start;gap:10px">'
           + '<div style="width:32px;height:32px;border-radius:50%;background:var(--c-primary-light);color:var(--c-primary);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;flex-shrink:0">'
           + (note.individu.prenom[0] + note.individu.nom[0]).toUpperCase()
           + '</div>'
           + '<div style="flex:1;min-width:0">'
           + '<div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">'
           + '<span style="font-size:12px;font-weight:700;color:var(--c-text-1)">' + by + '</span>'
           + '<span style="font-size:11px;color:var(--c-text-4)">' + date + ' · ' + time + '</span>'
           + '</div>'
           + '<div style="font-size:13px;color:var(--c-text-2);line-height:1.5">' + note.description + '</div>'
           + traiteeInfo
           + '</div>'
           + '<div style="display:flex;gap:2px;flex-shrink:0">' + actions + '</div>'
           + '</div></div>';
    };

    const rows = data[tab] || [];
    listEl.innerHTML = rows.length
      ? rows.map(n => _noteRow(n, tab === 'a_traiter')).join('')
      : '<div class="empty-state" style="padding:32px"><span class="material-icons-outlined">notes</span><div class="empty-state-title">Aucune note</div></div>';
  },

  _switchNotesTab(tab, familleId) {
    SyntheseFamillePage._notesTab = tab;
    SyntheseFamillePage._refreshNotesContent(familleId);
  },

  _closeNotes() {
    document.getElementById('sfp-notes-root')?.remove();
  },

  _addNote(familleId) {
    const txt = document.getElementById('sfp-note-input')?.value?.trim();
    if (!txt) { Utils.toast('Saisissez le contenu de la note', 'error'); return; }
    if (!MockData.notes)            MockData.notes = {};
    if (!MockData.notes[familleId]) MockData.notes[familleId] = { a_traiter: [], traitees: [] };
    MockData.notes[familleId].a_traiter.unshift({
      id: Date.now(),
      description: txt,
      date_creation: new Date().toISOString(),
      individu: { nom: 'Utilisateur', prenom: 'Moi' },
    });
    Utils.toast('Note ajoutée', 'success');
    SyntheseFamillePage._notesTab = 'a_traiter';
    document.getElementById('sfp-note-input').value = '';
    SyntheseFamillePage._refreshNotesContent(familleId);
  },

  _validateNote(familleId, noteId) {
    const data = MockData.notes && MockData.notes[familleId];
    if (!data) return;
    const idx = data.a_traiter.findIndex(n => n.id === noteId);
    if (idx === -1) return;
    const note = data.a_traiter.splice(idx, 1)[0];
    note.operateur       = { nom: 'Utilisateur', prenom: 'Moi' };
    note.date_traitement = new Date().toISOString();
    data.traitees.unshift(note);
    Utils.toast('Note marquée comme traitée', 'success');
    SyntheseFamillePage._refreshNotesContent(familleId);
  },

  _deleteNote(familleId, noteId, isTraiter) {
    const data = MockData.notes && MockData.notes[familleId];
    if (!data) return;
    const arr = isTraiter ? 'a_traiter' : 'traitees';
    data[arr] = data[arr].filter(n => n.id !== noteId);
    Utils.toast('Note supprimée', 'info');
    SyntheseFamillePage._refreshNotesContent(familleId);
  },

  // ═══════════════════════════════════════════════════════════════
  //  TAGS MODAL
  // ═══════════════════════════════════════════════════════════════
  _openTags(familleId) {
    this._injectModalCss();
    SyntheseFamillePage._tagsFamilleId = familleId;
    document.getElementById('sfp-tags-root')?.remove();

    const famille = MockData.familles.find(f => f.id === familleId) || {};
    const root    = document.createElement('div');
    root.id       = 'sfp-tags-root';
    root.innerHTML = `
      <div class="sfp-overlay" onclick="SyntheseFamillePage._closeTags()">
        <div class="sfp-modal" onclick="event.stopPropagation()" style="max-height:90vh;display:flex;flex-direction:column">
          <div class="sfp-modal-header">
            <div class="bloc-icon" style="flex-shrink:0"><span class="material-icons-outlined">local_offer</span></div>
            <div>
              <div class="sfp-modal-title">Étiquettes du dossier</div>
              <div class="sfp-modal-sub">${famille.prenom_r1 || ''} ${famille.nom || ''}</div>
            </div>
            <button class="icon-btn" style="margin-left:auto" onclick="SyntheseFamillePage._closeTags()">
              <span class="material-icons-outlined">close</span>
            </button>
          </div>
          <div id="sfp-tags-content" class="sfp-modal-body" style="flex:1;overflow-y:auto"></div>
          <div class="sfp-modal-footer">
            <button class="btn btn-primary" onclick="SyntheseFamillePage._closeTags()">Fermer</button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(root);
    SyntheseFamillePage._refreshTagsContent(familleId);
  },

  _refreshTagsContent(familleId) {
    const content    = document.getElementById('sfp-tags-content');
    if (!content) return;
    const assigned   = (MockData.tags && MockData.tags[familleId]) || [];
    const assignedIds = new Set(assigned.map(t => t.id));
    const available  = (MockData.refTypeTags || []).filter(t => t.actif && !assignedIds.has(t.id));

    const sigleColors = ['blue','purple','teal','green','orange','red'];
    const sigleColor  = (i) => {
      const c = sigleColors[i % sigleColors.length];
      return 'background:var(--c-' + c + '-light, var(--c-primary-light));color:var(--c-' + c + ', var(--c-primary))';
    };

    const tagChip = (tag, i) =>
      '<div style="display:flex;align-items:center;gap:10px;padding:9px 14px;border:1px solid var(--c-border-light);border-radius:8px;margin-bottom:6px">'
      + '<span style="font-size:10px;font-weight:800;padding:2px 7px;border-radius:6px;letter-spacing:.04em;' + sigleColor(i) + '">' + tag.sigle + '</span>'
      + '<span style="font-size:13px;font-weight:500;color:var(--c-text-1);flex:1">' + tag.nom + '</span>'
      + '<button class="icon-btn danger" title="Retirer" onclick="SyntheseFamillePage._removeTag(' + familleId + ',' + tag.id + ')">'
      + '<span class="material-icons-outlined">close</span></button>'
      + '</div>';

    const availChip = (tag, i) =>
      '<div style="display:flex;align-items:center;gap:10px;padding:9px 14px;border:1px solid var(--c-border-light);border-radius:8px;margin-bottom:6px;cursor:pointer;transition:background var(--t-fast)"'
      + ' onmouseover="this.style.background=\'var(--c-bg)\'" onmouseout="this.style.background=\'\'"'
      + ' onclick="SyntheseFamillePage._addTag(' + familleId + ',' + tag.id + ')">'
      + '<span style="font-size:10px;font-weight:800;padding:2px 7px;border-radius:6px;letter-spacing:.04em;' + sigleColor(assigned.length + i) + '">' + tag.sigle + '</span>'
      + '<span style="font-size:13px;color:var(--c-text-2);flex:1">' + tag.nom + '</span>'
      + '<span class="material-icons-outlined" style="font-size:17px;color:var(--c-text-4)">add</span>'
      + '</div>';

    content.innerHTML =
      '<div style="font-size:10px;font-weight:700;color:var(--c-text-4);text-transform:uppercase;letter-spacing:.06em;margin-bottom:10px">'
      + 'Étiquettes assignées' + (assigned.length ? ' (' + assigned.length + ')' : '') + '</div>'
      + (assigned.length
          ? assigned.map((t, i) => tagChip(t, i)).join('')
          : '<div style="font-size:13px;color:var(--c-text-4);padding:8px 0 16px">Aucune étiquette assignée</div>')
      + (available.length
          ? '<div style="font-size:10px;font-weight:700;color:var(--c-text-4);text-transform:uppercase;letter-spacing:.06em;margin:16px 0 10px;padding-top:16px;border-top:1px solid var(--c-border-light)">Étiquettes disponibles</div>'
            + available.map((t, i) => availChip(t, i)).join('')
          : '');
  },

  _closeTags() {
    document.getElementById('sfp-tags-root')?.remove();
  },

  _addTag(familleId, typeId) {
    const type = (MockData.refTypeTags || []).find(t => t.id === typeId);
    if (!type) return;
    if (!MockData.tags)            MockData.tags = {};
    if (!MockData.tags[familleId]) MockData.tags[familleId] = [];
    if (MockData.tags[familleId].find(t => t.id === typeId)) return;
    MockData.tags[familleId].push({ id: typeId, nom: type.nom, sigle: type.sigle });
    SyntheseFamillePage._refreshTagsContent(familleId);
  },

  _removeTag(familleId, typeId) {
    if (!MockData.tags || !MockData.tags[familleId]) return;
    MockData.tags[familleId] = MockData.tags[familleId].filter(t => t.id !== typeId);
    SyntheseFamillePage._refreshTagsContent(familleId);
  },
};
