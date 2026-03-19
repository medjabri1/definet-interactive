/* ═══════════════════════════════════════════════════════════════
   ACCORDION — Reusable animated accordion component
   Used by: Fiche individu sections, Wizard step 4 (enfants)
   ═══════════════════════════════════════════════════════════════ */

const Accordion = {

  /**
   * Build an accordion item HTML string.
   * @param {object} opts
   *   id        - unique id
   *   header    - HTML for the clickable header row
   *   content   - HTML for the expanded body
   *   open      - boolean, expanded by default
   *   bordered  - add primary border when open
   */
  item({ id, header, content, open = false, bordered = false }) {
    return `
      <div class="acc-item ${open ? 'acc-open' : ''} ${bordered ? 'acc-bordered' : ''}"
           data-acc-id="${id}">
        <div class="acc-toggle ${open ? 'open' : ''}"
             onclick="Accordion.toggle('${id}')">
          ${header}
          <span class="material-icons-outlined acc-chevron"
                style="color:${open ? 'var(--c-primary)' : 'var(--c-text-4)'}">
            ${open ? 'expand_less' : 'expand_more'}
          </span>
        </div>
        <div class="acc-body" ${open ? '' : 'hidden'}>
          ${content}
        </div>
      </div>`;
  },

  toggle(id) {
    const item    = document.querySelector(`[data-acc-id="${id}"]`);
    if (!item) return;
    const toggle  = item.querySelector('.acc-toggle');
    const body    = item.querySelector('.acc-body');
    const chevron = item.querySelector('.acc-chevron');
    const opening = !item.classList.contains('acc-open');

    item.classList.toggle('acc-open', opening);
    toggle.classList.toggle('open', opening);
    body.hidden = !opening;
    chevron.textContent = opening ? 'expand_less' : 'expand_more';
    chevron.style.color = opening ? 'var(--c-primary)' : 'var(--c-text-4)';
  },

  /** Close all accordion items in a container */
  closeAll(container) {
    (container || document).querySelectorAll('.acc-item.acc-open').forEach(item => {
      Accordion.toggle(item.dataset.accId);
    });
  },
};

/* ── Accordion CSS (injected once) ───────────────────────────── */
(function injectAccordionCSS() {
  if (document.getElementById('accordion-style')) return;
  const style = document.createElement('style');
  style.id = 'accordion-style';
  style.textContent = `
    .acc-item {
      border: 1px solid var(--c-border);
      border-radius: var(--r-lg);
      overflow: hidden;
      background: var(--c-surface);
      box-shadow: var(--shadow-sm);
      transition: border-color var(--t-fast);
    }
    .acc-item.acc-bordered.acc-open { border-color: var(--c-primary); }

    .acc-toggle {
      display: flex; align-items: center; gap: 12px;
      padding: 14px 18px; cursor: pointer;
      transition: background var(--t-fast);
      user-select: none;
    }
    .acc-toggle.open { background: var(--c-primary-light); border-bottom: 1px solid var(--c-border); }
    .acc-toggle:hover:not(.open) { background: var(--c-bg); }

    .acc-chevron { margin-left: auto; flex-shrink: 0; font-size: 20px !important; }

    .acc-body { border-top: none; }

    /* Child sections grid (used in wizard step 4) */
    .child-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0;
    }
    .child-sec {
      padding: 14px 18px;
      border-bottom: 1px solid var(--c-border-light);
    }
    .child-sec.br { border-right: 1px solid var(--c-border-light); }
    .child-sec.last { border-bottom: none; }

    .child-sec-title {
      font-size: 11px; font-weight: 600; color: var(--c-text-4);
      text-transform: uppercase; letter-spacing: .06em;
      display: flex; align-items: center; gap: 5px;
      margin-bottom: 10px;
    }
    .child-sec-title .material-icons-outlined { font-size: 13px; }

    .child-sec-hdr {
      display: flex; align-items: center; justify-content: space-between;
      margin-bottom: 10px;
    }
    .child-sec-hdr .child-sec-title { margin-bottom: 0; }

    .disease-row, .link-row {
      display: flex; align-items: center; gap: 8px;
      padding: 6px 10px; background: var(--c-bg);
      border-radius: var(--r-sm); margin-bottom: 4px;
    }
    .vacc-cols {
      display: grid;
      grid-template-columns: 1fr 70px 110px auto auto;
      gap: 6px; padding: 4px 8px;
    }
    .vacc-cols.vacc-hdr span {
      font-size: 10px; font-weight: 600; color: var(--c-text-4);
      text-transform: uppercase;
    }
    .vacc-cols.vacc-row { align-items: center; background: var(--c-bg); border-radius: var(--r-sm); }
  `;
  document.head.appendChild(style);
})();
