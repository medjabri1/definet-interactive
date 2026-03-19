/* ═══════════════════════════════════════════════════════════════
   STEPPER — Wizard progress bar (7 steps)
   ═══════════════════════════════════════════════════════════════ */

const Stepper = {

  STEPS: [
    { id: 1, label: 'État civil',        short: 'État civil' },
    { id: 2, label: 'Coord. bancaires',  short: 'Bancaires' },
    { id: 3, label: 'Ressources',        short: 'Ressources' },
    { id: 4, label: 'Enfants',           short: 'Enfants' },
    { id: 5, label: 'Contacts',          short: 'Contacts' },
    { id: 6, label: 'Documents',         short: 'Documents' },
    { id: 7, label: 'Inscriptions',      short: 'Inscriptions' },
  ],

  // Render the stepper bar and insert it before the outlet
  render(activeStep) {
    const existing = document.querySelector('.stepper-bar');
    if (existing) existing.remove();

    const bar = document.createElement('div');
    bar.className = 'stepper-bar';
    bar.innerHTML = Stepper.STEPS.map((step, i) => {
      const state = step.id < activeStep ? 'done'
                  : step.id === activeStep ? 'active'
                  : 'pending';
      const connector = i < Stepper.STEPS.length - 1
        ? `<div class="step-connector ${state === 'done' ? 'done' : ''}"></div>`
        : '';
      return `
        <div class="step-item" data-step="${step.id}" style="cursor:${state === 'done' ? 'pointer' : 'default'}"
             ${state === 'done' ? `onclick="CreationFamillePage.goToStep(${step.id})"` : ''}>
          <div class="step-circle ${state}">
            ${state === 'done'
              ? `<span class="material-icons-outlined">check</span>`
              : step.id}
          </div>
          <div class="step-info">
            <div class="step-num ${state === 'active' ? 'active' : ''}">Étape ${step.id}</div>
            <div class="step-label ${state}">${step.label}</div>
          </div>
        </div>
        ${connector}`;
    }).join('');

    // Insert before .page-body content (after tabs-bar or topbar)
    const outlet = document.getElementById('router-outlet');
    if (outlet) outlet.insertAdjacentElement('beforebegin', bar);

    return bar;
  },

  remove() {
    const bar = document.querySelector('.stepper-bar');
    if (bar) bar.remove();
  },
};

/* ── Stepper CSS (injected once) ─────────────────────────────── */
(function injectStepperCSS() {
  if (document.getElementById('stepper-style')) return;
  const style = document.createElement('style');
  style.id = 'stepper-style';
  style.textContent = `
    .stepper-bar {
      background: var(--c-surface);
      border-bottom: 1px solid var(--c-border);
      padding: 0 28px;
      display: flex;
      align-items: center;
      flex-shrink: 0;
    }
    .step-item {
      display: flex; align-items: center; flex: 1; min-width: 0;
    }
    .step-item:last-child { flex: 0 0 auto; }
    .step-circle {
      width: 32px; height: 32px;
      border-radius: var(--r-full);
      flex-shrink: 0;
      display: flex; align-items: center; justify-content: center;
      font-size: 13px; font-weight: 700;
      border: 2px solid;
      transition: all var(--t-normal);
    }
    .step-circle .material-icons-outlined { font-size: 16px; }
    .step-circle.done    { background: var(--c-primary); border-color: var(--c-primary); color: white; }
    .step-circle.active  { background: white; border-color: var(--c-primary); color: var(--c-primary); }
    .step-circle.pending { background: white; border-color: var(--c-border); color: var(--c-text-4); }
    .step-info    { padding: 14px 10px; min-width: 0; }
    .step-num     { font-size: 10px; font-weight: 600; color: var(--c-text-4);
                    text-transform: uppercase; letter-spacing: .05em; }
    .step-num.active { color: var(--c-primary); }
    .step-label   { font-size: var(--fs-sm); font-weight: 600; color: var(--c-text-4);
                    white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .step-label.active  { color: var(--c-text-1); }
    .step-label.done    { color: var(--c-text-3); }
    .step-connector      { flex: 1; height: 2px; background: var(--c-border); margin: 0 4px; min-width: 12px; }
    .step-connector.done { background: var(--c-primary); }
  `;
  document.head.appendChild(style);
})();
