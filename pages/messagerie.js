/* ═══════════════════════════════════════════════════════════════
   MESSAGERIE PAGE — Modern redesign
   ═══════════════════════════════════════════════════════════════ */

;(function injectMsgCSS() {
  if (document.getElementById('msg-css')) return;
  const s = document.createElement('style');
  s.id = 'msg-css';
  s.textContent = `
    /* ── Page reset ── */
    .msg-page { display:flex; height:100%; overflow:hidden; background:#F4F6FA; }

    /* ════════════════════════════════════════
       LEFT PANEL — Conversations
    ════════════════════════════════════════ */
    .msg-left {
      width: 300px; flex-shrink:0;
      display:flex; flex-direction:column;
      background:#fff;
      border-right:1px solid #E8ECF4;
    }

    /* Header */
    .msg-left-hdr {
      padding:18px 16px 14px;
      border-bottom:1px solid #F0F2F7;
    }
    .msg-left-hdr-row {
      display:flex; align-items:center; margin-bottom:14px;
    }
    .msg-left-title {
      font-size:17px; font-weight:800; color:#111827; flex:1; letter-spacing:-.3px;
    }
    .msg-hdr-btn {
      width:32px; height:32px; border-radius:8px;
      display:flex; align-items:center; justify-content:center;
      color:#6B7280; cursor:pointer; border:none; background:none;
      transition:background .12s, color .12s;
    }
    .msg-hdr-btn:hover { background:#F4F6FA; color:#111827; }
    .msg-hdr-btn .material-icons-outlined { font-size:18px; }
    .msg-compose-btn {
      display:flex; align-items:center; gap:6px;
      width:100%; padding:9px 14px;
      background:linear-gradient(135deg,#0D5BBE,#1A6BDC);
      color:#fff; border:none; border-radius:10px;
      font-family:inherit; font-size:13px; font-weight:600;
      cursor:pointer; transition:opacity .15s; letter-spacing:.1px;
    }
    .msg-compose-btn:hover { opacity:.92; }
    .msg-compose-btn .material-icons-outlined { font-size:16px; }

    /* Search */
    .msg-search-wrap {
      position:relative; margin-top:10px;
    }
    .msg-search-icon-l {
      position:absolute; left:10px; top:50%; transform:translateY(-50%);
      color:#9CA3AF; pointer-events:none;
    }
    .msg-search-icon-l .material-icons-outlined { font-size:15px; }
    .msg-search {
      width:100%; height:34px;
      border:1.5px solid #E8ECF4; border-radius:8px;
      padding:0 12px 0 32px;
      font-family:inherit; font-size:13px; color:#111827;
      background:#F8FAFC; outline:none; transition:border .15s, background .15s;
    }
    .msg-search:focus { border-color:#0D5BBE; background:#fff; }

    /* Conversation list */
    .msg-conv-list {
      flex:1; overflow-y:auto;
    }
    .msg-conv-list::-webkit-scrollbar { width:3px; }
    .msg-conv-list::-webkit-scrollbar-thumb { background:#E4E7EF; border-radius:2px; }

    .msg-conv-item {
      display:flex; align-items:center; gap:12px;
      padding:12px 16px;
      cursor:pointer; transition:background .1s;
      position:relative;
    }
    .msg-conv-item + .msg-conv-item { border-top:1px solid #F5F7FB; }
    .msg-conv-item:hover { background:#F8FAFF; }
    .msg-conv-item.active { background:#EEF4FF; }
    .msg-conv-item.active::before {
      content:''; position:absolute; left:0; top:0; bottom:0;
      width:3px; background:#0D5BBE; border-radius:0 3px 3px 0;
    }

    .msg-conv-av {
      width:44px; height:44px; border-radius:50%;
      display:flex; align-items:center; justify-content:center;
      font-size:15px; font-weight:700; color:#fff; flex-shrink:0;
      position:relative;
    }
    .msg-conv-av-online {
      position:absolute; bottom:1px; right:1px;
      width:11px; height:11px; border-radius:50%;
      background:#1A9E5C; border:2px solid #fff;
    }
    .msg-conv-body { flex:1; min-width:0; }
    .msg-conv-top {
      display:flex; align-items:center; justify-content:space-between;
      margin-bottom:3px;
    }
    .msg-conv-name {
      font-size:13px; font-weight:600; color:#111827;
      white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:150px;
    }
    .msg-conv-time { font-size:10px; color:#9CA3AF; font-weight:500; flex-shrink:0; }
    .msg-conv-preview {
      font-size:12px; color:#9CA3AF;
      white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
      display:flex; align-items:center; justify-content:space-between; gap:6px;
    }
    .msg-conv-preview-text { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .msg-unread-badge {
      flex-shrink:0; min-width:18px; height:18px; border-radius:9px;
      background:#0D5BBE; color:#fff;
      font-size:10px; font-weight:700;
      display:flex; align-items:center; justify-content:center;
      padding:0 5px; line-height:1;
    }

    /* Empty state in list */
    .msg-list-empty {
      display:flex; flex-direction:column; align-items:center; justify-content:center;
      height:200px; gap:10px; color:#9CA3AF; padding:20px;
    }
    .msg-list-empty .material-icons-outlined { font-size:40px; color:#C2D8F7; }
    .msg-list-empty span { font-size:13px; text-align:center; }

    /* ════════════════════════════════════════
       RIGHT PANEL — Discussion
    ════════════════════════════════════════ */
    .msg-right {
      flex:1; display:flex; flex-direction:row;
      height:100%; min-width:0; background:#F8FAFC;
    }
    .msg-disc-wrap {
      flex:1; display:flex; flex-direction:column; min-width:0; height:100%;
    }

    /* No selection placeholder */
    .msg-placeholder {
      flex:1; display:flex; flex-direction:column;
      align-items:center; justify-content:center; gap:14px; color:#9CA3AF;
    }
    .msg-placeholder-icon {
      width:72px; height:72px; border-radius:20px;
      background:linear-gradient(135deg,#EBF2FF,#C2D8F7);
      display:flex; align-items:center; justify-content:center;
    }
    .msg-placeholder-icon .material-icons-outlined { font-size:36px; color:#0D5BBE; }
    .msg-placeholder h3 { font-size:16px; font-weight:700; color:#374151; margin:0; }
    .msg-placeholder p { font-size:13px; color:#9CA3AF; margin:0; text-align:center; max-width:260px; line-height:1.5; }

    /* Discussion header */
    .msg-disc-hdr {
      display:flex; align-items:center; gap:14px;
      background:#fff; padding:12px 20px;
      border-bottom:1px solid #E8ECF4;
      flex-shrink:0;
    }
    .msg-disc-av {
      width:42px; height:42px; border-radius:50%;
      display:flex; align-items:center; justify-content:center;
      font-size:14px; font-weight:700; color:#fff; flex-shrink:0;
      position:relative;
    }
    .msg-disc-av-online {
      position:absolute; bottom:1px; right:1px;
      width:10px; height:10px; border-radius:50%;
      background:#1A9E5C; border:2px solid #fff;
    }
    .msg-disc-info { flex:1; min-width:0; }
    .msg-disc-name {
      font-size:14px; font-weight:700; color:#111827;
      white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
    }
    .msg-disc-sub {
      font-size:11px; color:#9CA3AF; margin-top:1px;
      white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
    }
    .msg-disc-actions { display:flex; align-items:center; gap:4px; }
    .msg-disc-action-btn {
      width:34px; height:34px; border-radius:8px;
      display:flex; align-items:center; justify-content:center;
      color:#6B7280; cursor:pointer; border:none; background:none;
      transition:background .12s, color .12s; position:relative;
    }
    .msg-disc-action-btn:hover { background:#F4F6FA; color:#111827; }
    .msg-disc-action-btn .material-icons-outlined { font-size:18px; }

    /* Options dropdown */
    .msg-dd {
      position:absolute; right:0; top:calc(100% + 6px);
      background:#fff; border:1px solid #E4E7EF;
      border-radius:12px; box-shadow:0 8px 24px rgba(0,0,0,.12);
      min-width:210px; z-index:500; overflow:hidden;
      animation:msg-fade .12s ease;
    }
    @keyframes msg-fade {
      from { opacity:0; transform:translateY(-4px) scale(.98); }
      to   { opacity:1; transform:translateY(0)    scale(1);   }
    }
    .msg-dd-item {
      display:flex; align-items:center; gap:10px;
      padding:10px 14px; font-size:13px; font-weight:500; color:#374151;
      cursor:pointer; transition:background .1s; border-bottom:1px solid #F5F7FB;
    }
    .msg-dd-item:last-child { border-bottom:none; }
    .msg-dd-item:hover { background:#F8FAFF; }
    .msg-dd-item .material-icons-outlined { font-size:16px; color:#6B7280; }
    .msg-dd-item.danger { color:#D93025; }
    .msg-dd-item.danger .material-icons-outlined { color:#D93025; }

    /* Messages area */
    .msg-content {
      flex:1; overflow-y:auto; padding:20px 24px;
      display:flex; flex-direction:column; gap:2px;
    }
    .msg-content::-webkit-scrollbar { width:4px; }
    .msg-content::-webkit-scrollbar-thumb { background:#D1D5DB; border-radius:2px; }

    /* Date separator */
    .msg-date-sep {
      display:flex; align-items:center; gap:10px;
      margin:14px 0 10px; color:#9CA3AF;
    }
    .msg-date-sep::before, .msg-date-sep::after {
      content:''; flex:1; height:1px; background:#E8ECF4;
    }
    .msg-date-sep span { font-size:11px; font-weight:600; white-space:nowrap; }

    /* Message item */
    .msg-item {
      display:flex; align-items:flex-end; gap:8px;
      margin-bottom:4px;
    }
    .msg-item.sent { flex-direction:row-reverse; }
    .msg-item-av {
      width:30px; height:30px; border-radius:50%;
      display:flex; align-items:center; justify-content:center;
      font-size:11px; font-weight:700; color:#fff; flex-shrink:0; align-self:flex-end;
    }
    .msg-item-av.hidden { visibility:hidden; }
    .msg-item-group { display:flex; flex-direction:column; max-width:60%; }
    .msg-item.sent .msg-item-group { align-items:flex-end; }
    .msg-item-meta {
      font-size:11px; color:#9CA3AF; margin-bottom:4px;
      display:flex; align-items:center; gap:6px;
    }
    .msg-item-meta-name { font-weight:600; color:#6B7280; }
    .msg-bubble {
      padding:10px 14px; border-radius:18px;
      font-size:13px; line-height:1.55; color:#111827;
      white-space:pre-wrap; word-break:break-word;
      background:#fff;
      box-shadow:0 1px 2px rgba(0,0,0,.06);
    }
    /* Received: round all except bottom-left */
    .msg-item:not(.sent) .msg-bubble { border-bottom-left-radius:4px; }
    /* Sent */
    .msg-item.sent .msg-bubble {
      background:linear-gradient(135deg,#0D5BBE,#1A6BDC);
      color:#fff; border-bottom-right-radius:4px;
    }
    .msg-item-time {
      font-size:10px; color:#9CA3AF; margin-top:4px;
      display:flex; align-items:center; gap:4px;
    }
    .msg-item.sent .msg-item-time { justify-content:flex-end; }
    .msg-item-time .material-icons-outlined { font-size:12px; color:#9CA3AF; }

    /* Footer / input */
    .msg-footer {
      background:#fff; padding:12px 16px;
      border-top:1px solid #E8ECF4; flex-shrink:0;
    }
    .msg-input-row {
      display:flex; align-items:flex-end; gap:8px;
      background:#F4F6FA; border:1.5px solid #E4E7EF;
      border-radius:14px; padding:8px 8px 8px 14px;
      transition:border .15s;
    }
    .msg-input-row:focus-within { border-color:#0D5BBE; background:#fff; }
    .msg-textarea {
      flex:1; min-height:22px; max-height:100px;
      border:none; background:transparent; resize:none; outline:none;
      font-family:inherit; font-size:14px; color:#111827; line-height:1.4;
    }
    .msg-textarea::placeholder { color:#9CA3AF; }
    .msg-footer-btns { display:flex; align-items:center; gap:4px; }
    .msg-footer-btn {
      width:32px; height:32px; border-radius:8px;
      display:flex; align-items:center; justify-content:center;
      color:#9CA3AF; cursor:pointer; border:none; background:none;
      transition:background .12s, color .12s;
    }
    .msg-footer-btn:hover { background:#EBF2FF; color:#0D5BBE; }
    .msg-footer-btn .material-icons-outlined { font-size:18px; }
    .msg-send-btn {
      width:36px; height:36px; border-radius:10px;
      background:#0D5BBE; color:#fff; border:none;
      display:flex; align-items:center; justify-content:center;
      cursor:pointer; transition:background .15s, transform .1s; flex-shrink:0;
    }
    .msg-send-btn:hover { background:#0A4EA6; transform:scale(1.05); }
    .msg-send-btn:active { transform:scale(.96); }
    .msg-send-btn .material-icons-outlined { font-size:18px; }

    /* Info panel */
    .msg-info-panel {
      width: 280px; flex-shrink:0;
      display:flex; flex-direction:column;
      background:#fff; border-left:1px solid #E8ECF4;
      height:100%; overflow-y:auto;
      animation:msg-info-in .18s ease;
    }
    @keyframes msg-info-in {
      from { opacity:0; transform:translateX(16px); }
      to   { opacity:1; transform:translateX(0); }
    }
    .msg-info-hdr {
      display:flex; align-items:center; gap:10px;
      padding:14px 16px; border-bottom:1px solid #F0F2F7;
      font-size:14px; font-weight:700; color:#111827;
    }
    .msg-info-hdr button {
      margin-left:auto; width:28px; height:28px; border-radius:7px;
      border:none; background:none; cursor:pointer; color:#6B7280;
      display:flex; align-items:center; justify-content:center;
    }
    .msg-info-hdr button:hover { background:#F4F6FA; color:#111827; }
    .msg-info-hdr button .material-icons-outlined { font-size:16px; }
    .msg-info-body { padding:20px 16px; display:flex; flex-direction:column; gap:20px; }
    .msg-info-av-wrap { display:flex; flex-direction:column; align-items:center; gap:10px; }
    .msg-info-av {
      width:72px; height:72px; border-radius:50%;
      display:flex; align-items:center; justify-content:center;
      font-size:24px; font-weight:800; color:#fff;
    }
    .msg-info-av-name { font-size:15px; font-weight:700; color:#111827; text-align:center; }
    .msg-info-av-type {
      font-size:11px; font-weight:600; color:#6B7280;
      background:#F4F6FA; padding:3px 10px; border-radius:99px;
    }
    .msg-info-section-title {
      font-size:11px; font-weight:700; color:#9CA3AF;
      text-transform:uppercase; letter-spacing:.6px; margin-bottom:8px;
    }
    .msg-info-member {
      display:flex; align-items:center; gap:10px; padding:6px 0;
      border-bottom:1px solid #F5F7FB;
    }
    .msg-info-member:last-child { border-bottom:none; }
    .msg-info-member-av {
      width:32px; height:32px; border-radius:50%;
      display:flex; align-items:center; justify-content:center;
      font-size:11px; font-weight:700; color:#fff; flex-shrink:0;
    }
    .msg-info-member-name { font-size:13px; font-weight:500; color:#374151; }
    .msg-info-member-role { font-size:11px; color:#9CA3AF; }
    .msg-info-stat-row {
      display:flex; justify-content:space-between; align-items:center;
      padding:7px 0; border-bottom:1px solid #F5F7FB; font-size:13px;
    }
    .msg-info-stat-row:last-child { border-bottom:none; }
    .msg-info-stat-label { color:#6B7280; }
    .msg-info-stat-val { font-weight:600; color:#111827; }
    .msg-info-action {
      display:flex; align-items:center; gap:10px;
      padding:10px 0; cursor:pointer; font-size:13px; font-weight:500;
      color:#374151; border-bottom:1px solid #F5F7FB; transition:color .12s;
    }
    .msg-info-action:last-child { border-bottom:none; }
    .msg-info-action .material-icons-outlined { font-size:18px; color:#6B7280; }
    .msg-info-action:hover { color:#0D5BBE; }
    .msg-info-action:hover .material-icons-outlined { color:#0D5BBE; }
    .msg-info-action.danger { color:#D93025; }
    .msg-info-action.danger .material-icons-outlined { color:#D93025; }

    /* New conversation modal */
    .msg-overlay {
      position:fixed; inset:0; z-index:3000;
      background:rgba(0,0,0,.45); backdrop-filter:blur(3px);
      display:flex; align-items:center; justify-content:center;
    }
    .msg-modal {
      background:#fff; border-radius:18px;
      width:460px; max-width:95vw;
      box-shadow:0 24px 64px rgba(0,0,0,.18);
      animation:msg-fade .15s ease; overflow:hidden;
    }
    .msg-modal-hdr {
      display:flex; align-items:center; gap:12px;
      padding:18px 20px 14px;
    }
    .msg-modal-icon {
      width:38px; height:38px; border-radius:10px;
      background:#EBF2FF; display:flex; align-items:center; justify-content:center;
    }
    .msg-modal-icon .material-icons-outlined { font-size:20px; color:#0D5BBE; }
    .msg-modal-title { font-size:15px; font-weight:700; color:#111827; flex:1; }
    .msg-modal-body {
      padding:0 20px 16px;
      display:flex; flex-direction:column; gap:14px;
    }
    .msg-field-label { font-size:12px; font-weight:600; color:#374151; margin-bottom:5px; }
    .msg-field-input {
      width:100%; height:40px;
      border:1.5px solid #E4E7EF; border-radius:9px;
      padding:0 12px; font-family:inherit; font-size:13px;
      color:#111827; background:#fff; outline:none;
      transition:border .15s;
    }
    .msg-field-input:focus { border-color:#0D5BBE; }
    .msg-modal-ftr {
      display:flex; align-items:center; justify-content:flex-end; gap:8px;
      padding:14px 20px; background:#F8FAFC;
    }
    .msg-btn-sec {
      height:36px; padding:0 16px; border-radius:8px;
      border:1.5px solid #E4E7EF; background:#fff;
      font-family:inherit; font-size:13px; font-weight:600;
      color:#374151; cursor:pointer; transition:background .12s;
    }
    .msg-btn-sec:hover { background:#F4F6FA; }
    .msg-btn-prim {
      height:36px; padding:0 20px; border-radius:8px;
      border:none; background:#0D5BBE;
      font-family:inherit; font-size:13px; font-weight:600;
      color:#fff; cursor:pointer; transition:background .12s;
    }
    .msg-btn-prim:hover { background:#0A4EA6; }
  `;
  document.head.appendChild(s);
})();

