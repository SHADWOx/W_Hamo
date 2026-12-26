(function () {
  const ICONS = {
    search: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    screenShare: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><path d="m12 13V7"/><path d="m9 10 3-3 3 3"/></svg>',
    moon: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    sun: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2"/></svg>',
    user: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>',
    copy: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    refresh: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>',
    arrowRight: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    wifi: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1" fill="currentColor"/></svg>',
    at: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/></svg>',
    shield: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5l-8-3z"/><path d="m9 12 2 2 4-4"/></svg>',
    message: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    newchat: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M12 7v6M9 10h6"/></svg>',
    circle: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9" stroke-dasharray="14 6"/></svg>',
    phone: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.34 1.77.65 2.61a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.84.31 1.71.53 2.61.65A2 2 0 0 1 22 16.92z"/></svg>',
    phoneOff: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45c.84.31 1.71.53 2.61.65a2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07"/><path d="M22 2 2 22"/></svg>',
    video: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4V8z"/></svg>',
    more: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>',
    smile: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01"/></svg>',
    attach: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>',
    camera: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3.5"/></svg>',
    mic: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3M8 21h8"/></svg>',
    send: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z"/></svg>',
    edit: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    trash: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>',
    plus: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    close: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    palette: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="13.5" cy="6.5" r="1.2" fill="currentColor"/><circle cx="17.5" cy="10.5" r="1.2" fill="currentColor"/><circle cx="8.5" cy="7.5" r="1.2" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c1 0 1.7-.7 1.7-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.4-.6-.4-1.1a1.6 1.6 0 0 1 1.6-1.7h2c3 0 5.5-2.5 5.5-5.5C22 6 17.5 2 12 2z"/></svg>',
    image: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/></svg>',
    file: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>',
    play: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>',
    clock: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    check: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M20 6 9 17l-5-5"/></svg>',
    checkAll: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="m2 12 5 5L17 7"/><path d="m9 17 3 3L22 10"/></svg>',
    phoneSolid: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z"/></svg>',
    phoneHangup: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08a.996.996 0 0 1 0-1.41C3.34 8.78 7.46 7 12 7s8.66 1.78 11.71 4.67c.39.39.39 1.02 0 1.41l-2.48 2.48c-.18.18-.43.29-.71.29-.27 0-.52-.11-.7-.28a11.27 11.27 0 0 0-2.67-1.85.996.996 0 0 1-.56-.9v-3.1C15.15 9.25 13.6 9 12 9z"/></svg>',
    speaker: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
    micOff: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m2 2 20 20"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12"/><path d="M15 9.34V6a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 12"/><path d="M12 19v3M8 22h8"/></svg>',
    backspace: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/><path d="m18 9-6 6m0-6 6 6"/></svg>',
    download: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    forward: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 17 20 12 15 7"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/></svg>',
    reply: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/></svg>',
    lock: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    chevronUp: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>',
    chevronDown: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
    chevronRight: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    chevronLeft: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
    cameraSwitch: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0-4.4-3.6-8-8-8-3 0-5.6 1.6-7 4"/><polyline points="3 4 5 6 8 5"/><path d="M4 14c0 4.4 3.6 8 8 8 3 0 5.6-1.6 7-4"/><polyline points="21 20 19 18 16 19"/></svg>',
    type: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>',
    zoomIn: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>',
    zoomOut: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>',
    info: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
    heart: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    heartSolid: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    eye: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
    star: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    starSolid: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    music: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    volume: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
    mute: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`,
    phoneMissed: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="23" y1="1" x2="17" y2="7"/><line x1="17" y1="1" x2="23" y2="7"/><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.34 1.77.65 2.61a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.84.31 1.71.53 2.61.65A2 2 0 0 1 22 16.92z"/></svg>'
  };

  const STORY_GRADIENTS = [
    'linear-gradient(145deg,#008069,#005C4B)',
    'linear-gradient(145deg,#1e3a8a,#3b82f6)',
    'linear-gradient(145deg,#6d28d9,#ec4899)',
    'linear-gradient(145deg,#b91c1c,#f97316)',
    'linear-gradient(145deg,#0f172a,#334155)'
  ];
  const REACTIONS = ['❤️', '😂', '😮', '😢', '🙏', '👍'];
  const AUDIO_PREFIX = '__WHAMO_AUDIO__::';
  const IMG_PREFIX = '__WHAMO_IMG__::';
  const FILE_PREFIX = '__WHAMO_FILE__::';
  const ACTIVITY_PREFIX = '__WHAMO_ACTIVITY__::';
  const ACTIVITY_PREFIX_LEGACY = '__WHAMO_ACT__::';
  const ALBUM_PREFIX = '__WHAMO_ALBUM__::';
  const CALL_MSG_PREFIX = '__WHAMO_CALLMSG__::';
  const STORY_PREFIX = '__WHAMO_STORY__::';
  const STORY_VIEW_PREFIX = '__WHAMO_STORY_VIEW__::';
  const STORY_REACT_PREFIX = '__WHAMO_STORY_REACT__::';
  const STORY_DEL_PREFIX = '__WHAMO_STORY_DEL__::';
  function getDeletedStoryIds() {
    try { return JSON.parse(localStorage.getItem('whamo_deleted_stories') || '[]'); } catch (_) { return []; }
  }
  function addDeletedStoryId(id) {
    if (!id) return;
    try {
      const list = getDeletedStoryIds();
      if (!list.includes(id)) {
        list.push(id);
        if (list.length > 200) list.splice(0, list.length - 200);
        localStorage.setItem('whamo_deleted_stories', JSON.stringify(list));
      }
    } catch (_) {}
  }
  const REACT_PREFIX = '__WHAMO_REACT__::';
  const AVATAR_PREFIX = '__WHAMO_AVATAR__::';
  const VIDEO_PREFIX = '__WHAMO_VIDEO__::';
  const EDIT_PREFIX = '__WHAMO_EDIT__::';
  const REPLY_PREFIX = '__WHAMO_REPLY__::';
  const PING_PREFIX = '__WHAMO_PING__::';
  const PONG_PREFIX = '__WHAMO_PONG__::';
  const PONG_SAFE_TEXT = PING_PREFIX + 'PONG';
  const EMOJI_CATS = [
    { name: 'الأكثر', items: ['😂','❤️','👍','😍','😭','🙏','🔥','✨','🥰','😊','👏','🎉','🤝','😘','😎','💯','🥺','🤣','👌','🫶','😁','💙','💚','💜','🖤','🤍','😉','🤔','😴','🤩','🥳','🤗','😋','😇','🫡','🌸','🌹','☀️','🌙','⭐','💪'] },
    { name: 'وجوه', items: ['😀','😃','😄','😁','😆','😅','🤣','😂','🙂','🙃','😉','😊','😇','🥰','😍','🤩','😘','😗','☺️','😚','😋','😛','😜','🤪','😝','🤑','🤗','🤭','🤫','🤔','🤐','🤨','😐','😑','😶','😏','😒','🙄','😬','😔','😪','🤤','😴','😷','🤒','🤕','🤢','🤮','🥵','🥶','😵','🤯','🤠','🥳','😎','🤓','😕','😟','🙁','😮','😯','😲','😳','🥺','😦','😧','😨','😰','😥','😢','😭','😱','😖','😣','😞','😓','😩','😫','😤','😡','😠','🤬'] },
    { name: 'قلوب', items: ['❤️','🧡','💛','💚','💙','💜','🖤','🤍','🤎','💔','❣️','💕','💞','💓','💗','💖','💘','💝','💟','🫶','♥️','😍','😘','🥰','💋','💐','🌹','🌷','🌸','🌺','🌻'] },
    { name: 'إيماءات', items: ['👍','👎','👌','🤌','🤏','✌️','🤞','🤟','🤘','🤙','👈','👉','👆','👇','☝️','✋','🤚','🖐','🖖','👋','🤝','🙏','✍️','👏','🙌','👐','🤲','💪','🦾','🫡','👊','✊','🤛','🤜'] },
    { name: 'أشياء', items: ['🔥','⭐','🌟','✨','⚡','💥','🎉','🎊','🎁','🎈','🏆','🥇','🎯','🎮','🎧','🎤','🎵','🎶','📱','💻','📷','🎥','💡','🔔','📌','📝','✅','❌','⚠️','⏰','⌚','🚗','✈️','🚀','🏠','⚽','🏀'] }
  ];
  const STORY_TTL_MS = 24 * 60 * 60 * 1000;

  const state = {
    isLoggedIn: false,
    name: '',
    username: '',
    avatar: '',
    localIp: null,
    hasRealIp: false,
    theme: 'light',
    activeTab: 'chats',
    activeScreen: 'splash',
    chats: [],
    messages: {},
    calls: [],
    peers: [],
    stories: [],
    activeChatId: null,
    pendingSearchQuery: null,
    pendingPermissionCallback: null,
    storyBgIdx: 0,
    storyPendingImg: '',
    storyPendingVideo: '',
    storyPickingVideo: false,
    viewerPaused: false,
    viewerItems: [],
    viewerIdx: 0,
    viewerTimer: null,
    mediaRecorder: null,
    audioChunks: [],
    recStartMs: 0,
    recInterval: null,
    recCancelled: false,
    activeAudioEl: null,
    activeAudioBtn: null,
    typingTimer: null,
    peerTypingTimer: null,
    callState: null, // { id, ip, name, direction, status, startMs, muted }
    callTimerInt: null,
    callSpeaker: false,
    peerAvatars: {},
    callTimeout: null,
    callPendingCheck: null,
    peerOnlineMap: {},
    sfxCtx: null,
    editingMsgId: null,
    replyTo: null,
    lastChatBeforeProfile: null,
    ringAudioEl: null,
    currentViewerSrc: ''
  };

  function $(id) { return document.getElementById(id); }

  function hydrateIcons() {
    document.querySelectorAll('[data-icon]').forEach(el => {
      const k = el.getAttribute('data-icon');
      if (ICONS[k]) {
        const dot = el.querySelector('.nav-dot');
        el.innerHTML = ICONS[k];
        if (dot) el.appendChild(dot);
      }
    });
  }

  function callNative(action, payload = {}) {
    if (payload.toIp === 'self') return; // self chat never goes to the network
    const msg = Object.assign({ action, reqId: 'r_' + Date.now() }, payload);
    if (window.WHamoNative && typeof window.WHamoNative.postMessage === 'function') {
      window.WHamoNative.postMessage(JSON.stringify(msg));
    }
  }

  function showToast(text) {
    const el = $('toast');
    el.textContent = text;
    el.classList.remove('hidden');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  function applyTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.body.classList.toggle('dark', state.theme === 'dark');
    const tbtn = $('top-theme-btn');
    if (tbtn) tbtn.innerHTML = state.theme === 'dark' ? ICONS.sun : ICONS.moon;
    const tlbl = $('theme-state-label');
    if (tlbl) tlbl.textContent = state.theme === 'dark' ? 'داكن' : 'فاتح';
  }

  function showScreen(name) {
    stopActiveAudio();
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const t = $('screen-' + name);
    if (t) t.classList.add('active');
    state.activeScreen = name;
    if (name !== 'chat') { state.activeChatId = null; cancelReply(); }
    if (name === 'home') { renderHome(); renderStories(); renderCalls(); renderSettings(); }
  }

  // ===== v3.7: IndexedDB Persistent Storage for Story Videos & Images =====
  let _storyDbPromise = null;
  function openStoryDb() {
    if (_storyDbPromise) return _storyDbPromise;
    _storyDbPromise = new Promise((resolve) => {
      try {
        if (!window.indexedDB) { resolve(null); return; }
        const req = indexedDB.open('whamo_media_db', 2);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains('story_media')) {
            db.createObjectStore('story_media', { keyPath: 'id' });
          }
          if (!db.objectStoreNames.contains('chat_media')) {
            db.createObjectStore('chat_media', { keyPath: 'id' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
    return _storyDbPromise;
  }

  function idbSaveStoryMedia(id, video, img) {
    if (!id || (!video && !img)) return;
    openStoryDb().then((db) => {
      if (!db) return;
      try {
        const tx = db.transaction('story_media', 'readwrite');
        tx.objectStore('story_media').put({ id, video: video || '', img: img || '' });
      } catch (_) {}
    });
  }

  function idbGetStoryMedia(id) {
    return openStoryDb().then((db) => new Promise((resolve) => {
      if (!db || !id) { resolve(null); return; }
      try {
        const tx = db.transaction('story_media', 'readonly');
        const req = tx.objectStore('story_media').get(id);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    }));
  }

  const _vidBlobCache = new Map();
  function toPlayableVideoUrl(src, cacheKey) {
    if (!src) return '';
    if (!src.startsWith('data:')) return src;
    const key = cacheKey || (src.length + ':' + src.slice(0, 64));
    if (_vidBlobCache.has(key)) return _vidBlobCache.get(key);
    try {
      const comma = src.indexOf(',');
      if (comma === -1) return src;
      const meta = src.slice(0, comma);
      const b64 = src.slice(comma + 1);
      const m = meta.match(/data:([^;]+)/);
      const mime = (m && m[1]) ? m[1] : 'video/mp4';
      const bin = atob(b64);
      const len = bin.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
      const url = URL.createObjectURL(new Blob([bytes], { type: mime }));
      if (_vidBlobCache.size > 12) {
        const firstKey = _vidBlobCache.keys().next().value;
        try { URL.revokeObjectURL(_vidBlobCache.get(firstKey)); } catch (_) {}
        _vidBlobCache.delete(firstKey);
      }
      _vidBlobCache.set(key, url);
      return url;
    } catch (_) {
      return src;
    }
  }

  function idbSaveChatVideo(id, dataUrl) {
    if (!id || !dataUrl) return;
    openStoryDb().then((db) => {
      if (!db || !db.objectStoreNames.contains('chat_media')) return;
      try {
        const tx = db.transaction('chat_media', 'readwrite');
        tx.objectStore('chat_media').put({ id, dataUrl, time: Date.now() });
      } catch (_) {}
    });
  }

  function idbGetChatVideo(id) {
    return openStoryDb().then((db) => new Promise((resolve) => {
      if (!db || !id || !db.objectStoreNames.contains('chat_media')) { resolve(null); return; }
      try {
        const tx = db.transaction('chat_media', 'readonly');
        const req = tx.objectStore('chat_media').get(id);
        req.onsuccess = () => resolve(req.result ? req.result.dataUrl : null);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    }));
  }

  function captureVideoThumb(src, seekSec, cb) {
    const v = document.createElement('video');
    v.preload = 'metadata';
    v.muted = true;
    v.playsInline = true;
    let done = false;
    const finish = (thumb) => {
      if (done) return;
      done = true;
      try { v.pause(); v.removeAttribute('src'); } catch (_) {}
      cb(thumb || '');
    };
    const timer = setTimeout(() => finish(''), 2200);
    v.onloadedmetadata = () => {
      const target = Math.min(Math.max(0.1, seekSec || 0.2), Math.max(0.1, (v.duration || 1) - 0.1));
      try { v.currentTime = target; } catch (_) { clearTimeout(timer); finish(''); }
    };
    v.onseeked = () => {
      clearTimeout(timer);
      try {
        const w = v.videoWidth || 320;
        const h = v.videoHeight || 240;
        const maxSide = 360;
        const scale = Math.min(1, maxSide / Math.max(w, h));
        const cw = Math.max(1, Math.round(w * scale));
        const ch = Math.max(1, Math.round(h * scale));
        const canvas = document.createElement('canvas');
        canvas.width = cw;
        canvas.height = ch;
        canvas.getContext('2d').drawImage(v, 0, 0, cw, ch);
        finish(canvas.toDataURL('image/jpeg', 0.62));
      } catch (_) {
        finish('');
      }
    };
    v.onerror = () => { clearTimeout(timer); finish(''); };
    v.src = toPlayableVideoUrl(src);
  }

  function idbDeleteStoryMedia(id) {
    if (!id) return;
    openStoryDb().then((db) => {
      if (!db) return;
      try {
        const tx = db.transaction('story_media', 'readwrite');
        tx.objectStore('story_media').delete(id);
      } catch (_) {}
    });
  }

  function persistStoriesMetaOnly() {
    try {
      const meta = state.stories.map(s => {
        const copy = Object.assign({}, s);
        if (copy.video) {
          copy.hasVideo = true;
          copy.video = '';
        }
        if (copy.img && copy.img.length > 180000) {
          copy.hasImg = true;
          copy.img = '';
        }
        return copy;
      });
      const _delSet = new Set(getDeletedStoryIds());
      const _cleanMeta = meta.filter(x => x && x.id && !_delSet.has(x.id));
      const _json = JSON.stringify(_cleanMeta);
      if (_json && _json.length > 1) {
        try { localStorage.setItem('whamo_stories_v2', _json); } catch (_) {
          // Keep existing stories if quota is full
          try {
            const _slim = _cleanMeta.slice(-20).map(s => Object.assign({}, s, { img: '', video: '' }));
            localStorage.setItem('whamo_stories_v2', JSON.stringify(_slim));
          } catch (_) {}
        }
      }
    } catch (_) {}
  }

  function hydrateStoriesFromDb() {
    state.stories.forEach(st => {
      if ((st.hasVideo && !st.video) || (st.hasImg && !st.img)) {
        idbGetStoryMedia(st.id).then((rec) => {
          if (!rec) return;
          if (rec.video && !st.video) st.video = rec.video;
          if (rec.img && !st.img) st.img = rec.img;
        });
      }
    });
  }

  // ===== v3.8: 7 MB Chat Media Limit, 24h Auto-Cleanup & Performance =====
  const MAX_CHAT_MEDIA_BYTES = 7 * 1024 * 1024; // 7 MB
  const MEDIA_TTL_MS = 24 * 60 * 60 * 1000;     // 24 hours
  let _lastBackPressAt = 0;
  let _saveStorageTimer = null;

  function estimateDataUrlBytes(dataUrl) {
    if (!dataUrl || typeof dataUrl !== 'string') return 0;
    const comma = dataUrl.indexOf(',');
    const b64Len = comma >= 0 ? dataUrl.length - comma - 1 : dataUrl.length;
    return Math.floor((b64Len * 3) / 4);
  }

  function isDataUrlOver7MB(dataUrl) {
    return estimateDataUrlBytes(dataUrl) > MAX_CHAT_MEDIA_BYTES;
  }

  function pruneExpiredChatMedia() {
    const now = Date.now();
    let changed = false;
    Object.keys(state.messages || {}).forEach(cid => {
      const list = state.messages[cid];
      if (!Array.isArray(list)) return;
      list.forEach(m => {
        if (!m || !m.text) return;
        const ts = new Date(m.time).getTime();
        if (!ts || (now - ts) < MEDIA_TTL_MS) return;
        const raw = m.text;
        if (raw.startsWith(FILE_PREFIX)) {
          try {
            const obj = JSON.parse(raw.slice(FILE_PREFIX.length));
            if (obj && obj.dataUrl) {
              delete obj.dataUrl;
              obj.expired = true;
              m.text = FILE_PREFIX + JSON.stringify(obj);
              changed = true;
            }
          } catch (_) {}
        } else if (raw.startsWith(VIDEO_PREFIX)) {
          try {
            const obj = JSON.parse(raw.slice(VIDEO_PREFIX.length));
            if (obj && obj.dataUrl) {
              m.text = 'تم حذف الفيديو تلقائياً بعد مرور 24 ساعة لتوفير المساحة';
              changed = true;
            }
          } catch (_) {}
        } else if (raw.startsWith(IMG_PREFIX)) {
          try {
            const obj = JSON.parse(raw.slice(IMG_PREFIX.length));
            if (obj && obj.dataUrl) {
              m.text = 'تم حذف الصورة تلقائياً بعد مرور 24 ساعة لتوفير المساحة';
              changed = true;
            }
          } catch (_) {}
        } else if (raw.startsWith(ALBUM_PREFIX)) {
          try {
            const obj = JSON.parse(raw.slice(ALBUM_PREFIX.length));
            if (obj && Array.isArray(obj.images) && obj.images.length) {
              m.text = 'تم حذف الصور تلقائياً بعد مرور 24 ساعة لتوفير المساحة';
              changed = true;
            }
          } catch (_) {}
        } else if (raw.startsWith(AUDIO_PREFIX)) {
          try {
            const obj = JSON.parse(raw.slice(AUDIO_PREFIX.length));
            if (obj && obj.dataUrl) {
              m.text = 'تم حذف الرسالة الصوتية تلقائياً بعد مرور 24 ساعة لتوفير المساحة';
              changed = true;
            }
          } catch (_) {}
        }
      });
    });
    if (changed && _mediaBlobCache && _mediaBlobCache.size > 0) {
      _mediaBlobCache.forEach(url => { try { URL.revokeObjectURL(url); } catch (_) {} });
      _mediaBlobCache.clear();
    }
    return changed;
  }

  function saveStorageNow() {
    (state.messages.self || []).forEach(m => { m.status = 'seen'; });
    persistStoriesMetaOnly();
    try {
      callNative('saveStorage', {
        chatsJson: JSON.stringify(state.chats),
        messagesJson: JSON.stringify(state.messages),
        callsJson: JSON.stringify(state.calls)
      });
    } catch (_) {}
  }

  function saveStorage() {
    clearTimeout(_saveStorageTimer);
    _saveStorageTimer = setTimeout(saveStorageNow, 500);
  }

  function loadStoriesLocal() {
    try { const _ds = new Set(getDeletedStoryIds()); state.stories = (JSON.parse(localStorage.getItem('whamo_stories_v2') || '[]') || []).filter(s => s && s.id && !_ds.has(s.id)); } catch (_) { state.stories = []; }
    try { state.peerAvatars = JSON.parse(localStorage.getItem('whamo_peer_avatars') || '{}'); } catch (_) { state.peerAvatars = {}; }
    const now = Date.now();
    const expired = state.stories.filter(s => { const base = Number(s.receivedAt) || new Date(s.time).getTime(); return (now - base) >= STORY_TTL_MS; });
    expired.forEach(s => idbDeleteStoryMedia(s.id));
    state.stories = state.stories.filter(s => { const base = Number(s.receivedAt) || new Date(s.time).getTime(); return (now - base) < STORY_TTL_MS; });
    hydrateStoriesFromDb();
  }

  function savePeerAvatars() {
    try { localStorage.setItem('whamo_peer_avatars', JSON.stringify(state.peerAvatars)); } catch (_) {}
  }

  function compressAvatar(dataUrl, cb) {
    if (!dataUrl || !dataUrl.startsWith('data:image')) { cb(''); return; }
    const img = new Image();
    img.onload = () => {
      try {
        const c = document.createElement('canvas');
        const size = 140;
        c.width = size; c.height = size;
        const ctx = c.getContext('2d');
        const min = Math.min(img.width, img.height);
        const sx = (img.width - min) / 2, sy = (img.height - min) / 2;
        ctx.drawImage(img, sx, sy, min, min, 0, 0, size, size);
        cb(c.toDataURL('image/jpeg', 0.62));
      } catch (_) { cb(dataUrl); }
    };
    img.onerror = () => cb('');
    img.src = dataUrl;
  }

  const _sentAt = new Map();
  function recentlySent(key) {
    const now = Date.now();
    if (now - (_sentAt.get(key) || 0) < 120000) return true;
    _sentAt.set(key, now);
    return false;
  }

  function sendMyAvatarTo(ip) {
    if (!ip || !state.avatar || !state.avatar.startsWith('data:image')) return;
    if (recentlySent('av|' + ip + '|' + state.avatar.length + state.name)) return;
    compressAvatar(state.avatar, (small) => {
      if (!small) return;
      callNative('sendMessage', {
        toIp: ip,
        id: 'av_' + Date.now(),
        text: AVATAR_PREFIX + JSON.stringify({ dataUrl: small, name: state.name, username: state.username })
      });
    });
  }

  function broadcastProfileUpdate() {
    const targets = getAllStoryTargets ? getAllStoryTargets() : [];
    const send = (small) => {
      const payload = JSON.stringify({
        dataUrl: small || '',
        name: state.name,
        username: state.username
      });
      targets.forEach(ip => {
        if (!ip || ip === 'self') return;
        callNative('sendMessage', {
          toIp: ip,
          id: 'prof_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
          text: AVATAR_PREFIX + payload
        });
      });
    };
    if (state.avatar && state.avatar.startsWith('data:image')) {
      compressAvatar(state.avatar, send);
    } else {
      send('');
    }
  }

  function isAudioFileObj(obj) {
    if (!obj) return false;
    const name = String(obj.name || '').toLowerCase();
    const url = String(obj.dataUrl || '').toLowerCase();
    return /\.(mp3|wav|m4a|ogg|aac|opus|flac)$/i.test(name) || url.startsWith('data:audio/');
  }

  function guessAudioMime(fileName, dataUrl) {
    const n = String(fileName || '').toLowerCase();
    if (n.endsWith('.mp3')) return 'audio/mpeg';
    if (n.endsWith('.wav')) return 'audio/wav';
    if (n.endsWith('.m4a')) return 'audio/mp4';
    if (n.endsWith('.ogg') || n.endsWith('.opus')) return 'audio/ogg';
    if (n.endsWith('.aac')) return 'audio/aac';
    if (n.endsWith('.flac')) return 'audio/flac';
    const m = String(dataUrl || '').match(/^data:([^;]+);/i);
    if (m && m[1] && m[1].toLowerCase().startsWith('audio/')) return m[1].toLowerCase();
    return 'audio/mpeg';
  }

  function toPlayableAudioUrl(dataUrl, fileName) {
    if (!dataUrl || typeof dataUrl !== 'string') return '';
    if (!dataUrl.startsWith('data:')) return dataUrl;
    const cacheKey = (fileName || '') + '|' + dataUrl.slice(0, 48) + '|' + dataUrl.length;
    if (_mediaBlobCache.has(cacheKey)) return _mediaBlobCache.get(cacheKey);
    try {
      const parts = dataUrl.split(',');
      if (parts.length < 2) return dataUrl;
      const bin = atob(parts[1]);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const mime = guessAudioMime(fileName, dataUrl);
      const url = URL.createObjectURL(new Blob([bytes], { type: mime }));
      if (_mediaBlobCache.size > 16) {
        const firstKey = _mediaBlobCache.keys().next().value;
        try { URL.revokeObjectURL(_mediaBlobCache.get(firstKey)); } catch (_) {}
        _mediaBlobCache.delete(firstKey);
      }
      _mediaBlobCache.set(cacheKey, url);
      return url;
    } catch (_) {
      return dataUrl;
    }
  }

  const ACTIVITY_LABELS = {
    typing: 'يكتب الآن...',
    recording: 'يسجل تسجيلاً صوتياً...',
    image: 'يرسل صورة...',
    video: 'يرسل فيديو...',
    file: 'يرسل ملفاً...'
  };
  let _lastActivitySentAt = 0;
  let _lastActivityKind = '';
  let _activityIdleTimer = null;

  function sendActivity(kind) {
    const chat = state.chats.find(c => c.id === state.activeChatId);
    if (!chat || !chat.ip || chat.ip === 'self') return;
    const now = Date.now();
    if (kind === _lastActivityKind && kind !== 'idle' && now - _lastActivitySentAt < 1200) return;
    _lastActivityKind = kind;
    _lastActivitySentAt = now;
    callNative('sendMessage', {
      toIp: chat.ip,
      id: 'act_' + now,
      text: ACTIVITY_PREFIX + JSON.stringify({ kind })
    });
    clearTimeout(_activityIdleTimer);
    if (kind && kind !== 'idle') {
      const ttl = kind === 'typing' ? 2600 : 12000;
      _activityIdleTimer = setTimeout(() => {
        if (_lastActivityKind === kind) {
          _lastActivityKind = 'idle';
          callNative('sendMessage', {
            toIp: chat.ip,
            id: 'act_' + Date.now(),
            text: ACTIVITY_PREFIX + JSON.stringify({ kind: 'idle' })
          });
        }
      }, ttl);
    }
  }

  function showPeerActivity(fromIp, kind) {
    const chat = state.chats.find(c => c.id === state.activeChatId);
    if (!chat || chat.ip !== fromIp) return;
    const sub = $('chat-sub');
    if (!sub) return;
    const restore = () => {
      sub.textContent = chat.username ? `@${chat.username} • ${chat.ip}` : chat.ip;
      sub.classList.remove('typing');
    };
    clearTimeout(state.peerTypingTimer);
    const label = ACTIVITY_LABELS[kind];
    if (label) {
      sub.textContent = label;
      sub.classList.add('typing');
      state.peerTypingTimer = setTimeout(restore, kind === 'typing' ? 3500 : 10000);
    } else {
      restore();
    }
  }

  function ensureSelf() {
    if (!state.name) return null;
    let c = state.chats.find(x => x.id === 'self');
    if (!c) {
      c = { id: 'self', ip: 'self', lastMessage: 'راسل نفسك', lastMessageTime: new Date().toISOString() };
      state.chats.push(c); state.messages.self = state.messages.self || [];
    }
    c.name = state.name + ' (أنت)'; c.username = state.username;
    saveStorage();
    return c;
  }

  function getPeerAvatar(ip, chatObj) {
    if (ip === 'self') return state.avatar || '';
    if (chatObj && chatObj.avatar && chatObj.avatar.startsWith('data:image')) return chatObj.avatar;
    return (ip && state.peerAvatars[ip]) || '';
  }

  function formatTime(iso) {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    let h = d.getHours();
    const m = String(d.getMinutes()).padStart(2, '0');
    const suffix = h >= 12 ? 'م' : 'ص';
    h = h % 12;
    if (h === 0) h = 12;
    return `${h}:${m} ${suffix}`;
  }

  function getDateKey(iso) {
    const d = new Date(iso);
    const now = new Date();
    if (isNaN(d.getTime())) return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const diffMs = d.getTime() - now.getTime();
    const ref = (diffMs > 0 && diffMs < 36 * 3600000) ? now : (Math.abs(diffMs) < 18 * 3600000 ? now : d);
    return `${ref.getFullYear()}-${String(ref.getMonth() + 1).padStart(2, '0')}-${String(ref.getDate()).padStart(2, '0')}`;
  }

  function formatDateLabel(key) {
    const now = new Date();
    const todayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const yest = new Date(now.getTime() - 86400000);
    const yestKey = `${yest.getFullYear()}-${String(yest.getMonth() + 1).padStart(2, '0')}-${String(yest.getDate()).padStart(2, '0')}`;
    if (key === todayKey) return 'اليوم';
    if (key === yestKey) return 'أمس';
    return key.replace(/-/g, '/');
  }

  function renderAvatar(el, name, avatarVal) {
    if (!el) return;
    if (avatarVal && avatarVal.startsWith('data:image')) {
      el.style.backgroundImage = `url(${avatarVal})`;
      el.textContent = '';
    } else {
      el.style.backgroundImage = 'none';
      el.textContent = (name && name.trim()) ? name.trim()[0].toUpperCase() : 'W';
    }
  }

  function renderStatusDot() {
    $('ip-status-dot').classList.toggle('online', !!state.hasRealIp);
    $('set-ip-sub').textContent = state.localIp || 'غير متصل بشبكة Wi-Fi';
    $('set-username-sub').textContent = state.username || '---';
  }

  function unwrapReplyPayload(raw) {
    if (typeof raw === 'string' && raw.startsWith(REPLY_PREFIX)) {
      try {
        const obj = JSON.parse(raw.slice(REPLY_PREFIX.length));
        return { body: obj.body || '', replyTo: obj.replyTo || null };
      } catch (_) {}
    }
    return { body: raw || '', replyTo: null };
  }

  function makeReplyInfo(msg) {
    if (!msg) return null;
    const chat = state.chats.find(c => c.id === state.activeChatId);
    const senderName = msg.isMe ? 'أنت' : ((chat && chat.name) || 'مستخدم');
    const raw = msg.text || '';
    let kind = 'text', text = raw, duration = 0;
    if (raw.startsWith(AUDIO_PREFIX)) {
      kind = 'audio';
      try { duration = Number(JSON.parse(raw.slice(AUDIO_PREFIX.length)).duration) || 0; } catch (_) {}
      text = `رسالة صوتية (${formatDuration(duration)})`;
    } else if (raw.startsWith(IMG_PREFIX)) {
      kind = 'image'; text = 'صورة';
    } else if (raw.startsWith(VIDEO_PREFIX)) {
      kind = 'video'; text = 'فيديو';
    } else if (raw.startsWith(ALBUM_PREFIX)) {
      kind = 'image';
      try { const n = (JSON.parse(raw.slice(ALBUM_PREFIX.length)).images || []).length; text = n > 1 ? `${n} صور` : 'صورة'; } catch (_) { text = 'صور'; }
    } else if (raw.startsWith(CALL_MSG_PREFIX)) {
      kind = 'call';
      try {
        const co = JSON.parse(raw.slice(CALL_MSG_PREFIX.length));
        const _lbl = co && co.isVideo ? 'مكالمة فيديو' : 'مكالمة صوتية';
        text = (co && co.missed) ? (_lbl + ' فائتة') : _lbl;
      } catch (_) { text = 'مكالمة صوتية'; }
    } else if (raw.startsWith(FILE_PREFIX)) {
      kind = 'file';
      try { text = JSON.parse(raw.slice(FILE_PREFIX.length)).name || 'ملف مرفق'; } catch (_) { text = 'ملف مرفق'; }
    } else {
      text = Array.from(raw).slice(0, 90).join('');
    }
    return { id: msg.id, senderName, isMe: !!msg.isMe, kind, text, duration };
  }

  function replyKindIcon(kind) {
    if (kind === 'audio') return ICONS.mic;
    if (kind === 'image') return ICONS.image;
    if (kind === 'video') return ICONS.video;
    if (kind === 'file') return ICONS.file;
    return '';
  }

  function setReplyTarget(msg) {
    if (!msg) return;
    if (state.editingMsgId) {
      state.editingMsgId = null;
      $('editing-bar').classList.add('hidden');
    }
    const info = makeReplyInfo(msg);
    state.replyTo = info;
    $('reply-bar-sender').textContent = info.senderName;
    $('reply-bar-preview').innerHTML = `${replyKindIcon(info.kind)}<span>${escapeHtml(info.text)}</span>`;
    $('reply-bar').classList.remove('hidden');
    setTimeout(() => { try { $('chat-input').focus(); } catch (_) {} }, 50);
  }

  function cancelReply() {
    state.replyTo = null;
    if ($('reply-bar')) $('reply-bar').classList.add('hidden');
  }

  function previewText(raw) {
    if (!raw) return '';
    const u = unwrapReplyPayload(raw);
    const body = u.body || '';
    if (body.startsWith(AUDIO_PREFIX)) return 'رسالة صوتية';
    if (body.startsWith(IMG_PREFIX)) return 'صورة';
    if (body.startsWith(VIDEO_PREFIX)) return 'فيديو';
    if (body.startsWith(ALBUM_PREFIX)) { try { const n = (JSON.parse(body.slice(ALBUM_PREFIX.length)).images || []).length; return n > 1 ? `${n} صور` : 'صورة'; } catch (_) { return 'صور'; } }
    if (body.startsWith(CALL_MSG_PREFIX)) { try { const co = JSON.parse(body.slice(CALL_MSG_PREFIX.length)); const _l = co && co.isVideo ? 'مكالمة فيديو' : 'مكالمة صوتية'; return co && co.missed ? (_l + ' فائتة') : _l; } catch (_) { return 'مكالمة صوتية'; } }
    if (body.startsWith(FILE_PREFIX)) return 'ملف مرفق';
    return body;
  }

  // ===== v3.9: Avatar Quick Popup, Fullscreen Profile Viewer & Multi-Image Album Viewer =====
  let _popupChatObj = null;

  function openProfilePicViewer(name, avUrl) {
    const v = $('profile-pic-viewer');
    if (!v) return;
    const im = $('pp-viewer-img');
    const lt = $('pp-viewer-letter');
    $('pp-viewer-title').textContent = name ? `صورة ${name}` : 'صورة الملف الشخصي';
    const stage = v.querySelector('.pp-viewer-stage') || v;
    if (avUrl && avUrl.startsWith('data:image')) {
      im.src = avUrl;
      im.style.transform = '';
      im.classList.remove('hidden');
      lt.classList.add('hidden');
      attachSwipeDownDismiss(stage, im, v, () => v.classList.add('hidden'));
    } else {
      im.classList.add('hidden');
      im.removeAttribute('src');
      lt.style.transform = '';
      lt.textContent = (name && name.trim()) ? name.trim()[0].toUpperCase() : 'W';
      lt.classList.remove('hidden');
      attachSwipeDownDismiss(stage, lt, v, () => v.classList.add('hidden'));
    }
    v.style.backgroundColor = '';
    v.classList.remove('hidden');
  }

  function openAvatarPopup(chat) {
    if (!chat) return;
    _popupChatObj = chat;
    const m = $('avatar-popup-modal');
    if (!m) return;
    const avUrl = getPeerAvatar(chat.ip, chat);
    const im = $('av-popup-img');
    const lt = $('av-popup-letter');
    $('av-popup-name').textContent = chat.name || chat.username || chat.ip || '';
    if (avUrl && avUrl.startsWith('data:image')) {
      im.src = avUrl;
      im.classList.remove('hidden');
      lt.classList.add('hidden');
    } else {
      im.classList.add('hidden');
      im.removeAttribute('src');
      lt.textContent = (chat.name || '?')[0].toUpperCase();
      lt.classList.remove('hidden');
    }
    m.classList.remove('hidden');
  }

  function openAlbumViewer(images, senderName, timeIso) {
    if (!images || !images.length) return;
    const v = $('album-viewer');
    const list = $('album-viewer-list');
    if (!v || !list) return;
    $('album-viewer-title').textContent = senderName || 'ألبوم صور';
    $('album-viewer-sub').textContent = `${images.length} ${images.length === 2 ? 'صورتين' : 'صور'} • ${formatTime(timeIso)}`;
    list.innerHTML = '';
    images.forEach(src => {
      const card = document.createElement('div');
      card.className = 'album-viewer-item';
      const im = document.createElement('img');
      im.src = src;
      im.alt = '';
      card.appendChild(im);
      card.onclick = () => {
        openImageViewerFull(src, senderName || 'صورة', formatTime(timeMs || Date.now()), true);
      };
      list.appendChild(card);
    });
    v.classList.remove('hidden');
  }

  /* ============ v4.1: 2-MINUTE VIDEO TRIMMER & WHATSAPP SWIPE-DOWN TO DISMISS ============ */
  const MAX_VIDEO_DURATION_SEC = 60; // 1 minute max
  let _trimState = { src: '', name: 'video.mp4', size: '', rawDur: 0, start: 0, end: 120 };

  function closeVideoTrimmer() {
    const m = $('video-trim-modal');
    const v = $('trim-video-el');
    if (v) { try { v.pause(); } catch (_) {} v.removeAttribute('src'); }
    if (m) m.classList.add('hidden');
  }

  function _trimSyncText() {
    if ($('trim-start-txt')) $('trim-start-txt').textContent = formatDuration(_trimState.start);
    if ($('trim-end-txt')) $('trim-end-txt').textContent = formatDuration(_trimState.end);
    const seg = Math.max(0, _trimState.end - _trimState.start);
    if ($('trim-dur-summary')) $('trim-dur-summary').textContent = `${formatDuration(_trimState.start)} → ${formatDuration(_trimState.end)} • المدة ${formatDuration(seg)}`;
  }

  function openVideoTrimmer(src, name, size, rawDur) {
    const m = $('video-trim-modal');
    const v = $('trim-video-el');
    const sr = $('trim-start-range');
    const er = $('trim-end-range');
    if (!m || !v || !sr || !er) return;

    _trimState = {
      rawSrc: _trimState.rawSrc || src,
      src, name: name || 'video.mp4', size: size || '',
      rawDur: Math.max(1, rawDur || 120),
      start: 0,
      end: Math.min(MAX_VIDEO_DURATION_SEC, Math.max(1, rawDur || 120))
    };
    sr.min = '0'; sr.max = String(Math.max(1, _trimState.rawDur - 1)); sr.value = '0';
    er.min = '1'; er.max = String(_trimState.rawDur); er.value = String(_trimState.end);
    _trimSyncText();
    v.src = src;
    m.classList.remove('hidden');

    const cp = $('trim-center-play');
    if (cp) cp.innerHTML = ICONS.play;

    if (!m._wired) {
      m._wired = true;
      $('trim-cancel-top').onclick = closeVideoTrimmer;
      $('trim-cancel-btn').onclick = closeVideoTrimmer;
      const doSend = () => {
        const srcCopy = _trimState.rawSrc || _trimState.src;
        const nameCopy = _trimState.name;
        const sizeCopy = _trimState.size;
        const ts = Math.round(_trimState.start * 10) / 10;
        const te = Math.round(_trimState.end * 10) / 10;
        const dur = Math.round((te - ts) * 10) / 10;
        closeVideoTrimmer();
        _sendVideoWithThumb(srcCopy, nameCopy, sizeCopy, dur, ts, te);
      };
      $('trim-send-top').onclick = doSend;
      $('trim-send-btn').onclick = doSend;

      const togglePlay = () => {
        const vid = $('trim-video-el');
        if (!vid) return;
        if (vid.paused || vid.ended) {
          if (vid.currentTime < _trimState.start || vid.currentTime >= _trimState.end) {
            vid.currentTime = _trimState.start;
          }
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      };
      $('trim-center-play').onclick = (e) => { e.stopPropagation(); togglePlay(); };
      $('trim-stage').onclick = () => togglePlay();
      v.addEventListener('play', () => {
        if ($('trim-center-play')) {
          $('trim-center-play').innerHTML = ICONS.pause;
          $('trim-center-play').classList.add('ui-hidden');
        }
      });
      v.addEventListener('pause', () => {
        if ($('trim-center-play')) {
          $('trim-center-play').innerHTML = ICONS.play;
          $('trim-center-play').classList.remove('ui-hidden');
        }
      });
      v.addEventListener('timeupdate', () => {
        if (v.currentTime >= _trimState.end) {
          v.pause();
          v.currentTime = _trimState.start;
        }
      });

      sr.addEventListener('input', () => {
        let s = Number(sr.value) || 0;
        let e = _trimState.end;
        if (e - s < 1) e = Math.min(_trimState.rawDur, s + 1);
        if (e - s > MAX_VIDEO_DURATION_SEC) e = s + MAX_VIDEO_DURATION_SEC;
        _trimState.start = s;
        _trimState.end = e;
        er.value = String(e);
        _trimSyncText();
        try { v.currentTime = s; } catch (_) {}
      });
      er.addEventListener('input', () => {
        let e = Number(er.value) || 1;
        let s = _trimState.start;
        if (e - s < 1) s = Math.max(0, e - 1);
        if (e - s > MAX_VIDEO_DURATION_SEC) s = e - MAX_VIDEO_DURATION_SEC;
        _trimState.start = s;
        _trimState.end = e;
        sr.value = String(s);
        _trimSyncText();
        try { v.currentTime = Math.max(s, e - 0.5); } catch (_) {}
      });
    }
  }

  function _sendVideoWithThumb(src, name, size, dur, trimStart, trimEnd) {
    const mediaId = 'cv_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
    idbSaveChatVideo(mediaId, src);
    captureVideoThumb(src, trimStart || 0.2, (thumb) => {
      const localObj = {
        mediaId,
        name: name || 'video.mp4',
        size: size || '',
        thumb: thumb || '',
        trimStart: trimStart || 0,
        trimEnd: trimEnd || 0
      };
      if (dur && isFinite(dur)) localObj.duration = Math.round(dur * 10) / 10;
      const wireObj = Object.assign({}, localObj, { dataUrl: src });

      const chat = state.chats.find(c => c.id === state.activeChatId);
      if (!chat) return;
      state.lastChatBeforeProfile = chat.id;
      const id = 'm_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
      const replyTo = state.replyTo ? Object.assign({}, state.replyTo) : null;
      if (replyTo) cancelReply();
      const localText = VIDEO_PREFIX + JSON.stringify(localObj);
      const wireTextRaw = VIDEO_PREFIX + JSON.stringify(wireObj);
      const msg = { id, text: localText, isMe: true, time: new Date().toISOString(), status: chat.ip === 'self' ? 'seen' : 'sending', reactions: [], replyTo };
      (state.messages[chat.id] = state.messages[chat.id] || []).push(msg);
      chat.lastMessage = localText; chat.lastMessageTime = msg.time;
      state.chats = [chat, ...state.chats.filter(c => c.id !== chat.id)];
      saveStorage(); renderMessages();
      const wireText = replyTo ? (REPLY_PREFIX + JSON.stringify({ replyTo, body: wireTextRaw })) : wireTextRaw;
      if (chat.ip !== 'self') {
        _startMediaProgress(id);
      }
      callNative('sendMessage', { toIp: chat.ip, id, text: wireText });
      playSound('send');
    });
  }

  window._mediaSendProg = window._mediaSendProg || {};
  function _startMediaProgress(msgId) {
    if (!msgId) return;
    if (window._mediaSendProg[msgId] && window._mediaSendProg[msgId].timer) {
      clearInterval(window._mediaSendProg[msgId].timer);
    }
    const entry = { pct: 6, timer: null };
    window._mediaSendProg[msgId] = entry;
    entry.timer = setInterval(() => {
      if (!window._mediaSendProg[msgId]) { clearInterval(entry.timer); return; }
      const p = window._mediaSendProg[msgId].pct;
      const step = p < 55 ? 8 : (p < 82 ? 4 : (p < 94 ? 1 : 0));
      entry.pct = Math.min(94, p + step);
      const ringEl = document.querySelector(`.media-send-ring[data-mid="${msgId}"]`);
      if (ringEl) {
        const c = ringEl.querySelector('.ring-fg');
        const t = ringEl.querySelector('.ring-pct');
        if (c) c.style.strokeDashoffset = String(100 - entry.pct);
        if (t) t.textContent = Math.round(entry.pct) + '%';
      } else if (entry.pct >= 94) {
        clearInterval(entry.timer);
      }
    }, 240);
  }
  function _finishMediaProgress(msgId) {
    if (!msgId || !window._mediaSendProg[msgId]) return;
    clearInterval(window._mediaSendProg[msgId].timer);
    delete window._mediaSendProg[msgId];
  }

  function handlePickedChatVideo(src, name, size) {
    if (!src) { showToast('تعذّر قراءة الفيديو'); return; }
    // Device-aware safe video size guard
    try {
      const _mem = navigator.deviceMemory || 4;
      const _maxMb = _mem <= 3 ? 15 : 35;
      const _estBytes = (src.length * 3) / 4;
      if (_estBytes > _maxMb * 1024 * 1024) {
        showToast(`حجم الفيديو كبير على الجهاز (الحد الأقصى ${_maxMb} ميجا تقريباً)`);
        return;
      }
    } catch (_) {}
    const playUrl = toPlayableVideoUrl(src);
    const probe = document.createElement('video');
    probe.preload = 'metadata';
    probe.muted = true;
    let settled = false;
    const finish = (dur) => {
      if (settled) return;
      settled = true;
      try { probe.removeAttribute('src'); } catch (_) {}
      if (dur && isFinite(dur) && dur > MAX_VIDEO_DURATION_SEC) {
        _trimState.rawSrc = src;
        openVideoTrimmer(playUrl, name, size, dur);
      } else {
        _sendVideoWithThumb(src, name, size, dur, 0, 0);
      }
    };
    probe.onloadedmetadata = () => finish(probe.duration);
    probe.onerror = () => finish(0);
    setTimeout(() => finish(0), 2200);
    probe.src = playUrl;
  }

  function attachSwipeDownDismiss(stageEl, contentEl, backdropEl, onClose) {
    if (!stageEl || !contentEl || !backdropEl) return;
    stageEl._sdContent = contentEl;
    stageEl._sdBackdrop = backdropEl;
    stageEl._sdOnClose = onClose;
    if (stageEl._swipeDismissWired) return;
    stageEl._swipeDismissWired = true;
    let startY = 0, startX = 0, dy = 0, tracking = false, active = false;
    stageEl.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      tracking = true; active = false; dy = 0;
      startY = e.touches[0].clientY;
      startX = e.touches[0].clientX;
    }, { passive: true });
    stageEl.addEventListener('touchmove', (e) => {
      if (!tracking || e.touches.length !== 1) return;
      const curY = e.touches[0].clientY - startY;
      const curX = Math.abs(e.touches[0].clientX - startX);
      if (!active) {
        if (curY > 12 && curY > curX * 1.2) {
          active = true;
          stageEl.classList.add('swiping');
        } else if (curX > 18 || curY < -14) {
          tracking = false;
          return;
        }
      }
      if (active) {
        dy = Math.max(0, curY);
        const scale = Math.max(0.84, 1 - dy * 0.00055);
        const alpha = Math.max(0.25, 1 - dy / 340);
        const hdrAlpha = Math.max(0, 1 - dy / 85);
        stageEl._sdContent.style.transform = `translateY(${dy}px) scale(${scale})`;
        stageEl._sdBackdrop.style.backgroundColor = `rgba(0,0,0,${alpha})`;
        const _hdr = stageEl._sdBackdrop.querySelector('.wa-mv-bar, .pp-viewer-bar, .story-viewer-header, .story-progress-bars');
        if (_hdr) _hdr.style.opacity = String(hdrAlpha);
        const _ctrl = stageEl._sdBackdrop.querySelector('.vid-controls-bar');
        if (_ctrl) _ctrl.style.opacity = String(hdrAlpha);
      }
    }, { passive: true });
    const endSwipe = () => {
      if (!tracking) return;
      tracking = false;
      stageEl.classList.remove('swiping');
      if (active && dy > 95) {
        stageEl._sdContent.style.transform = 'translateY(100vh) scale(0.85)';
        stageEl._sdBackdrop.style.backgroundColor = 'rgba(0,0,0,0)';
        const _hdrC = stageEl._sdBackdrop.querySelector('.wa-mv-bar, .pp-viewer-bar, .story-viewer-header, .story-progress-bars');
        if (_hdrC) _hdrC.style.opacity = '0';
        const _ctrlC = stageEl._sdBackdrop.querySelector('.vid-controls-bar');
        if (_ctrlC) _ctrlC.style.opacity = '0';
        setTimeout(() => {
          stageEl._sdContent.style.transform = '';
          stageEl._sdBackdrop.style.backgroundColor = '';
          if (_hdrC) _hdrC.style.opacity = '';
          if (_ctrlC) _ctrlC.style.opacity = '';
          stageEl._sdOnClose();
        }, 160);
      } else {
        stageEl._sdContent.style.transform = '';
        stageEl._sdBackdrop.style.backgroundColor = '';
        const _hdrR = stageEl._sdBackdrop.querySelector('.wa-mv-bar, .pp-viewer-bar, .story-viewer-header, .story-progress-bars');
        if (_hdrR) _hdrR.style.opacity = '';
        const _ctrlR = stageEl._sdBackdrop.querySelector('.vid-controls-bar');
        if (_ctrlR) _ctrlR.style.opacity = '';
      }
      active = false;
      dy = 0;
    };
    stageEl.addEventListener('touchend', endSwipe, { passive: true });
    stageEl.addEventListener('touchcancel', endSwipe, { passive: true });
  }

  /* ============ v4.0: FULLSCREEN IMAGE VIEWER, CUSTOM VIDEO PLAYER & SQUARE AVATAR CROPPER ============ */
  function openImageViewerFull(src, title, sub, canSave) {
    state.currentViewerSrc = src;
    const el = $('img-viewer-el');
    if (el) el.src = src;
    const t = $('img-viewer-title'); if (t) t.textContent = title || 'صورة';
    const s = $('img-viewer-sub'); if (s) s.textContent = sub || '';
    if ($('img-save')) $('img-save').classList.add('hidden');
    const iv = $('image-viewer');
    if (iv) {
      const bar = iv.querySelector('.wa-mv-bar');
      if (bar) bar.classList.remove('ui-hidden');
      iv.classList.remove('hidden');
      attachSwipeDownDismiss($('img-viewer-stage'), $('img-viewer-el'), iv, () => iv.classList.add('hidden'));
    }
  }

  let _vidRafId = null;
  let _vidHideTimer = null;
  let _vidCurrentSrc = '';
  let _vidCurrentName = 'video.mp4';
  const _vidSpeeds = [1, 1.5, 2];
  let _vidSpeedIdx = 0;

  function _vidShowUi(autoHide) {
    const bar = $('vid-viewer-bar');
    const ctrl = $('vid-controls-bar');
    const cp = $('vid-center-play');
    if (bar) bar.classList.remove('ui-hidden');
    if (ctrl) ctrl.classList.remove('ui-hidden');
    if (cp) cp.classList.remove('ui-hidden');
    if (_vidHideTimer) { clearTimeout(_vidHideTimer); _vidHideTimer = null; }
    const v = $('vid-viewer-el');
    if (autoHide && v && !v.paused && !v.ended) {
      _vidHideTimer = setTimeout(() => {
        if (v && !v.paused && !v.ended) {
          if (bar) bar.classList.add('ui-hidden');
          if (ctrl) ctrl.classList.add('ui-hidden');
          if (cp) cp.classList.add('ui-hidden');
        }
      }, 2400);
    }
  }

  function _vidSyncIcons() {
    const v = $('vid-viewer-el');
    if (!v) return;
    const ico = v.paused ? ICONS.play : ICONS.pause;
    if ($('vid-center-play')) $('vid-center-play').innerHTML = ico;
    if ($('vid-play-btn')) $('vid-play-btn').innerHTML = ico;
    if ($('vid-mute-btn')) $('vid-mute-btn').innerHTML = v.muted ? ICONS.mute : ICONS.volume;
  }

  function _setSeekFill(rng, pct) {
    if (!rng) return;
    const p = Math.max(0, Math.min(100, pct));
    rng.style.background = `linear-gradient(to right, #25d366 ${p}%, rgba(255,255,255,0.34) ${p}%)`;
  }
  function _vidTick() {
    const v = $('vid-viewer-el');
    const modal = $('video-viewer');
    if (!v || !modal || modal.classList.contains('hidden')) { _vidRafId = null; return; }
    const rawDur = (v.duration && isFinite(v.duration) && v.duration > 0) ? v.duration : 0;
    const start = _vidTrimStart;
    const end = (_vidTrimEnd > start && rawDur > 0) ? Math.min(_vidTrimEnd, rawDur) : rawDur;
    if (end > start && v.currentTime >= end) {
      v.pause();
      v.currentTime = start;
      if ($('vid-seek-range')) { $('vid-seek-range').value = '1000'; _setSeekFill($('vid-seek-range'), 100); }
      _vidSyncIcons();
      _vidShowUi(false);
      _vidRafId = null;
      return;
    }
    const segDur = Math.max(0, end - start);
    const cur = Math.max(0, (v.currentTime || 0) - start);
    if ($('vid-cur-time')) $('vid-cur-time').textContent = formatDuration(cur);
    if ($('vid-tot-time')) $('vid-tot-time').textContent = formatDuration(segDur);
    const rng = $('vid-seek-range');
    if (rng && segDur > 0 && !rng._dragging) {
      const _pct = Math.min(1, cur / segDur) * 100;
      rng.value = String(Math.round(_pct * 10));
      _setSeekFill(rng, _pct);
    }
    if (!v.paused && !v.ended) {
      _vidRafId = requestAnimationFrame(_vidTick);
    } else {
      _vidRafId = null;
    }
  }

  function closeVideoViewer() {
    if (_vidRafId) { cancelAnimationFrame(_vidRafId); _vidRafId = null; }
    if (_vidHideTimer) { clearTimeout(_vidHideTimer); _vidHideTimer = null; }
    const v = $('vid-viewer-el');
    if (v) {
      try { v.pause(); } catch (_) {}
      v.removeAttribute('src');
    }
    if ($('video-viewer')) $('video-viewer').classList.add('hidden');
  }

  let _vidTrimStart = 0, _vidTrimEnd = 0;
  function openVideoViewer(src, title, sub, name, trimStart, trimEnd) {
    stopActiveAudio();
    _vidCurrentSrc = src;
    _vidCurrentName = name || 'video.mp4';
    _vidTrimStart = Math.max(0, Number(trimStart) || 0);
    _vidTrimEnd = Math.max(0, Number(trimEnd) || 0);
    _vidSpeedIdx = 0;
    if ($('vid-viewer-title')) $('vid-viewer-title').textContent = title || 'فيديو';
    if ($('vid-viewer-sub')) $('vid-viewer-sub').textContent = sub || '';
    if ($('vid-speed-btn')) $('vid-speed-btn').textContent = '1x';
    if ($('vid-cur-time')) $('vid-cur-time').textContent = '0:00';
    if ($('vid-tot-time')) $('vid-tot-time').textContent = '0:00';
    if ($('vid-seek-range')) { $('vid-seek-range').value = '0'; _setSeekFill($('vid-seek-range'), 0); }

    const v = $('vid-viewer-el');
    const modal = $('video-viewer');
    if (!v || !modal) return;
    modal.classList.remove('hidden');
    attachSwipeDownDismiss($('vid-viewer-stage'), v, modal, closeVideoViewer);
    v.muted = false;
    v.playbackRate = 1;
    v.src = src;
    _vidSyncIcons();
    _vidShowUi(false);

    if (!modal._wired) {
      modal._wired = true;
      $('vid-viewer-close').onclick = closeVideoViewer;
      $('vid-viewer-save').onclick = () => {
        if (!_vidCurrentSrc) return;
        callNative('saveFile', { name: _vidCurrentName, dataUrl: _vidCurrentSrc });
        showToast('جاري تنزيل الفيديو...');
      };
      const togglePlay = () => {
        const vid = $('vid-viewer-el');
        if (!vid) return;
        if (vid.paused || vid.ended) {
          if (vid.ended) vid.currentTime = 0;
          vid.play().catch(() => showToast('تعذّر تشغيل الفيديو'));
        } else {
          vid.pause();
        }
      };
      $('vid-center-play').onclick = (e) => { e.stopPropagation(); togglePlay(); };
      $('vid-play-btn').onclick = (e) => { e.stopPropagation(); togglePlay(); };
      $('vid-mute-btn').onclick = (e) => {
        e.stopPropagation();
        const vid = $('vid-viewer-el');
        if (!vid) return;
        vid.muted = !vid.muted;
        _vidSyncIcons();
        _vidShowUi(true);
      };
      $('vid-speed-btn').onclick = (e) => {
        e.stopPropagation();
        const vid = $('vid-viewer-el');
        if (!vid) return;
        _vidSpeedIdx = (_vidSpeedIdx + 1) % _vidSpeeds.length;
        vid.playbackRate = _vidSpeeds[_vidSpeedIdx];
        $('vid-speed-btn').textContent = _vidSpeeds[_vidSpeedIdx] + 'x';
        _vidShowUi(true);
      };
      const rng = $('vid-seek-range');
      rng.addEventListener('pointerdown', () => { rng._dragging = true; _vidShowUi(false); });
      rng.addEventListener('input', () => {
        const vid = $('vid-viewer-el');
        if (vid && vid.duration && isFinite(vid.duration)) {
          const s = _vidTrimStart;
          const e = (_vidTrimEnd > s) ? Math.min(_vidTrimEnd, vid.duration) : vid.duration;
          const _p = Number(rng.value) / 10;
          _setSeekFill(rng, _p);
          const t = (_p / 100) * Math.max(0, e - s);
          $('vid-cur-time').textContent = formatDuration(t);
        }
      });
      const finishSeek = () => {
        const vid = $('vid-viewer-el');
        if (vid && vid.duration && isFinite(vid.duration)) {
          const s = _vidTrimStart;
          const e = (_vidTrimEnd > s) ? Math.min(_vidTrimEnd, vid.duration) : vid.duration;
          vid.currentTime = s + (Number(rng.value) / 1000) * Math.max(0, e - s);
        }
        rng._dragging = false;
        _vidShowUi(true);
      };
      rng.addEventListener('pointerup', finishSeek);
      rng.addEventListener('change', finishSeek);

      let lastTapTime = 0;
      $('vid-viewer-stage').onclick = (e) => {
        if (e.target === $('vid-center-play') || e.target.closest('#vid-center-play')) return;
        const now = Date.now();
        const vid = $('vid-viewer-el');
        const rect = $('vid-viewer-stage').getBoundingClientRect();
        const relX = (e.clientX - rect.left) / Math.max(1, rect.width);
        if (now - lastTapTime < 280 && vid && vid.duration && isFinite(vid.duration)) {
          lastTapTime = 0;
          if (relX < 0.42) {
            vid.currentTime = Math.max(0, vid.currentTime - 5);
            const fl = $('vid-seek-flash-l');
            fl.classList.remove('hidden');
            setTimeout(() => fl.classList.add('hidden'), 420);
          } else if (relX > 0.58) {
            vid.currentTime = Math.min(vid.duration, vid.currentTime + 5);
            const fr = $('vid-seek-flash-r');
            fr.classList.remove('hidden');
            setTimeout(() => fr.classList.add('hidden'), 420);
          } else {
            togglePlay();
          }
          _vidShowUi(true);
        } else {
          lastTapTime = now;
          const bar = $('vid-viewer-bar');
          if (bar && bar.classList.contains('ui-hidden')) {
            _vidShowUi(true);
          } else if (vid && !vid.paused) {
            bar.classList.add('ui-hidden');
            $('vid-controls-bar').classList.add('ui-hidden');
            $('vid-center-play').classList.add('ui-hidden');
          } else {
            _vidShowUi(false);
          }
        }
      };

      v.addEventListener('loadedmetadata', () => {
        if ($('vid-tot-time') && isFinite(v.duration)) $('vid-tot-time').textContent = formatDuration(v.duration);
      });
      v.addEventListener('play', () => {
        _vidSyncIcons();
        _vidShowUi(true);
        if (_vidRafId) cancelAnimationFrame(_vidRafId);
        _vidRafId = requestAnimationFrame(_vidTick);
      });
      v.addEventListener('pause', () => {
        _vidSyncIcons();
        _vidShowUi(false);
      });
      v.addEventListener('ended', () => {
        _vidSyncIcons();
        _vidShowUi(false);
        if ($('vid-seek-range')) { $('vid-seek-range').value = '1000'; _setSeekFill($('vid-seek-range'), 100); }
      });
    }

    v.play().catch(() => { _vidSyncIcons(); _vidShowUi(false); });
  }

  /* ---- Interactive Square Profile Picture Cropper ---- */
  const _crop = {
    imgEl: null, boxSize: 300,
    natW: 0, natH: 0,
    baseScale: 1, zoom: 1,
    tx: 0, ty: 0,
    dragging: false, startX: 0, startY: 0, startTx: 0, startTy: 0,
    pinchStartDist: 0, pinchStartZoom: 1,
    dataUrl: ''
  };

  function _cropClamp() {
    const s = _crop.baseScale * _crop.zoom;
    const dispW = _crop.natW * s;
    const dispH = _crop.natH * s;
    const maxX = Math.max(0, (dispW - _crop.boxSize) / 2);
    const maxY = Math.max(0, (dispH - _crop.boxSize) / 2);
    _crop.tx = Math.max(-maxX, Math.min(maxX, _crop.tx));
    _crop.ty = Math.max(-maxY, Math.min(maxY, _crop.ty));
  }

  function _cropApply() {
    if (!_crop.imgEl) return;
    _cropClamp();
    const s = _crop.baseScale * _crop.zoom;
    _crop.imgEl.style.transform = `translate(-50%, -50%) translate(${_crop.tx}px, ${_crop.ty}px) scale(${s})`;
  }

  function closeAvatarCropper() {
    const m = $('avatar-crop-modal');
    if (m) m.classList.add('hidden');
    _crop.dataUrl = '';
  }

  function _cropCommit() {
    if (!_crop.imgEl || !_crop.natW || !_crop.natH) { closeAvatarCropper(); return; }
    const OUT = 512;
    const canvas = document.createElement('canvas');
    canvas.width = OUT;
    canvas.height = OUT;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, OUT, OUT);
    const s = _crop.baseScale * _crop.zoom;
    const srcW = _crop.boxSize / s;
    const srcH = _crop.boxSize / s;
    const srcX = (_crop.natW / 2) - (srcW / 2) - (_crop.tx / s);
    const srcY = (_crop.natH / 2) - (srcH / 2) - (_crop.ty / s);
    ctx.drawImage(
      _crop.imgEl,
      Math.max(0, srcX), Math.max(0, srcY), srcW, srcH,
      0, 0, OUT, OUT
    );
    const croppedUrl = canvas.toDataURL('image/jpeg', 0.88);
    closeAvatarCropper();

    state.avatar = croppedUrl;
    renderAvatar($('login-avatar-preview'), state.name || 'W', croppedUrl);
    renderAvatar($('settings-avatar-preview'), state.name, croppedUrl);
    renderAvatar($('my-status-avatar'), state.name, croppedUrl);
    if (state.isLoggedIn) {
      callNative('saveProfile', { name: state.name, username: state.username, avatar: croppedUrl });
      if (typeof broadcastProfileUpdate === 'function') broadcastProfileUpdate();
    }
    showToast('تم قص وتحديث الصورة الشخصية');
  }

  function openAvatarCropper(dataUrl) {
    const modal = $('avatar-crop-modal');
    const box = $('crop-box');
    const img = $('crop-img');
    const zRange = $('crop-zoom-range');
    if (!modal || !box || !img) return;
    _crop.imgEl = img;
    _crop.dataUrl = dataUrl;
    _crop.zoom = 1;
    _crop.tx = 0;
    _crop.ty = 0;
    if (zRange) zRange.value = '1';
    modal.classList.remove('hidden');

    const setupSize = () => {
      _crop.boxSize = box.clientWidth || 300;
      _crop.natW = img.naturalWidth || 1;
      _crop.natH = img.naturalHeight || 1;
      _crop.baseScale = Math.max(_crop.boxSize / _crop.natW, _crop.boxSize / _crop.natH);
      _cropApply();
    };
    img.onload = setupSize;
    img.src = dataUrl;
    if (img.complete && img.naturalWidth > 0) setupSize();

    if (!modal._wired) {
      modal._wired = true;
      $('crop-cancel-top').onclick = closeAvatarCropper;
      $('crop-cancel-btn').onclick = closeAvatarCropper;
      $('crop-save-top').onclick = _cropCommit;
      $('crop-save-btn').onclick = _cropCommit;
      $('crop-zoom-range').addEventListener('input', (e) => {
        _crop.zoom = Math.max(1, Math.min(3, Number(e.target.value) || 1));
        _cropApply();
      });

      const onDown = (clientX, clientY) => {
        _crop.dragging = true;
        _crop.startX = clientX;
        _crop.startY = clientY;
        _crop.startTx = _crop.tx;
        _crop.startTy = _crop.ty;
      };
      const onMove = (clientX, clientY) => {
        if (!_crop.dragging) return;
        _crop.tx = _crop.startTx + (clientX - _crop.startX);
        _crop.ty = _crop.startTy + (clientY - _crop.startY);
        _cropApply();
      };
      const onUp = () => { _crop.dragging = false; };

      box.addEventListener('mousedown', (e) => { e.preventDefault(); onDown(e.clientX, e.clientY); });
      window.addEventListener('mousemove', (e) => { if (_crop.dragging) onMove(e.clientX, e.clientY); });
      window.addEventListener('mouseup', onUp);

      box.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) {
          onDown(e.touches[0].clientX, e.touches[0].clientY);
        } else if (e.touches.length === 2) {
          _crop.dragging = false;
          const dx = e.touches[0].clientX - e.touches[1].clientX;
          const dy = e.touches[0].clientY - e.touches[1].clientY;
          _crop.pinchStartDist = Math.hypot(dx, dy) || 1;
          _crop.pinchStartZoom = _crop.zoom;
        }
      }, { passive: true });
      box.addEventListener('touchmove', (e) => {
        if (e.touches.length === 1 && _crop.dragging) {
          e.preventDefault();
          onMove(e.touches[0].clientX, e.touches[0].clientY);
        } else if (e.touches.length === 2 && _crop.pinchStartDist > 0) {
          e.preventDefault();
          const dx = e.touches[0].clientX - e.touches[1].clientX;
          const dy = e.touches[0].clientY - e.touches[1].clientY;
          const dist = Math.hypot(dx, dy) || 1;
          _crop.zoom = Math.max(1, Math.min(3, _crop.pinchStartZoom * (dist / _crop.pinchStartDist)));
          if ($('crop-zoom-range')) $('crop-zoom-range').value = String(_crop.zoom);
          _cropApply();
        }
      }, { passive: false });
      box.addEventListener('touchend', () => { _crop.dragging = false; _crop.pinchStartDist = 0; });
    }
  }

  // المحادثة تتبع الجهاز نفسه حتى لو تغيّر الـ IP (واي فاي / نقطة اتصال)
  function moveChat(chat, key) {
    const old = chat.id;
    state.messages[key] = (state.messages[key] || []).concat(state.messages[old] || []);
    delete state.messages[old];
    if (state.peerAvatars[old]) { state.peerAvatars[key] = state.peerAvatars[old]; delete state.peerAvatars[old]; savePeerAvatars(); }
    chat.id = chat.ip = key;
    if (state.activeChatId === old) state.activeChatId = key;
  }
  function bindDevice(ip, dev) {
    let changed = false;
    const here = state.chats.find(c => c.ip === ip);
    if (here && here.devId && here.devId !== dev) { moveChat(here, 'dev:' + here.devId); changed = true; }
    let mine = state.chats.find(c => c.devId === dev);
    const atIp = state.chats.find(c => c.ip === ip);
    if (!mine && atIp) { atIp.devId = dev; changed = true; }
    else if (mine && mine.ip !== ip) {
      if (atIp) { // محادثة جديدة فُتحت بالرقم الجديد: ندمجها في القديمة
        state.chats = state.chats.filter(c => c !== atIp);
        mine.unreadCount = (mine.unreadCount || 0) + (atIp.unreadCount || 0);
      }
      moveChat(mine, ip); changed = true;
    }
    if (changed) { saveStorage(); if (state.activeScreen === 'home') renderHome(); }
  }

  // ===== تثبيت / أرشفة / حظر / حذف عند الطرفين =====
  const DEL_PREFIX = '__WHAMO_DEL__::';
  let showArchived = false;
  function syncBlocked() {
    callNative('setBlocked', { list: state.chats.filter(c => c.blocked).map(c => c.devId || c.ip) });
  }
  function refreshChat(c) {
    const list = state.messages[c.id] || [];
    const last = list[list.length - 1];
    c.lastMessage = last ? last.text : '';
    saveStorage();
    if (state.activeChatId === c.id) renderMessages({ preserveScroll: true });
    if (state.activeScreen === 'home') renderHome();
  }
  function deleteForEveryone(c, ids) { // ids = null تعني المحادثة كلها
    // الـ WebView لا يعرض confirm()، لذلك التأكيد من قائمة التطبيق
    openSheet([
      { label: ids ? 'تأكيد حذف الرسالة لدى الجميع' : 'تأكيد حذف المحادثة لدى الجميع', danger: true, icon: 'trash', action: () => {
        callNative('sendMessage', { toIp: c.ip, id: 'del_' + Date.now(), text: DEL_PREFIX + JSON.stringify(ids ? { ids } : { all: true }) });
        state.messages[c.id] = ids ? (state.messages[c.id] || []).filter(m => !ids.includes(m.id)) : [];
        closeSheet(); refreshChat(c);
      } },
      { label: 'إلغاء', icon: 'close', action: closeSheet }
    ]);
  }
  function applyRemoteDelete(ip, body) {
    const c = state.chats.find(x => x.ip === ip);
    if (!c) return;
    const d = JSON.parse(body);
    // حذف رسالة: فقط رسائل المرسل نفسه. حذف المحادثة: كلها
    state.messages[c.id] = d.all ? [] : (state.messages[c.id] || []).filter(m => m.isMe || !d.ids.includes(m.id));
    if (d.all) c.unreadCount = 0;
    refreshChat(c);
  }
  function chatMenu(c) {
    const done = () => { saveStorage(); closeSheet(); renderHome(); };
    openSheet([
      { label: c.pinned ? 'إلغاء تثبيت المحادثة' : 'تثبيت المحادثة', icon: 'star', action: () => { c.pinned = !c.pinned; done(); } },
      { label: c.archived ? 'إلغاء الأرشفة' : 'أرشفة المحادثة', icon: 'download', action: () => { c.archived = !c.archived; done(); } },
      { label: c.blocked ? 'إلغاء الحظر' : 'حظر', icon: 'lock', action: () => { c.blocked = !c.blocked; syncBlocked(); done(); } },
      { label: 'حذف المحادثة من عندي', danger: true, icon: 'trash', action: () => {
        state.chats = state.chats.filter(x => x !== c); delete state.messages[c.id]; done(); } },
      { label: 'حذف المحادثة لدى الجميع', danger: true, icon: 'trash', action: () => deleteForEveryone(c, null) },
      { label: 'إلغاء', icon: 'close', action: closeSheet }
    ]);
  }

  function renderHome() {
    renderStatusDot();
    const listEl = $('chats-list');
    listEl.innerHTML = '';
    $('chats-empty').classList.toggle('hidden', state.chats.length > 0);
    const archived = state.chats.filter(c => c.archived).length;
    if (!archived) showArchived = false;
    if (archived) {
      const bar = document.createElement('button');
      bar.type = 'button'; bar.className = 'date-pill';
      bar.textContent = showArchived ? 'رجوع للمحادثات' : `المؤرشفة (${archived})`;
      bar.onclick = () => { showArchived = !showArchived; renderHome(); };
      listEl.appendChild(bar);
    }
    state.chats.filter(c => !!c.archived === showArchived).sort((a, b) => !!b.pinned - !!a.pinned).forEach(chat => {
      const row = document.createElement('div');
      row.className = 'chat-item';
      const avUrl = getPeerAvatar(chat.ip, chat);
      row.innerHTML = `
        <div class="avatar-circle md"${avUrl ? ` style="background-image:url(${avUrl})"` : ''}>${avUrl ? '' : escapeHtml((chat.name || '?')[0].toUpperCase())}</div>
        <div class="chat-item-body">
          <div class="chat-item-top">
            <span class="chat-item-name">${chat.pinned ? '<span class="pin-ico">' + ICONS.starSolid + '</span> ' : ''}${chat.blocked ? '<span class="pin-ico">' + ICONS.lock + '</span> ' : ''}${escapeHtml(chat.name)}</span>
            <span class="chat-item-time ${chat.unreadCount > 0 ? 'unread' : ''}">${formatTime(chat.lastMessageTime)}</span>
          </div>
          <div class="chat-item-bottom">
            <span class="chat-item-last">${escapeHtml(chat.locked ? 'دردشة مقفلة' : previewText(chat.lastMessage) || (chat.group ? 'مجموعة' : '@' + chat.username))}</span>
            ${chat.unreadCount > 0 ? `<span class="unread-badge">${chat.unreadCount}</span>` : ''}
          </div>
        </div>`;
      const avEl = row.querySelector('.avatar-circle');
      if (avEl) {
        avEl.style.cursor = 'pointer';
        avEl.onclick = (e) => { e.stopPropagation(); openAvatarPopup(chat); };
      }
      row.onclick = () => openChat(chat.id);
      row.oncontextmenu = (e) => { e.preventDefault(); chatMenu(chat); };
      listEl.appendChild(row);
    });
  }

  function renderSettings() {
    renderStatusDot();
    $('settings-name-val').textContent = state.name || '';
    $('settings-user-val').textContent = state.username ? '@' + state.username : '';
    renderAvatar($('settings-avatar-preview'), state.name, state.avatar);
  }

  function renderCalls() {
    const listEl = $('calls-list');
    listEl.innerHTML = '';
    $('calls-empty').classList.toggle('hidden', state.calls.length > 0);
    state.calls.forEach(c => {
      const row = document.createElement('div');
      row.className = 'chat-item';
      const cAv = getPeerAvatar(c.ip);
      row.innerHTML = `
        <div class="avatar-circle md"${cAv ? ` style="background-image:url(${cAv})"` : ''}>${cAv ? '' : escapeHtml((c.name || '?')[0].toUpperCase())}</div>
        <div class="chat-item-body">
          <div class="chat-item-name">${escapeHtml(c.name)}</div>
          <div class="chat-item-last">${c.direction === 'out' ? 'مكالمة صادرة' : 'مكالمة واردة'} • ${formatTime(c.time)}</div>
        </div>
        <span style="color:var(--wa-green);display:flex">${ICONS.phone}</span>`;
      row.onclick = () => startVoiceCall(c.ip, c.name);
      listEl.appendChild(row);
    });
  }

  // ===== STORIES (WHATSAPP-STYLE FULL SYSTEM) =====
  function pruneExpiredStories() {
    const now = Date.now();
    const before = state.stories.length;
    state.stories = state.stories.filter(s => {
      const base = Number(s.receivedAt) || new Date(s.time).getTime();
      return (now - base) < STORY_TTL_MS;
    });
    if (state.stories.length !== before) {
      persistStoriesMetaOnly();
    }
  }

  function renderStories() {
    pruneExpiredStories();
    renderAvatar($('my-status-avatar'), state.name, state.avatar);
    const my = state.stories.filter(s => s.isMe);
    $('my-status-avatar').parentElement.classList.toggle('has-story', my.length > 0);
    $('my-status-sub').textContent = my.length
      ? `${my.length} ${my.length === 1 ? 'حالة' : 'حالات'} • ${formatTime(my[my.length - 1].time)}`
      : 'اضغط لإضافة حالة نصية أو صورة أو فيديو';

    const peers = state.stories.filter(s => !s.isMe);
    const hasUnread = peers.some(s => !s.viewedByMe);
    $('status-nav-dot').classList.toggle('hidden', !hasUnread);
    const listEl = $('stories-list');
    listEl.innerHTML = '';
    $('stories-section').classList.toggle('hidden', peers.length === 0);
    $('stories-empty').classList.toggle('hidden', peers.length > 0);

    const grouped = {};
    peers.forEach(s => { (grouped[s.ownerIp] = grouped[s.ownerIp] || []).push(s); });
    Object.keys(grouped).forEach(ip => {
      const items = grouped[ip].sort((a, b) => new Date(a.time) - new Date(b.time));
      const latest = items[items.length - 1];
      const allSeen = items.every(x => x.viewedByMe);
      const av = getPeerAvatar(ip);
      const row = document.createElement('div');
      row.className = 'story-row';
      row.innerHTML = `
        <div class="status-ring-wrap ${allSeen ? 'viewed-story' : 'has-story'}"><div class="avatar-circle md"${av ? ` style="background-image:url(${av})"` : ''}>${av ? '' : escapeHtml((latest.ownerName || '?')[0].toUpperCase())}</div></div>
        <div class="status-card-body">
          <div class="status-card-title">${escapeHtml(latest.ownerName || ip)}</div>
          <div class="status-card-sub">${items.length} ${items.length === 1 ? 'حالة' : 'حالات'} • ${formatTime(latest.time)}</div>
        </div>`;
      row.onclick = () => openStoryViewer(items);
      listEl.appendChild(row);
    });
  }

  function getAllStoryTargets() {
    const targets = new Set();
    state.chats.forEach(c => { if (c.ip && c.ip !== 'self' && c.ip !== state.localIp) targets.add(c.ip); });
    state.peers.forEach(p => { if (p.ip && p.ip !== 'self' && p.ip !== state.localIp) targets.add(p.ip); });
    return [...targets];
  }

  function broadcastMyStoriesTo(targetIp) {
    if (!targetIp || targetIp === 'self' || targetIp === state.localIp) return;
    pruneExpiredStories();
    const my = state.stories.filter(s => s.isMe);
    if (!my.length || recentlySent('st|' + targetIp + '|' + my.map(s => s.id).join())) return;
    my.forEach(st => {
      const payload = Object.assign({}, st);
      delete payload.viewers;
      callNative('sendMessage', { toIp: targetIp, id: st.id, text: STORY_PREFIX + JSON.stringify(payload) });
    });
  }

  function openStoryComposer() {
    resetStoryComposerMedia();
    $('story-text-input').value = '';
    $('story-composer').style.display = '';
    $('story-composer').style.background = STORY_GRADIENTS[state.storyBgIdx % STORY_GRADIENTS.length];
    $('story-composer').classList.remove('hidden');
  }

  const _mediaBlobCache = new Map();
  let _storyLastCloseAt = 0;
  let _storyLastTapAt = 0;
  let _storyRenderTimer = null;
  let _videoLoadTimeout = null;

  function showVideoLoading() {
    clearTimeout(_videoLoadTimeout);
    const m = $('video-loading-modal');
    if (m) m.classList.remove('hidden');
    _videoLoadTimeout = setTimeout(() => {
      hideVideoLoading();
      state.storyPickingVideo = false;
      showToast('استغرق تحميل الفيديو وقتاً طويلاً، جرب فيديو أصغر حجماً');
    }, 25000);
  }

  function hideVideoLoading() {
    clearTimeout(_videoLoadTimeout);
    _videoLoadTimeout = null;
    const m = $('video-loading-modal');
    if (m) m.classList.add('hidden');
  }

  function toPlayableVideoUrl(dataUrl) {
    if (!dataUrl || typeof dataUrl !== 'string') return '';
    if (!dataUrl.startsWith('data:')) return dataUrl;
    if (_mediaBlobCache.has(dataUrl)) return _mediaBlobCache.get(dataUrl);
    try {
      const parts = dataUrl.split(',');
      if (parts.length < 2) return dataUrl;
      const mimeMatch = parts[0].match(/data:([^;]+)/i);
      let mime = (mimeMatch && mimeMatch[1]) ? mimeMatch[1].toLowerCase() : 'video/mp4'; if (!mime.startsWith('video/')) mime = 'video/mp4'; if (mime === 'video/quicktime' || mime === 'video/x-matroska') mime = 'video/mp4';
      const bin = atob(parts[1]);
      const len = bin.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
      const url = URL.createObjectURL(new Blob([bytes], { type: mime }));
      if (_mediaBlobCache.size > 12) {
        const firstKey = _mediaBlobCache.keys().next().value;
        try { URL.revokeObjectURL(_mediaBlobCache.get(firstKey)); } catch (_) {}
        _mediaBlobCache.delete(firstKey);
      }
      _mediaBlobCache.set(dataUrl, url);
      return url;
    } catch (_) {
      return dataUrl;
    }
  }

  function compressStoryImage(dataUrl, cb) {
    if (!dataUrl || !dataUrl.startsWith('data:image/')) { cb(dataUrl); return; }
    const img = new Image();
    img.onload = () => {
      try {
        const maxDim = 1080;
        let w = img.naturalWidth || img.width;
        let h = img.naturalHeight || img.height;
        if (w <= maxDim && h <= maxDim && dataUrl.length < 320000) { cb(dataUrl); return; }
        const scale = Math.min(1, maxDim / Math.max(w, h));
        w = Math.max(1, Math.round(w * scale));
        h = Math.max(1, Math.round(h * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const out = canvas.toDataURL('image/jpeg', 0.78);
        cb(out && out.length < dataUrl.length ? out : dataUrl);
      } catch (_) {
        cb(dataUrl);
      }
    };
    img.onerror = () => cb(dataUrl);
    img.src = dataUrl;
  }

  function scheduleRenderStories() {
    clearTimeout(_storyRenderTimer);
    _storyRenderTimer = setTimeout(() => { renderStories(); }, 70);
  }

  function resetStoryComposerMedia() {
    state.storyPendingImg = '';
    state.storyPendingVideo = '';
    state.storyPickingVideo = false;
    const comp = $('story-composer');
    if (comp) comp.classList.remove('media-mode');
    const imgEl = $('story-comp-img');
    if (imgEl) { imgEl.classList.add('hidden'); imgEl.removeAttribute('src'); }
    if ($('story-comp-play-btn')) $('story-comp-play-btn').classList.add('hidden');
    const vidEl = $('story-comp-video');
    if (vidEl) {
      try { vidEl.pause(); } catch (_) {}
      vidEl.onloadedmetadata = null;
      vidEl.onerror = null;
      vidEl.classList.add('hidden');
      vidEl.removeAttribute('src');
    }
    if ($('story-caption-bar')) $('story-caption-bar').classList.add('hidden');
    if ($('story-caption-input')) $('story-caption-input').value = '';
    if ($('story-media-clear-btn')) $('story-media-clear-btn').classList.add('hidden');
    if ($('story-bg-btn')) $('story-bg-btn').classList.remove('hidden');
  }

  function closeStoryComposer() {
    const comp = $('story-composer');
    if (comp) {
      comp.classList.add('hidden');
      comp.style.display = 'none';
    }
    $('story-text-input').value = '';
    resetStoryComposerMedia();
  }

  function showStoryMediaPreview(kind, dataUrl) {
    if (!dataUrl) {
      showToast(kind === 'video' ? 'تعذر تحميل الفيديو، جرب فيديو أصغر حجماً' : 'تعذر تحميل الصورة');
      return;
    }
    const comp = $('story-composer');
    comp.style.display = '';
    comp.classList.remove('hidden');
    comp.classList.add('media-mode');
    $('story-caption-bar').classList.remove('hidden');
    $('story-media-clear-btn').classList.remove('hidden');
    $('story-bg-btn').classList.add('hidden');
    if (kind === 'image') {
      state.storyPendingVideo = '';
      state.storyPendingImg = dataUrl;
      if ($('story-comp-play-btn')) $('story-comp-play-btn').classList.add('hidden');
      const v = $('story-comp-video');
      try { v.pause(); } catch (_) {}
      v.classList.add('hidden');
      v.removeAttribute('src');
      const im = $('story-comp-img');
      im.src = dataUrl;
      im.classList.remove('hidden');
      compressStoryImage(dataUrl, (compressed) => {
        if (state.storyPendingImg === dataUrl) {
          state.storyPendingImg = compressed;
        }
      });
    } else if (kind === 'video') {
      state.storyPendingImg = '';
      state.storyPendingVideo = dataUrl;
      const im = $('story-comp-img');
      im.classList.add('hidden');
      im.removeAttribute('src');
      const v = $('story-comp-video');
      v.onerror = () => {
        showToast('تنسيق الفيديو غير مدعوم أو الحجم كبير جداً');
      };
      const spBtn = $('story-comp-play-btn');
      if (spBtn) {
        spBtn.classList.remove('hidden');
        spBtn.innerHTML = ICONS.pause;
        const syncStoryPlay = () => {
          spBtn.innerHTML = v.paused ? ICONS.play : ICONS.pause;
          spBtn.classList.toggle('ui-hidden', !v.paused);
        };
        spBtn.onclick = (e) => {
          e.stopPropagation();
          if (v.paused || v.ended) { v.play().catch(() => {}); } else { v.pause(); }
          syncStoryPlay();
        };
        v.onclick = (e) => {
          e.stopPropagation();
          if (v.paused || v.ended) { v.play().catch(() => {}); } else { v.pause(); }
          syncStoryPlay();
        };
        v.onplay = syncStoryPlay;
        v.onpause = syncStoryPlay;
      }
      v.muted = false;
      v.volume = 1;
      v.playsInline = true;
      v.src = toPlayableVideoUrl(dataUrl);
      v.classList.remove('hidden');
      v.play().catch(() => {});
    }
  }

  function publishStory() {
    const hasMedia = !!(state.storyPendingImg || state.storyPendingVideo);
    const caption = hasMedia ? ($('story-caption-input').value || '').trim() : '';
    const text = hasMedia ? caption : ($('story-text-input').value || '').trim();
    if (!hasMedia && !text) { showToast('اكتب حالة أو اختر صورة أو فيديو'); return; }
    const story = {
      id: 'st_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      ownerIp: state.localIp || 'me',
      receivedAt: Date.now(),
      ownerName: state.name || 'أنا',
      ownerUsername: state.username || '',
      text,
      caption,
      img: state.storyPendingImg || '',
      video: state.storyPendingVideo || '',
      bgIndex: state.storyBgIdx,
      time: new Date().toISOString(),
      isMe: true,
      viewers: []
    };
    if (story.video || story.img) {
      story.hasVideo = !!story.video;
      story.hasImg = !!story.img;
      idbSaveStoryMedia(story.id, story.video, story.img);
    }
    state.stories.push(story);
    saveStorage();
    closeStoryComposer();
    renderStories();
    showToast('تم نشر الحالة ومشاركتها');

    const targets = getAllStoryTargets();
    const wire = Object.assign({}, story);
    delete wire.viewers;
    const wireStr = STORY_PREFIX + JSON.stringify(wire);
    targets.forEach(ip => callNative('sendMessage', { toIp: ip, id: story.id, text: wireStr }));
  }

  function closeStoryViewer() {
    const now = Date.now();
    if (now - _storyLastCloseAt < 180) return;
    _storyLastCloseAt = now;

    // 1. Hide overlay IMMEDIATELY before any cleanup to guarantee 0ms visual response
    const viewer = $('story-viewer');
    if (viewer) {
      viewer.classList.add('hidden');
      viewer.style.display = 'none';
    }
    clearTimeout(state.viewerTimer);
    state.viewerTimer = null;
    state.viewerPaused = false;
    state.viewerItems = [];

    // 2. Clean media safely WITHOUT calling .load() (prevents Android WebView freeze)
    const v = $('story-viewer-video');
    if (v) {
      v.onended = null;
      v.onloadedmetadata = null;
      v.onerror = null;
      try { if (!v.paused) v.pause(); } catch (_) {}
      v.classList.add('hidden');
      v.removeAttribute('src');
    }
    const im = $('story-viewer-img');
    if (im) {
      im.classList.add('hidden');
      im.removeAttribute('src');
    }
    const bars = $('story-progress-bars');
    if (bars) bars.innerHTML = '';

    // 3. Defer list re-render off the tap frame
    scheduleRenderStories();
  }

  function openStoryViewer(items) {
    if (!items || !items.length) return;
    clearTimeout(state.viewerTimer);
    state.viewerTimer = null;
    state.viewerItems = items.slice();
    state.viewerIdx = 0;
    state.viewerPaused = false;
    _storyLastTapAt = Date.now();
    const viewer = $('story-viewer');
    viewer.style.display = '';
    viewer.classList.remove('hidden');
    attachSwipeDownDismiss(viewer, $('story-viewer-stage') || viewer, viewer, () => closeStoryViewer());
    showStoryAt(0);
  }

  function sendStoryViewReceipt(item) {
    if (!item || item.isMe || !item.ownerIp) return;
    if (item.viewedByMe) return;
    item.viewedByMe = true;
    saveStorage();
    callNative('sendMessage', {
      toIp: item.ownerIp,
      id: 'sv_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
      text: STORY_VIEW_PREFIX + JSON.stringify({
        storyId: item.id,
        viewerIp: state.localIp || '',
        viewerName: state.name || 'مستخدم',
        viewerUsername: state.username || '',
        time: new Date().toISOString()
      })
    });
  }

  function triggerHeartBurst() {
    const hb = $('story-heart-burst');
    if (!hb) return;
    hb.innerHTML = ICONS.heartSolid;
    hb.classList.remove('hidden', 'pop');
    void hb.offsetWidth;
    hb.classList.add('pop');
    setTimeout(() => hb.classList.add('hidden'), 780);
  }

  function openStoryViewersSheet(story) {
    if (!story) return;
    clearTimeout(state.viewerTimer);
    const v = $('story-viewer-video');
    if (v && !v.paused) { try { v.pause(); } catch (_) {} }
    const viewers = Array.isArray(story.viewers) ? story.viewers : [];
    const content = $('sheet-content');
    content.innerHTML = `<div class="sheet-handle"></div><div class="viewer-sheet-title">${ICONS.eye}<span>شاهدها ${viewers.length} ${viewers.length === 1 ? 'شخص' : 'أشخاص'}</span></div>`;
    if (!viewers.length) {
      content.innerHTML += '<div class="viewer-empty">لم يشاهد أحد هذه الحالة بعد</div>';
    } else {
      viewers.slice().sort((a, b) => new Date(b.time) - new Date(a.time)).forEach(vw => {
        const av = getPeerAvatar(vw.ip);
        const row = document.createElement('div');
        row.className = 'viewer-row';
        row.innerHTML = `
          <div class="avatar-circle sm"${av ? ` style="background-image:url(${av})"` : ''}>${av ? '' : escapeHtml((vw.name || '?')[0].toUpperCase())}</div>
          <div class="viewer-row-body">
            <div class="viewer-row-name">${escapeHtml(vw.name || vw.ip || 'مستخدم')}</div>
            <div class="viewer-row-time">${formatTime(vw.time)}</div>
          </div>
          ${vw.liked ? `<span class="viewer-heart-ico" title="أعجبته الحالة">${ICONS.heartSolid}</span>` : ''}`;
        content.appendChild(row);
      });
    }
    const closeBtn = document.createElement('button');
    closeBtn.className = 'sheet-action';
    closeBtn.innerHTML = `<span class="sheet-ico">${ICONS.close}</span><span>إغلاق</span>`;
    closeBtn.onclick = () => {
      closeSheet();
      if (!$('story-viewer').classList.contains('hidden')) showStoryAt(state.viewerIdx);
    };
    content.appendChild(closeBtn);
    $('sheet-backdrop').classList.remove('hidden');
  }

  function showStoryAt(idx) {
    clearTimeout(state.viewerTimer);
    if (!state.viewerItems || !state.viewerItems.length) { closeStoryViewer(); return; }
    if (idx < 0) idx = 0;
    if (idx >= state.viewerItems.length) { closeStoryViewer(); return; }
    state.viewerIdx = idx;
    const item = state.viewerItems[state.viewerIdx];
    if ((item.hasVideo && !item.video) || (item.hasImg && !item.img)) {
      idbGetStoryMedia(item.id).then((rec) => {
        if (!rec) return;
        if (rec.video) item.video = rec.video;
        if (rec.img) item.img = rec.img;
        if (state.viewerItems[state.viewerIdx] === item && !$('story-viewer').classList.contains('hidden')) {
          showStoryAt(state.viewerIdx);
        }
      });
    }
    const isMedia = !!(item.img || item.video || item.hasImg || item.hasVideo);

    const viewer = $('story-viewer');
    viewer.classList.toggle('text-mode', !isMedia);
    viewer.style.background = isMedia ? '#000000' : STORY_GRADIENTS[(item.bgIndex || 0) % STORY_GRADIENTS.length];

    const bars = $('story-progress-bars');
    bars.innerHTML = '';
    let activeFill = null;
    state.viewerItems.forEach((_, i) => {
      const tr = document.createElement('div'); tr.className = 'story-prog-track';
      const fill = document.createElement('div'); fill.className = 'story-prog-fill';
      fill.style.width = i < state.viewerIdx ? '100%' : '0%';
      tr.appendChild(fill); bars.appendChild(tr);
      if (i === state.viewerIdx) activeFill = fill;
    });

    const animateBar = (durMs) => {
      if (!activeFill) return;
      requestAnimationFrame(() => {
        activeFill.style.transition = `width ${Math.max(1000, durMs)}ms linear`;
        activeFill.style.width = '100%';
      });
    };

    renderAvatar($('story-viewer-avatar'), item.ownerName, item.isMe ? state.avatar : getPeerAvatar(item.ownerIp));
    $('story-viewer-name').textContent = item.isMe ? 'حالتي' : (item.ownerName || item.ownerIp);
    $('story-viewer-time').textContent = formatTime(item.time);

    const imgEl = $('story-viewer-img');
    const vidEl = $('story-viewer-video');
    const txtEl = $('story-viewer-text');
    const capEl = $('story-viewer-caption');
    try { vidEl.pause(); } catch (_) {}
    vidEl.onended = null; vidEl.onloadedmetadata = null;

    if (item.video) {
      imgEl.classList.add('hidden');
      imgEl.removeAttribute('src');
      txtEl.classList.add('hidden');
      vidEl.onerror = () => {
        showToast('تعذر تشغيل فيديو الحالة');
        animateBar(4000);
        clearTimeout(state.viewerTimer);
        state.viewerTimer = setTimeout(() => { if (!state.viewerPaused) showStoryAt(state.viewerIdx + 1); }, 4000);
      };
      vidEl.onloadedmetadata = () => {
        const ms = Math.min(60000, Math.max(3000, (vidEl.duration || 8) * 1000));
        animateBar(ms);
        clearTimeout(state.viewerTimer);
        state.viewerTimer = setTimeout(() => { if (!state.viewerPaused) showStoryAt(state.viewerIdx + 1); }, ms + 300);
      };
      vidEl.onended = () => { if (!state.viewerPaused) showStoryAt(state.viewerIdx + 1); };
      vidEl.muted = false;
      vidEl.src = toPlayableVideoUrl(item.video);
      vidEl.classList.remove('hidden');
      vidEl.play().catch(() => {
        vidEl.muted = true;
        vidEl.play().catch(() => {});
        animateBar(8000);
        clearTimeout(state.viewerTimer);
        state.viewerTimer = setTimeout(() => { if (!state.viewerPaused) showStoryAt(state.viewerIdx + 1); }, 8000);
      });
      const cap = item.caption || item.text || '';
      capEl.textContent = cap;
      capEl.classList.toggle('hidden', !cap);
    } else if (item.img) {
      vidEl.classList.add('hidden');
      vidEl.removeAttribute('src');
      vidEl.onerror = null;
      txtEl.classList.add('hidden');
      imgEl.src = item.img;
      imgEl.classList.remove('hidden');
      const cap = item.caption || item.text || '';
      capEl.textContent = cap;
      capEl.classList.toggle('hidden', !cap);
      animateBar(5500);
      state.viewerTimer = setTimeout(() => { if (!state.viewerPaused) showStoryAt(state.viewerIdx + 1); }, 5500);
    } else {
      vidEl.classList.add('hidden');
      vidEl.removeAttribute('src');
      vidEl.onerror = null;
      imgEl.classList.add('hidden');
      imgEl.removeAttribute('src');
      capEl.classList.add('hidden');
      txtEl.textContent = item.text || '';
      txtEl.classList.remove('hidden');
      animateBar(5500);
      state.viewerTimer = setTimeout(() => { if (!state.viewerPaused) showStoryAt(state.viewerIdx + 1); }, 5500);
    }

    $('story-viewer-delete').classList.toggle('hidden', !item.isMe);
    $('story-owner-footer').classList.toggle('hidden', !item.isMe);
    $('story-peer-footer').classList.toggle('hidden', !!item.isMe);

    if (item.isMe) {
      const vc = Array.isArray(item.viewers) ? item.viewers.length : 0;
      $('story-viewers-count').textContent = vc === 0 ? 'لا مشاهدات بعد' : (vc === 1 ? 'مشاهدة واحدة' : `${vc} مشاهدات`);
    } else {
      sendStoryViewReceipt(item);
      const hb = $('story-heart-btn');
      hb.innerHTML = item.likedByMe ? ICONS.heartSolid : ICONS.heart;
      hb.classList.toggle('liked', !!item.likedByMe);
      if ($('story-reply-input')) $('story-reply-input').value = '';
    }
  }

  // ===== SEARCH (EXACT MATCH ONLY) =====
  function runExactSearch() {
    const q = $('search-input').value.trim();
    if (!q) { showToast('أدخل اليوزر نيم أو عنوان IP'); return; }
    $('search-hint').classList.add('hidden');
    $('search-result-wrap').innerHTML = '';
    $('search-loading').classList.remove('hidden');

    const own = q.replace(/^@/, '').toLowerCase();
    if (own === (state.username || '').toLowerCase() || q === state.localIp) {
      const c = ensureSelf(); $('search-loading').classList.add('hidden');
      const box = $('search-result-wrap');
      box.innerHTML = `
        <div class="found-card compact">
          <div class="avatar-circle sm found-av"></div>
          <div class="peer-card-info">
            <div class="peer-card-name">${escapeHtml(c.name)}</div>
            <div class="peer-card-sub" dir="ltr">@${escapeHtml(state.username || 'me')}</div>
          </div>
          <div class="found-actions-inline">
            <button class="found-mini-btn chat-btn" id="open-found-btn" type="button" title="محادثة" aria-label="محادثة">${ICONS.message}</button>
            <button class="found-mini-btn voice-btn disabled" id="found-voice-btn" type="button" title="مكالمة صوتية" aria-label="مكالمة صوتية">${ICONS.phone}</button>
            <button class="found-mini-btn video-btn disabled" id="found-video-btn" type="button" title="مكالمة فيديو" aria-label="مكالمة فيديو">${ICONS.video}</button>
          </div>
        </div>`;
      renderAvatar(box.querySelector('.avatar-circle'), state.name, state.avatar);
      $('open-found-btn').onclick = () => openChat('self');
      $('found-voice-btn').onclick = () => showToast('لا يمكن الاتصال بنفسك');
      $('found-video-btn').onclick = () => showToast('لا يمكن الاتصال بنفسك');
      return;
    }
    const isIp = /^(\d{1,3}\.){3}\d{1,3}$/.test(q);
    if (isIp) {
      state.pendingSearchQuery = null;
      callNative('connectToDevice', { ip: q });
    } else {
      const lower = q.replace(/^@/, '').toLowerCase();
      const match = state.peers.find(p => (p.username || '').toLowerCase() === lower || (p.name || '').toLowerCase() === lower);
      if (match) {
        state.pendingSearchQuery = null;
        callNative('connectToDevice', { ip: match.ip });
      } else {
        state.pendingSearchQuery = lower;
        callNative('scanNetwork');
      }
    }
  }

  function showFoundAccount(peer) {
    $('search-loading').classList.add('hidden');
    const c = upsertContact(peer.ip, peer.name, peer.username);
    const _fAv = getPeerAvatar(c.ip, c);
    sendMyAvatarTo(c.ip);
    const _isOnline = (Date.now() - ((state.peerOnlineMap && state.peerOnlineMap[c.ip]) || 0)) < 25000;
    $('search-result-wrap').innerHTML = `
      <div class="found-card compact">
        <div class="avatar-circle sm found-av${_isOnline ? ' online-ring' : ''}"${_fAv ? ` style="background-image:url(${_fAv})"` : ''}>${_fAv ? '' : escapeHtml((c.name || '?')[0].toUpperCase())}</div>
        <div class="peer-card-info">
          <div class="peer-card-name">${escapeHtml(c.name)}</div>
          <div class="peer-card-sub" dir="ltr">@${escapeHtml(c.username || c.ip)}</div>
        </div>
        <div class="found-actions-inline">
          <button class="found-mini-btn chat-btn" id="open-found-btn" type="button" title="محادثة" aria-label="محادثة">${ICONS.message}</button>
          <button class="found-mini-btn voice-btn" id="found-voice-btn" type="button" title="مكالمة صوتية" aria-label="مكالمة صوتية">${ICONS.phone}</button>
          <button class="found-mini-btn video-btn" id="found-video-btn" type="button" title="مكالمة فيديو" aria-label="مكالمة فيديو">${ICONS.video}</button>
        </div>
      </div>`;
    $('open-found-btn').onclick = () => openChat(c.id);
    $('found-voice-btn').onclick = () => {
      if (typeof wantVideo !== 'undefined') wantVideo = false;
      openChat(c.id);
      setTimeout(() => startVoiceCall(c.ip, c.name), 120);
    };
    $('found-video-btn').onclick = () => {
      ensurePermissionThen('camera', () => {
        if (typeof wantVideo !== 'undefined') wantVideo = true;
        openChat(c.id);
        setTimeout(() => startVoiceCall(c.ip, c.name, true), 120);
      });
    };
    broadcastMyStoriesTo(c.ip);
  }

  // ===== CHAT & MEDIA =====
  function upsertContact(ip, name, username) {
    let existing = state.chats.find(c => c.id === ip || c.ip === ip);
    if (existing) {
      if (name) existing.name = name;
      if (username) existing.username = username;
      existing.ip = ip;
    } else {
      existing = { id: ip, name: name || 'مستخدم', username: username || '', ip, lastMessage: '', lastMessageTime: new Date().toISOString(), unreadCount: 0 };
      state.chats.unshift(existing);
      state.messages[existing.id] = state.messages[existing.id] || [];
    }
    saveStorage();
    return existing;
  }

  function openChat(chatId) {
    const chat = state.chats.find(c => c.id === chatId);
    if (!chat) return;
    state.activeChatId = chatId;
    state.renderLimit = PAGE_SIZE;
    cancelReply();
    chat.unreadCount = 0; saveStorage();
    $('chat-name').textContent = chat.name;
    $('chat-sub').textContent = `@${chat.username} • ${chat.ip}`;
    const _av = getPeerAvatar(chat.ip, chat); if (_av) { $('chat-avatar-wrap').style.backgroundImage = 'url(' + _av + ')'; $('chat-avatar-text').textContent = ''; } else { $('chat-avatar-wrap').style.backgroundImage = 'none'; $('chat-avatar-text').textContent = (chat.name || '?')[0].toUpperCase(); }
    sendMyAvatarTo(chat.ip);
    broadcastMyStoriesTo(chat.ip);
    $('chat-online-dot').classList.toggle('offline', !(chat.id === 'self' || chat.ip === 'self' || state.peers.some(p => p.ip === chat.ip)));
    showScreen('chat');
    renderMessages();
    const incomingIds = (state.messages[chatId] || []).filter(m => !m.isMe).map(m => m.id);
    if (incomingIds.length) callNative('sendSeen', { toIp: chat.ip, messageIds: incomingIds });
    flushPendingQueue();
  }

  window.addEventListener('error', (e) => { try { console.warn('W_Hamo error:', e && e.message); } catch (_) {} });
  window.addEventListener('unhandledrejection', (e) => { try { if (e && e.preventDefault) e.preventDefault(); console.warn('W_Hamo promise:', e && e.reason); } catch (_) {} });
  window.addEventListener('pagehide', () => { try { saveStorageNow(); } catch (_) {} });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { try { saveStorageNow(); } catch (_) {} } });

  const _msgParseCache = new Map();
  function parseMsgCached(msgId, raw, prefixLen) {
    const key = msgId + '|' + raw.length;
    if (_msgParseCache.has(key)) return _msgParseCache.get(key);
    const obj = JSON.parse(raw.slice(prefixLen));
    if (_msgParseCache.size > 200) {
      const fk = _msgParseCache.keys().next().value;
      _msgParseCache.delete(fk);
    }
    _msgParseCache.set(key, obj);
    return obj;
  }

  function updateMessageTickDom(msgId, status) {
    if (!msgId || !state.activeChatId) return false;
    const container = $('chat-messages');
    if (!container) return false;
    let wrap = null;
    try { wrap = container.querySelector(`.bubble-wrap[data-msg-id="${CSS.escape(msgId)}"]`); } catch (_) { return false; }
    if (!wrap) return false;
    const tick = wrap.querySelector('.tick-svg');
    if (!tick) return false;
    if (status === 'seen') {
      tick.className = 'tick-svg seen';
      tick.innerHTML = ICONS.checkAll;
    } else if (status === 'delivered') {
      tick.className = 'tick-svg';
      tick.innerHTML = ICONS.checkAll;
    } else {
      tick.className = 'tick-svg';
      tick.innerHTML = ICONS.check;
    }
    return true;
  }

  let _audioRafId = null;
  let _audioCleanupFn = null;
  let _audioAutoPlayTimer = null;
  let _voiceSpeeds = [1, 1.5, 2];
  state.voiceSpeed = state.voiceSpeed || 1;
  state.activeAudioMsgId = null;

  function _nextVoiceSpeed() {
    const idx = _voiceSpeeds.indexOf(state.voiceSpeed || 1);
    state.voiceSpeed = _voiceSpeeds[(idx + 1) % _voiceSpeeds.length];
    if (state.activeAudioEl) {
      try { state.activeAudioEl.playbackRate = state.voiceSpeed; } catch (_) {}
    }
    document.querySelectorAll('.audio-speed-btn').forEach(btn => {
      btn.textContent = (state.voiceSpeed === 1 ? '1×' : (state.voiceSpeed === 1.5 ? '1.5×' : '2×'));
    });
    return state.voiceSpeed;
  }

  function _preloadNextVoiceNote(currentMsgId) {
    try {
      const list = state.messages[state.activeChatId] || [];
      const idx = list.findIndex(x => x.id === currentMsgId);
      if (idx < 0 || idx + 1 >= list.length) return;
      const nextMsg = list[idx + 1];
      if (!nextMsg || !(nextMsg.text || '').startsWith(AUDIO_PREFIX)) return;
      const obj = parseMsgCached(nextMsg.id, nextMsg.text, AUDIO_PREFIX.length);
      if (obj && obj.dataUrl) toPlayableAudioUrl(obj.dataUrl, 'voice.m4a');
    } catch (_) {}
  }

  function _findNextConsecutiveVoiceMsgId(currentMsgId) {
    const list = state.messages[state.activeChatId] || [];
    const idx = list.findIndex(x => x.id === currentMsgId);
    if (idx < 0 || idx + 1 >= list.length) return null;
    const nextMsg = list[idx + 1];
    if (nextMsg && (nextMsg.text || '').startsWith(AUDIO_PREFIX)) return nextMsg.id;
    return null;
  }

  function stopActiveAudio(keepAutoTimer) {
    if (!keepAutoTimer && _audioAutoPlayTimer) { clearTimeout(_audioAutoPlayTimer); _audioAutoPlayTimer = null; }
    if (_audioRafId) { cancelAnimationFrame(_audioRafId); _audioRafId = null; }
    if (typeof _audioCleanupFn === 'function') {
      const fn = _audioCleanupFn; _audioCleanupFn = null;
      try { fn(); } catch (_) {}
    }
    if (state.activeAudioEl) {
      try { state.activeAudioEl.onended = null; state.activeAudioEl.onplay = null; state.activeAudioEl.onerror = null; state.activeAudioEl.pause(); } catch (_) {}
      state.activeAudioEl = null;
    }
    if (state.activeAudioBtn) {
      try { state.activeAudioBtn.innerHTML = ICONS.play; } catch (_) {}
      state.activeAudioBtn = null;
    }
    state.activeAudioMsgId = null;
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  const PAGE_SIZE = 80;
  function renderMessages(opts) {
    const container = $('chat-messages');
    if (!container) return;
    const preserveScroll = !!(opts && opts.preserveScroll);
    const prevScrollTop = container.scrollTop;
    const prevDistBottom = container.scrollHeight - container.scrollTop - container.clientHeight;
    const wasNearBottom = prevDistBottom < 120;
    const all = state.messages[state.activeChatId] || [];
    const hidden = Math.max(0, all.length - (state.renderLimit || PAGE_SIZE));
    const list = hidden ? all.slice(hidden) : all;
    const chatObj = state.chats.find(c => c.id === state.activeChatId);
    const frag = document.createDocumentFragment();
    if (hidden) {
      const more = document.createElement('button');
      more.type = 'button'; more.className = 'date-pill'; more.textContent = 'عرض رسائل أقدم';
      more.onclick = () => {
        const before = container.scrollHeight;
        state.renderLimit = (state.renderLimit || PAGE_SIZE) + PAGE_SIZE;
        renderMessages({ preserveScroll: true });
        container.scrollTop += container.scrollHeight - before;
      };
      frag.appendChild(more);
    }
    let lastKey = '';
    let prevIsMe = null;

    list.forEach((msg) => {
      const dk = getDateKey(msg.time);
      const isNewDate = dk !== lastKey;
      if (isNewDate) {
        const pill = document.createElement('div');
        pill.className = 'date-pill'; pill.textContent = formatDateLabel(dk);
        frag.appendChild(pill); lastKey = dk;
        prevIsMe = null;
      }

      const isFirstInGroup = isNewDate || prevIsMe !== !!msg.isMe;
      prevIsMe = !!msg.isMe;

      const wrap = document.createElement('div');
      wrap.className = `bubble-wrap ${msg.isMe ? 'me' : 'peer'}${isFirstInGroup ? '' : ' grouped'}`;
      wrap.dataset.msgId = msg.id;

      // Swipe-to-reply circular indicator behind bubble
      const swInd = document.createElement('div');
      swInd.className = 'swipe-reply-indicator';
      swInd.innerHTML = ICONS.reply;
      wrap.appendChild(swInd);

      const b = document.createElement('div');
      b.className = `bubble ${msg.isMe ? 'me' : 'peer'}${isFirstInGroup ? ' tail' : ''}`;

      let tickHtml = '';
      const _isMediaSending = msg.isMe && msg.status === 'sending' && ((msg.text || '').startsWith(VIDEO_PREFIX) || (msg.text || '').startsWith(FILE_PREFIX));
      if (msg.isMe) {
        if (_isMediaSending) {
          const _pct = (window._mediaSendProg && window._mediaSendProg[msg.id]) ? Math.round(window._mediaSendProg[msg.id].pct) : 8;
          tickHtml = `<span class="media-send-ring" data-mid="${escapeHtml(msg.id)}" title="جاري الإرسال"><svg viewBox="0 0 36 36"><circle class="ring-bg" cx="18" cy="18" r="15.9"/><circle class="ring-fg" cx="18" cy="18" r="15.9" stroke-dasharray="100 100" stroke-dashoffset="${100 - _pct}"/></svg><span class="ring-pct">${_pct}%</span></span>`;
        } else if (msg.status === 'sending' || msg.status === 'pending') tickHtml = `<span class="tick-svg">${ICONS.clock}</span>`;
        else if (msg.status === 'sent') tickHtml = `<span class="tick-svg">${ICONS.check}</span>`;
        else if (msg.status === 'delivered') tickHtml = `<span class="tick-svg">${ICONS.checkAll}</span>`;
        else if (msg.status === 'seen') tickHtml = `<span class="tick-svg seen">${ICONS.checkAll}</span>`;
        else tickHtml = `<span class="tick-svg">${ICONS.check}</span>`;
      }

      // Quoted reply block if message has replyTo
      let replyHtml = '';
      if (msg.replyTo && msg.replyTo.id) {
        const r = msg.replyTo;
        replyHtml = `<div class="bubble-reply ${r.isMe ? 'reply-me' : 'reply-peer'}" data-reply-id="${escapeHtml(r.id)}"><div class="bubble-reply-accent"></div><div class="bubble-reply-body"><div class="bubble-reply-sender">${escapeHtml(r.senderName || 'رسالة')}</div><div class="bubble-reply-text">${replyKindIcon(r.kind)}<span>${escapeHtml(r.text || '')}</span></div></div></div>`;
      }

      let bodyHtml = '';
      let audioObj = null, imgObj = null, videoObj = null, fileObj = null, albumObj = null, callMsgObj = null;
      const raw = msg.text || '';
      const metaInner = `${msg.edited ? `<span class="edited-ico" title="معدّلة">${ICONS.edit}</span>` : ''}<span>${formatTime(msg.time)}</span>${tickHtml}`;

      if (raw.startsWith(AUDIO_PREFIX)) {
        b.classList.add('voice-bubble');
        try {
          audioObj = parseMsgCached(msg.id, raw, AUDIO_PREFIX.length);
          const avUrl = msg.isMe ? (state.avatar || '') : getPeerAvatar(chatObj && chatObj.ip, chatObj);
          const avLetter = msg.isMe ? escapeHtml(((state.name || 'W')[0]).toUpperCase()) : escapeHtml(((chatObj && chatObj.name) || '?')[0].toUpperCase());
          const bars = (audioObj.wave || Array(28).fill(18)).slice(0, 32).map(h => Math.max(10, Math.min(100, Number(h) || 10))).map(h => `<div class="audio-bar" style="height:${h}%"></div>`).join('');
          const _spdLabel = (state.voiceSpeed === 1.5 ? '1.5×' : (state.voiceSpeed === 2 ? '2×' : '1×'));
          bodyHtml = `${replyHtml}<div class="audio-bubble"><div class="audio-av-wrap"><div class="audio-av"${avUrl ? ` style="background-image:url(${avUrl})"` : ''}>${avUrl ? '' : avLetter}</div><button class="audio-speed-btn" type="button" title="سرعة التشغيل">${_spdLabel}</button><span class="audio-mic-badge">${ICONS.mic}</span></div><button class="audio-play-btn" type="button">${ICONS.play}</button><div class="audio-track-col"><div class="audio-bars-wrap"><div class="audio-bars audio-bars-base">${bars}</div><div class="audio-bars audio-bars-fill" style="clip-path:inset(0 100% 0 0)">${bars}</div><div class="audio-thumb"></div></div><div class="audio-bottom-row"><span class="audio-dur">${formatDuration(audioObj.duration || 0)}</span><div class="bubble-meta">${metaInner}</div></div></div></div>`;
        } catch (_) {
          bodyHtml = `${replyHtml}<div class="bubble-inline-row"><div class="bubble-text">رسالة صوتية</div><div class="bubble-meta">${metaInner}</div></div>`;
        }
      } else if (raw.startsWith(IMG_PREFIX)) {
        b.classList.add('media-bubble', 'img-bubble');
        try {
          imgObj = parseMsgCached(msg.id, raw, IMG_PREFIX.length);
          bodyHtml = `${replyHtml}<div class="media-frame"><img class="bubble-img" src="${imgObj.dataUrl}" alt="" /><div class="bubble-meta img-overlay-meta">${metaInner}</div></div>`;
        } catch (_) {
          bodyHtml = `${replyHtml}<div class="bubble-inline-row"><div class="bubble-text">صورة</div><div class="bubble-meta">${metaInner}</div></div>`;
        }
      } else if (raw.startsWith(VIDEO_PREFIX)) {
        b.classList.add('media-bubble', 'vid-bubble');
        try {
          videoObj = parseMsgCached(msg.id, raw, VIDEO_PREFIX.length);
          const vThumbHtml = videoObj.thumb
            ? `<img class="bubble-vid-poster" src="${videoObj.thumb}" alt="" />`
            : `<div class="bubble-vid-placeholder"></div>`;
          const vDurLabel = (videoObj.duration && isFinite(videoObj.duration)) ? formatDuration(videoObj.duration) : 'فيديو';
          bodyHtml = `${replyHtml}<div class="media-frame vid-frame">${vThumbHtml}<div class="vid-play-overlay">${ICONS.play}</div><div class="vid-dur-badge">${ICONS.video}<span class="vid-dur-txt">${vDurLabel}</span></div><div class="bubble-meta img-overlay-meta">${metaInner}</div></div>`;
        } catch (_) {
          bodyHtml = `${replyHtml}<div class="bubble-inline-row"><div class="bubble-text">فيديو</div><div class="bubble-meta">${metaInner}</div></div>`;
        }
      } else if (raw.startsWith(FILE_PREFIX)) {
        try {
          fileObj = parseMsgCached(msg.id, raw, FILE_PREFIX.length);
          if (isAudioFileObj(fileObj)) {
            b.classList.add('voice-bubble');
            bodyHtml = `${replyHtml}<div class="music-file-bubble"><div class="music-av-wrap">${ICONS.music}</div><div class="music-track-col"><div class="music-title-row"><div class="music-file-name" dir="auto">${escapeHtml(fileObj.name || 'ملف صوتي')}</div><button class="music-save-btn" type="button" title="تنزيل">${ICONS.download}</button></div><div class="music-ctrl-row"><button class="music-play-btn" type="button">${ICONS.play}</button><div class="music-prog-wrap"><div class="music-prog-track"><div class="music-prog-fill"></div></div></div></div><div class="music-bottom-row"><span class="music-dur">${escapeHtml(fileObj.size || 'MP3')}</span><div class="bubble-meta">${metaInner}</div></div></div></div>`;
          } else {
            bodyHtml = `${replyHtml}<div class="file-bubble"><span class="file-ico">${ICONS.file}</span><div><div class="file-name" dir="auto">${escapeHtml(fileObj.name || 'ملف')}</div><div class="muted xs">${fileObj.expired ? 'انتهت صلاحية الملف (حُذف بعد 24 ساعة)' : (escapeHtml(fileObj.size || '') + ' • اضغط للحفظ')}</div></div></div><div class="bubble-meta block-meta">${metaInner}</div>`;
          }
        } catch (_) {
          bodyHtml = `${replyHtml}<div class="bubble-inline-row"><div class="bubble-text">ملف</div><div class="bubble-meta">${metaInner}</div></div>`;
        }
      } else if (raw.startsWith(ALBUM_PREFIX)) {
        b.classList.add('media-bubble', 'album-bubble');
        try {
          albumObj = parseMsgCached(msg.id, raw, ALBUM_PREFIX.length);
          const imgs = (albumObj && Array.isArray(albumObj.images)) ? albumObj.images.slice(0, 4) : [];
          const colsClass = imgs.length === 2 ? 'cols-2' : (imgs.length === 3 ? 'cols-3' : 'cols-4');
          const cellsHtml = imgs.map((s, idx) => `<div class="album-cell"><img src="${s}" alt="" />${idx === 0 && imgs.length > 2 ? `<span class="album-count-badge">${imgs.length}</span>` : ''}</div>`).join('');
          bodyHtml = `${replyHtml}<div class="album-grid ${colsClass}">${cellsHtml}<div class="bubble-meta img-overlay-meta">${metaInner}</div></div>`;
        } catch (_) {
          bodyHtml = `${replyHtml}<div class="bubble-inline-row"><div class="bubble-text">ألبوم صور</div><div class="bubble-meta">${metaInner}</div></div>`;
        }
      } else if (raw.startsWith(CALL_MSG_PREFIX)) {
        try {
          callMsgObj = parseMsgCached(msg.id, raw, CALL_MSG_PREFIX.length);
          const isMissed = !!callMsgObj.missed;
          const isVidCall = !!callMsgObj.isVideo;
          const callTitleBase = isVidCall ? 'مكالمة فيديو' : 'مكالمة صوتية';
          const callIcoSvg = isVidCall ? ICONS.video : (isMissed ? ICONS.phoneMissed : ICONS.phoneSolid);
          const subTxt = isMissed ? 'اضغط لمعاودة الاتصال' : (callMsgObj.duration || 'مكالمة مكتملة');
          bodyHtml = `<div class="call-msg-card ${isMissed ? 'missed' : ''} ${isVidCall ? 'video-call' : ''}"><div class="call-msg-ico">${callIcoSvg}</div><div class="call-msg-body"><div class="call-msg-title">${isMissed ? (callTitleBase + ' فائتة') : callTitleBase}</div><div class="call-msg-sub">${escapeHtml(subTxt)}</div></div></div><div class="bubble-meta block-meta">${metaInner}</div>`;
        } catch (_) {
          bodyHtml = `${replyHtml}<div class="bubble-inline-row"><div class="bubble-text">مكالمة صوتية</div><div class="bubble-meta">${metaInner}</div></div>`;
        }
      } else {
        bodyHtml = `${replyHtml}<div class="bubble-inline-row"><div class="bubble-text" dir="auto">${escapeHtml(raw)}</div><div class="bubble-meta">${metaInner}</div></div>`;
      }

      b.innerHTML = bodyHtml;

      // Tap quoted reply block -> scroll & highlight original message
      const repBlock = b.querySelector('.bubble-reply');
      if (repBlock) {
        repBlock.onclick = (e) => {
          e.stopPropagation();
          if (selected.size) return;
          const targetId = repBlock.getAttribute('data-reply-id');
          const targetWrap = container.querySelector(`.bubble-wrap[data-msg-id="${CSS.escape(targetId)}"]`);
          if (targetWrap) {
            targetWrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
            const tb = targetWrap.querySelector('.bubble');
            if (tb) {
              tb.classList.remove('flash');
              void tb.offsetWidth;
              tb.classList.add('flash');
            }
          } else {
            showToast('الرسالة الأصلية غير موجودة في المحادثة');
          }
        };
      }

      if (audioObj) {
        const playBtn = b.querySelector('.audio-play-btn');
        const speedBtn = b.querySelector('.audio-speed-btn');
        const durEl = b.querySelector('.audio-dur');
        const barsWrap = b.querySelector('.audio-bars-wrap');
        const fillWrap = b.querySelector('.audio-bars-fill');
        const thumbEl = b.querySelector('.audio-thumb');
        const origDur = Math.max(0.3, Number(audioObj.duration) || 0);
        let _pendingSeekRatio = null;
        let _anchorMediaSec = 0;
        let _anchorPerfMs = 0;

        const updateProg = (ratio) => {
          const r = Math.max(0, Math.min(1, ratio));
          const pct = (r * 100);
          if (fillWrap) fillWrap.style.clipPath = `inset(0 ${(100 - pct).toFixed(2)}% 0 0)`;
          if (thumbEl) thumbEl.style.left = pct.toFixed(2) + '%';
        };
        const resetUi = () => {
          b.classList.remove('is-playing');
          updateProg(0);
          if (durEl) durEl.textContent = formatDuration(origDur);
          if (playBtn) playBtn.innerHTML = ICONS.play;
        };

        if (speedBtn) {
          speedBtn.onclick = (e) => {
            e.stopPropagation();
            if (selected.size) return;
            const curCt = state.activeAudioEl ? (state.activeAudioEl.currentTime || 0) : 0;
            _anchorMediaSec = curCt;
            _anchorPerfMs = performance.now();
            _nextVoiceSpeed();
          };
        }

        const startPlay = (fromSeekRatio) => {
          if (state.activeAudioMsgId === msg.id && state.activeAudioEl && fromSeekRatio == null) {
            stopActiveAudio();
            return;
          }
          stopActiveAudio();
          const url = toPlayableAudioUrl(audioObj.dataUrl, 'voice.m4a');
          const audio = new Audio();
          audio.preload = 'auto';
          audio.src = url;
          const getRate = () => Number(state.voiceSpeed) || 1;
          try { audio.playbackRate = getRate(); } catch (_) {}
          state.activeAudioEl = audio;
          state.activeAudioBtn = playBtn;
          state.activeAudioMsgId = msg.id;
          _audioCleanupFn = resetUi;
          b.classList.add('is-playing');
          playBtn.innerHTML = ICONS.pause;
          if (speedBtn) speedBtn.textContent = (state.voiceSpeed === 1.5 ? '1.5×' : (state.voiceSpeed === 2 ? '2×' : '1×'));

          const getTotal = () => {
            const ad = audio.duration;
            if (ad && isFinite(ad) && ad > 0.2) {
              // If origDur is valid and WebView reported a wildly inflated duration (>2.5x), trust origDur
              if (origDur > 0.4 && ad > origDur * 2.5) return origDur;
              return ad;
            }
            return Math.max(0.5, origDur || 1);
          };

          if (typeof fromSeekRatio === 'number') {
            _pendingSeekRatio = fromSeekRatio;
          }
          audio.onloadedmetadata = () => {
            try { audio.playbackRate = getRate(); } catch (_) {}
            if (_pendingSeekRatio != null) {
              const t = getTotal();
              try { audio.currentTime = _pendingSeekRatio * t; } catch (_) {}
              _anchorMediaSec = _pendingSeekRatio * t;
              _anchorPerfMs = performance.now();
              updateProg(_pendingSeekRatio);
              _pendingSeekRatio = null;
            }
          };

          let _lastDurSec = -1;
          let _lastCt = -1;
          const tickRaf = () => {
            if (state.activeAudioEl !== audio) return;
            const total = getTotal();
            const rawCt = Number(audio.currentTime) || 0;
            // Smooth interpolation between WebView's coarse currentTime updates
            if (rawCt !== _lastCt && rawCt >= 0) {
              _lastCt = rawCt;
              _anchorMediaSec = rawCt;
              _anchorPerfMs = performance.now();
            }
            const now = performance.now();
            const predicted = audio.paused ? _anchorMediaSec : (_anchorMediaSec + ((now - _anchorPerfMs) / 1000) * getRate());
            const curSec = Math.max(0, Math.min(total, predicted));
            updateProg(total > 0 ? curSec / total : 0);
            const secFloor = Math.floor(curSec);
            if (secFloor !== _lastDurSec && durEl) {
              _lastDurSec = secFloor;
              durEl.textContent = formatDuration(curSec);
            }
            if (!audio.paused && !audio.ended) {
              _audioRafId = requestAnimationFrame(tickRaf);
            }
          };
          audio.onplay = () => {
            try { audio.playbackRate = getRate(); } catch (_) {}
            _anchorMediaSec = Number(audio.currentTime) || 0;
            _anchorPerfMs = performance.now();
            _preloadNextVoiceNote(msg.id);
            if (_audioRafId) cancelAnimationFrame(_audioRafId);
            _audioRafId = requestAnimationFrame(tickRaf);
          };
          audio.onseeked = () => {
            _anchorMediaSec = Number(audio.currentTime) || 0;
            _anchorPerfMs = performance.now();
            _lastCt = _anchorMediaSec;
          };
          audio.onended = () => {
            if (_audioRafId) { cancelAnimationFrame(_audioRafId); _audioRafId = null; }
            const nextId = _findNextConsecutiveVoiceMsgId(msg.id);
            // Complete the bar visually to 100% before resetting
            updateProg(1);
            if (durEl) durEl.textContent = formatDuration(origDur);
            setTimeout(() => {
              if (state.activeAudioEl === audio) {
                resetUi();
                stopActiveAudio(!!nextId);
              } else {
                resetUi();
              }
              if (nextId) {
                _audioAutoPlayTimer = setTimeout(() => {
                  _audioAutoPlayTimer = null;
                  try {
                    const cont = $('chat-messages');
                    if (!cont) return;
                    const nextWrap = cont.querySelector(`.bubble-wrap[data-msg-id="${CSS.escape(nextId)}"]`);
                    if (nextWrap) {
                      nextWrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                      const nextBtn = nextWrap.querySelector('.audio-play-btn');
                      if (nextBtn) nextBtn.click();
                    }
                  } catch (_) {}
                }, 90);
              }
            }, 130);
          };
          audio.onerror = () => {
            if (audio.src !== audioObj.dataUrl) {
              audio.onerror = () => { stopActiveAudio(); showToast('تعذّر تشغيل الصوت'); };
              audio.src = audioObj.dataUrl;
              audio.play().catch(() => { stopActiveAudio(); showToast('تعذّر تشغيل الصوت'); });
            } else {
              stopActiveAudio();
              showToast('تعذّر تشغيل الصوت');
            }
          };
          audio.play().catch(() => {
            if (audio.src !== audioObj.dataUrl) {
              audio.src = audioObj.dataUrl;
              audio.play().catch(() => { stopActiveAudio(); showToast('تعذّر تشغيل الصوت'); });
            } else {
              stopActiveAudio();
              showToast('تعذّر تشغيل الصوت');
            }
          });
        };

        if (barsWrap) {
          barsWrap.onclick = (e) => {
            e.stopPropagation();
            if (selected.size) return;
            const rect = barsWrap.getBoundingClientRect();
            const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
            if (state.activeAudioMsgId === msg.id && state.activeAudioEl) {
              const tDur = (state.activeAudioEl.duration && isFinite(state.activeAudioEl.duration) && state.activeAudioEl.duration > 0.2 && !(origDur > 0.4 && state.activeAudioEl.duration > origDur * 2.5)) ? state.activeAudioEl.duration : origDur;
              const target = ratio * Math.max(0.5, tDur);
              try { state.activeAudioEl.currentTime = target; } catch (_) {}
              _anchorMediaSec = target;
              _anchorPerfMs = performance.now();
              _lastCt = target;
              updateProg(ratio);
              if (durEl) durEl.textContent = formatDuration(target);
            } else {
              startPlay(ratio);
            }
          };
        }
        playBtn.onclick = (e) => {
          e.stopPropagation();
          if (selected.size) return;
          startPlay(null);
        };
        if (state.activeAudioMsgId === msg.id && state.activeAudioEl) {
          state.activeAudioBtn = playBtn;
          _audioCleanupFn = resetUi;
          b.classList.add('is-playing');
          playBtn.innerHTML = ICONS.pause;
        }
      }
      if (fileObj && fileObj.dataUrl) {
        const fb = b.querySelector('.file-bubble');
        if (fb) fb.onclick = (e) => {
          e.stopPropagation();
          openMessageSheet(msg, false);
        };
        const mPlay = b.querySelector('.music-play-btn');
        if (mPlay) {
          const mDur = b.querySelector('.music-dur');
          const mWrap = b.querySelector('.music-prog-wrap');
          const mFill = b.querySelector('.music-prog-fill');
          const mSave = b.querySelector('.music-save-btn');
          const origLabel = fileObj.size || 'MP3';
          if (mSave) mSave.onclick = (e) => {
            e.stopPropagation();
            callNative('saveFile', { name: fileObj.name || 'audio.mp3', dataUrl: fileObj.dataUrl });
            showToast('جاري تنزيل الملف...');
          };
          if (mWrap) mWrap.onclick = (e) => {
            e.stopPropagation();
            if (state.activeAudioBtn === mPlay && state.activeAudioEl && state.activeAudioEl.duration) {
              const rect = mWrap.getBoundingClientRect();
              const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
              state.activeAudioEl.currentTime = ratio * state.activeAudioEl.duration;
              if (mFill) mFill.style.width = (ratio * 100) + '%';
            }
          };
          mPlay.onclick = (e) => {
            e.stopPropagation();
            if (state.activeAudioBtn === mPlay && state.activeAudioEl) { stopActiveAudio(); return; }
            stopActiveAudio();
            const playUrl = toPlayableAudioUrl(fileObj.dataUrl, fileObj.name || 'audio.mp3');
            const audio = new Audio();
            audio.preload = 'auto';
            audio.src = playUrl;
            state.activeAudioEl = audio;
            state.activeAudioBtn = mPlay;
            mPlay.innerHTML = ICONS.pause;
            audio.ontimeupdate = () => {
              if (!audio.duration || !isFinite(audio.duration)) return;
              const pct = Math.max(0, Math.min(100, (audio.currentTime / audio.duration) * 100));
              if (mFill) mFill.style.width = pct + '%';
              if (mDur) mDur.textContent = formatDuration(audio.currentTime) + ' / ' + formatDuration(audio.duration);
            };
            audio.onended = () => {
              if (mFill) mFill.style.width = '0%';
              if (mDur) mDur.textContent = origLabel;
              stopActiveAudio();
            };
            audio.onerror = () => {
              if (audio.src !== fileObj.dataUrl) {
                audio.onerror = () => { stopActiveAudio(); showToast('تعذّر تشغيل الملف الصوتي'); };
                audio.src = fileObj.dataUrl;
                audio.play().catch(() => { stopActiveAudio(); showToast('تعذّر تشغيل الملف الصوتي'); });
              } else {
                stopActiveAudio();
                showToast('تعذّر تشغيل الملف الصوتي');
              }
            };
            audio.play().catch(() => {
              if (audio.src !== fileObj.dataUrl) {
                audio.src = fileObj.dataUrl;
                audio.play().catch(() => { stopActiveAudio(); showToast('تعذّر تشغيل الملف الصوتي'); });
              } else {
                stopActiveAudio();
                showToast('تعذّر تشغيل الملف الصوتي');
              }
            });
          };
        }
      }
      if (imgObj) {
        const mf = b.querySelector('.media-frame') || b.querySelector('.bubble-img');
        if (mf) mf.onclick = (e) => {
          e.stopPropagation();
          if (selected.size) return;
          openImageViewerFull(imgObj.dataUrl, msg.isMe ? 'أنت' : ((chatObj && chatObj.name) || 'صديق'), formatTime(msg.time), true);
        };
      }
      if (videoObj) {
        const vf = b.querySelector('.vid-frame');
        const vThumb = b.querySelector('.bubble-video-thumb');
        const vDurTxt = b.querySelector('.vid-dur-txt');
        if (vf) vf.onclick = (e) => {
          e.stopPropagation();
          if (selected.size) return;
          const title = msg.isMe ? 'أنت' : ((chatObj && chatObj.name) || 'صديق');
          const sub = formatTime(msg.time);
          const vName = videoObj.name || 'video.mp4';
          const tS = videoObj.trimStart || 0;
          const tE = videoObj.trimEnd || 0;
          if (videoObj.mediaId) {
            idbGetChatVideo(videoObj.mediaId).then((storedUrl) => {
              const finalSrc = storedUrl || videoObj.dataUrl || '';
              if (!finalSrc) { showToast('الفيديو غير متوفر'); return; }
              openVideoViewer(toPlayableVideoUrl(finalSrc, videoObj.mediaId), title, sub, vName, tS, tE);
            });
          } else if (videoObj.dataUrl) {
            openVideoViewer(toPlayableVideoUrl(videoObj.dataUrl, msg.id), title, sub, vName, tS, tE);
          } else {
            showToast('الفيديو غير متوفر');
          }
        };
      }

      if (albumObj && Array.isArray(albumObj.images) && albumObj.images.length) {
        const ag = b.querySelector('.album-grid');
        if (ag) ag.onclick = (e) => {
          e.stopPropagation();
          if (selected.size) return;
          openAlbumViewer(albumObj.images, msg.isMe ? 'أنت' : ((chatObj && chatObj.name) || 'صديق'), msg.time);
        };
      }
      if (callMsgObj && chatObj && chatObj.ip && chatObj.ip !== 'self') {
        const cc = b.querySelector('.call-msg-card');
        if (cc) cc.onclick = (e) => {
          e.stopPropagation();
          if (selected.size) return;
          const callBtn = $('chat-call-btn');
          if (callBtn) callBtn.click();
        };
      }
      setupBubble(b, msg, !audioObj && !imgObj && !videoObj && !fileObj && !albumObj && !callMsgObj, swInd);
      wrap.appendChild(b);

      if (msg.reactions && msg.reactions.length) {
        const rp = document.createElement('div');
        rp.className = 'reactions-pill';
        rp.textContent = [...new Set(msg.reactions)].join(' ');
        wrap.appendChild(rp);
      }
      frag.appendChild(wrap);
    });
    container.innerHTML = '';
    container.appendChild(frag);
    if (preserveScroll && !wasNearBottom) {
      container.scrollTop = prevScrollTop;
    } else {
      container.scrollTop = container.scrollHeight;
    }
  }

  const selected = new Set();
  const expanded = new Set();

  function setupBubble(b, msg, canCopy, swInd) {
    const t = b.querySelector('.bubble-text');
    if (t && canCopy && (msg.text || '').length > 500) {
      const renderFold = () => {
        if (expanded.has(msg.id)) {
          t.textContent = msg.text + ' ';
          const less = document.createElement('span');
          less.className = 'read-less';
          less.textContent = 'عرض أقل';
          less.onclick = (e) => {
            if (selected.size) return;
            e.stopPropagation();
            expanded.delete(msg.id);
            renderFold();
          };
          t.appendChild(less);
        } else {
          t.textContent = Array.from(msg.text).slice(0, 500).join('') + '… ';
          const more = document.createElement('span');
          more.className = 'read-more';
          more.textContent = 'عرض المزيد';
          more.onclick = (e) => {
            if (selected.size) return;
            e.stopPropagation();
            expanded.add(msg.id);
            renderFold();
          };
          t.appendChild(more);
        }
      };
      renderFold();
    }
    if (selected.has(msg.id)) b.classList.add('selected');
    let timer = null, held = false;
    let sx = 0, sy = 0, swiping = false, dx = 0, triggered = false;
    const toggle = () => {
      selected.has(msg.id) ? selected.delete(msg.id) : selected.add(msg.id);
      b.classList.toggle('selected', selected.has(msg.id));
      updateSelectBar();
    };
    const cancel = () => clearTimeout(timer);
    b.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      held = false; swiping = false; dx = 0; triggered = false;
      sx = e.touches[0].clientX; sy = e.touches[0].clientY;
      timer = setTimeout(() => { held = true; toggle(); }, 450);
    }, { passive: true });
    b.addEventListener('touchmove', (e) => {
      if (selected.size || e.touches.length !== 1) { cancel(); return; }
      const mx = e.touches[0].clientX - sx;
      const my = e.touches[0].clientY - sy;
      if (Math.abs(mx) > 10 || Math.abs(my) > 10) cancel();
      if (!swiping && Math.abs(mx) > 14 && Math.abs(mx) > Math.abs(my) * 1.4) {
        swiping = true;
      }
      if (swiping) {
        // Match WhatsApp Arabic: me (green, LEFT) pulls RIGHT (+mx); peer (white, RIGHT) pulls LEFT (-mx)
        dx = msg.isMe ? Math.min(78, Math.max(0, mx)) : Math.max(-78, Math.min(0, mx));
        if (Math.abs(dx) > 3) {
          b.style.transition = 'none';
          b.style.transform = `translateX(${dx}px)`;
          if (swInd) {
            const p = Math.min(1, Math.abs(dx) / 48);
            swInd.style.opacity = String(p);
            swInd.classList.toggle('ready', Math.abs(dx) >= 48);
            const scale = 0.6 + 0.45 * p;
            swInd.style.transform = `translateY(-50%) scale(${scale.toFixed(2)})`;
          }
          if (!triggered && Math.abs(dx) >= 48) {
            triggered = true;
            if (navigator.vibrate) try { navigator.vibrate(18); } catch (_) {}
          }
        }
      }
    }, { passive: true });
    const resetSwipe = () => {
      cancel();
      if (swiping) {
        b.style.transition = 'transform 0.16s ease-out';
        b.style.transform = '';
        if (swInd) { swInd.style.opacity = '0'; swInd.classList.remove('ready'); swInd.style.transform = ''; }
        if (triggered && !selected.size) {
          setTimeout(() => setReplyTarget(msg), 60);
        }
        swiping = false;
      }
    };
    b.addEventListener('touchend', resetSwipe, { passive: true });
    b.addEventListener('touchcancel', () => {
      cancel();
      b.style.transition = 'transform 0.16s ease-out';
      b.style.transform = '';
      if (swInd) { swInd.style.opacity = '0'; swInd.classList.remove('ready'); swInd.style.transform = ''; }
      swiping = false; triggered = false;
    }, { passive: true });
    b.oncontextmenu = (e) => e.preventDefault();
    b.addEventListener('click', (e) => {
      if (held || triggered) { held = false; triggered = false; e.stopPropagation(); e.preventDefault(); return; }
      if (selected.size) { e.stopPropagation(); e.preventDefault(); toggle(); }
    }, true);
    b.onclick = () => openMessageSheet(msg, canCopy);
  }

  function clearSelection() { selected.clear(); updateSelectBar(); renderMessages(); }

  function updateSelectBar() {
    let bar = $('select-bar');
    if (!selected.size) { if (bar) bar.remove(); return; }
    if (!bar) {
      bar = document.createElement('div'); bar.id = 'select-bar';
      bar.innerHTML = `<button id="sel-x" title="إغلاق">${ICONS.close}</button><b id="sel-n"></b><button id="sel-reply" title="رد">${ICONS.reply}</button><button id="sel-save" title="تنزيل">${ICONS.download}</button><button id="sel-fw" title="إعادة توجيه">${ICONS.forward}</button><button id="sel-copy" title="نسخ">${ICONS.copy}</button><button id="sel-del" title="حذف">${ICONS.trash}</button>`;
      document.body.appendChild(bar);
      $('sel-x').onclick = clearSelection;
      $('sel-reply').onclick = () => {
        const m = (state.messages[state.activeChatId] || []).find(x => selected.has(x.id));
        clearSelection();
        if (m) setReplyTarget(m);
      };
      $('sel-fw').onclick = () => forwardMessages((state.messages[state.activeChatId] || []).filter(m => selected.has(m.id)));
      $('sel-save').onclick = () => { const m = (state.messages[state.activeChatId] || []).find(x => selected.has(x.id)); if (m) saveMedia(m.text); clearSelection(); };
      $('sel-copy').onclick = () => {
        const list = (state.messages[state.activeChatId] || []).filter(m => selected.has(m.id) && !/dataUrl/.test(m.text));
        if (list.length) { callNative('copyText', { text: list.map(m => m.text).join('\n') }); showToast('تم النسخ'); }
        clearSelection();
      };
      $('sel-del').onclick = () => openSheet([
        { label: `حذف ${selected.size} رسالة من عندي`, danger: true, icon: 'trash', action: () => {
          const id = state.activeChatId;
          state.messages[id] = (state.messages[id] || []).filter(m => !selected.has(m.id));
          const chat = state.chats.find(c => c.id === id);
          const last = state.messages[id][state.messages[id].length - 1];
          if (chat) { chat.lastMessage = last ? last.text : ''; if (last) chat.lastMessageTime = last.time; }
          closeSheet(); saveStorage(); clearSelection();
        } },
        { label: 'إلغاء', icon: 'close', action: closeSheet }
      ]);
    }
    $('sel-n').textContent = selected.size;
    const one = selected.size === 1 && (state.messages[state.activeChatId] || []).find(m => selected.has(m.id));
    const media = !!one && /"dataUrl"/.test(one.text);
    $('sel-reply').style.display = one ? '' : 'none';
    $('sel-copy').style.display = one && !media ? '' : 'none';
    $('sel-save').style.display = media ? '' : 'none';
  }

  function lookPref(k, d) { try { return localStorage.getItem(k) || d; } catch (_) { return d; } }
  function saveMedia(text) {
    if (!state.canSave) { showToast('التنزيل غير متاح في هذه النسخة'); return; }
    try {
      const o = JSON.parse(text.slice(text.indexOf('{')));
      const ext = (o.dataUrl.match(/^data:\w+\/(\w+)/) || [])[1] || 'bin';
      callNative('saveFile', { name: o.name || 'whamo_' + Date.now() + '.' + ext, dataUrl: o.dataUrl });
    } catch (_) { showToast('تعذّر التنزيل'); }
  }

  function forwardMessages(list) {
    if (!list.length) return;
    const items = state.chats.map(c => ({ label: c.name, icon: 'user', action: () => {
      list.forEach((m, i) => {
        const st = c.ip === 'self' ? 'seen' : 'sending';
        const msg = { id: 'm_' + Date.now() + '_f' + i, text: m.text, isMe: true, time: new Date().toISOString(), status: st, reactions: [] };
        (state.messages[c.id] = state.messages[c.id] || []).push(msg);
        callNative('sendMessage', { toIp: c.ip, id: msg.id, text: msg.text });
      });
      c.lastMessage = list[list.length - 1].text; c.lastMessageTime = new Date().toISOString();
      closeSheet(); saveStorage(); clearSelection(); showToast('تمت إعادة التوجيه');
    } }));
    items.push({ label: 'إلغاء', icon: 'close', action: closeSheet });
    openSheet(items);
  }

  // ----- المكالمات: WebRTC (صوت Opus مع إلغاء صدى حقيقي + فيديو) -----
  let pc = null, localStream = null, remoteAudio = null, mediaReady = null, wantVideo = false;
  const rtcSend = (d) => state.callState && callNative('sendRtc', { toIp: state.callState.ip, callId: state.callState.id, sdp: JSON.stringify(d) });

  function videoEl(id, muted) {
    let v = $(id);
    if (!v) {
      v = document.createElement('video'); v.id = id; v.autoplay = true; v.playsInline = true; v.muted = muted;
      $('call-overlay').appendChild(v);
    }
    return v;
  }
  function gathered(p) {
    return new Promise(done => {
      if (p.iceGatheringState === 'complete') return done();
      p.addEventListener('icegatheringstatechange', () => { if (p.iceGatheringState === 'complete') done(); });
      setTimeout(done, 1200);
    });
  }
  const videoConstraints = (facing) => ({ facingMode: facing, width: { ideal: 960 }, height: { ideal: 540 }, frameRate: { ideal: 24, max: 30 } });

  async function setupMedia(call) {
    const p = pc = new RTCPeerConnection({ iceServers: [] });
    p.ontrack = (e) => {
      if (e.track.kind === 'audio') {
        remoteAudio = remoteAudio || new Audio();
        remoteAudio.autoplay = true;
        remoteAudio.srcObject = new MediaStream([e.track]);
        remoteAudio.play().catch(() => {});
      } else {
        const v = videoEl('rv', true);
        v.srcObject = new MediaStream([e.track]);
      }
    };
    p.onconnectionstatechange = () => {
      if (pc === p && p.connectionState === 'failed') { endVoiceCall(true); showToast('انقطع الاتصال'); }
    };
    const st = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true, channelCount: 1 },
      video: call.isVideo ? videoConstraints('user') : false
    });
    if (pc !== p) { st.getTracks().forEach(t => t.stop()); throw new Error('ended'); }
    localStream = st;
    st.getAudioTracks().forEach(t => { t.enabled = !call.muted; });
    st.getTracks().forEach(t => {
      const sender = p.addTrack(t, st);
      if (t.kind !== 'video') return;
      const q = sender.getParameters();
      if (q.encodings && q.encodings[0]) { q.encodings[0].maxBitrate = 1500000; sender.setParameters(q).catch(() => {}); }
    });
    if (call.isVideo) {
      videoEl('lv', true).srcObject = st;
      addCameraSwitch(p);
    }
    return p;
  }

  function addCameraSwitch(p) {
    let facing = 'user';
    const sw = document.createElement('button'); sw.id = 'cam-switch'; sw.innerHTML = ICONS.cameraSwitch;
    sw.onclick = async () => {
      try {
        localStream.getVideoTracks().forEach(t => { t.stop(); localStream.removeTrack(t); });
        facing = facing === 'user' ? 'environment' : 'user';
        const next = (await navigator.mediaDevices.getUserMedia({ video: videoConstraints(facing) })).getVideoTracks()[0];
        if (pc !== p) { next.stop(); return; }
        localStream.addTrack(next);
        const sender = p.getSenders().find(x => x.track && x.track.kind === 'video') || p.getSenders()[1];
        await sender.replaceTrack(next);
        $('lv').srcObject = localStream; $('lv').style.transform = facing === 'user' ? 'scaleX(-1)' : 'none';
      } catch (_) { showToast('تعذّر تبديل الكاميرا'); }
    };
    $('call-overlay').appendChild(sw);
  }

  function onRtc(json) {
    const call = state.callState;
    if (!call || !mediaReady) return;
    mediaReady.then(async () => {
      if (state.callState !== call || !pc) return;
      const p = pc;
      const d = JSON.parse(json);
      // عناوين mDNS لا تعمل على نقطة الاتصال، نستبدلها بعنوان الطرف الآخر
      d.sdp = d.sdp.replace(/[0-9a-f-]{36}\.local/gi, call.ip);
      await p.setRemoteDescription(d);
      if (d.type === 'offer') {
        await p.setLocalDescription(await p.createAnswer());
        await gathered(p); rtcSend(p.localDescription);
      }
    }).catch(() => { if (state.callState === call) { showToast('تعذّر تشغيل المكالمة'); endVoiceCall(true); } });
  }

  function _setShareBtnUi(active) {
    const sb = $('call-share-btn');
    if (!sb) return;
    sb.classList.toggle('active-share', !!active);
    const lbl = sb.parentElement && sb.parentElement.querySelector('.call-btn-lbl');
    if (lbl) lbl.textContent = active ? 'إيقاف' : 'الشاشة';
  }

  let _nativeScreenSharing = false;
  function _ensureRemoteScreenEl() {
    let el = $('screen-share-remote');
    if (!el) {
      el = document.createElement('img');
      el.id = 'screen-share-remote';
      el.alt = '';
      const ov = $('call-overlay');
      if (ov) ov.insertBefore(el, ov.firstChild);
    }
    return el;
  }
  function _hideRemoteScreen() {
    const el = $('screen-share-remote');
    if (el) el.remove();
  }

  function toggleScreenShare() {
    if (!state.callState) { showToast('ابدأ مكالمة أولاً'); return; }
    if (!state.callState.connected) { showToast('انتظر حتى يتم الرد على المكالمة'); return; }
    if (_nativeScreenSharing) {
      _nativeScreenSharing = false;
      _setShareBtnUi(false);
      callNative('stopScreenShare', { toIp: state.callState.ip, callId: state.callState.id });
      showToast('تم إيقاف مشاركة الشاشة');
      return;
    }
    showToast('جاري تشغيل مشاركة الشاشة...');
    callNative('startScreenShare', { toIp: state.callState.ip, callId: state.callState.id });
  }

  function stopVideo() {
    if (_nativeScreenSharing) {
      _nativeScreenSharing = false;
      callNative('stopScreenShare', { toIp: (state.callState && state.callState.ip) || '', callId: (state.callState && state.callState.id) || '' });
    }
    _hideRemoteScreen();
    _setShareBtnUi(false);
    if (pc) { try { pc.close(); } catch (_) {} }
    if (localStream) { try { localStream.getTracks().forEach(t => t.stop()); } catch (_) {} }
    if (remoteAudio) { try { remoteAudio.pause(); remoteAudio.srcObject = null; } catch (_) {} }
    pc = null; localStream = null; remoteAudio = null; mediaReady = null;
    ['rv', 'lv', 'cam-switch'].forEach(i => { const v = $(i); if (v) v.remove(); });
  }

  function initEmojiDock() {
    const bd = $('emoji-sheet-backdrop'), screen = $('emoji-toggle-btn').closest('.screen');
    const sync = () => {
      const open = !bd.classList.contains('hidden');
      screen.style.paddingBottom = open ? '300px' : '';
      if (open) { $('chat-input').blur(); const m = screen.querySelector('[id*="messages"]'); if (m) m.scrollTop = m.scrollHeight; }
    };
    new MutationObserver(sync).observe(bd, { attributes: true, attributeFilter: ['class'] });
    $('chat-input').addEventListener('focus', () => bd.classList.add('hidden'));
    screen.addEventListener('click', (e) => { if (e.target.closest('.back-btn')) bd.classList.add('hidden'); });
  }

  function initProfileCalls() {
    const voice = $('peer-prof-call');
    voice.lastElementChild.textContent = 'مكالمة صوتية';
    const v = voice.cloneNode(true);
    v.id = 'peer-prof-video'; v.firstElementChild.innerHTML = ICONS.video; v.lastElementChild.textContent = 'مكالمة فيديو';
    v.onclick = () => { $('peer-prof-msg').click(); setTimeout(() => $('chat-video-btn').click(), 80); };
    voice.after(v);
  }

  let _inchatHits = [], _inchatIdx = -1;
  function closeInChatSearch() {
    const bar = $('inchat-search-bar');
    if (bar) bar.remove();
    document.querySelectorAll('.bubble.search-hit, .bubble.search-hit-active').forEach(el => {
      el.classList.remove('search-hit', 'search-hit-active');
    });
    _inchatHits = []; _inchatIdx = -1;
  }
  function openInChatSearch() {
    state.renderLimit = 100000;
    renderMessages({ preserveScroll: true });
    closeInChatSearch();
    const header = document.querySelector('#chat-screen .chat-modern-appbar');
    if (!header) return;
    const bar = document.createElement('div');
    bar.id = 'inchat-search-bar';
    bar.className = 'inchat-search-bar';
    bar.innerHTML = `<span class="inchat-ico">${ICONS.search}</span><input id="inchat-search-inp" type="text" placeholder="ابحث داخل المحادثة..." dir="auto" /><span id="inchat-search-cnt" class="inchat-cnt"></span><button id="inchat-prev-btn" type="button" title="السابق">${ICONS.chevronUp}</button><button id="inchat-next-btn" type="button" title="التالي">${ICONS.chevronDown}</button><button id="inchat-close-btn" type="button" title="إغلاق">${ICONS.close}</button>`;
    header.after(bar);
    const inp = $('inchat-search-inp');
    const cnt = $('inchat-search-cnt');
    const jump = (delta) => {
      if (!_inchatHits.length) return;
      _inchatHits[_inchatIdx]?.classList.remove('search-hit-active');
      _inchatIdx = (_inchatIdx + delta + _inchatHits.length) % _inchatHits.length;
      const el = _inchatHits[_inchatIdx];
      el.classList.add('search-hit-active');
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      cnt.textContent = `${_inchatIdx + 1}/${_inchatHits.length}`;
    };
    const run = () => {
      document.querySelectorAll('.bubble.search-hit, .bubble.search-hit-active').forEach(el => el.classList.remove('search-hit', 'search-hit-active'));
      _inchatHits = []; _inchatIdx = -1;
      const q = (inp.value || '').trim().toLowerCase();
      if (!q) { cnt.textContent = ''; return; }
      const list = state.messages[state.activeChatId] || [];
      const cont = $('chat-messages');
      if (!cont) return;
      list.forEach(m => {
        const raw = String(m.text || '');
        if (raw.startsWith('__WHAMO_')) return;
        if (raw.toLowerCase().includes(q)) {
          const w = cont.querySelector(`.bubble-wrap[data-msg-id="${CSS.escape(m.id)}"] .bubble`);
          if (w) { w.classList.add('search-hit'); _inchatHits.push(w); }
        }
      });
      if (_inchatHits.length) {
        _inchatIdx = _inchatHits.length - 1;
        _inchatHits[_inchatIdx].classList.add('search-hit-active');
        _inchatHits[_inchatIdx].scrollIntoView({ behavior: 'smooth', block: 'center' });
        cnt.textContent = `${_inchatIdx + 1}/${_inchatHits.length}`;
      } else {
        cnt.textContent = '0/0';
      }
    };
    inp.addEventListener('input', run);
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') jump(-1); });
    $('inchat-prev-btn').onclick = () => jump(-1);
    $('inchat-next-btn').onclick = () => jump(1);
    $('inchat-close-btn').onclick = closeInChatSearch;
    setTimeout(() => { try { inp.focus(); } catch (_) {} }, 50);
  }

  function initExtras() {
    initEmojiDock();
    initProfileCalls();
    const voice = $('chat-call-btn').onclick;
    $('chat-call-btn').onclick = () => { wantVideo = false; voice(); };
    $('chat-video-btn').onclick = () => ensurePermissionThen('camera', () => { wantVideo = true; voice(); });
    initRecorderUI();
  }

  // ----- WhatsApp-style recorder -----
  function makeWave(a) {
    if (!a.length) return Array(32).fill(8);
    return Array.from({ length: 32 }, (_, i) => Math.max(...a.slice(Math.floor(i * a.length / 32), Math.max(Math.floor(i * a.length / 32) + 1, Math.floor((i + 1) * a.length / 32)))));
  }

  function initRecorderUI() {
    const mic = $('send-btn');
    let ui = null, tick = null, held = false, locked = false, x = 0, y = 0, downAt = 0, pausedAt = 0, preview = null;
    const rec = () => state.mediaRecorder;
    const time = () => rec() ? formatDuration(((pausedAt || Date.now()) - state.recStartMs) / 1000) : '0:00';
    let _recSrc = null, _recAn = null;
    const close = () => {
      clearInterval(tick); tick = null;
      if (_recSrc) { try { _recSrc.disconnect(); } catch (_) {} _recSrc = null; }
      if (_recAn) { try { _recAn.disconnect(); } catch (_) {} _recAn = null; }
      if (preview) { try { preview.pause(); } catch (_) {} preview = null; }
      if (ui) ui.remove(); ui = null; held = locked = false; pausedAt = 0; state.recWanted = 0;
    };
    const finish = (cancel) => {
      const r = rec();
      if (pausedAt) { state.recStartMs += Date.now() - pausedAt; }
      if (r && r.state !== 'inactive') stopVoiceRecording(cancel);
      else if (cancel) setTimeout(() => stopVoiceRecording(true), 700); // still opening the mic
      close();
    };
    const holdView = () => {
      ui.className = 'hold';
      ui.innerHTML = `<div class="wr-lock">${ICONS.lock}<span class="wr-chev">${ICONS.chevronUp}</span></div><div class="wr-mic">${ICONS.mic}</div><span class="wr-dots"></span><span class="wr-slide">${ICONS.chevronRight}<span>اسحب للإلغاء</span></span><span class="wr-time">0:00</span><span class="wr-red">${ICONS.mic}</span>`;
    };
    const lockView = () => {
      locked = true; ui.className = 'locked';
      ui.innerHTML = `<div class="wr-top"><button id="wr-play" type="button">${ICONS.play}</button><span class="wr-dots"></span><span class="wr-time"></span></div><div class="wr-row"><button id="wr-send" type="button">${ICONS.send}</button><button id="wr-pause" type="button">${ICONS.pause}<span>إيقاف مؤقت</span></button><button id="wr-del" type="button">${ICONS.trash}</button></div>`;
      $('wr-send').onclick = () => { playSound('rec_stop'); finish(false); };
      $('wr-del').onclick = () => { playSound('rec_cancel'); finish(true); };
      $('wr-pause').onclick = () => {
        const r = rec(); if (!r) return;
        if (r.state === 'recording') {
          r.pause(); try { r.requestData(); } catch (_) {} pausedAt = Date.now(); ui.classList.add('paused');
          $('wr-pause').innerHTML = `${ICONS.mic}<span>استئناف</span>`;
        } else if (r.state === 'paused') {
          if (preview) { preview.pause(); preview = null; if ($('wr-play')) $('wr-play').innerHTML = ICONS.play; }
          state.recStartMs += Date.now() - pausedAt; pausedAt = 0; r.resume(); ui.classList.remove('paused');
          $('wr-pause').innerHTML = `${ICONS.pause}<span>إيقاف مؤقت</span>`;
        }
      };
      $('wr-play').onclick = () => {
        const r = rec(); if (!r || !state.audioChunks.length) return;
        if (preview) {
          preview.pause(); preview = null;
          $('wr-play').innerHTML = ICONS.play;
          return;
        }
        const blobUrl = URL.createObjectURL(new Blob(state.audioChunks, { type: r.mimeType || 'audio/webm' }));
        preview = new Audio(blobUrl);
        $('wr-play').innerHTML = ICONS.pause;
        preview.onended = () => { URL.revokeObjectURL(blobUrl); preview = null; if ($('wr-play')) $('wr-play').innerHTML = ICONS.play; };
        preview.play().catch(() => { URL.revokeObjectURL(blobUrl); preview = null; if ($('wr-play')) $('wr-play').innerHTML = ICONS.play; showToast('تعذّر التشغيل'); });
      };
    };
    state.closeRec = close;
    mic.addEventListener('touchstart', (e) => {
      if (ui || $('chat-input').value.trim() || state.editingMsgId) return;
      e.preventDefault();
      held = true; locked = false; x = e.touches[0].clientX; y = e.touches[0].clientY; downAt = Date.now();
      state.mediaRecorder = null; state.recWanted = Date.now();
      ui = document.createElement('div'); ui.id = 'wa-rec'; document.body.appendChild(ui); holdView();
      state.waveLevels = [];
      let buf = null;
      tick = setInterval(() => {
        const r = rec();
        if (r && r.state === 'recording') {
          try {
            if (!_recAn && r.stream) {
              const c = getSfxCtx();
              if (c) {
                if (c.state === 'suspended') c.resume().catch(() => {});
                _recSrc = c.createMediaStreamSource(r.stream);
                _recAn = c.createAnalyser();
                _recAn.fftSize = 256;
                _recSrc.connect(_recAn);
                buf = new Uint8Array(_recAn.fftSize);
              }
            }
            if (_recAn && buf) {
              _recAn.getByteTimeDomainData(buf);
              let sum = 0;
              for (let i = 0; i < buf.length; i++) { const v = buf[i] - 128; sum += v * v; }
              state.waveLevels.push(Math.min(100, Math.round(8 + Math.sqrt(sum / buf.length) * 3.2)));
            }
          } catch (_) {}
          const d = ui && ui.querySelector('.wr-dots');
          if (d) d.innerHTML = state.waveLevels.slice(-36).map(h => `<i style="height:${h}%"></i>`).join('');
        }
        const t = ui && ui.querySelector('.wr-time'); if (t) t.textContent = time();
        if (rec() && rec().state === 'inactive') close();
      }, 120);
      mic._skipNextClick = true;
      playSound('rec_start');
      ensurePermissionThen('mic', beginVoiceRecording);
    }, { passive: false });
    mic.addEventListener('touchmove', (e) => {
      if (!held || locked || !ui) return;
      const curX = e.touches[0].clientX;
      const curY = e.touches[0].clientY;
      const mx = curX - x;
      const my = curY - y;
      const micEl = ui.querySelector('.wr-mic');
      const lockEl = ui.querySelector('.wr-lock');
      const slideEl = ui.querySelector('.wr-slide');
      const pullUp = Math.max(0, -my);
      const slideX = Math.max(-42, Math.min(130, mx));
      if (micEl) {
        if (pullUp > Math.abs(mx) && pullUp > 10) {
          micEl.style.transform = `translate(0px, ${-Math.min(105, pullUp)}px)`;
          micEl.classList.remove('cancel-zone');
        } else {
          micEl.style.transform = `translate(${slideX}px, 0px)`;
          micEl.classList.toggle('cancel-zone', Math.abs(mx) > 65);
        }
      }
      if (lockEl) {
        lockEl.classList.toggle('lock-ready', pullUp > 52);
      }
      if (slideEl) {
        slideEl.style.opacity = String(Math.max(0, 1 - Math.abs(mx) / 85));
      }
      if (pullUp > 72) {
        if (navigator.vibrate) try { navigator.vibrate(20); } catch (_) {}
        lockView();
      } else if (mx > 95 || mx < -95) {
        playSound('rec_cancel');
        finish(true);
      }
    }, { passive: true });
    mic.addEventListener('touchend', () => {
      if (!held || locked) { held = false; return; }
      const short = Date.now() - downAt < 650;
      if (short) { showToast('اضغط مطوّلًا للتسجيل'); playSound('rec_cancel'); }
      else playSound('rec_stop');
      finish(short);
    });
    mic.addEventListener('touchcancel', () => { if (held && !locked) finish(true); });
    document.addEventListener('click', (e) => { if (ui && e.target.closest('.icon-btn')) finish(true); }, true);
  }
  window.addEventListener('load', initExtras);

  function applyLook() {
    const w = document.documentElement.clientWidth || 360;
    const fit = Math.max(0.6, Math.min(1, w / 360)); // shrink only on small screens
    document.body.style.zoom = fit * Number(lookPref('wh_zoom', '1'));
    const device = lookPref('wh_font', 'ammon') === 'device';
    document.body.classList.toggle('font-ammon', !device);
    document.body.classList.toggle('font-device', device);
  }
  window.addEventListener('resize', applyLook);

  function initLookSettings() {
    applyLook();
    if ($('login-perms-btn')) $('login-perms-btn').style.display = 'none';
    const old = $('row-perms');
    if (!old) return;
    const set = (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} applyLook(); closeSheet(); };
    const row = document.createElement('div');
    row.className = 'setting-row';
    row.id = 'row-look';
    row.innerHTML = `<div class="set-ico">${ICONS.type}</div><div class="set-body"><div class="set-title">الخط وحجم التطبيق</div><div class="set-sub">تخصيص نوع الخط وحجم العرض</div></div><button class="mini-btn" type="button">${ICONS.chevronLeft}</button>`;
    old.parentNode.insertBefore(row, old);
    old.style.display = 'none';
    const item = (label, k, v, d, ico) => {
      const active = lookPref(k, d) === v;
      return { label, icon: ico, active, action: () => set(k, v) };
    };
    row.onclick = () => openSheet([
      item('حجم صغير', 'wh_zoom', '0.9', '1', 'zoomOut'),
      item('حجم عادي', 'wh_zoom', '1', '1', 'type'),
      item('حجم كبير', 'wh_zoom', '1.12', '1', 'zoomIn'),
      item('خط التطبيق (آمون)', 'wh_font', 'ammon', 'ammon', 'edit'),
      item('خط الجهاز', 'wh_font', 'device', 'ammon', 'type'),
      { label: 'إلغاء', icon: 'close', action: closeSheet }
    ]);
  }
  setTimeout(initLookSettings, 0);

  function openMessageSheet(msg, canCopy) {
    const owner = state.chats.find(c => c.id === state.activeChatId);
    if (msg.isMe && owner && owner.ip !== 'self') queueMicrotask(() => {
      const del = document.createElement('button');
      del.type = 'button'; del.className = 'sheet-action danger';
      del.innerHTML = '<span class="sheet-ico">' + ICONS.trash + '</span><span>حذف لدى الجميع</span>';
      del.onclick = () => deleteForEveryone(owner, [msg.id]);
      $('sheet-content').appendChild(del);
    });
    const content = $('sheet-content');
    content.innerHTML = '<div class="sheet-handle"></div>';
    const rRow = document.createElement('div');
    rRow.className = 'reaction-row';
    REACTIONS.forEach(em => {
      const rb = document.createElement('button');
      rb.className = 'react-btn'; rb.textContent = em;
      rb.onclick = () => {
        msg.reactions = [em];
        saveStorage(); closeSheet(); renderMessages();
        const chat = state.chats.find(c => c.id === state.activeChatId);
        if (chat) callNative('sendMessage', { toIp: chat.ip, id: 'rc_' + Date.now(), text: REACT_PREFIX + JSON.stringify({ messageId: msg.id, emoji: em }) });
      };
      rRow.appendChild(rb);
    });
    const moreBtn = document.createElement('button');
    moreBtn.type = 'button';
    moreBtn.className = 'react-btn react-more-btn';
    moreBtn.setAttribute('aria-label', 'المزيد من التفاعلات');
    moreBtn.innerHTML = '<svg class="ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>';
    const fullGrid = document.createElement('div');
    fullGrid.className = 'react-full-grid hidden';
    const ALL_REACTIONS = [
      '👍','❤️','😂','😮','😢','🙏','🔥','👏','🎉','😍',
      '🥰','😘','😎','🤔','🤗','🤩','🥳','😁','🤣','😊',
      '😉','😌','😇','🙃','😅','😭','😤','😠','😡','🤯',
      '😱','😳','🥺','😴','🤤','🤫','🫡','🤝','✌️','👌',
      '💯','✨','⭐','🌟','💪','🫶','💔','🌹','☕','🌙'
    ];
    ALL_REACTIONS.forEach(em => {
      const eb = document.createElement('button');
      eb.type = 'button';
      eb.className = 'react-grid-btn';
      eb.textContent = em;
      eb.onclick = () => {
        msg.reactions = [em];
        saveStorage(); closeSheet(); renderMessages();
        const chat = state.chats.find(c => c.id === state.activeChatId);
        if (chat) callNative('sendMessage', { toIp: chat.ip, id: 'rc_' + Date.now(), text: REACT_PREFIX + JSON.stringify({ messageId: msg.id, emoji: em }) });
      };
      fullGrid.appendChild(eb);
    });
    moreBtn.onclick = (e) => {
      e.stopPropagation();
      fullGrid.classList.toggle('hidden');
      moreBtn.classList.toggle('active', !fullGrid.classList.contains('hidden'));
    };
    rRow.appendChild(moreBtn);
    content.appendChild(rRow);
    content.appendChild(fullGrid);

    const actions = [];
    actions.push({ label: 'رد', icon: 'reply', action: () => { closeSheet(); setReplyTarget(msg); } });
    if (/"dataUrl"/.test(msg.text)) actions.push({ label: 'تنزيل', icon: 'download', action: () => { closeSheet(); saveMedia(msg.text); } });
    actions.push({ label: 'إعادة توجيه', icon: 'forward', action: () => forwardMessages([msg]) });
    if (canCopy && msg.isMe) actions.push({ label: 'تعديل الرسالة', icon: 'edit', action: () => {
      closeSheet();
      cancelReply();
      state.editingMsgId = msg.id;
      const inp = $('chat-input');
      inp.value = msg.text || '';
      inp.style.height = 'auto';
      inp.style.height = Math.min(inp.scrollHeight, 110) + 'px';
      $('edit-bar-preview').textContent = msg.text || '';
      $('editing-bar').classList.remove('hidden');
      $('send-btn').innerHTML = ICONS.check;
      setTimeout(() => inp.focus(), 60);
    }});
    if (canCopy) actions.push({ label: 'نسخ النص', icon: 'copy', action: () => { callNative('copyText', { text: msg.text }); showToast('تم النسخ'); closeSheet(); } });
    actions.push({ label: 'حذف الرسالة', danger: true, icon: 'trash', action: () => {
      const cid = state.activeChatId;
      state.messages[cid] = (state.messages[cid] || []).filter(m => m.id !== msg.id);
      const chat = state.chats.find(c => c.id === cid);
      const last = state.messages[cid][state.messages[cid].length - 1];
      if (chat) { chat.lastMessage = last ? last.text : ''; if (last) chat.lastMessageTime = last.time; }
      saveStorage(); closeSheet(); renderMessages();
    }});
    actions.push({ label: 'إلغاء', icon: 'close', action: closeSheet });
    actions.forEach(a => {
      const btn = document.createElement('button');
      btn.className = 'sheet-action' + (a.danger ? ' danger' : '');
      btn.innerHTML = `<span class="sheet-ico">${a.icon && ICONS[a.icon] ? ICONS[a.icon] : ''}</span><span>${escapeHtml(a.label)}</span>`;
      btn.onclick = a.action; content.appendChild(btn);
    });
    $('sheet-backdrop').classList.remove('hidden');
  }

  function sendPayloadMessage(text) {
    const chat = state.chats.find(c => c.id === state.activeChatId);
    if (!chat) return;
    if (chat.blocked) { showToast('ألغِ الحظر أولاً'); return; }
    state.lastChatBeforeProfile = chat.id;
    const id = 'm_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
    const replyTo = state.replyTo ? Object.assign({}, state.replyTo) : null;
    if (replyTo) cancelReply();
    const msg = { id, text, isMe: true, time: new Date().toISOString(), status: chat.ip === 'self' ? 'seen' : 'sending', reactions: [], replyTo };
    (state.messages[chat.id] = state.messages[chat.id] || []).push(msg);
    chat.lastMessage = text; chat.lastMessageTime = msg.time;
    state.chats = [chat, ...state.chats.filter(c => c.id !== chat.id)];
    saveStorage(); renderMessages();
    const wireText = replyTo ? (REPLY_PREFIX + JSON.stringify({ replyTo, body: text })) : text;
    callNative('sendMessage', { toIp: chat.ip, id, text: wireText });
    playSound('send');
  }

  // رسائل قديمة لم تُرسل: نسلمها مرة واحدة لطابور الإرسال الأصلي (هو من يعيد المحاولة)
  let _queuedOld = false;
  function flushPendingQueue() {
    if (_queuedOld) return;
    _queuedOld = true;
    Object.keys(state.messages).forEach(chatId => {
      const chat = state.chats.find(c => c.id === chatId);
      if (!chat || !chat.ip || chat.ip === 'self') return;
      (state.messages[chatId] || []).forEach(m => {
        if (!m.isMe || m.status !== 'pending' || String(m.id).startsWith('call_')) return;
        callNative('sendMessage', { toIp: chat.ip, id: m.id, text: m.text || '' });
      });
    });
  }

  function sendPing(ip) {
    if (!ip || ip === 'self') return;
    callNative('sendMessage', { toIp: ip, id: 'pg_' + Date.now(), text: PING_PREFIX });
  }

  // ===== VOICE RECORDING WITH AUTO PERMISSION CHECK =====
  function ensurePermissionThen(kind, fn) {
    state.pendingPermissionCallback = fn;
    callNative('requestPermissions', { kind });
  }

  async function beginVoiceRecording() {
    // released already, or a permission dialog was in the way: don't record without controls
    const abort = () => { if (state.closeRec) state.closeRec(); showToast('اضغط مطوّلًا على الميكروفون للتسجيل'); };
    if (!state.recWanted || Date.now() - state.recWanted > 6000) { abort(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!state.recWanted) { stream.getTracks().forEach(t => t.stop()); return; }
      state.audioChunks = []; state.recCancelled = false; state.recStartMs = Date.now();
      const rec = new MediaRecorder(stream);
      state.mediaRecorder = rec;
      rec.ondataavailable = e => { if (e.data && e.data.size > 0) state.audioChunks.push(e.data); };
      rec.onstop = () => {
        stream.getTracks().forEach(t => t.stop());
        clearInterval(state.recInterval);
        $('recording-bar').classList.add('hidden');
        $('normal-input-bar').classList.remove('hidden');
        if (state.recCancelled || !state.audioChunks.length) return;
        const duration = Math.max(1, (Date.now() - state.recStartMs) / 1000);
        const blob = new Blob(state.audioChunks, { type: rec.mimeType || 'audio/webm' });
        const reader = new FileReader();
        reader.onload = () => sendPayloadMessage(AUDIO_PREFIX + JSON.stringify({ duration, wave: makeWave(state.waveLevels || []), dataUrl: reader.result }));
        reader.readAsDataURL(blob);
      };
      rec.start();
      $('normal-input-bar').classList.add('hidden');
      $('recording-bar').classList.remove('hidden');
      $('rec-timer').textContent = '0:00';
      state.recInterval = setInterval(() => { $('rec-timer').textContent = formatDuration((Date.now() - state.recStartMs) / 1000); }, 400);
    } catch (_) {
      showToast('من فضلك اسمح بإذن الميكروفون من زر أذونات التطبيق');
    }
  }

  function stopVoiceRecording(cancel) {
    state.recCancelled = !!cancel;
    if (state.mediaRecorder && state.mediaRecorder.state !== 'inactive') state.mediaRecorder.stop();
  }

  // ===== VOICE CALL (LOCAL P2P) =====
  function startVoiceCall(ip, name, allowed) {
    if (!ip || state.callState) return;
    if (state.chats.some(c => c.ip === ip && c.blocked)) { showToast('ألغِ الحظر أولاً'); return; }
    if (ip === 'self') { showToast('لا يمكن الاتصال بنفسك'); return; }
    if (!allowed) { ensurePermissionThen('mic', () => startVoiceCall(ip, name, true)); return; }
    const _proceedCall = (isOnline) => {
      if (!isOnline) { showToast('الحساب غير متصل داخل التطبيق حالياً'); return; }
      const callId = 'c_' + Date.now();
      state.callSpeaker = false;
      const _isVid = (typeof wantVideo !== 'undefined') ? !!wantVideo : false;
      state.callState = { id: callId, ip, name: name || ip, direction: 'out', muted: false, isVideo: _isVid, connected: false };
      state.calls.unshift({ id: callId, ip, name: name || ip, direction: 'out', time: new Date().toISOString() });
      saveStorage();
      showCallOverlay(state.callState.name, 'جاري الرنين...', false);
      startRingTone();
      callNative('sendCallSignal', { toIp: ip, callId, signal: 'offer', video: _isVid });
      clearTimeout(state.callTimeout);
      state.callTimeout = setTimeout(() => {
        if (state.callState && !state.callState.connected) {
          endVoiceCall(true);
          showToast('لم يتم الرد');
        }
      }, 30000);
    };
    const lastSeen = (state.peerOnlineMap && state.peerOnlineMap[ip]) || 0;
    if (Date.now() - lastSeen < 12000) {
      _proceedCall(true);
      return;
    }
    showToast('جاري التحقق من اتصال الحساب...');
    if (state.callPendingCheck) clearTimeout(state.callPendingCheck.timer);
    sendPing(ip);
    const timer = setTimeout(() => {
      if (state.callPendingCheck && state.callPendingCheck.ip === ip) {
        state.callPendingCheck = null;
        showToast('الحساب غير متصل داخل التطبيق حالياً');
      }
    }, 2600);
    state.callPendingCheck = { ip, timer, cb: _proceedCall };
  }

  function showCallOverlay(name, statusText, incoming) {
    $('call-peer-name').textContent = name;
    const peerIp = state.callState ? state.callState.ip : '';
    renderAvatar($('call-peer-avatar'), name, getPeerAvatar(peerIp));
    $('call-status-text').textContent = statusText;
    $('call-timer').classList.add('hidden');
    $('call-actions-active').classList.toggle('hidden', incoming);
    $('call-actions-incoming').classList.toggle('hidden', !incoming);
    $('call-mute-btn').classList.remove('muted');
    $('call-mute-btn').innerHTML = ICONS.mic;
    $('call-speaker-btn').classList.toggle('active-toggle', !!state.callSpeaker);
    const accBtn = $('call-accept-btn');
    if (accBtn) accBtn.style.transform = '';
    $('call-overlay').classList.remove('hidden');
  }

  function acceptCall() {
    const call = state.callState;
    if (!call || call.connected || call.accepting || call.direction !== 'in') return;
    call.accepting = true;
    const go = () => {
      if (state.callState !== call) return;
      $('call-actions-incoming').classList.add('hidden');
      $('call-actions-active').classList.remove('hidden');
      startCall(false);
      callNative('sendCallSignal', { toIp: call.ip, callId: call.id, signal: 'accept' });
    };
    stopRingTone();
    ensurePermissionThen('mic', () => { if (call.isVideo) ensurePermissionThen('camera', go); else go(); });
    // لو رُفض الإذن يمكن الضغط على زر الرد مرة أخرى
    setTimeout(() => { call.accepting = false; }, 1500);
  }

  function startCall(isCaller) {
    const call = state.callState;
    if (!call || call.connected) return;
    stopRingTone();
    clearTimeout(state.callTimeout);
    call.connected = true;
    call.startMs = Date.now();
    $('call-status-text').textContent = 'متصل';
    $('call-timer').classList.remove('hidden');
    clearInterval(state.callTimerInt);
    state.callTimerInt = setInterval(() => {
      if (state.callState) $('call-timer').textContent = formatDuration((Date.now() - call.startMs) / 1000);
    }, 500);
    state.callSpeaker = !!call.isVideo;
    $('call-speaker-btn').classList.toggle('active-toggle', state.callSpeaker);
    callNative('callConnected', { toIp: call.ip, callId: call.id, name: call.name, speaker: state.callSpeaker });

    mediaReady = setupMedia(call);
    mediaReady.then(async (p) => {
      if (!isCaller || pc !== p) return;
      await p.setLocalDescription(await p.createOffer());
      await gathered(p); rtcSend(p.localDescription);
    }).catch(() => {
      if (state.callState !== call) return;
      showToast('تعذّر فتح الميكروفون أو الكاميرا');
      endVoiceCall(true);
    });
  }

  const _loggedCallIds = new Set();
  let _lastCallLogKey = '', _lastCallLogTs = 0;
  function _appendCallBubble(ip, name, isMe, missed, durationText, callId, isVideo) {
    if (!ip) return;
    if (callId && _loggedCallIds.has(callId)) return;
    const _key = `${ip}|${isVideo ? 1 : 0}|${missed ? 1 : 0}`;
    const _now = Date.now();
    if (_key === _lastCallLogKey && (_now - _lastCallLogTs) < 3500) return;
    if (callId) _loggedCallIds.add(callId);
    _lastCallLogKey = _key;
    _lastCallLogTs = _now;
    const c = upsertContact(ip, name || ip, '');
    const nowIso = new Date().toISOString();
    const txt = CALL_MSG_PREFIX + JSON.stringify({ missed: !!missed, duration: durationText || '', isVideo: !!isVideo });
    const msgId = 'call_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5);
    (state.messages[c.id] = state.messages[c.id] || []).push({
      id: msgId, text: txt, isMe: !!isMe, time: nowIso, status: isMe ? 'sent' : 'delivered', reactions: []
    });
    c.lastMessage = txt;
    c.lastMessageTime = nowIso;
    state.chats = [c, ...state.chats.filter(x => x.id !== c.id)];
    saveStorage();
    if (state.activeChatId === c.id) renderMessages();
    else if (state.activeScreen === 'home') renderHome();
  }

  function endVoiceCall(sendSignal) {
    const _cs = state.callState ? Object.assign({}, state.callState) : null;
    const _isVidCall = !!wantVideo || !!(_cs && _cs.isVideo);
    const _durEl = $('call-timer');
    const _durStr = (_cs && _cs.connected && _durEl && !_durEl.classList.contains('hidden')) ? _durEl.textContent : '';
    stopVideo(); wantVideo = false;
    stopRingTone();
    clearTimeout(state.callTimeout);
    if (sendSignal && _cs) {
      callNative('sendCallSignal', { toIp: _cs.ip, callId: _cs.id, signal: 'end' });
    }
    if (_cs && _cs.ip) {
      _appendCallBubble(_cs.ip, _cs.name, _cs.direction === 'out', !_cs.connected, _durStr, _cs.id, _isVidCall);
    }
    clearInterval(state.callTimerInt);
    state.callState = null;
    callNative('callEnded');
    state.callSpeaker = false;
    $('call-overlay').classList.add('hidden');
    if (state.stories && state.stories.some(s => s.isMe)) { setTimeout(() => { state.chats.slice(0, 8).forEach((c, i) => setTimeout(() => broadcastMyStoriesTo(c.ip), i * 250)); }, 2500); }
  }

  function openSheet(items) {
    const content = $('sheet-content');
    content.innerHTML = '<div class="sheet-handle"></div>';
    items.forEach(a => {
      const btn = document.createElement('button');
      btn.className = 'sheet-action' + (a.danger ? ' danger' : '') + (a.active ? ' active-opt' : '');
      btn.innerHTML = `<span class="sheet-ico">${a.icon && ICONS[a.icon] ? ICONS[a.icon] : ''}</span><span>${escapeHtml(a.label)}</span>${a.active ? `<span class="sheet-check">${ICONS.check}</span>` : ''}`;
      btn.onclick = a.action; content.appendChild(btn);
    });
    $('sheet-backdrop').classList.remove('hidden');
  }
  function closeSheet() { $('sheet-backdrop').classList.add('hidden'); }
  function escapeHtml(s) { return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }


  // ===== WHATSAPP-STYLE SOUND EFFECTS (OFFLINE WEB AUDIO) =====
  function getSfxCtx() {
    if (!state.sfxCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) state.sfxCtx = new AC();
    }
    if (state.sfxCtx && state.sfxCtx.state === 'suspended') {
      state.sfxCtx.resume().catch(() => {});
    }
    return state.sfxCtx;
  }

  const _sfxCache = {};
  function playSound(kind) {
    try {
      const map = window.WHAMO_SFX || {};
      const src = map[kind];
      if (src) {
        let base = _sfxCache[kind];
        if (!base) { base = new Audio(src); base.preload = 'auto'; _sfxCache[kind] = base; }
        const a = base.cloneNode();
        a.volume = kind === 'receive' ? 0.85 : (kind === 'send' ? 0.72 : 0.78);
        a.play().catch(() => {});
        return;
      }
    } catch (_) {}
    // Fallback if SFX data unavailable
    try {
      const ctx = getSfxCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(kind === 'receive' ? 780 : 540, now);
      osc.frequency.exponentialRampToValueAtTime(kind === 'receive' ? 980 : 880, now + 0.08);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.06, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.13);
    } catch (_) {}
  }

  // رنة المكالمة الواردة تشغلها أندرويد بنغمة الهاتف؛ هنا نغمة الانتظار فقط
  function startRingTone() {
    stopRingTone();
    const src = (window.WHAMO_SFX || {}).ring_out;
    if (!src) return;
    const a = new Audio(src);
    a.volume = 0.65; a.loop = true;
    a.play().catch(() => {});
    state.ringAudioEl = a;
  }

  function stopRingTone() {
    if (state.ringAudioEl) { try { state.ringAudioEl.pause(); } catch (_) {} state.ringAudioEl = null; }
  }

  // ===== BRIDGE EVENTS =====
  window.onNativeCallAction = function(action, callId) {
    const call = state.callState;
    if (!call || (callId && call.id !== callId)) return;
    if (action === 'answer') acceptCall();
    else if (action === 'decline') endVoiceCall(false);
    else if (action === 'end') endVoiceCall(true);
  };

  window.WHamoBridge = {
    handleBack() {
      if (!$('call-overlay').classList.contains('hidden')) return true;
      if ($('avatar-crop-modal') && !$('avatar-crop-modal').classList.contains('hidden')) { closeAvatarCropper(); return true; }
      if ($('video-trim-modal') && !$('video-trim-modal').classList.contains('hidden')) { closeVideoTrimmer(); return true; }
      if ($('video-viewer') && !$('video-viewer').classList.contains('hidden')) { closeVideoViewer(); return true; }
      if ($('profile-pic-viewer') && !$('profile-pic-viewer').classList.contains('hidden')) { $('profile-pic-viewer').classList.add('hidden'); return true; }
      if ($('album-viewer') && !$('album-viewer').classList.contains('hidden')) { $('album-viewer').classList.add('hidden'); return true; }
      if ($('avatar-popup-modal') && !$('avatar-popup-modal').classList.contains('hidden')) { $('avatar-popup-modal').classList.add('hidden'); return true; }
      if ($('video-loading-modal') && !$('video-loading-modal').classList.contains('hidden')) { hideVideoLoading(); state.storyPickingVideo = false; return true; }
      if ($('edit-name-modal') && !$('edit-name-modal').classList.contains('hidden')) { $('edit-name-modal').classList.add('hidden'); return true; }
      if ($('edit-username-modal') && !$('edit-username-modal').classList.contains('hidden')) { $('edit-username-modal').classList.add('hidden'); return true; }
      if ($('dev-info-modal') && !$('dev-info-modal').classList.contains('hidden')) { $('dev-info-modal').classList.add('hidden'); return true; }
      if (!$('image-viewer').classList.contains('hidden')) { $('image-viewer').classList.add('hidden'); return true; }
      if (!$('story-viewer').classList.contains('hidden')) { closeStoryViewer(); return true; }
      if (!$('story-composer').classList.contains('hidden')) { closeStoryComposer(); return true; }
      if (!$('emoji-sheet-backdrop').classList.contains('hidden')) { $('emoji-sheet-backdrop').classList.add('hidden'); return true; }
      if (!$('sheet-backdrop').classList.contains('hidden')) { closeSheet(); return true; }
      if (state.activeScreen !== 'home' && state.activeScreen !== 'login') { showScreen('home'); return true; }
      if (state.activeScreen === 'home') {
        if (state.activeTab && state.activeTab !== 'chats') {
          const chatsBtn = document.querySelector('.bnav-item[data-tab="chats"]');
          if (chatsBtn) { chatsBtn.click(); return true; }
        }
        const now = Date.now();
        if (now - _lastBackPressAt < 2200) {
          return false; // Exit app on second press
        }
        _lastBackPressAt = now;
        showToast('اضغط مرة أخرى للخروج');
        return true;
      }
      return false;
    },
    onEvent(packet) {
      if (!packet || !packet.event) return;
      const ev = packet.event, d = packet.data || {};
      // نؤكد للطبقة الأصلية أن العنصر حُفظ فتحذفه من صندوق الوارد
      if (d.deviceId && d.fromIp && ev !== 'call_audio') bindDevice(d.fromIp, d.deviceId);
      if (d.inboxKey) setTimeout(() => { saveStorageNow(); callNative('inboxDone', { key: d.inboxKey }); }, 0);

      if (ev === 'init_data') {
        state.isLoggedIn = !!d.isLoggedIn;
        state.name = d.name || '';
        state.username = d.username || '';
        state.avatar = d.avatar || '';
        state.localIp = d.localIp || null;
        state.hasRealIp = !!d.hasRealIp;
        state.peers = d.peers || [];
        try { state.chats = JSON.parse(d.chatsJson || '[]'); } catch (_) {}
        try { state.messages = JSON.parse(d.messagesJson || '{}'); } catch (_) {}
        try { state.calls = JSON.parse(d.callsJson || '[]'); } catch (_) {}
        if (pruneExpiredChatMedia()) saveStorageNow();
        loadStoriesLocal();
        state.canSave = !!d.canSave;
        if (state.isLoggedIn) ensureSelf();
        applyTheme(d.theme || 'light');
        renderStatusDot();
        setTimeout(() => { showScreen(state.isLoggedIn && state.name ? 'home' : 'login'); flushPendingQueue(); }, 650);
      }

      if (ev === 'file_saved') showToast(d.ok ? 'تم التنزيل في Download/W_Hamo' : 'فشل التنزيل');

      if (ev === 'permission_result') {
        if (d.granted && state.pendingPermissionCallback) {
          const fn = state.pendingPermissionCallback;
          state.pendingPermissionCallback = null;
          fn();
        } else if (d.kind === 'all') {
          showToast(d.granted ? 'تم تفعيل الأذونات بنجاح' : 'تم رفض بعض الأذونات');
        } else if (!d.granted) {
          state.pendingPermissionCallback = null;
          showToast('يرجى السماح بالإذن للمتابعة');
        }
      }

      if (ev === 'video_picked') {
        hideVideoLoading();
        const compOpen = $('story-composer') && !$('story-composer').classList.contains('hidden');
        const forStory = !!state.storyPickingVideo || d.target === 'story' || compOpen;
        state.storyPickingVideo = false;
        if (d.cancelled) return;
        if (d.error) { showToast(d.error); return; }
        const vSrc = d.dataUrl || d.uri || d.path || '';
        if (forStory) {
          if (!vSrc) {
            showToast('تعذر قراءة الفيديو، قد يكون حجمه أكبر من المسموح');
            return;
          }
          showStoryMediaPreview('video', vSrc);
          return;
        }
        if (vSrc && state.activeChatId) {
          handlePickedChatVideo(vSrc, d.name || 'video.mp4', d.size || '');
        }
        return;
      }

      if (ev === 'file_picked') {
        if (d.cancelled) return;
        if (d.error) { showToast(d.error); return; }
        if (!d.dataUrl) { showToast('تعذّر قراءة الملف'); return; }
        if (isDataUrlOver7MB(d.dataUrl)) {
          showToast('الملف أكبر من 7 ميجا');
          return;
        }
        if (state.activeChatId) {
          sendPayloadMessage(FILE_PREFIX + JSON.stringify({ name: d.name || 'file', size: d.size || '', dataUrl: d.dataUrl }));
        }
        return;
      }

      if (ev === 'image_picked') {
        if (d.cancelled || !d.dataUrl) return;
        if (d.target === 'avatar') {
          openAvatarCropper(d.dataUrl);
        } else if (d.target === 'chat') {
          sendPayloadMessage(IMG_PREFIX + JSON.stringify({ dataUrl: d.dataUrl }));
        } else if (d.target === 'story') {
          showStoryMediaPreview('image', d.dataUrl);
        }
      }

      if (ev === 'ip_updated' || ev === 'refresh_done') {
        state.localIp = d.localIp || null;
        state.hasRealIp = !!d.hasRealIp;
        if (d.username) state.username = d.username;
        renderStatusDot();
        if (ev === 'refresh_done') showToast(state.localIp ? `IP: ${state.localIp}` : 'لا يوجد اتصال Wi-Fi');
        flushPendingQueue();
      }

      if (ev === 'profile_saved') {
        state.isLoggedIn = true; state.name = d.name || state.name; state.username = d.username || state.username;
        state.avatar = d.avatar || state.avatar; state.localIp = d.localIp; state.hasRealIp = !!d.hasRealIp;
        if (state.activeScreen === 'login') showScreen('home');
        renderSettings();
      }

      if (ev === 'peers_updated' || ev === 'peer_hello') {
        try { if (d && d.ip) setTimeout(() => broadcastMyStoriesTo(d.ip), 400); } catch (_) {}
        if (d.peers) state.peers = d.peers;
        if (d.fromIp) { broadcastMyStoriesTo(d.fromIp); sendMyAvatarTo(d.fromIp); }
        flushPendingQueue();
      }

      if (ev === 'scan_done') {
        state.peers = d.peers || [];
        if (state.pendingSearchQuery) {
          const q = state.pendingSearchQuery; state.pendingSearchQuery = null;
          const match = state.peers.find(p => (p.username || '').toLowerCase() === q || (p.name || '').toLowerCase() === q);
          if (match) showFoundAccount(match);
          else {
            $('search-loading').classList.add('hidden');
            $('search-result-wrap').innerHTML = '<div class="muted center sm">لم يتم العثور على هذا الحساب الآن</div>';
          }
        }
        flushPendingQueue();
      }

      if (ev === 'connect_result') {
        $('search-loading').classList.add('hidden');
        if (d.success && d.peer) showFoundAccount({ ip: d.ip, name: d.peer.name, username: d.peer.username });
        else $('search-result-wrap').innerHTML = '<div class="muted center sm">الحساب غير متاح حالياً — تأكد أن التطبيق مفتوح</div>';
      }

      if (ev === 'send_result') {
        const list = state.messages[d.toIp] || [];
        const m = list.find(x => x.id === d.id);
        if (m && (m.status === 'sending' || m.status === 'pending')) {
          const newStatus = d.success ? 'sent' : 'pending';
          if (m.status !== newStatus) {
            m.status = newStatus;
            saveStorage();
            if (state.activeChatId === d.toIp && !updateMessageTickDom(m.id, newStatus)) {
              renderMessages({ preserveScroll: true });
            }
          }
        }
      }

      if (ev === 'incoming_message') {
        const fromIp = d.fromIp; if (!fromIp) return;
        const txt = d.text || '';

        if (txt === PONG_SAFE_TEXT || txt.startsWith(PONG_PREFIX)) {
          state.peerOnlineMap[fromIp] = Date.now();
          if (state.callPendingCheck && state.callPendingCheck.ip === fromIp) {
            const cb = state.callPendingCheck.cb;
            clearTimeout(state.callPendingCheck.timer);
            state.callPendingCheck = null;
            cb(true);
          }
          return;
        }
        if (txt.startsWith(PING_PREFIX)) {
          state.peerOnlineMap[fromIp] = Date.now();
          return;
        }
        if (txt.startsWith(EDIT_PREFIX)) {
          try {
            const ed = JSON.parse(txt.slice(EDIT_PREFIX.length));
            const m = (state.messages[fromIp] || []).find(x => x.id === ed.messageId);
            if (m && ed.newText) {
              m.text = ed.newText;
              m.edited = true;
              saveStorage();
              if (state.activeChatId === fromIp) renderMessages({ preserveScroll: true });
            }
          } catch (_) {}
          return;
        }
        if (txt.startsWith(STORY_VIEW_PREFIX)) {
          try {
            const v = JSON.parse(txt.slice(STORY_VIEW_PREFIX.length));
            const st = state.stories.find(x => x.id === v.storyId && x.isMe);
            if (st) {
              st.viewers = Array.isArray(st.viewers) ? st.viewers : [];
              const ex = st.viewers.find(w => w.ip === fromIp);
              if (ex) {
                ex.name = v.viewerName || ex.name;
                ex.time = v.time || ex.time;
              } else {
                st.viewers.push({ ip: fromIp, name: v.viewerName || d.senderName || fromIp, username: v.viewerUsername || '', time: v.time || new Date().toISOString(), liked: false });
              }
              saveStorage();
              if (!$('story-viewer').classList.contains('hidden')) {
                const cur = state.viewerItems[state.viewerIdx];
                if (cur && cur.id === st.id) {
                  const vc = st.viewers.length;
                  $('story-viewers-count').textContent = vc === 1 ? 'مشاهدة واحدة' : `${vc} مشاهدات`;
                }
              }
            }
          } catch (_) {}
          return;
        }
        if (txt.startsWith(STORY_REACT_PREFIX)) {
          try {
            const r = JSON.parse(txt.slice(STORY_REACT_PREFIX.length));
            const st = state.stories.find(x => x.id === r.storyId && x.isMe);
            if (st) {
              st.viewers = Array.isArray(st.viewers) ? st.viewers : [];
              let ex = st.viewers.find(w => w.ip === fromIp);
              if (!ex) {
                ex = { ip: fromIp, name: r.viewerName || d.senderName || fromIp, username: r.viewerUsername || '', time: r.time || new Date().toISOString(), liked: !!r.liked };
                st.viewers.push(ex);
              } else {
                ex.liked = !!r.liked;
                ex.name = r.viewerName || ex.name;
              }
              saveStorage();
              if (r.liked) showToast(`أُعجب ${ex.name} بحالتك`);
            }
          } catch (_) {}
          return;
        }
        if (txt.startsWith(STORY_DEL_PREFIX)) {
          try {
            const dl = JSON.parse(txt.slice(STORY_DEL_PREFIX.length));
            if (dl && dl.id) {
              addDeletedStoryId(dl.id);
              idbDeleteStoryMedia(dl.id);
              const before = state.stories.length;
              state.stories = state.stories.filter(x => x.id !== dl.id);
              if (state.stories.length !== before) {
                saveStorage();
                renderStories();
              }
            }
          } catch (_) {}
          callNative('sendAck', { toIp: fromIp, messageId: d.id });
          return;
        }
        if (txt.startsWith(STORY_PREFIX)) {
          try {
            const st = JSON.parse(txt.slice(STORY_PREFIX.length));
            if (st && st.id && getDeletedStoryIds().includes(st.id)) {
              callNative('sendAck', { toIp: fromIp, messageId: d.id });
              return;
            }
            st.isMe = false; st.ownerIp = fromIp;
            if (!st.receivedAt) st.receivedAt = Date.now();
            const existingSt = state.stories.find(x => x.id === st.id);
            if (!existingSt) {
              if (st.video || st.img) { st.hasVideo = !!st.video; st.hasImg = !!st.img; idbSaveStoryMedia(st.id, st.video, st.img); }
              state.stories.push(st);
              saveStorage();
              renderStories();
            }
          } catch (_) {}
          callNative('sendAck', { toIp: fromIp, messageId: d.id });
          return;
        }
        if (txt.startsWith(ACTIVITY_PREFIX) || txt.startsWith(ACTIVITY_PREFIX_LEGACY)) {
          try {
            const pLen = txt.startsWith(ACTIVITY_PREFIX) ? ACTIVITY_PREFIX.length : ACTIVITY_PREFIX_LEGACY.length;
            const act = JSON.parse(txt.slice(pLen));
            if (act && act.kind) showPeerActivity(fromIp, act.kind);
          } catch (_) {}
          return;
        }
        if (txt.startsWith(AVATAR_PREFIX)) {
          try {
            const av = JSON.parse(txt.slice(AVATAR_PREFIX.length));
            if (av) {
              const existing = state.chats.find(x => x.id === fromIp || x.ip === fromIp);
              let changed = false;
              if (av.name && existing && existing.name !== av.name) { existing.name = av.name; changed = true; }
              if (av.username && existing && existing.username !== av.username) { existing.username = av.username; changed = true; }
              if (av.dataUrl) {
                state.peerAvatars[fromIp] = av.dataUrl;
                savePeerAvatars();
                if (existing) { existing.avatar = av.dataUrl; changed = true; }
                if (state.activeScreen === 'search') { const fc = document.querySelector('#search-result-wrap .avatar-circle'); if (fc) { fc.style.backgroundImage = 'url(' + av.dataUrl + ')'; fc.textContent = ''; } }
                if (state.activeChatId === fromIp) {
                  $('chat-avatar-wrap').style.backgroundImage = 'url(' + av.dataUrl + ')';
                  if ($('chat-avatar-text')) $('chat-avatar-text').textContent = '';
                }
                if (state.callState && state.callState.ip === fromIp) {
                  renderAvatar($('call-peer-avatar'), state.callState.name, av.dataUrl);
                }
              }
              if (changed) saveStorage();
              if (state.activeChatId === fromIp && existing) {
                if ($('chat-name')) $('chat-name').textContent = existing.name || fromIp;
                if ($('chat-sub') && !$('chat-sub').classList.contains('typing')) $('chat-sub').textContent = existing.username ? `@${existing.username} • ${fromIp}` : fromIp;
              }
              if (state.activeScreen === 'home') { renderHome(); renderStories(); }
            }
          } catch (_) {}
          return;
        }
        if (txt.startsWith(REACT_PREFIX)) {
          try {
            const r = JSON.parse(txt.slice(REACT_PREFIX.length));
            const m = (state.messages[fromIp] || []).find(x => x.id === r.messageId);
            if (m) { m.reactions = [r.emoji]; saveStorage(); if (state.activeChatId === fromIp) renderMessages({ preserveScroll: true }); }
          } catch (_) {}
          return;
        }

        if (txt.startsWith(DEL_PREFIX)) {
          try { applyRemoteDelete(fromIp, txt.slice(DEL_PREFIX.length)); } catch (_) {}
          return;
        }
        const unwrapped = unwrapReplyPayload(txt);
        const bodyTxt = unwrapped.body;
        const replyMeta = unwrapped.replyTo ? Object.assign({}, unwrapped.replyTo, { isMe: !unwrapped.replyTo.isMe, senderName: unwrapped.replyTo.isMe ? (d.senderName || 'مستخدم') : 'أنت' }) : null;
        const c = upsertContact(fromIp, d.senderName, d.senderUsername);
        state.messages[c.id] = state.messages[c.id] || [];
        const _isNewIncoming = !state.messages[c.id].some(m => m.id === d.id);
        if (_isNewIncoming) {
          const _localNow = new Date().toISOString();
          let storedBodyTxt = bodyTxt;
          if (typeof bodyTxt === 'string' && bodyTxt.startsWith(VIDEO_PREFIX)) {
            try {
              const vObj = JSON.parse(bodyTxt.slice(VIDEO_PREFIX.length));
              if (vObj && vObj.dataUrl) {
                const vId = vObj.mediaId || ('cv_' + d.id);
                idbSaveChatVideo(vId, vObj.dataUrl);
                const rawForThumb = vObj.dataUrl;
                const cleanObj = Object.assign({}, vObj, { mediaId: vId });
                delete cleanObj.dataUrl;
                storedBodyTxt = VIDEO_PREFIX + JSON.stringify(cleanObj);
                if (!cleanObj.thumb) {
                  captureVideoThumb(rawForThumb, cleanObj.trimStart || 0.2, (th) => {
                    if (!th) return;
                    const targetMsg = (state.messages[c.id] || []).find(m => m.id === d.id);
                    if (targetMsg) {
                      cleanObj.thumb = th;
                      targetMsg.text = VIDEO_PREFIX + JSON.stringify(cleanObj);
                      saveStorage();
                      if (state.activeChatId === c.id) renderMessages();
                    }
                  });
                }
              }
            } catch (_) {}
          }
          state.messages[c.id].push({ id: d.id, text: storedBodyTxt, isMe: false, time: _localNow, status: 'delivered', reactions: [], replyTo: replyMeta });
          c.lastMessage = storedBodyTxt; c.lastMessageTime = _localNow;
          if (state.activeChatId !== c.id) c.unreadCount = (c.unreadCount || 0) + 1;
          state.chats = [c, ...state.chats.filter(x => x.id !== c.id)];
          saveStorage();
          playSound('receive');
        }
        if (_isNewIncoming) {
          if (state.activeChatId === c.id) { if (document.visibilityState === 'visible') callNative('sendSeen', { toIp: fromIp, messageIds: [d.id] }); renderMessages(); }
          else if (state.activeScreen === 'home') { renderHome(); renderStories(); }
        }
      }

      if (ev === 'message_status') {
        const list = state.messages[d.fromIp] || [];
        if (d.type === 'ack') {
          const m = list.find(x => x.id === d.messageId);
          if (window._mediaSendProg && window._mediaSendProg[d.messageId]) {
            _finishMediaProgress(d.messageId);
          }
          if (m && m.status !== 'seen' && m.status !== 'delivered') {
            m.status = 'delivered';
            saveStorage();
            if (state.activeChatId === d.fromIp && !updateMessageTickDom(m.id, 'delivered')) {
              renderMessages({ preserveScroll: true });
            }
          }
        } else if (d.type === 'seen' && Array.isArray(d.messageIds)) {
          let anyChanged = false;
          d.messageIds.forEach(id => {
            const m = list.find(x => x.id === id);
            if (m && m.status !== 'seen') {
              m.status = 'seen';
              anyChanged = true;
              if (state.activeChatId === d.fromIp) updateMessageTickDom(id, 'seen');
            }
          });
          if (anyChanged) saveStorage();
        }
      }

      if (ev === 'peer_typing') {
        const chat = state.chats.find(c => c.id === state.activeChatId);
        if (chat && chat.ip === d.fromIp) {
          const sub = $('chat-sub');
          if (d.isTyping) {
            sub.textContent = 'يكتب الآن...'; sub.classList.add('typing');
            clearTimeout(state.peerTypingTimer);
            state.peerTypingTimer = setTimeout(() => { sub.textContent = `@${chat.username} • ${chat.ip}`; sub.classList.remove('typing'); }, 3500);
          } else { sub.textContent = `@${chat.username} • ${chat.ip}`; sub.classList.remove('typing'); }
        }
      }

      if (ev === 'screen_share_started') {
        if (d && d.ok) {
          _nativeScreenSharing = true;
          _setShareBtnUi(true);
          showToast('تم بدء مشاركة الشاشة');
        } else {
          _nativeScreenSharing = false;
          _setShareBtnUi(false);
          showToast('تم إلغاء مشاركة الشاشة');
        }
        return;
      }

      if (ev === 'screen_stopped') {
        _nativeScreenSharing = false;
        _setShareBtnUi(false);
        return;
      }

      if (ev === 'screen_frame' && d && d.frame) {
        if (state.callState) {
          const img = _ensureRemoteScreenEl();
          img.src = d.frame;
        }
        return;
      }

      if (ev === 'screen_stop') {
        _hideRemoteScreen();
        return;
      }

      if (ev === 'call_action' && d && d.action) {
        if (window.onNativeCallAction) window.onNativeCallAction(d.action, d.callId || '', d.fromIp || '');
        return;
      }

      if (ev === 'call_signal') {
        const current = state.callState;
        if (d.signal === 'offer') {
          if (current) {
            if (current.id !== d.callId) callNative('sendCallSignal', { toIp: d.fromIp, callId: d.callId, signal: 'end' });
            return;
          }
          const isVideo = !!d.video;
          wantVideo = isVideo;
          state.callSpeaker = false;
          state.callState = { id: d.callId, ip: d.fromIp, name: d.callerName || d.fromIp, direction: 'in', muted: false, connected: false, isVideo };
          state.calls.unshift({ id: d.callId, ip: d.fromIp, name: d.callerName || d.fromIp, direction: 'in', time: new Date().toISOString() });
          saveStorage();
          showCallOverlay(state.callState.name, isVideo ? 'مكالمة فيديو واردة' : 'مكالمة صوتية واردة', true);
        } else if (current && current.id === d.callId) {
          if (d.signal === 'accept' && current.direction === 'out') startCall(true);
          else if (d.signal === 'end') { endVoiceCall(false); showToast('انتهت المكالمة'); }
        }
        return;
      }

      if (ev === 'rtc') {
        if (state.callState && d.callId === state.callState.id && d.sdp) onRtc(d.sdp);
      }
    }
  };


  function openPeerProfile() {
    const chat = state.chats.find(c => c.id === state.activeChatId);
    if (!chat) return;
    const av = getPeerAvatar(chat.ip, chat);
    const avEl = $('peer-prof-avatar');
    renderAvatar(avEl, chat.name, av);
    avEl.onclick = () => {
      if (av) { openImageViewerFull(av, chat.name ? ('صورة ' + chat.name) : 'صورة الملف الشخصي', '', false); }
    };
    $('peer-prof-name').textContent = chat.name || '';
    $('peer-prof-user').textContent = chat.username ? '@' + chat.username : '';
    $('peer-prof-ip').textContent = chat.ip || '';
    const grid = $('peer-prof-media-grid');
    grid.innerHTML = '';
    const imgs = (state.messages[chat.id] || []).filter(m => (m.text || '').startsWith(IMG_PREFIX));
    $('peer-prof-media-empty').classList.toggle('hidden', imgs.length > 0);
    imgs.forEach(m => {
      try {
        const obj = JSON.parse(m.text.slice(IMG_PREFIX.length));
        if (obj && obj.dataUrl) {
          const im = document.createElement('img');
          im.className = 'media-thumb';
          im.src = obj.dataUrl;
          im.onclick = () => { $('img-viewer-el').src = obj.dataUrl; $('image-viewer').classList.remove('hidden'); };
          grid.appendChild(im);
        }
      } catch (_) {}
    });
    showScreen('peer-profile');
  }

  function bindUI() {
    hydrateIcons();
    setInterval(() => { if (document.visibilityState !== 'visible') return; flushPendingQueue(); if (state.activeChatId && state.activeChatId !== 'self') { const last = state.peerOnlineMap[state.activeChatId] || 0; if (Date.now() - last > 12000) sendPing(state.activeChatId); } }, 15000);

    $('login-perms-btn').onclick = () => callNative('requestPermissions', { kind: 'all' });
    $('login-avatar-btn').onclick = () => callNative('pickImage', { source: 'gallery', target: 'avatar' });
    $('settings-avatar-btn').onclick = () => callNative('pickImage', { source: 'gallery', target: 'avatar' });

    const sanitizeUsername = (val) => String(val || '').toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 24);
    const loginUserInp = $('login-username-input');
    if (loginUserInp) {
      loginUserInp.addEventListener('input', () => {
        const raw = loginUserInp.value;
        const clean = sanitizeUsername(raw);
        if (raw !== clean) {
          const hadInvalid = /[^a-zA-Z0-9_]/.test(raw);
          loginUserInp.value = clean;
          if (hadInvalid) {
            $('login-error').textContent = 'يُسمح فقط بالحروف الإنجليزية الصغيرة والأرقام والشرطة السفلية (_)';
            $('login-error').classList.remove('hidden');
          } else {
            $('login-error').classList.add('hidden');
          }
        } else {
          $('login-error').classList.add('hidden');
        }
      });
    }
    $('login-submit-btn').onclick = () => {
      const name = $('login-name-input').value.trim();
      const username = sanitizeUsername($('login-username-input').value.trim().replace(/^@/, ''));
      $('login-username-input').value = username;
      if (name.length < 2) { $('login-error').textContent = 'أدخل اسماً صحيحاً'; $('login-error').classList.remove('hidden'); return; }
      if (!/^[a-z0-9_]{2,24}$/.test(username)) { $('login-error').textContent = 'اسم المستخدم يجب أن يكون بحروف إنجليزية صغيرة أو أرقام أو (_) فقط'; $('login-error').classList.remove('hidden'); return; }
      $('login-error').classList.add('hidden');
      callNative('saveProfile', { name, username, avatar: state.avatar });
      ensureSelf();
    };

    // Bottom Nav
    document.querySelectorAll('.bnav-item').forEach(btn => {
      btn.onclick = () => {
        document.querySelectorAll('.bnav-item').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        state.activeTab = btn.dataset.tab;
        $('tab-' + state.activeTab).classList.add('active');
        $('home-fab').innerHTML = state.activeTab === 'status' ? ICONS.edit : ICONS.newchat;
        $('home-fab').classList.toggle('hidden', state.activeTab === 'settings');
        if (state.activeTab === 'status') renderStories();
        if (state.activeTab === 'calls') renderCalls();
        if (state.activeTab === 'settings') renderSettings();
      };
    });

    document.querySelectorAll('.back-btn').forEach(btn => btn.onclick = () => showScreen(btn.dataset.back || 'home'));

    $('top-search-btn').onclick = () => showScreen('search');
    $('chats-search-pill').onclick = () => showScreen('search');
    $('top-camera-btn').onclick = () => callNative('pickImage', { source: 'camera', target: 'story' });
    $('home-fab').onclick = () => { if (state.activeTab === 'status') $('story-composer').classList.remove('hidden'); else showScreen('search'); };

    // Search
    $('search-go-btn').onclick = runExactSearch;
    $('search-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') runExactSearch(); });

    // Settings
    // Custom Edit Name Modal (zero native prompt)
    const openEditName = () => {
      const m = $('edit-name-modal');
      const inp = $('edit-name-input');
      const err = $('edit-name-err');
      if (!m || !inp) return;
      err.classList.add('hidden');
      inp.value = state.name || '';
      m.classList.remove('hidden');
      setTimeout(() => { try { inp.focus(); inp.select(); } catch (_) {} }, 80);
    };
    const saveEditName = () => {
      const inp = $('edit-name-input');
      const err = $('edit-name-err');
      const next = (inp.value || '').trim();
      if (next.length < 2) {
        err.textContent = 'الاسم يجب أن يكون حرفين على الأقل';
        err.classList.remove('hidden');
        return;
      }
      state.name = next;
      ensureSelf();
      renderSettings();
      renderHome();
      callNative('saveProfile', { name: state.name, username: state.username, avatar: state.avatar });
      broadcastProfileUpdate();
      $('edit-name-modal').classList.add('hidden');
      showToast('تم تحديث الاسم');
    };
    $('settings-edit-name').onclick = openEditName;
    if ($('edit-name-cancel')) $('edit-name-cancel').onclick = () => $('edit-name-modal').classList.add('hidden');
    if ($('edit-name-save')) $('edit-name-save').onclick = saveEditName;
    if ($('edit-name-input')) $('edit-name-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') saveEditName(); });
    if ($('edit-name-modal')) $('edit-name-modal').onclick = (e) => { if (e.target === $('edit-name-modal')) $('edit-name-modal').classList.add('hidden'); };

    // Custom Edit Username Modal (zero native prompt; keeps all chats intact)
    const openEditUsername = () => {
      const m = $('edit-username-modal');
      const inp = $('edit-username-input');
      const err = $('edit-username-err');
      if (!m || !inp) return;
      err.classList.add('hidden');
      inp.value = state.username || '';
      m.classList.remove('hidden');
      setTimeout(() => { try { inp.focus(); inp.select(); } catch (_) {} }, 80);
    };
    const saveEditUsername = () => {
      const inp = $('edit-username-input');
      const err = $('edit-username-err');
      const clean = sanitizeUsername((inp.value || '').trim().replace(/^@/, ''));
      if (clean.length < 2) {
        err.textContent = 'يُسمح بحرفين على الأقل (إنجليزي صغير وأرقام و _ فقط)';
        err.classList.remove('hidden');
        return;
      }
      state.username = clean;
      ensureSelf();
      renderSettings();
      renderHome();
      callNative('saveProfile', { name: state.name, username: state.username, avatar: state.avatar });
      broadcastProfileUpdate();
      $('edit-username-modal').classList.add('hidden');
      showToast('تم تحديث اليوزر نيم وتستمر محادثاتك كما هي');
    };
    $('row-edit-username').onclick = openEditUsername;
    if ($('edit-username-input')) {
      $('edit-username-input').addEventListener('input', (e) => {
        const cleaned = sanitizeUsername(e.target.value);
        if (e.target.value !== cleaned) e.target.value = cleaned;
        $('edit-username-err').classList.add('hidden');
      });
      $('edit-username-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') saveEditUsername(); });
    }
    if ($('edit-username-cancel')) $('edit-username-cancel').onclick = () => $('edit-username-modal').classList.add('hidden');
    if ($('edit-username-save')) $('edit-username-save').onclick = saveEditUsername;
    if ($('edit-username-modal')) $('edit-username-modal').onclick = (e) => { if (e.target === $('edit-username-modal')) $('edit-username-modal').classList.add('hidden'); };
    $('settings-refresh-ip').onclick = (e) => { e.stopPropagation(); callNative('refreshIp'); };
    $('settings-copy-ip').onclick = (e) => { e.stopPropagation(); if (state.localIp) { callNative('copyText', { text: state.localIp }); showToast('تم نسخ IP'); } };
    $('row-perms').onclick = () => callNative('requestPermissions', { kind: 'all' });
    $('row-theme').onclick = () => {
      const n = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme(n);
      callNative('updateTheme', { theme: n });
    };
    if ($('row-dev-info')) {
      $('row-dev-info').onclick = () => {
        const m = $('dev-info-modal');
        if (m) m.classList.remove('hidden');
      };
    }
    const closeDevModal = () => {
      const m = $('dev-info-modal');
      if (m) m.classList.add('hidden');
    };
    if ($('dev-modal-done-btn')) $('dev-modal-done-btn').onclick = closeDevModal;
    if ($('dev-info-modal')) {
      $('dev-info-modal').onclick = (e) => {
        if (e.target === $('dev-info-modal')) closeDevModal();
      };
    }

    // Stories (Full WhatsApp-style controls + zero-lag close)
    $('top-camera-btn').onclick = () => callNative('pickImage', { source: 'camera', target: 'story' });
    $('home-fab').onclick = () => { if (state.activeTab === 'status') openStoryComposer(); else showScreen('search'); };
    $('my-status-row').onclick = (e) => {
      if (e.target.closest('#add-status-plus')) { openStoryComposer(); return; }
      const my = state.stories.filter(s => s.isMe);
      if (my.length) openStoryViewer(my); else openStoryComposer();
    };
    $('story-comp-close').onclick = (e) => { e.stopPropagation(); closeStoryComposer(); };
    $('story-bg-btn').onclick = () => { state.storyBgIdx = (state.storyBgIdx + 1) % STORY_GRADIENTS.length; $('story-composer').style.background = STORY_GRADIENTS[state.storyBgIdx]; };
    $('story-img-btn').onclick = () => callNative('pickImage', { source: 'gallery', target: 'story' });
    if ($('story-vid-btn')) $('story-vid-btn').onclick = () => { state.storyPickingVideo = true; showVideoLoading(); callNative('pickVideo', { source: 'gallery', target: 'story' }); };
    if ($('story-media-clear-btn')) $('story-media-clear-btn').onclick = () => resetStoryComposerMedia();
    $('story-publish-btn').onclick = publishStory;
    if ($('story-caption-send-btn')) $('story-caption-send-btn').onclick = publishStory;

    $('story-viewer-close').onclick = (e) => {
      if (e) { e.preventDefault(); e.stopPropagation(); }
      closeStoryViewer();
    };
    $('story-next-zone').onclick = (e) => {
      if (e) { e.preventDefault(); e.stopPropagation(); }
      const now = Date.now();
      if (now - _storyLastTapAt < 180) return;
      _storyLastTapAt = now;
      showStoryAt(state.viewerIdx + 1);
    };
    $('story-prev-zone').onclick = (e) => {
      if (e) { e.preventDefault(); e.stopPropagation(); }
      const now = Date.now();
      if (now - _storyLastTapAt < 180) return;
      _storyLastTapAt = now;
      showStoryAt(state.viewerIdx - 1);
    };
    $('story-viewer-delete').onclick = (e) => {
      e.stopPropagation();
      const cur = state.viewerItems[state.viewerIdx];
      if (cur) {
        addDeletedStoryId(cur.id);
        idbDeleteStoryMedia(cur.id);
        state.stories = state.stories.filter(s => s.id !== cur.id);
        saveStorage();
        const delPayload = STORY_DEL_PREFIX + JSON.stringify({ id: cur.id });
        (state.chats || []).forEach(c => {
          if (c && c.ip && c.ip !== 'self') {
            callNative('sendMessage', { toIp: c.ip, id: 'sd_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5), text: delPayload });
          }
        });
        closeStoryViewer();
        renderStories();
        showToast('تم حذف الحالة');
      }
    };
    if ($('story-viewers-btn')) $('story-viewers-btn').onclick = (e) => {
      e.stopPropagation();
      openStoryViewersSheet(state.viewerItems[state.viewerIdx]);
    };
    if ($('story-heart-btn')) $('story-heart-btn').onclick = (e) => {
      e.stopPropagation();
      const cur = state.viewerItems[state.viewerIdx];
      if (!cur || cur.isMe) return;
      cur.likedByMe = !cur.likedByMe;
      const hb = $('story-heart-btn');
      hb.innerHTML = cur.likedByMe ? ICONS.heartSolid : ICONS.heart;
      hb.classList.toggle('liked', !!cur.likedByMe);
      if (cur.likedByMe) { triggerHeartBurst(); playSound('send'); }
      saveStorage();
      callNative('sendMessage', {
        toIp: cur.ownerIp,
        id: 'sr_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
        text: STORY_REACT_PREFIX + JSON.stringify({
          storyId: cur.id,
          viewerIp: state.localIp || '',
          viewerName: state.name || 'مستخدم',
          viewerUsername: state.username || '',
          liked: !!cur.likedByMe,
          time: new Date().toISOString()
        })
      });
    };
    if ($('story-reply-input')) {
      $('story-reply-input').addEventListener('focus', () => {
        state.viewerPaused = true;
        clearTimeout(state.viewerTimer);
        const v = $('story-viewer-video');
        if (v && !v.paused) try { v.pause(); } catch (_) {}
      });
      $('story-reply-input').addEventListener('blur', () => {
        state.viewerPaused = false;
      });
    }
    const sendStoryReply = () => {
      const cur = state.viewerItems[state.viewerIdx];
      const inp = $('story-reply-input');
      const txt = (inp && inp.value || '').trim();
      if (!cur || cur.isMe || !txt) return;
      inp.value = '';
      const c = upsertContact(cur.ownerIp, cur.ownerName, cur.ownerUsername || '');
      const storyKind = cur.video ? 'video' : (cur.img ? 'image' : 'text');
      const storyPreview = cur.text || cur.caption || (cur.video ? 'فيديو' : (cur.img ? 'صورة' : 'حالة'));
      const replyTo = {
        id: cur.id,
        senderName: cur.ownerName || 'حالة',
        isMe: false,
        kind: storyKind,
        text: `حالة: ${Array.from(storyPreview).slice(0, 60).join('')}`
      };
      const id = 'm_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
      const msg = { id, text: txt, isMe: true, time: new Date().toISOString(), status: 'sending', reactions: [], replyTo };
      (state.messages[c.id] = state.messages[c.id] || []).push(msg);
      c.lastMessage = txt; c.lastMessageTime = msg.time;
      state.chats = [c, ...state.chats.filter(x => x.id !== c.id)];
      saveStorage();
      callNative('sendMessage', { toIp: c.ip, id, text: REPLY_PREFIX + JSON.stringify({ replyTo, body: txt }) });
      playSound('send');
      showToast('تم إرسال الرد في المحادثة');
      closeStoryViewer();
    };
    if ($('story-reply-send-btn')) $('story-reply-send-btn').onclick = (e) => { e.stopPropagation(); sendStoryReply(); };
    if ($('story-reply-input')) $('story-reply-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') sendStoryReply(); });

    // v3.9: Avatar popup, Profile pic viewer, Album viewer, and Multi-image input handlers
    if ($('pp-viewer-back')) $('pp-viewer-back').onclick = () => $('profile-pic-viewer').classList.add('hidden');
    if ($('album-viewer-back')) $('album-viewer-back').onclick = () => $('album-viewer').classList.add('hidden');
    if ($('avatar-popup-modal')) {
      $('avatar-popup-modal').onclick = (e) => {
        if (e.target === $('avatar-popup-modal')) $('avatar-popup-modal').classList.add('hidden');
      };
    }
    if ($('av-popup-img-wrap')) {
      $('av-popup-img-wrap').onclick = () => {
        if (!_popupChatObj) return;
        $('avatar-popup-modal').classList.add('hidden');
        openProfilePicViewer(_popupChatObj.name || '', getPeerAvatar(_popupChatObj.ip, _popupChatObj));
      };
    }
    if ($('av-popup-chat-btn')) {
      $('av-popup-chat-btn').onclick = () => {
        if (!_popupChatObj) return;
        $('avatar-popup-modal').classList.add('hidden');
        openChat(_popupChatObj.id);
      };
    }
    if ($('av-popup-info-btn')) {
      $('av-popup-info-btn').onclick = () => {
        if (!_popupChatObj) return;
        const targetChat = _popupChatObj;
        $('avatar-popup-modal').classList.add('hidden');
        openChat(targetChat.id);
        setTimeout(() => { if ($('chat-peer-header-btn')) $('chat-peer-header-btn').click(); }, 100);
      };
    }
    if ($('multi-img-input')) {
      $('multi-img-input').addEventListener('change', (e) => {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;
        const picked = files.slice(0, 4);
        if (files.length > 4) showToast('الحد الأقصى 4 صور في الألبوم الواحد');
        const totalRaw = picked.reduce((sum, f) => sum + (f.size || 0), 0);
        if (totalRaw > 28 * 1024 * 1024) { showToast('مجموع الصور كبير جداً، اختر صوراً أصغر'); return; }
        sendActivity('image');
        const results = [];
        let done = 0;
        picked.forEach((f, idx) => {
          const r = new FileReader();
          r.onload = () => {
            compressStoryImage(r.result, (comp) => {
              results[idx] = comp;
              done++;
              if (done === picked.length) {
                const imgs = results.filter(Boolean);
                if (!imgs.length) return;
                const payload = ALBUM_PREFIX + JSON.stringify({ images: imgs });
                if (payload.length > 9.6 * 1024 * 1024) {
                  showToast('الملف أكبر من 7 ميجا');
                  return;
                }
                if (imgs.length === 1) {
                  sendPayloadMessage(IMG_PREFIX + JSON.stringify({ dataUrl: imgs[0] }));
                } else {
                  sendPayloadMessage(payload);
                }
              }
            });
          };
          r.readAsDataURL(f);
        });
      });
    }

    // Periodic 24-hour story & chat media cleanup
    setInterval(() => { pruneExpiredStories(); if (pruneExpiredChatMedia()) saveStorageNow(); }, 60000);

    // Chat
    const chatInput = $('chat-input');
    chatInput.addEventListener('input', () => {
      chatInput.style.height = 'auto';
      chatInput.style.height = Math.min(chatInput.scrollHeight, 110) + 'px';
      const has = chatInput.value.trim().length > 0;
      $('send-btn').innerHTML = state.editingMsgId ? ICONS.check : (has ? ICONS.send : ICONS.mic);
      const chat = state.chats.find(c => c.id === state.activeChatId);
      if (chat) {
        callNative('sendTyping', { toIp: chat.ip, isTyping: has });
        sendActivity(has ? 'typing' : 'idle');
        clearTimeout(state.typingTimer);
        if (has) state.typingTimer = setTimeout(() => { callNative('sendTyping', { toIp: chat.ip, isTyping: false }); sendActivity('idle'); }, 2200);
      }
    });
    const cancelInlineEdit = () => {
      state.editingMsgId = null;
      $('editing-bar').classList.add('hidden');
      chatInput.value = '';
      chatInput.style.height = 'auto';
      $('send-btn').innerHTML = ICONS.mic;
    };
    if ($('edit-cancel-btn')) $('edit-cancel-btn').onclick = cancelInlineEdit;
    if ($('reply-cancel-btn')) $('reply-cancel-btn').onclick = cancelReply;

    $('send-btn').onclick = () => {
      if ($('send-btn')._skipNextClick) { $('send-btn')._skipNextClick = false; return; }
      const txt = chatInput.value.trim();
      if (state.editingMsgId) {
        if (!txt) { cancelInlineEdit(); return; }
        const list = state.messages[state.activeChatId] || [];
        const target = list.find(m => m.id === state.editingMsgId);
        if (target && txt !== target.text) {
          target.text = txt;
          target.edited = true;
          saveStorage();
          renderMessages();
          const chat = state.chats.find(c => c.id === state.activeChatId);
          if (chat) callNative('sendMessage', { toIp: chat.ip, id: 'ed_' + Date.now(), text: EDIT_PREFIX + JSON.stringify({ messageId: target.id, newText: txt }) });
        }
        cancelInlineEdit();
        return;
      }
      if (txt) {
        chatInput.value = ''; chatInput.style.height = 'auto'; $('send-btn').innerHTML = ICONS.mic;
        sendPayloadMessage(txt);
      } else {
        ensurePermissionThen('mic', beginVoiceRecording);
      }
    };
    // Emoji / Stickers Bottom Sheet
    let activeEmojiCat = 0;
    function renderEmojiSheet() {
      const tabs = $('emoji-tabs'); const grid = $('emoji-grid');
      tabs.innerHTML = ''; grid.innerHTML = '';
      EMOJI_CATS.forEach((c, idx) => {
        const tb = document.createElement('button');
        tb.className = 'emoji-tab-btn' + (idx === activeEmojiCat ? ' active' : '');
        tb.textContent = c.name;
        tb.onclick = () => { activeEmojiCat = idx; renderEmojiSheet(); };
        tabs.appendChild(tb);
      });
      EMOJI_CATS[activeEmojiCat].items.forEach(em => {
        const eb = document.createElement('button');
        eb.className = 'emoji-cell';
        eb.textContent = em;
        eb.onclick = () => {
          chatInput.value += em;
          chatInput.dispatchEvent(new Event('input'));
        };
        grid.appendChild(eb);
      });
    }
    $('emoji-toggle-btn').onclick = () => {
      renderEmojiSheet();
      $('emoji-sheet-backdrop').classList.remove('hidden');
    };
    $('emoji-sheet-backdrop').onclick = (e) => {
      if (e.target === $('emoji-sheet-backdrop')) $('emoji-sheet-backdrop').classList.add('hidden');
    };
    $('emoji-kb-btn').onclick = () => {
      $('emoji-sheet-backdrop').classList.add('hidden');
      chatInput.focus();
    };
    $('emoji-del-btn').onclick = () => {
      chatInput.value = Array.from(chatInput.value).slice(0, -1).join('');
      chatInput.dispatchEvent(new Event('input'));
    };

    // Camera button opens bottom sheet: Camera / Photos / Videos
    $('camera-btn').onclick = () => {
      openSheet([
        { label: 'التقاط صورة بالكاميرا', icon: 'camera', action: () => { closeSheet(); sendActivity('image'); callNative('pickImage', { source: 'camera', target: 'chat' }); } },
        { label: 'اختيار صورة من المعرض', icon: 'image', action: () => { closeSheet(); sendActivity('image'); callNative('pickImage', { source: 'gallery', target: 'chat' }); } },
        { label: 'اختيار فيديو من المعرض', icon: 'video', action: () => { closeSheet(); sendActivity('video'); callNative('pickVideo', { source: 'gallery' }); } },
        { label: 'تصوير فيديو بالكاميرا', icon: 'camera', action: () => { closeSheet(); sendActivity('video'); callNative('pickVideo', { source: 'camera' }); } },
        { label: 'إلغاء', icon: 'close', action: closeSheet }
      ]);
    };
    $('hidden-video-input').onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => handlePickedChatVideo(r.result, f.name, Math.round(f.size / (1024 * 1024)) + ' MB');
      r.readAsDataURL(f);
      e.target.value = '';
    };
    $('attach-btn').onclick = () => { sendActivity('file'); callNative('pickFile'); };
    $('hidden-file-input').onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      if (f.size > MAX_CHAT_MEDIA_BYTES) { showToast('الملف أكبر من 7 ميجا'); return; }
      r.onload = () => sendPayloadMessage(FILE_PREFIX + JSON.stringify({ name: f.name, size: Math.round(f.size / 1024) + ' KB', dataUrl: r.result }));
      r.readAsDataURL(f);
      e.target.value = '';
    };
    $('rec-cancel-btn').onclick = () => stopVoiceRecording(true);
    $('rec-send-btn').onclick = () => stopVoiceRecording(false);
    $('chat-call-btn').onclick = () => { const c = state.chats.find(x => x.id === state.activeChatId); if (c) startVoiceCall(c.ip, c.name); };
    $('chat-video-btn').onclick = () => showToast('قريباً: مكالمات الفيديو');
    $('chat-menu-btn').onclick = () => {
      const c = state.chats.find(x => x.id === state.activeChatId); if (!c) return;
      openSheet([
        { label: `بيانات الحساب (@${c.username})`, icon: 'user', action: () => { closeSheet(); openPeerProfile(); } },
        { label: `عنوان الشبكة: ${c.ip}`, icon: 'wifi', action: () => { callNative('copyText', { text: c.ip }); showToast('تم نسخ IP'); closeSheet(); } },
        { label: 'بحث في المحادثة', icon: 'search', action: () => { closeSheet(); openInChatSearch(); } },
        { label: 'مسح المحادثة', danger: true, icon: 'trash', action: () => { state.messages[c.id] = []; c.lastMessage = ''; saveStorage(); closeSheet(); renderMessages(); } },
        { label: 'إلغاء', icon: 'close', action: closeSheet }
      ]);
    };

    // Call Overlay
    if ($('call-share-btn')) $('call-share-btn').onclick = () => toggleScreenShare();
    $('call-end-btn').onclick = () => endVoiceCall(true);
    const rejBtn = $('call-reject-btn');
    if (rejBtn) {
      let rStartY = null, rDragged = false;
      rejBtn.addEventListener('touchstart', (e) => { rStartY = e.touches[0].clientY; rDragged = false; }, { passive: true });
      rejBtn.addEventListener('touchmove', (e) => {
        if (rStartY === null) return;
        const dy = Math.max(0, e.touches[0].clientY - rStartY);
        if (dy > 10) rDragged = true;
        rejBtn.style.transform = `translateY(${Math.min(75, dy)}px)`;
      }, { passive: true });
      rejBtn.addEventListener('touchend', (e) => {
        if (rStartY === null) return;
        const dy = e.changedTouches[0].clientY - rStartY;
        rStartY = null;
        rejBtn.style.transform = '';
        if (dy > 45) endVoiceCall(true);
      });
      rejBtn.onclick = () => { if (!rDragged) endVoiceCall(true); };
    }
    $('call-mute-btn').onclick = () => {
      if (!state.callState) return;
      state.callState.muted = !state.callState.muted;
      if (localStream) localStream.getAudioTracks().forEach(t => { t.enabled = !state.callState.muted; });
      $('call-mute-btn').classList.toggle('muted', state.callState.muted);
      $('call-mute-btn').innerHTML = state.callState.muted ? ICONS.micOff : ICONS.mic;
    };
    $('call-speaker-btn').onclick = () => {
      state.callSpeaker = !state.callSpeaker;
      $('call-speaker-btn').classList.toggle('active-toggle', state.callSpeaker);
      callNative('setSpeaker', { on: state.callSpeaker });
    };

    // Peer Profile Screen bindings
    if ($('chat-peer-header-btn')) $('chat-peer-header-btn').onclick = openPeerProfile;
    if ($('peer-prof-back')) $('peer-prof-back').onclick = () => { if (state.lastChatBeforeProfile) openChat(state.lastChatBeforeProfile); else showScreen('home'); };
    if ($('peer-prof-call')) $('peer-prof-call').onclick = () => {
      const n = $('peer-prof-name').textContent;
      const ip = $('peer-prof-ip').textContent;
      if (ip) startVoiceCall(ip, n);
    };
    if ($('peer-prof-msg')) $('peer-prof-msg').onclick = () => {
      const ip = $('peer-prof-ip').textContent;
      if (ip) openChat(ip); else showScreen('home');
    };

    // Swipe-Up to Answer gesture
    const accBtn = $('call-accept-btn');
    if (accBtn) {
      let startY = null;
      let dragged = false;
      const acceptNow = acceptCall;
      accBtn.addEventListener('touchstart', (e) => { startY = e.touches[0].clientY; dragged = false; }, { passive: true });
      accBtn.addEventListener('touchmove', (e) => {
        if (startY === null) return;
        const dy = Math.min(0, e.touches[0].clientY - startY);
        if (dy < -10) dragged = true;
        accBtn.style.transform = `translateY(${Math.max(-95, dy)}px)`;
      }, { passive: true });
      accBtn.addEventListener('touchend', (e) => {
        if (startY === null) return;
        const dy = e.changedTouches[0].clientY - startY;
        startY = null;
        if (dy < -55) acceptNow();
        else accBtn.style.transform = '';
      });
      accBtn.onclick = () => { if (!dragged) acceptNow(); };
    }

    if ($('img-save')) $('img-save').onclick = (e) => { e.stopPropagation(); if (state.currentViewerSrc) saveMedia(IMG_PREFIX + JSON.stringify({ dataUrl: state.currentViewerSrc })); };
    $('img-viewer-close').onclick = () => $('image-viewer').classList.add('hidden');
    $('image-viewer').onclick = (e) => { if (e.target === $('image-viewer')) $('image-viewer').classList.add('hidden'); };
    $('sheet-backdrop').onclick = (e) => { if (e.target === $('sheet-backdrop')) closeSheet(); };
  }

  // ===== المجموعات، التثبيت، القفل، الملصقات =====
  const LEAVE = '__WHAMO_LEAVE__', GRP = '__WHAMO_GRP__::', PIN = '__WHAMO_PIN__::';
  const isGroup = (id) => String(id || '').startsWith('g_');
  const lsGet = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (_) { return d; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) { showToast('المساحة ممتلئة'); } };
  const activeChat = () => state.chats.find(c => c.id === state.activeChatId);
  const memberIp = (m) => (state.chats.find(c => c.devId === m.dev) || m).ip;

  const _send = callNative;
  callNative = function (action, p = {}) {
    if (!isGroup(p.toIp)) return _send(action, p);
    const g = state.chats.find(c => c.id === p.toIp);
    if (action !== 'sendMessage' || !g || /^__WHAMO_(PING|AVATAR|STORY|ACT)/.test(p.text)) return;
    if (g.left) return showToast('لم تعد عضواً في المجموعة');
    wireGroup(g, p.id, p.text, g.group.members);
  };
  function wireGroup(g, id, body, to) {
    const text = GRP + JSON.stringify({ g: g.group, gid: g.id, id, body });
    to.filter(m => m.dev !== state.devId).forEach((m, i) => _send('sendMessage', { toIp: memberIp(m), id: id + '~' + i + m.dev, text }));
  }
  const admins = (g) => g.admins || [g.admin];
  const amAdmin = (c) => admins(c.group).includes(state.devId);
  function systemLine(c, text) {
    (state.messages[c.id] = state.messages[c.id] || []).push({ id: 'sys_' + Date.now() + Math.random(), text, system: true, isMe: false, time: new Date().toISOString(), reactions: [] });
  }
  function onGroup(ip, d) {
    const e = JSON.parse(d.text.slice(GRP.length));
    let c = state.chats.find(x => x.id === e.gid);
    const fromAdmin = admins(e.g).includes(d.deviceId);
    const inGroup = e.g.members.some(m => m.dev === state.devId);
    if (!c) {
      if (!fromAdmin || !inGroup) return;
      c = { id: e.gid, ip: e.gid, name: e.g.name, username: 'group', group: e.g, unreadCount: 0, lastMessageTime: new Date().toISOString() };
      state.chats.unshift(c); state.messages[c.id] = [];
    }
    if (!c.group.members.some(m => m.dev === d.deviceId)) return;
    if (admins(c.group).includes(d.deviceId)) {
      const before = c.group.members, after = e.g.members;
      after.filter(m => !before.some(o => o.dev === m.dev)).forEach(m => systemLine(c, 'تمت إضافة ' + m.name));
      before.filter(m => !after.some(o => o.dev === m.dev)).forEach(m => systemLine(c, 'تمت إزالة ' + m.name));
      if (c.name !== e.g.name) systemLine(c, 'تغيّر اسم المجموعة إلى ' + e.g.name);
      c.group = e.g; c.name = e.g.name; c.avatar = e.g.avatar || ''; c.left = !inGroup;
    }
    const list = state.messages[c.id] = state.messages[c.id] || [];
    const body = e.body || '';
    if (body.startsWith('__WHAMO_DEL__::')) {
      const x = JSON.parse(body.slice(15));
      state.messages[c.id] = x.all ? (admins(c.group).includes(d.deviceId) ? [] : list) : list.filter(m => m.from !== d.deviceId || !x.ids.includes(m.id));
    } else if (body === LEAVE) {
      const who = c.group.members.find(m => m.dev === d.deviceId);
      dropMember(c, d.deviceId); systemLine(c, (who ? who.name : 'عضو') + ' غادر المجموعة');
    } else if (c.group.onlyAdmins && !admins(c.group).includes(d.deviceId)) return;
    else if (body.startsWith(PIN)) c.pin = JSON.parse(body.slice(PIN.length)).id;
    else if (body.startsWith(REACT_PREFIX)) {
      const r = JSON.parse(body.slice(REACT_PREFIX.length)), m = list.find(x => x.id === r.messageId);
      if (m) m.reactions = [r.emoji];
    } else if (body.startsWith(EDIT_PREFIX)) {
      const x = JSON.parse(body.slice(EDIT_PREFIX.length)), m = list.find(y => y.id === x.messageId && y.from === d.deviceId);
      if (m) { m.text = x.newText; m.edited = true; }
    } else if (body && !list.some(m => m.id === e.id)) {
      const u = unwrapReplyPayload(body), now = new Date().toISOString();
      list.push({ id: e.id, text: u.body, isMe: false, time: now, status: 'delivered', reactions: [], from: d.deviceId, sender: d.senderName });
      c.lastMessageTime = now;
      if (state.activeChatId !== c.id) c.unreadCount = (c.unreadCount || 0) + 1;
      state.chats = [c, ...state.chats.filter(x => x !== c)];
      playSound('receive');
    }
    refreshChat(c);
  }

  const _onEvent = window.WHamoBridge.onEvent.bind(window.WHamoBridge);
  window.WHamoBridge.onEvent = function (packet) {
    const d = (packet && packet.data) || {}, ev = packet && packet.event;
    if (ev === 'init_data') state.devId = d.deviceId;
    const t = ev === 'incoming_message' ? String(d.text || '') : '';
    if (t.startsWith(GRP) || t.startsWith(PIN)) {
      if (d.deviceId) bindDevice(d.fromIp, d.deviceId);
      try {
        if (t.startsWith(GRP)) onGroup(d.fromIp, d);
        else {
          const c = state.chats.find(x => x.ip === d.fromIp);
          if (c) { c.pin = JSON.parse(t.slice(PIN.length)).id; refreshChat(c); }
        }
      } catch (_) {}
      if (d.inboxKey) { saveStorageNow(); _send('inboxDone', { key: d.inboxKey }); }
      return;
    }
    // تأكيدات رسائل المجموعة تحمل لاحقة لكل عضو
    const mid = String(d.messageId || d.id || '');
    if ((ev === 'message_status' || ev === 'send_result') && mid.includes('~')) {
      const id = mid.split('~')[0];
      const gid = Object.keys(state.messages).find(k => isGroup(k) && state.messages[k].some(m => m.id === id));
      if (gid) packet = { event: ev, data: Object.assign({}, d, { id, messageId: id, fromIp: gid, toIp: gid }) };
    }
    _onEvent(packet);
  };

  // قائمة اختيار الأعضاء / إدارة المجموعة
  function pickMembers(g) {
    const chosen = new Set(g ? g.group.members.map(m => m.dev) : []);
    const draw = () => openSheet(state.chats.filter(c => c.devId).map(c => ({
      label: c.name, active: chosen.has(c.devId), icon: 'user',
      action: () => { chosen.has(c.devId) ? chosen.delete(c.devId) : chosen.add(c.devId); draw(); }
    })).concat({ label: g ? 'حفظ الأعضاء' : 'إنشاء المجموعة', icon: 'check', action: () => {
      const members = state.chats.filter(c => c.devId && chosen.has(c.devId)).map(c => ({ dev: c.devId, ip: c.ip, name: c.name }))
        .concat({ dev: state.devId, ip: state.localIp, name: state.name });
      if (members.length < 2) return showToast('اختر عضواً على الأقل');
      const save = (name) => {
        const old = g ? g.group.members : [];
        if (!g) {
          g = { id: 'g_' + Date.now(), username: 'group', unreadCount: 0, lastMessageTime: new Date().toISOString() };
          g.ip = g.id; state.chats.unshift(g); state.messages[g.id] = [];
        }
        g.name = name; g.group = Object.assign({ admins: [state.devId] }, g.group, { name, members });
        wireGroup(g, 'gu_' + Date.now(), '', members.concat(old.filter(o => !chosen.has(o.dev) && o.dev !== state.devId)));
        saveStorage(); closeSheet(); renderHome();
      };
      g ? save(g.name) : askText('اسم المجموعة', 'text', save);
    } }, { label: 'إلغاء', icon: 'close', action: closeSheet }));
    draw();
  }
  function askText(title, type, done) {
    openSheet([{ label: 'موافق', icon: 'check', action: () => { const v = $('ask-input').value.trim(); if (v) { closeSheet(); done(v); } } },
      { label: 'إلغاء', icon: 'close', action: closeSheet }]);
    const i = document.createElement('input');
    i.id = 'ask-input'; i.type = type; i.placeholder = title;
    if (type === 'password') i.inputMode = 'numeric';
    $('sheet-content').prepend(i);
  }

  // القفل برقم سري
  const unlocked = new Set();
  function syncLocked() { _send('setLocked', { list: state.chats.filter(c => c.locked).map(c => c.devId || c.ip) }); }
  function withPin(done) {
    const pin = lsGet('whamo_pin', '');
    askText(pin ? 'الرقم السري' : 'اختر رقماً سرياً جديداً', 'password', (v) => {
      if (!pin) lsSet('whamo_pin', v); else if (v !== pin) return showToast('رقم خاطئ');
      done();
    });
  }
  const _open = openChat;
  openChat = function (id) {
    const c = state.chats.find(x => x.id === id);
    if (c && c.locked && !unlocked.has(id)) return withPin(() => { unlocked.add(id); openChat(id); });
    _open(id);
    if (c && c.group) $('chat-sub').textContent = c.group.members.map(m => m.name).join('، ');
  };
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') { unlocked.clear(); const c = activeChat(); if (c && c.locked) showScreen('home'); }
  });
  const _call = startVoiceCall;
  startVoiceCall = function (ip, name, ok) { if (isGroup(ip)) return showToast('مكالمات المجموعات غير متاحة'); _call(ip, name, ok); };

  // الملصقات
  function sendSticker(url) { sendPayloadMessage(IMG_PREFIX + JSON.stringify({ dataUrl: url, sticker: true })); }
  let panelTab = 'whamo_stickers';
  function drawPanel() {
    const p = $('media-panel'); if (!p) return;
    p.innerHTML = '';
    const tabs = document.createElement('div'); tabs.className = 'media-tabs';
    [['whamo_stickers', 'ملصقات'], ['whamo_gifs', 'GIF']].forEach(([k, label]) => {
      const t = document.createElement('button'); t.type = 'button'; t.textContent = label;
      if (k === panelTab) t.className = 'on';
      t.onclick = () => { panelTab = k; drawPanel(); };
      tabs.appendChild(t);
    });
    const grid = document.createElement('div'); grid.className = 'sticker-grid';
    const add = document.createElement('button'); add.type = 'button'; add.className = 'media-add'; add.innerHTML = ICONS.plus;
    add.onclick = () => { if (panelTab === 'whamo_gifs') _send('pickFile'); else _send('pickImage', { source: 'gallery', target: 'sticker' }); };
    grid.appendChild(add);
    lsGet(panelTab, []).forEach((u, i) => {
      const im = new Image(); im.src = u; let timer = null, held = false;
      im.onclick = () => {
        if (held) return;
        p.remove();
        sendPayloadMessage(IMG_PREFIX + JSON.stringify({ dataUrl: u, sticker: panelTab === 'whamo_stickers' }));
      };
      im.oncontextmenu = (e) => { e.preventDefault(); held = true; const list = lsGet(panelTab, []); list.splice(i, 1); lsSet(panelTab, list); showToast('تم الحذف'); drawPanel(); };
      grid.appendChild(im);
    });
    p.append(tabs, grid);
  }
  function togglePanel() {
    const open = $('media-panel');
    if (open) { open.remove(); return; }
    $('chat-input').blur();
    const p = document.createElement('div'); p.id = 'media-panel';
    document.querySelector('#normal-input-bar .input-dock-card').appendChild(p);
    drawPanel();
  }
  document.addEventListener('DOMContentLoaded', () => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'icon-btn dark'; b.id = 'sticker-btn'; b.title = 'ملصقات و GIF';
    b.innerHTML = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M15 3H6a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V9z"/><path d="M15 3v4a2 2 0 0 0 2 2h4"/></svg>';
    b.onclick = togglePanel;
    $('emoji-toggle-btn').after(b);
    $('chat-input').addEventListener('focus', () => { const p = $('media-panel'); if (p) p.remove(); });
  });
  function saveItem(key, url) { lsSet(key, [url, ...lsGet(key, []).filter(u => u !== url)].slice(0, 30)); drawPanel(); }

  // ===== معلومات المجموعة (مثل واتساب) =====
  function publish(c, extraTargets) {
    wireGroup(c, 'gu_' + Date.now(), '', c.group.members.concat(extraTargets || []));
    saveStorage(); renderMessages(); renderHome();
  }
  function dropMember(c, dev) {
    c.group = Object.assign({}, c.group, { members: c.group.members.filter(m => m.dev !== dev), admins: admins(c.group).filter(x => x !== dev) });
  }
  function groupInfo(c) {
    const boss = amAdmin(c) && !c.left;
    const items = c.group.members.map(m => ({
      label: (m.dev === state.devId ? 'أنت' : m.name) + (admins(c.group).includes(m.dev) ? ' (مشرف)' : ''), icon: 'user',
      action: () => {
        if (!boss || m.dev === state.devId) return;
        openSheet([
          { label: admins(c.group).includes(m.dev) ? 'إلغاء الإشراف' : 'تعيين مشرفاً', icon: 'shield', action: () => {
            const a = admins(c.group);
            c.group = Object.assign({}, c.group, { admins: a.includes(m.dev) ? a.filter(x => x !== m.dev) : a.concat(m.dev) });
            closeSheet(); publish(c); } },
          { label: 'إزالة ' + m.name, danger: true, icon: 'trash', action: () => { dropMember(c, m.dev); systemLine(c, 'تمت إزالة ' + m.name); closeSheet(); publish(c, [m]); } },
          { label: 'إلغاء', icon: 'close', action: closeSheet }
        ]);
      }
    }));
    if (boss) items.push(
      { label: 'إضافة أعضاء', icon: 'plus', action: () => pickMembers(c) },
      { label: 'تغيير اسم المجموعة', icon: 'edit', action: () => askText('اسم المجموعة', 'text', (n) => { c.name = n; c.group = Object.assign({}, c.group, { name: n }); systemLine(c, 'تغيّر اسم المجموعة إلى ' + n); publish(c); }) },
      { label: 'تغيير صورة المجموعة', icon: 'camera', action: () => { closeSheet(); state.groupPhotoFor = c.id; _send('pickImage', { source: 'gallery', target: 'group' }); } },
      { label: c.group.onlyAdmins ? 'السماح للجميع بالإرسال' : 'الإرسال للمشرفين فقط', icon: 'lock', action: () => { c.group = Object.assign({}, c.group, { onlyAdmins: !c.group.onlyAdmins }); closeSheet(); publish(c); } });
    if (!c.left) items.push({ label: 'مغادرة المجموعة', danger: true, icon: 'close', action: () => {
      // آخر مشرف يغادر: نسلم الإشراف لعضو آخر أولاً
      if (amAdmin(c) && admins(c.group).length === 1) {
        const next = c.group.members.find(m => m.dev !== state.devId);
        if (next) { c.group = Object.assign({}, c.group, { admins: [state.devId, next.dev] }); wireGroup(c, 'gu_' + Date.now(), '', c.group.members); }
      }
      wireGroup(c, 'gl_' + Date.now(), LEAVE, c.group.members);
      dropMember(c, state.devId); c.left = true; systemLine(c, 'غادرت المجموعة'); saveStorage(); closeSheet(); renderMessages(); } });
    items.push({ label: 'إغلاق', icon: 'close', action: closeSheet });
    openSheet(items);
    const title = document.createElement('div'); title.className = 'group-title';
    title.textContent = `${c.name} • ${c.group.members.length} أعضاء`;
    $('sheet-content').prepend(title);
  }
  const _profile = openPeerProfile;
  openPeerProfile = function () { const c = activeChat(); if (c && c.group) groupInfo(c); else _profile(); };
  const _payload = sendPayloadMessage;
  sendPayloadMessage = function (text) {
    const c = activeChat();
    if (c && c.group && (c.left || (c.group.onlyAdmins && !amAdmin(c)))) return showToast(c.left ? 'لم تعد عضواً في المجموعة' : 'الإرسال للمشرفين فقط');
    _payload(text);
  };

  function makeSticker(src) {
    askText('نص على الملصق (أو - بدون)', 'text', (txt) => {
      const im = new Image();
      im.onload = () => {
        const c = document.createElement('canvas'); c.width = c.height = 384;
        const x = c.getContext('2d'), s = Math.min(im.width, im.height);
        x.save(); x.beginPath(); x.arc(192, 192, 192, 0, 7); x.clip();
        x.drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, 384, 384); x.restore();
        if (txt !== '-') {
          x.font = 'bold 44px sans-serif'; x.textAlign = 'center'; x.lineWidth = 8; x.fillStyle = '#fff';
          x.strokeText(txt, 192, 340, 340); x.fillText(txt, 192, 340, 340);
        }
        const url = c.toDataURL('image/webp', 0.8);
        panelTab = 'whamo_stickers';
        saveItem('whamo_stickers', url);
      };
      im.src = src;
    });
  }
  const _evt2 = window.WHamoBridge.onEvent;
  window.WHamoBridge.onEvent = function (packet) {
    const d = (packet && packet.data) || {};
    if (packet && packet.event === 'image_picked' && d.target === 'group') {
      const c = state.chats.find(x => x.id === state.groupPhotoFor);
      if (c && d.dataUrl) compressAvatar(d.dataUrl, (small) => { c.avatar = small; c.group = Object.assign({}, c.group, { avatar: small }); publish(c); });
      return;
    }
    if (packet && packet.event === 'image_picked' && d.target === 'sticker') { if (d.dataUrl) makeSticker(d.dataUrl); return; }
    if (packet && packet.event === 'file_picked' && String(d.name).toLowerCase().endsWith('.gif') && d.dataUrl && state.activeChatId) {
      if (isDataUrlOver7MB(d.dataUrl)) return showToast('الملف أكبر من 7 ميجا');
      if (d.dataUrl.length < 700000) { panelTab = 'whamo_gifs'; saveItem('whamo_gifs', d.dataUrl); }
      return sendPayloadMessage(IMG_PREFIX + JSON.stringify({ dataUrl: d.dataUrl }));
    }
    _evt2(packet);
  };

  // عناصر قائمة الثلاث نقاط داخل الدردشة
  const _sheet = openSheet;
  openSheet = function (items) {
    const c = activeChat();
    if (c && items.some(i => i.label === 'مسح المحادثة')) {
      const extra = [
        { label: c.locked ? 'إلغاء قفل الدردشة' : 'قفل الدردشة', icon: 'lock', action: () => { closeSheet(); withPin(() => { c.locked = !c.locked; syncLocked(); saveStorage(); showToast(c.locked ? 'تم القفل' : 'أُلغي القفل'); }); } }
      ];
      if (!c.group) extra.push({ label: c.blocked ? 'إلغاء الحظر' : 'حظر', danger: true, icon: 'close', action: () => { c.blocked = !c.blocked; syncBlocked(); saveStorage(); closeSheet(); showToast(c.blocked ? 'تم الحظر' : 'أُلغي الحظر'); } });
      else extra.push({ label: 'معلومات المجموعة', icon: 'info', action: () => groupInfo(c) });
      items = extra.concat(items);
    }
    _sheet(items);
  };

  // تثبيت الرسائل
  const _msgSheet = openMessageSheet;
  openMessageSheet = function (msg, canCopy) {
    _msgSheet(msg, canCopy);
    const c = activeChat(); if (!c) return;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'sheet-action';
    b.innerHTML = `<span class="sheet-ico">${ICONS.star}</span><span>${c.pin === msg.id ? 'إلغاء تثبيت الرسالة' : 'تثبيت الرسالة'}</span>`;
    b.onclick = () => {
      c.pin = c.pin === msg.id ? null : msg.id;
      callNative('sendMessage', { toIp: c.ip, id: 'pin_' + Date.now(), text: PIN + JSON.stringify({ id: c.pin }) });
      saveStorage(); closeSheet(); renderMessages({ preserveScroll: true });
    };
    $('sheet-content').appendChild(b);
    if (msg.text.startsWith(IMG_PREFIX) && msg.text.includes('"sticker":true')) {
      const k = b.cloneNode();
      k.innerHTML = `<span class="sheet-ico">${ICONS.plus}</span><span>إضافة إلى ملصقاتي</span>`;
      k.onclick = () => { saveItem('whamo_stickers', JSON.parse(msg.text.slice(IMG_PREFIX.length)).dataUrl); closeSheet(); showToast('تمت الإضافة'); };
      $('sheet-content').appendChild(k);
    }
  };
  const _render = renderMessages;
  renderMessages = function (opts) {
    _render(opts);
    const c = activeChat(), box = $('chat-messages'); if (!c || !box) return;
    const list = state.messages[c.id] || [];
    list.forEach(m => {
      const isSticker = m.text && m.text.startsWith(IMG_PREFIX) && m.text.includes('"sticker":true');
      if (m.system) {
        const w = box.querySelector(`[data-msg-id="${m.id}"]`);
        if (w) { w.className = 'date-pill'; w.textContent = m.text; }
        return;
      }
      if (!m.sender && !isSticker) return;
      const el = box.querySelector(`[data-msg-id="${m.id}"] .bubble`); if (!el) return;
      if (isSticker) el.classList.add('sticker');
      if (m.sender) { const n = document.createElement('div'); n.className = 'grp-sender'; n.textContent = m.sender; n.style.color = `hsl(${[...String(m.from)].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 360, 7)} 65% 40%)`; el.prepend(n); }
    });
    const pinned = list.find(m => m.id === c.pin);
    if (pinned) {
      const bar = document.createElement('button'); bar.type = 'button'; bar.className = 'pin-bar';
      bar.innerHTML = ICONS.starSolid; bar.append(' ' + previewText(pinned.text));
      bar.onclick = () => { const el = box.querySelector(`[data-msg-id="${pinned.id}"]`); if (el) el.scrollIntoView({ block: 'center' }); };
      box.prepend(bar);
    }
  };
  const _home = renderHome;
  renderHome = function () {
    _home();
    const b = document.createElement('button'); b.type = 'button'; b.className = 'date-pill'; b.textContent = 'مجموعة جديدة';
    b.onclick = () => pickMembers(null);
    $('chats-list').prepend(b);
  };

  document.addEventListener('DOMContentLoaded', bindUI);
})();
