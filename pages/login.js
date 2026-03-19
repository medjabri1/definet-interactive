/* ═══════════════════════════════════════════════════════════════
   LOGIN PAGE
   ═══════════════════════════════════════════════════════════════ */

var LoginPage = {
  render(outlet) {
    document.getElementById('login-screen').innerHTML = `
      <style>
        #login-screen {
          position: fixed; inset: 0; z-index: 9999;
          background: #0A1628;
          display: flex; align-items: center; justify-content: center;
        }
        .lg-screen {
          display: flex; width: 100%; height: 100%;
          overflow: hidden;
        }

        /* ── FORM PANEL (left, 48%) ── */
        .lg-form-panel {
          width: 48%; background: #fff;
          display: flex; flex-direction: column;
          align-items: center; justify-content: space-between;
          padding: 36px 48px; position: relative;
        }
        .lg-topbar {
          width: 100%; display: flex; align-items: center;
          justify-content: space-between; flex-shrink: 0;
        }
        .lg-lang { display: flex; align-items: center; gap: 4px; }
        .lg-lang-btn {
          padding: 4px 10px; border-radius: 6px; font-size: 12px; font-weight: 600;
          cursor: pointer; border: 1.5px solid transparent; color: #6B7280;
          transition: all .15s; background: none; font-family: inherit;
        }
        .lg-lang-btn.active { border-color: #E4E7EF; color: #374151; background: #F5F7FA; }
        .lg-lang-btn:hover  { color: #374151; background: #F5F7FA; }
        .lg-help {
          display: flex; align-items: center; gap: 4px;
          font-size: 12px; color: #9CA3AF; cursor: pointer; transition: color .15s;
          background: none; border: none; font-family: inherit;
        }
        .lg-help:hover { color: #0D5BBE; }
        .lg-help .material-icons-outlined { font-size: 15px; }

        /* Form body */
        .lg-body {
          width: 100%; max-width: 360px;
          display: flex; flex-direction: column;
          flex: 1; justify-content: center;
        }
        .lg-greeting { margin-bottom: 28px; }
        .lg-greeting-icon { font-size: 28px; margin-bottom: 10px; display: block; }
        .lg-greeting-title {
          font-size: 24px; font-weight: 800; color: #111827;
          letter-spacing: -.5px; margin-bottom: 6px;
        }
        .lg-greeting-sub { font-size: 14px; color: #6B7280; line-height: 1.5; }

        /* Alert */
        .lg-alert {
          display: flex; align-items: flex-start; gap: 10px;
          padding: 12px 14px; border-radius: 10px; margin-bottom: 16px;
          font-size: 13px; font-weight: 500; line-height: 1.4;
        }
        .lg-alert .material-icons-outlined { font-size: 16px; flex-shrink: 0; margin-top: 1px; }
        .lg-alert-error   { background: #FEF2F2; color: #991B1B; }
        .lg-alert-success { background: #ECFDF5; color: #065F46; }

        /* Fields */
        .lg-fields { display: flex; flex-direction: column; gap: 14px; margin-bottom: 6px; }
        .lg-field  { display: flex; flex-direction: column; gap: 6px; }
        .lg-field-label { font-size: 12px; font-weight: 600; color: #374151; }
        .lg-field-wrap  { position: relative; }
        .lg-input {
          width: 100%; height: 44px;
          border: 1.5px solid #E4E7EF; border-radius: 10px;
          padding: 0 44px; font-family: inherit;
          font-size: 14px; color: #111827; background: #fff; outline: none;
          transition: border .18s, box-shadow .18s;
        }
        .lg-input:focus {
          border-color: #0D5BBE;
          box-shadow: 0 0 0 4px rgba(13,91,190,.10);
        }
        .lg-input::placeholder { color: #9CA3AF; font-size: 13px; }
        .lg-input.filled  { background: #FAFCFF; }
        .lg-input.error   { border-color: #DC2626; box-shadow: 0 0 0 4px rgba(220,38,38,.08); }
        .lg-icon-l {
          position: absolute; left: 14px; top: 50%;
          transform: translateY(-50%); color: #9CA3AF;
          pointer-events: none; display: flex;
        }
        .lg-icon-l .material-icons-outlined { font-size: 18px; }
        .lg-icon-r {
          position: absolute; right: 12px; top: 50%;
          transform: translateY(-50%); color: #9CA3AF;
          cursor: pointer; padding: 4px; border-radius: 6px;
          transition: all .15s; display: flex; background: none; border: none;
        }
        .lg-icon-r:hover { color: #374151; background: #F5F7FA; }
        .lg-icon-r .material-icons-outlined { font-size: 18px; }

        /* Captcha */
        .lg-captcha-section { margin: 16px 0 6px; }
        .lg-captcha-label {
          font-size: 12px; color: #6B7280; margin-bottom: 10px;
          display: flex; align-items: center; gap: 6px;
        }
        .lg-captcha-label .material-icons-outlined { font-size: 14px; color: #9CA3AF; }
        .lg-captcha-widget {
          width: 100%; height: 70px;
          border: 1.5px solid #E4E7EF; border-radius: 10px;
          background: #F5F7FA;
          display: flex; align-items: center; gap: 14px;
          padding: 0 18px; cursor: pointer;
          transition: border-color .15s;
        }
        .lg-captcha-widget:hover { border-color: #C8D3E6; }
        .lg-captcha-widget.checked { border-color: #059669; background: #F0FDF4; }
        .lg-captcha-cb {
          width: 24px; height: 24px; border-radius: 4px;
          border: 2px solid #C8D3E6; flex-shrink: 0;
          background: #fff; display: flex; align-items: center; justify-content: center;
          transition: all .15s;
        }
        .lg-captcha-widget.checked .lg-captcha-cb {
          background: #059669; border-color: #059669;
        }
        .lg-captcha-cb .material-icons-outlined { font-size: 16px; color: #fff; display: none; }
        .lg-captcha-widget.checked .lg-captcha-cb .material-icons-outlined { display: block; }
        .lg-captcha-text { font-size: 13px; color: #6B7280; flex: 1; }
        .lg-captcha-logo { display: flex; flex-direction: column; align-items: center; gap: 2px; opacity: .5; }
        .lg-captcha-logo-mark { font-size: 18px; font-weight: 900; color: #6B7280; line-height: 1; }
        .lg-captcha-logo-text { font-size: 8px; color: #9CA3AF; font-weight: 600; letter-spacing: .3px; }

        /* Submit */
        .lg-submit {
          width: 100%; height: 46px;
          background: #0D5BBE; color: #fff; border: none;
          border-radius: 10px; font-family: inherit;
          font-size: 14px; font-weight: 700; letter-spacing: .2px;
          cursor: pointer; margin-top: 18px;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          transition: all .18s;
          box-shadow: 0 2px 8px rgba(13,91,190,.25), 0 1px 3px rgba(0,0,0,.1);
          position: relative; overflow: hidden;
        }
        .lg-submit::after {
          content: ''; position: absolute; inset: 0;
          background: linear-gradient(180deg, rgba(255,255,255,.12) 0%, transparent 100%);
        }
        .lg-submit:not([disabled]):hover {
          background: #0A4EA6;
          box-shadow: 0 4px 16px rgba(13,91,190,.35);
          transform: translateY(-1px);
        }
        .lg-submit[disabled] {
          background: #B0C4DE; box-shadow: none;
          cursor: not-allowed; transform: none;
        }
        .lg-submit .material-icons-outlined { font-size: 18px; }
        .lg-forgot {
          text-align: center; margin-top: 18px;
          font-size: 13px; color: #6B7280;
        }
        .lg-forgot a {
          color: #0D5BBE; font-weight: 600;
          text-decoration: none; cursor: pointer;
        }
        .lg-forgot a:hover { text-decoration: underline; }

        /* Footer */
        .lg-footer {
          width: 100%; display: flex; align-items: center;
          justify-content: space-between; flex-shrink: 0;
        }
        .lg-copyright { font-size: 11px; color: #9CA3AF; }
        .lg-version {
          font-size: 11px; font-weight: 600; color: #9CA3AF;
          background: #F5F7FA; border: 1px solid #E4E7EF;
          padding: 3px 8px; border-radius: 9999px;
        }

        /* Loading spinner */
        .lg-spinner-overlay {
          position: absolute; inset: 0;
          background: rgba(255,255,255,.75); backdrop-filter: blur(2px);
          display: flex; align-items: center; justify-content: center;
          z-index: 10;
        }
        .lg-spinner {
          width: 36px; height: 36px;
          border: 3px solid #E4E7EF; border-top-color: #0D5BBE;
          border-radius: 50%;
          animation: lg-spin .7s linear infinite;
        }
        @keyframes lg-spin { to { transform: rotate(360deg); } }

        /* ── BRAND PANEL (right, 52%) ── */
        .lg-brand-panel {
          width: 52%;
          background: linear-gradient(145deg, #0A2050 0%, #0D5BBE 55%, #1A6BDC 100%);
          display: flex; flex-direction: column;
          justify-content: space-between; padding: 48px;
          position: relative; overflow: hidden;
        }
        .lg-brand-panel::before {
          content: ''; position: absolute;
          width: 500px; height: 500px; border-radius: 50%;
          background: radial-gradient(circle, rgba(255,255,255,.06) 0%, transparent 70%);
          top: -120px; right: -120px; pointer-events: none;
        }
        .lg-brand-panel::after {
          content: ''; position: absolute;
          width: 300px; height: 300px; border-radius: 50%;
          background: radial-gradient(circle, rgba(255,255,255,.05) 0%, transparent 70%);
          bottom: -60px; left: -60px; pointer-events: none;
        }
        .lg-dot-grid {
          position: absolute; inset: 0;
          background-image: radial-gradient(circle, rgba(255,255,255,.12) 1px, transparent 1px);
          background-size: 28px 28px; pointer-events: none;
        }
        .lg-brand-top { position: relative; z-index: 2; }
        .lg-logo-mark {
          display: flex; align-items: center; gap: 12px; margin-bottom: 48px;
        }
        .lg-logo-icon {
          width: 44px; height: 44px;
          background: rgba(255,255,255,.15);
          border: 1.5px solid rgba(255,255,255,.25);
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          font-size: 20px; font-weight: 900; color: #fff; letter-spacing: -1px;
        }
        .lg-logo-name { font-size: 20px; font-weight: 700; color: #fff; letter-spacing: -.3px; }
        .lg-logo-tagline {
          font-size: 11px; color: rgba(255,255,255,.5);
          font-weight: 500; letter-spacing: .5px;
          text-transform: uppercase; margin-top: 1px;
        }
        .lg-headline {
          font-size: 32px; font-weight: 800; color: #fff;
          line-height: 1.2; letter-spacing: -.8px; margin-bottom: 16px;
        }
        .lg-headline span { color: rgba(173,198,255,.9); }
        .lg-sub {
          font-size: 15px; color: rgba(255,255,255,.6);
          line-height: 1.6; max-width: 340px;
        }
        .lg-features { position: relative; z-index: 2; display: flex; flex-direction: column; gap: 16px; margin-top: 40px; }
        .lg-feature { display: flex; align-items: center; gap: 14px; }
        .lg-feature-icon {
          width: 36px; height: 36px; border-radius: 10px;
          background: rgba(255,255,255,.12);
          border: 1px solid rgba(255,255,255,.18);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; color: #fff;
        }
        .lg-feature-icon .material-icons-outlined { font-size: 18px; }
        .lg-feature-text { font-size: 13px; color: rgba(255,255,255,.75); font-weight: 500; }

        /* Floating stats widget */
        .lg-widget {
          position: absolute; bottom: 48px; right: 48px;
          background: rgba(255,255,255,.10); backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,.18);
          border-radius: 14px; padding: 14px 16px;
          display: flex; flex-direction: column; gap: 10px;
          z-index: 3; width: 200px;
        }
        .lg-widget-title {
          font-size: 11px; font-weight: 700; color: rgba(255,255,255,.5);
          text-transform: uppercase; letter-spacing: .6px; margin-bottom: 2px;
        }
        .lg-widget-row { display: flex; align-items: center; gap: 8px; }
        .lg-widget-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .lg-widget-bar-wrap { flex: 1; height: 5px; background: rgba(255,255,255,.15); border-radius: 3px; overflow: hidden; }
        .lg-widget-bar { height: 100%; border-radius: 3px; }
        .lg-widget-label { font-size: 10px; color: rgba(255,255,255,.6); font-weight: 500; white-space: nowrap; }
      </style>

      <div class="lg-screen">

        <!-- ── FORM PANEL ── -->
        <div class="lg-form-panel">

          <div class="lg-topbar">
            <div class="lg-lang">
              <button class="lg-lang-btn active">FR</button>
              <button class="lg-lang-btn">EN</button>
            </div>
            <button class="lg-help">
              <span class="material-icons-outlined">help_outline</span>Aide
            </button>
          </div>

          <div class="lg-body">
            <div class="lg-greeting">
              <span class="lg-greeting-icon">👋</span>
              <div class="lg-greeting-title">Bonjour !</div>
              <div class="lg-greeting-sub">Connectez-vous à votre espace Definet</div>
            </div>

            <div id="lg-alert" style="display:none"></div>

            <div class="lg-fields">
              <div class="lg-field">
                <label class="lg-field-label">Identifiant</label>
                <div class="lg-field-wrap">
                  <span class="lg-icon-l"><span class="material-icons-outlined">person_outline</span></span>
                  <input class="lg-input filled" id="lg-email" type="text"
                         placeholder="Votre identifiant" value="demo@definet.fr">
                </div>
              </div>
              <div class="lg-field">
                <label class="lg-field-label">Mot de passe</label>
                <div class="lg-field-wrap">
                  <span class="lg-icon-l"><span class="material-icons-outlined">lock_outline</span></span>
                  <input class="lg-input" id="lg-pwd" type="password"
                         placeholder="Votre mot de passe" value="demo">
                  <button class="lg-icon-r" id="lg-pwd-toggle" type="button">
                    <span class="material-icons-outlined">visibility_off</span>
                  </button>
                </div>
              </div>
            </div>

            <!-- Captcha (simulated) -->
            <div class="lg-captcha-section">
              <div class="lg-captcha-label">
                <span class="material-icons-outlined">shield</span>
                Vérification de sécurité
              </div>
              <div class="lg-captcha-widget" id="lg-captcha">
                <div class="lg-captcha-cb">
                  <span class="material-icons-outlined">check</span>
                </div>
                <span class="lg-captcha-text">Je ne suis pas un robot</span>
                <div class="lg-captcha-logo">
                  <span class="lg-captcha-logo-mark">hC</span>
                  <span class="lg-captcha-logo-text">hCaptcha</span>
                </div>
              </div>
            </div>

            <button class="lg-submit" id="lg-btn" disabled>
              <span class="material-icons-outlined">login</span>
              Se connecter
            </button>

            <div class="lg-forgot">
              Mot de passe oublié ? <a id="lg-forgot-link">Réinitialiser</a>
            </div>
          </div>

          <div class="lg-footer">
            <span class="lg-copyright">© 2026 Aevaweb · Definet</span>
            <span class="lg-version">v1.4.0</span>
          </div>

        </div>

        <!-- ── BRAND PANEL ── -->
        <div class="lg-brand-panel">
          <div class="lg-dot-grid"></div>

          <div class="lg-brand-top">
            <div class="lg-logo-mark">
              <div class="lg-logo-icon">D</div>
              <div>
                <div class="lg-logo-name">Definet</div>
                <div class="lg-logo-tagline">by Aevaweb</div>
              </div>
            </div>
            <div class="lg-headline">
              Gérez vos dossiers<br><span>familiaux</span><br>avec simplicité.
            </div>
            <div class="lg-sub">
              La plateforme tout-en-un pour les organismes sociaux.<br>
              Dossiers, inscriptions, finances — tout centralisé.
            </div>
            <div class="lg-features">
              ${[
                { icon:'folder_shared',          text:'Gestion complète des dossiers familiaux' },
                { icon:'how_to_reg',             text:'Inscriptions et prestations en temps réel' },
                { icon:'account_balance_wallet', text:'Suivi financier et régie intégrés' },
              ].map(f => `
                <div class="lg-feature">
                  <div class="lg-feature-icon">
                    <span class="material-icons-outlined">${f.icon}</span>
                  </div>
                  <span class="lg-feature-text">${f.text}</span>
                </div>`).join('')}
            </div>
          </div>

          <!-- Floating stats widget -->
          <div class="lg-widget">
            <div class="lg-widget-title">Activité du jour</div>
            ${[
              { color:'#A6E3A1', pct:74, label:'74% complets'   },
              { color:'#FAB387', pct:15, label:'15% en cours'   },
              { color:'#F38BA8', pct:11, label:'11% incomplets' },
            ].map(r => `
              <div class="lg-widget-row">
                <div class="lg-widget-dot" style="background:${r.color}"></div>
                <div class="lg-widget-bar-wrap">
                  <div class="lg-widget-bar" style="width:${r.pct}%;background:${r.color}"></div>
                </div>
                <span class="lg-widget-label">${r.label}</span>
              </div>`).join('')}
          </div>

        </div>

      </div>
    `;

    // Captcha toggle
    const captcha = document.getElementById('lg-captcha');
    const btn     = document.getElementById('lg-btn');
    captcha.addEventListener('click', () => {
      const checked = captcha.classList.toggle('checked');
      btn.disabled = !checked;
    });

    // Password toggle
    const pwdInput  = document.getElementById('lg-pwd');
    const pwdToggle = document.getElementById('lg-pwd-toggle');
    pwdToggle.addEventListener('click', () => {
      const show = pwdInput.type === 'password';
      pwdInput.type = show ? 'text' : 'password';
      pwdToggle.querySelector('.material-icons-outlined').textContent =
        show ? 'visibility' : 'visibility_off';
    });

    // Input filled state
    document.getElementById('lg-email').addEventListener('input', function() {
      this.classList.toggle('filled', this.value.length > 0);
    });

    // Submit
    btn.addEventListener('click', () => LoginPage._submit());
    pwdInput.addEventListener('keydown', e => { if (e.key === 'Enter' && !btn.disabled) LoginPage._submit(); });

    // Forgot link
    document.getElementById('lg-forgot-link').addEventListener('click', () => {
      LoginPage._showAlert('Un lien de réinitialisation a été envoyé à votre adresse email.', 'success');
    });
  },

  _showAlert(msg, type) {
    const el = document.getElementById('lg-alert');
    if (!el) return;
    el.style.display = '';
    el.className = `lg-alert lg-alert-${type}`;
    el.innerHTML = `<span class="material-icons-outlined">${type === 'error' ? 'error_outline' : 'check_circle_outline'}</span>${msg}`;
    // Clear error state on inputs
    if (type !== 'error') return;
    ['lg-email','lg-pwd'].forEach(id => document.getElementById(id)?.classList.add('error'));
  },

  _clearAlert() {
    const el = document.getElementById('lg-alert');
    if (el) el.style.display = 'none';
    ['lg-email','lg-pwd'].forEach(id => document.getElementById(id)?.classList.remove('error'));
  },

  _submit() {
    const email = document.getElementById('lg-email').value.trim();
    const pwd   = document.getElementById('lg-pwd').value;
    const btn   = document.getElementById('lg-btn');

    LoginPage._clearAlert();

    if (!email || !pwd) {
      LoginPage._showAlert('Veuillez remplir tous les champs.', 'error');
      return;
    }

    // Show spinner
    btn.disabled = true;
    const panel = document.querySelector('.lg-form-panel');
    const spinner = document.createElement('div');
    spinner.className = 'lg-spinner-overlay';
    spinner.innerHTML = '<div class="lg-spinner"></div>';
    panel.appendChild(spinner);

    setTimeout(() => {
      State.set('user', {
        nom:      'Beaumont',
        prenom:   'Sophie',
        initiales:'SB',
        email,
        role:     "Agent d'accueil",
      });
      Sidenav.render();
      Router.go('/dashboard');
    }, 700);
  },
};