var MessageriePage = {

  _convs: [
    { id:'c1', name:'Famille DUPONT',    type:'famille', color:'#0D5BBE', online:true,  unread:2,
      members:'Marie Dupont, Jean Dupont', time:'14:32', last:'Merci pour votre réponse !' },
    { id:'c2', name:'Équipe accueil',    type:'group',   color:'#0D9488', online:false, unread:1,
      members:'Claire Martin, Marc Leroy, Sophie Beaumont', time:'11:20', last:'Réunion à 15h aujourd\'hui.' },
    { id:'c3', name:'Marie MARTIN',      type:'direct',  color:'#7C3AED', online:true,  unread:0,
      members:'Sophie Beaumont', time:'Hier', last:'Je reviens vers vous demain.' },
    { id:'c4', name:'Famille BERNARD',   type:'famille', color:'#D97706', online:false, unread:0,
      members:'Paul Bernard, Sophie Beaumont', time:'Lun.', last:'Documents bien reçus.' },
    { id:'c5', name:'Équipe direction',  type:'group',   color:'#1A9E5C', online:false, unread:0,
      members:'Sophie Beaumont, Jacques Dubois, Anne Petit', time:'Mar.', last:'Ordre du jour transmis.' },
  ],

  _msgs: {
    c1: [
      { g:'2026-03-14', items:[
        { id:1, sent:false, author:'Marie Dupont',    initials:'MD', color:'#0D5BBE', body:'Bonjour, je voudrais savoir où en est notre dossier d\'inscription ?', time:'14:28' },
        { id:2, sent:true,  author:'Sophie Beaumont', initials:'SB', color:'#9CA3AF', body:'Bonjour Marie, votre dossier est en cours de traitement.\nNous aurons besoin d\'un document supplémentaire.', time:'14:30' },
        { id:3, sent:false, author:'Marie Dupont',    initials:'MD', color:'#0D5BBE', body:'D\'accord, quel document exactement ?', time:'14:31' },
        { id:4, sent:true,  author:'Sophie Beaumont', initials:'SB', color:'#9CA3AF', body:'Le justificatif de domicile de moins de 3 mois.\nVous pouvez nous l\'envoyer par email ou le déposer directement.', time:'14:31' },
        { id:5, sent:false, author:'Marie Dupont',    initials:'MD', color:'#0D5BBE', body:'Merci pour votre réponse !', time:'14:32' },
      ]},
    ],
    c2: [
      { g:'2026-03-17', items:[
        { id:1, sent:false, author:'Claire Martin', initials:'CM', color:'#0D9488', body:'Bonjour à tous, pensez à la réunion cet après-midi.', time:'10:05' },
        { id:2, sent:true,  author:'Sophie Beaumont', initials:'SB', color:'#9CA3AF', body:'Noté, merci Claire !', time:'10:12' },
        { id:3, sent:false, author:'Marc Leroy',    initials:'ML', color:'#7C3AED', body:'Réunion à 15h aujourd\'hui.', time:'11:20' },
      ]},
    ],
    c3: [
      { g:'2026-03-16', items:[
        { id:1, sent:true,  author:'Sophie Beaumont', initials:'SB', color:'#9CA3AF', body:'Bonjour Madame Martin, avez-vous pu compléter votre dossier ?', time:'09:30' },
        { id:2, sent:false, author:'Marie Martin', initials:'MM', color:'#7C3AED', body:'Je reviens vers vous demain.', time:'14:15' },
      ]},
    ],
  },

  _sel: null,
  _filter: '',

  render(outlet) {
    outlet.style.cssText = 'padding:0;overflow:hidden;';
    outlet.innerHTML = `
      <div class="msg-page">
        <div class="msg-left">
          ${this._renderLeft()}
        </div>
        <div class="msg-right" id="msg-right">
          ${this._renderRight()}
        </div>
      </div>`;
    this._bind(outlet);
    this._scrollBottom();
  },

  /* ── Left panel ── */
  _renderLeft() {
    const list = this._convs.filter(c =>
      !this._filter || c.name.toLowerCase().includes(this._filter.toLowerCase())
    );
    return `
      <div class="msg-left-hdr">
        <div class="msg-left-hdr-row">
          <span class="msg-left-title">Messagerie</span>
        </div>
        <button class="msg-compose-btn" id="msg-compose">
          <span class="material-icons-outlined">edit</span>
          Nouvelle conversation
        </button>
        <div class="msg-search-wrap">
          <span class="msg-search-icon-l"><span class="material-icons-outlined">search</span></span>
          <input class="msg-search" id="msg-search" placeholder="Rechercher…" value="${this._filter}">
        </div>
      </div>
      <div class="msg-conv-list" id="msg-conv-list">
        ${list.length ? list.map(c => this._renderConvItem(c)).join('') : `
          <div class="msg-list-empty">
            <span class="material-icons-outlined">search_off</span>
            <span>Aucune conversation trouvée</span>
          </div>`}
      </div>`;
  },

  _renderConvItem(c) {
    const active = this._sel === c.id ? ' active' : '';
    const initials = c.name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
    return `
      <div class="msg-conv-item${active}" data-cid="${c.id}">
        <div class="msg-conv-av" style="background:${c.color}">
          ${initials}
          ${c.online ? '<span class="msg-conv-av-online"></span>' : ''}
        </div>
        <div class="msg-conv-body">
          <div class="msg-conv-top">
            <span class="msg-conv-name">${c.name}</span>
            <span class="msg-conv-time">${c.time}</span>
          </div>
          <div class="msg-conv-preview">
            <span class="msg-conv-preview-text">${c.last}</span>
            ${c.unread ? `<span class="msg-unread-badge">${c.unread}</span>` : ''}
          </div>
        </div>
      </div>`;
  },

  /* ── Right panel ── */
  _renderRight() {
    if (!this._sel) return `<div class="msg-disc-wrap">
      <div class="msg-placeholder">
        <div class="msg-placeholder-icon">
          <span class="material-icons-outlined">forum</span>
        </div>
        <h3>Vos conversations</h3>
        <p>Sélectionnez une conversation ou créez-en une nouvelle pour commencer.</p>
      </div>
    </div>`;
    return this._renderDiscussion();
  },

  _renderDiscussion() {
    const conv = this._convs.find(c => c.id === this._sel);
    if (!conv) return '';
    const initials = conv.name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
    const groups = this._msgs[this._sel] || [];

    return `<div class="msg-disc-wrap">
      <div class="msg-disc-hdr">
        <div class="msg-disc-av" style="background:${conv.color}">
          ${initials}
          ${conv.online ? '<span class="msg-disc-av-online"></span>' : ''}
        </div>
        <div class="msg-disc-info">
          <div class="msg-disc-name">${conv.name}</div>
          <div class="msg-disc-sub">${conv.online ? '<span style="color:#1A9E5C;font-weight:600">● En ligne</span> · ' : ''}${conv.members}</div>
        </div>
        <div class="msg-disc-actions">
          <button class="msg-disc-action-btn" title="Rechercher">
            <span class="material-icons-outlined">search</span>
          </button>
          <div style="position:relative">
            <button class="msg-disc-action-btn" id="msg-opts-btn" title="Plus d'options">
              <span class="material-icons-outlined">more_vert</span>
            </button>
            <div class="msg-dd" id="msg-opts-dd" style="display:none">
              ${[
                { icon:'person_add', label:'Ajouter un membre', action:'add-member' },
                { icon:'info', label:'Infos de la conversation', action:'info' },
                { icon:'notifications_off', label:'Désactiver les notifications', action:'mute' },
                { icon:'delete_outline', label:'Supprimer', action:'delete', cls:'danger' },
              ].map(o => `<div class="msg-dd-item${o.cls ? ' '+o.cls : ''}" data-action="${o.action}">
                <span class="material-icons-outlined">${o.icon}</span>${o.label}
              </div>`).join('')}
            </div>
          </div>
        </div>
      </div>

      <div class="msg-content" id="msg-content">
        ${groups.map(g => `
          <div class="msg-date-sep"><span>${g.g}</span></div>
          ${g.items.map((m, i, arr) => this._renderMsg(m, i, arr)).join('')}
        `).join('')}
      </div>

      <div class="msg-footer">
        <div class="msg-input-row">
          <textarea class="msg-textarea" id="msg-input" rows="1"
            placeholder="Écrire un message…"></textarea>
          <div class="msg-footer-btns">
            <button class="msg-footer-btn" title="Emoji">
              <span class="material-icons-outlined">sentiment_satisfied</span>
            </button>
            <button class="msg-footer-btn" title="Pièce jointe">
              <span class="material-icons-outlined">attach_file</span>
            </button>
          </div>
          <button class="msg-send-btn" id="msg-send">
            <span class="material-icons-outlined">send</span>
          </button>
        </div>
      </div>
    </div>`;
  },

  _renderMsg(m, i, arr) {
    const next = arr[i + 1];
    const showAv = !m.sent && (!next || next.sent || next.author !== m.author);
    return `
      <div class="msg-item${m.sent ? ' sent' : ''}">
        ${!m.sent ? `<div class="msg-item-av${showAv ? '' : ' hidden'}" style="background:${m.color}">${m.initials}</div>` : ''}
        <div class="msg-item-group">
          ${!m.sent && (i === 0 || arr[i-1].sent || arr[i-1].author !== m.author)
            ? `<div class="msg-item-meta"><span class="msg-item-meta-name">${m.author}</span></div>` : ''}
          <div class="msg-bubble">${m.body.replace(/\n/g, '<br>')}</div>
          <div class="msg-item-time">
            <span>${m.time}</span>
            ${m.sent ? `<span class="material-icons-outlined">done_all</span>` : ''}
          </div>
        </div>
      </div>`;
  },

  /* ── Events ── */
  _bind(outlet) {
    outlet.addEventListener('click', e => {
      // Select conversation
      const item = e.target.closest('[data-cid]');
      if (item) { this._select(item.dataset.cid, outlet); return; }

      // Compose
      if (e.target.closest('#msg-compose')) { this._showModal(outlet); return; }

      // Options dropdown toggle
      if (e.target.closest('#msg-opts-btn')) {
        e.stopPropagation();
        const dd = document.getElementById('msg-opts-dd');
        if (dd) dd.style.display = dd.style.display === 'none' ? 'block' : 'none';
        return;
      }

      // Dropdown actions
      const ddItem = e.target.closest('.msg-dd-item[data-action]');
      if (ddItem) {
        const dd = document.getElementById('msg-opts-dd');
        if (dd) dd.style.display = 'none';
        const action = ddItem.dataset.action;
        const conv   = this._convs.find(c => c.id === this._sel);
        if (action === 'info')       { this._showInfo(conv, outlet); return; }
        if (action === 'add-member') { Utils.toast('Fonctionnalité bientôt disponible', 'info'); return; }
        if (action === 'mute')       { Utils.toast('Notifications désactivées', 'success'); return; }
        if (action === 'delete') {
          Utils.confirm(`Supprimer la conversation avec <strong>${conv.name}</strong> ?`, () => {
            this._convs = this._convs.filter(c => c.id !== this._sel);
            this._sel = null;
            outlet.innerHTML = '';
            this.render(outlet);
            Utils.toast('Conversation supprimée', 'success');
          }, { title:'Supprimer', confirmLabel:'Supprimer', danger:true });
          return;
        }
      }

      // Send
      if (e.target.closest('#msg-send')) { this._send(outlet); return; }

      // Close dropdown on outside click
      const dd = document.getElementById('msg-opts-dd');
      if (dd && !e.target.closest('#msg-opts-btn')) dd.style.display = 'none';
    });

    // Search
    outlet.addEventListener('input', e => {
      if (e.target.id === 'msg-search') {
        this._filter = e.target.value;
        const list = document.getElementById('msg-conv-list');
        const filtered = this._convs.filter(c =>
          !this._filter || c.name.toLowerCase().includes(this._filter.toLowerCase())
        );
        if (list) list.innerHTML = filtered.length
          ? filtered.map(c => this._renderConvItem(c)).join('')
          : `<div class="msg-list-empty"><span class="material-icons-outlined">search_off</span><span>Aucune conversation trouvée</span></div>`;
      }
    });

    // Enter to send
    outlet.addEventListener('keydown', e => {
      if (e.target.id === 'msg-input' && e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault(); this._send(outlet);
      }
    });
  },

  _select(id, outlet) {
    this._sel = id;
    // Clear unread badge
    const conv = this._convs.find(c => c.id === id);
    if (conv) conv.unread = 0;
    // Update list highlight
    document.querySelectorAll('[data-cid]').forEach(el =>
      el.classList.toggle('active', el.dataset.cid === id)
    );
    // Re-render right panel
    const right = document.getElementById('msg-right');
    if (right) {
      right.innerHTML = this._renderRight();
      this._scrollBottom();
    }
    // Update topbar badge
    this._updateBadge();
  },

  _send(outlet) {
    const ta = document.getElementById('msg-input');
    if (!ta) return;
    const text = ta.value.trim();
    if (!text || !this._sel) return;

    const user = State.get('user') || { initiales:'SB', prenom:'Sophie', nom:'Beaumont' };
    const time = new Date().toLocaleTimeString('fr-FR', { hour:'2-digit', minute:'2-digit' });
    const msg  = {
      id: Date.now(), sent:true,
      author: `${user.prenom||''} ${user.nom||''}`.trim() || user.initiales,
      initials: user.initiales || 'SB', color:'#9CA3AF',
      body: text, time,
    };

    // Add to today's group
    if (!this._msgs[this._sel]) this._msgs[this._sel] = [];
    const groups = this._msgs[this._sel];
    const today = new Date().toISOString().slice(0,10);
    let todayGroup = groups.find(g => g.g === today);
    if (!todayGroup) { todayGroup = { g: today, items:[] }; groups.push(todayGroup); }
    todayGroup.items.push(msg);

    // Update conversation last message
    const conv = this._convs.find(c => c.id === this._sel);
    if (conv) { conv.last = text; conv.time = time; }

    // Append to DOM
    const content = document.getElementById('msg-content');
    if (content) {
      const arr = todayGroup.items;
      const div = document.createElement('div');
      div.innerHTML = this._renderMsg(msg, arr.length - 1, arr);
      content.appendChild(div.firstElementChild);
    }
    ta.value = ''; ta.style.height = 'auto';
    this._scrollBottom();
  },

  _scrollBottom() {
    setTimeout(() => {
      const c = document.getElementById('msg-content');
      if (c) c.scrollTop = c.scrollHeight;
    }, 30);
  },

  _updateBadge() {
    const total = this._convs.reduce((s, c) => s + (c.unread || 0), 0);
    const badge = document.getElementById('topbar-msg-badge');
    if (badge) { badge.textContent = total; badge.hidden = total === 0; }
  },

  _showInfo(conv, outlet) {
    // Toggle: if already open, close it
    const existing = document.getElementById('msg-info-panel');
    if (existing) { existing.remove(); return; }

    const initials = conv.name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
    const typeLabel = { famille:'Dossier famille', group:'Groupe', direct:'Conversation directe' }[conv.type] || conv.type;
    const members   = conv.members.split(',').map(m => m.trim());
    const msgCount  = (this._msgs[conv.id] || []).reduce((s, g) => s + g.items.length, 0);

    const panel = document.createElement('div');
    panel.id = 'msg-info-panel';
    panel.className = 'msg-info-panel';
    panel.innerHTML = `
      <div class="msg-info-hdr">
        <span class="material-icons-outlined" style="font-size:16px;color:#0D5BBE">info</span>
        Infos de la conversation
        <button id="msg-info-close"><span class="material-icons-outlined">close</span></button>
      </div>
      <div class="msg-info-body">

        <!-- Avatar + name -->
        <div class="msg-info-av-wrap">
          <div class="msg-info-av" style="background:${conv.color}">${initials}</div>
          <div class="msg-info-av-name">${conv.name}</div>
          <span class="msg-info-av-type">${typeLabel}</span>
        </div>

        <!-- Stats -->
        <div>
          <div class="msg-info-section-title">Détails</div>
          <div class="msg-info-stat-row">
            <span class="msg-info-stat-label">Messages</span>
            <span class="msg-info-stat-val">${msgCount}</span>
          </div>
          <div class="msg-info-stat-row">
            <span class="msg-info-stat-label">Participants</span>
            <span class="msg-info-stat-val">${members.length}</span>
          </div>
          <div class="msg-info-stat-row">
            <span class="msg-info-stat-label">Dernier message</span>
            <span class="msg-info-stat-val">${conv.time}</span>
          </div>
          <div class="msg-info-stat-row">
            <span class="msg-info-stat-label">Statut</span>
            <span class="msg-info-stat-val" style="color:${conv.online ? '#1A9E5C' : '#9CA3AF'}">
              ${conv.online ? '● En ligne' : '○ Hors ligne'}
            </span>
          </div>
        </div>

        <!-- Members -->
        <div>
          <div class="msg-info-section-title">Membres (${members.length})</div>
          ${members.map((m, i) => {
            const colors = ['#0D5BBE','#0D9488','#7C3AED','#D97706','#1A9E5C'];
            const ini = m.split(' ').map(w => w[0]).slice(0,2).join('').toUpperCase();
            return `
              <div class="msg-info-member">
                <div class="msg-info-member-av" style="background:${colors[i % colors.length]}">${ini}</div>
                <div>
                  <div class="msg-info-member-name">${m}</div>
                  <div class="msg-info-member-role">${i === 0 ? 'Administrateur' : 'Membre'}</div>
                </div>
              </div>`;
          }).join('')}
        </div>

        <!-- Actions -->
        <div>
          <div class="msg-info-section-title">Actions</div>
          <div class="msg-info-action" id="mia-add">
            <span class="material-icons-outlined">person_add</span>Ajouter un membre
          </div>
          <div class="msg-info-action" id="mia-mute">
            <span class="material-icons-outlined">notifications_off</span>Désactiver les notifications
          </div>
          <div class="msg-info-action danger" id="mia-delete">
            <span class="material-icons-outlined">delete_outline</span>Supprimer la conversation
          </div>
        </div>

      </div>`;

    // Insert inside .msg-right (after discussion content)
    const right = document.getElementById('msg-right');
    if (right) right.appendChild(panel);

    panel.querySelector('#msg-info-close').onclick = () => panel.remove();
    panel.querySelector('#mia-add').onclick    = () => Utils.toast('Fonctionnalité bientôt disponible', 'info');
    panel.querySelector('#mia-mute').onclick   = () => { Utils.toast('Notifications désactivées', 'success'); panel.remove(); };
    panel.querySelector('#mia-delete').onclick = () => {
      panel.remove();
      Utils.confirm(`Supprimer la conversation avec <strong>${conv.name}</strong> ?`, () => {
        this._convs = this._convs.filter(c => c.id !== conv.id);
        this._sel = null;
        outlet.innerHTML = '';
        this.render(outlet);
        Utils.toast('Conversation supprimée', 'success');
      }, { title:'Supprimer', confirmLabel:'Supprimer', danger:true });
    };
  },

  _showModal(outlet) {
    const overlay = document.createElement('div');
    overlay.className = 'msg-overlay';
    overlay.innerHTML = `
      <div class="msg-modal">
        <div class="msg-modal-hdr">
          <div class="msg-modal-icon"><span class="material-icons-outlined">edit</span></div>
          <span class="msg-modal-title">Nouvelle conversation</span>
          <button class="msg-hdr-btn" id="mc-close"><span class="material-icons-outlined">close</span></button>
        </div>
        <div class="msg-modal-body">
          <div>
            <div class="msg-field-label">Nom de la conversation</div>
            <input class="msg-field-input" id="mc-name" placeholder="Ex : Équipe périscolaire">
          </div>
          <div>
            <div class="msg-field-label">Participants</div>
            <input class="msg-field-input" id="mc-members" placeholder="Ex : Claire Martin, Marc Leroy">
          </div>
        </div>
        <div class="msg-modal-ftr">
          <button class="msg-btn-sec" id="mc-cancel">Annuler</button>
          <button class="msg-btn-prim" id="mc-create">Créer la conversation</button>
        </div>
      </div>`;
    document.body.appendChild(overlay);

    const close = () => overlay.remove();
    overlay.querySelector('#mc-close').onclick  = close;
    overlay.querySelector('#mc-cancel').onclick = close;
    overlay.addEventListener('click', e => { if (e.target === overlay) close(); });

    overlay.querySelector('#mc-create').onclick = () => {
      const name    = overlay.querySelector('#mc-name').value.trim();
      const members = overlay.querySelector('#mc-members').value.trim();
      if (!name) { overlay.querySelector('#mc-name').style.borderColor = '#D93025'; return; }
      const palette = ['#0D5BBE','#0D9488','#7C3AED','#D97706','#1A9E5C','#D93025'];
      const c = {
        id:`c${Date.now()}`, name, type:'group',
        color: palette[Math.floor(Math.random() * palette.length)],
        online:false, unread:0,
        members: members || 'Sophie Beaumont',
        time:'À l\'instant', last:'Conversation créée',
      };
      this._convs.unshift(c);
      close();
      // Refresh left panel
      const left = document.querySelector('.msg-left');
      if (left) left.innerHTML = this._renderLeft();
      this._select(c.id, outlet);
      Utils.toast(`Conversation "${name}" créée`, 'success');
    };
    overlay.querySelector('#mc-name').focus();
  },
};
