(() => {
  "use strict";

  const DATA = window.HSGS_DATA;
  if (!DATA || !Array.isArray(DATA.HEROINES)) return;

  const ASSET_BASE = (document.documentElement.getAttribute("data-asset-base") || ".").replace(/\/+$/, "");

  function assetPath(p) {
    const s = String(p || "");
    if (!s) return "";
    if (s.startsWith("./")) return `${ASSET_BASE}/${s.slice(2)}`;
    if (s.startsWith("assets/")) return `${ASSET_BASE}/${s}`;
    return s;
  }

  const I18N = {
    ja: {
      docTitle: "ハニースパイス｜Honey & Spice（HSGs）公式サイト — 10ヒロイン図鑑・Original Songs・無料ミニゲーム",
      skipLink: "メインコンテンツへ移動",
      navStage: "ステージ",
      navMusic: "音楽",
      navGallery: "ギャラリー",
      navPairs: "ペア",
      navRooms: "特設室",
      navVee: "EX-01 Vee",
      navCast: "全10名キャスト",
      navGuideline: "ガイドライン",
      headerCta: "無料ミニゲーム",
      menuLabel: "メニュー",
      disclosureLine: "#AI生成 · 全年齢・成人設定（本編20〜24歳 / EX-01 26歳）",
      autoOff: "自動：OFF",
      autoOn: "自動：ON",
      viewCloseup: "アップ",
      viewFull: "全身",
      viewMotion: "モーション",
      motionUnavailable: "このキャラのモーション映像は準備中です",
      zoomBtn: "拡大",
      zoomAria: "画像を拡大",
      playVoice: "ボイスを聴く",
      stopVoice: "ボイスを停止",
      voiceUnavailable: "ボイス準備中",
      setOshi: "推しに設定",
      isOshi: "推し設定中",
      oshiBadge: "推し",
      shareX: "Xで共有",
      soloThemeLabel: "ソロテーマ曲（無料試聴）",
      aiAudioLabel: "#AI生成（Lyria 4 / SynthID）",
      varInst: "オルゴール",
      varInstShort: "Inst",
      playTheme: "試聴する",
      pauseTheme: "一時停止",
      labelJob: "仕事",
      labelCharm: "特徴",
      labelFav: "好み",
      labelDiary: "メモ",
      offshotsLabel: "無料オフショット（クリックで拡大）",
      relatedPairsLabel: "関連ペア",
      toNovel: "ノベル体験へ",
      toArchive: "アーカイブを見る",
      guideBarKicker: "3秒ガイド · 目的別の4入口",
      guideBarDesc: "成人10ヒロイン＋EX-01 Veeの図鑑・無料ゲーム・Original Songs・Google Flow映像を1か所で体験できます。",
      qg1Title: "無料ミニゲームで遊ぶ",
      qg1Tag: "診断・ノベル",
      qg2Title: "Original Songsを聴く",
      qg2Tag: "無料試聴",
      qg3Title: "Google Flow映像を観る",
      qg3Tag: "動画シアター",
      qg4Title: "制作ノートを読む",
      qg4Tag: "note",
      entriesEyebrow: "PLAY MODES & SAMPLER",
      entriesTitle: "4つのプレイモード＋無料見本",
      entry1Tag: "診断",
      entry1Title: "推し診断クイズ",
      entry1Desc: "数問の選択から、相性のよいヒロインを案内します。",
      entry2Tag: "物語",
      entry2Title: "ノベル体験",
      entry2Desc: "短編の掛け合いストーリーをブラウザ上でそのまま読めます。",
      entry3Tag: "掛け合い",
      entry3Title: "ペア会話",
      entry3Desc: "全14組の二人芝居をテーマ別に切り替えて楽しめます。",
      entry4Tag: "休憩",
      entry4Title: "カフェ休憩モード",
      entry4Desc: "静かな音楽と背景で、作業の合間に一息つけます。",
      entry5Tag: "無料見本",
      entry5Title: "スターター見本帳",
      entry5Desc: "雰囲気を確かめたい方向けの無料サンプラー（外部ストア）。",
      entryGo: "開く",
      entryOpenExternal: "ストアへ",
      musicEyebrow: "SOUND STAGE",
      musicTitle: "音楽ステージ（全員合唱・Original Songs・16リスト）",
      musicDesc: "全曲このページで無料試聴できます。自動再生は行わず、再生した曲は画面下部のミニプレイヤーへ同期されます。#AI生成（Lyria 4 / SynthID）",
      chorusKicker: "SPECIAL TRACK",
      chorusTitle: "HONEY & SPICE（全員合唱）",
      playSpecialJp: "日本語版を聴く",
      playSpecialEn: "英語版を聴く",
      playSpecialInst: "オルゴールを聴く",
      colNo: "番号",
      colTrack: "ヒロイン・曲名",
      colMood: "曲調",
      colBpm: "BPM",
      colDur: "時間",
      colPlay: "試聴",
      flowTitle: "Flow Music 公式プレイリスト（Original Songs / 全16リスト）",
      flowDesc: "言語別・気分別のまとめリストを外部ページでそのまま連続再生できます。",
      flowAllLabel: "全16リスト一覧",
      flowAllCount: "16本",
      flowJpLabel: "日本語ボーカル集",
      flowEnLabel: "英語ボーカル集",
      flowInstLabel: "オルゴール・インスト",
      veeName: "ヴァレリー \"ヴィー\" スターリング",
      veeRole: "特別枠・英語ソウル＆ジャズシンガー（26歳）",
      veeDesc: "夜のラウンジで歌う特別枠ゲスト。本編10名とは異なる大人の英語ソウル＆ジャズの世界を、フルアルバム『Electric Honey』として公開しています。",
      veeAlbumLabel: "アルバム",
      veeAlbumValue: "Electric Honey（全10曲・33分）",
      veeAgeLabel: "設定",
      veeAgeValue: "成人 26歳・全年齢向け・#AI生成",
      veeListen: "Flow Music で聴く",
      veeRoom: "Vee 特設ページへ",
      galleryEyebrow: "PAMPHLET GALLERY",
      galleryTitle: "無料ギャラリー",
      galleryDesc: "すべての画像はクリックで大きく表示できます。商用許可済み正本データとSynthID確認済みの作品です。",
      galWorld: "ワールド挨拶パノラマ",
      galKoma: "クリスマス4コマ",
      galLineup: "10人身長差ポスター",
      galIntro: "プロジェクト紹介",
      galWorkflow: "制作ワークフロー",
      newyearTitle: "お正月晴れ着（4枚）",
      pairsEyebrow: "DUO PLAYBOOK",
      pairsTitle: "14ペア劇場マップ",
      pairsDesc: "初期表示はおすすめ3組。キャラ名で絞り込むか、全14組を展開して閲覧できます。",
      filterAll: "すべて",
      expandPairs: "全14組を表示",
      collapsePairs: "おすすめ3組に戻す",
      pairPlayLink: "ペア会話で遊ぶ",
      castEyebrow: "CAST DIRECTORY",
      castTitle: "全10名キャスト一覧（成人20〜24歳）",
      castDesc: "カードを選ぶと上部の劇場ステージがそのヒロインへ切り替わります。",
      roomsEyebrow: "SPECIAL ROOMS",
      roomsTitle: "特設4室",
      room1Tag: "動画",
      room1Title: "動画シアター",
      room1Desc: "ダンス・壁紙ループ・ショート映像のまとめ部屋。",
      room2Tag: "ライブ",
      room2Title: "ライブステージ",
      room2Desc: "ライブ風カットと音楽を合わせて楽しむ特設ページ。",
      room3Tag: "制作記録",
      room3Title: "制作ラボ",
      room3Desc: "生成手順やビフォー・アフターの比較ノート。",
      room4Tag: "読み物",
      room4Title: "記事書庫",
      room4Desc: "制作ログ・開発メモ・お知らせをまとめた書庫。",
      linksEyebrow: "CHANNELS & ARCHIVE",
      linksTitle: "SNS・ストア導線",
      statLiveLabel: "公開アイテム",
      statBoothLabel: "BOOTH",
      statGumroadLabel: "Gumroad",
      statNoteLabel: "note記事",
      statTracksLabel: "公式楽曲（JP/EN/Inst）",
      statListsLabel: "プレイリスト",
      socX: "日々の更新",
      socYt: "動画・音楽",
      socTt: "短尺動画",
      socIg: "Reels短尺",
      socBs: "最新情報",
      socNote: "制作ノート",
      socFlow: "全16リスト",
      socBooth: "日本語ストア",
      socGumroad: "英語ストア",
      socItch: "無料ゲーム・素材",
      socBundleJa: "シーズン1まとめ（JP）",
      socBundleEn: "Season 1 Bundle (EN)",
      guideTitle: "ガイドライン・権利表記",
      guideBody1: "『ハニー＆スパイス（Honey & Spice / HSGs）』は個人制作による全年齢向け（R15相当）コンテンツです。すべての画像・楽曲・映像は人間の演出・監修のもとAIツールで制作し、#AI生成 表記および SynthID 確認を行っています。",
      guideBody2: "登場キャラクターは全員成人設定です（本編10名：20〜24歳／特別枠 EX-01 Vee：26歳）。このページ内の音声・ギャラリーは無料閲覧・試聴専用です。",
      guideLinksTitle: "主要ルート",
      footQuiz: "推し診断クイズ",
      footNovel: "ノベル体験",
      footPair: "ペア会話",
      footCafe: "カフェ休憩モード",
      footEn: "English Portal",
      footJa: "日本語ポータル",
      footerCopy: "© Honey & Spice (HSGs) · 個人制作プロジェクト · #AI生成 · 全年齢向け",
      backToTop: "先頭へ戻る",
      dockIdle: "待機中（再生ボタンを押すと試聴を開始します）",
      dockPlaying: "試聴中",
      dockPaused: "一時停止中",
      dockVoicePlaying: "ボイス再生中",
      dockVoiceLabel: "キャラクターボイス",
      dockPlay: "再生",
      dockPause: "停止",
      dockCloseAria: "閉じる",
      dockReopen: "音楽バーを開く",
      lbPrevAria: "前の画像",
      lbNextAria: "次の画像",
      lbCloseAria: "閉じる",
      offshotCaption: (name, idx) => `${name} オフショット ${idx}`,
      stageZoomCaption: (name, modeLabel) => `${name}（${modeLabel}）`,
      shareText: (name) => `${name} | Honey & Spice (HSGs) 公式サイト #AI生成`,
      unitItems: (n) => `${n ?? 0}件`,
      unitVols: (n) => `${n ?? 0}巻`,
      unitNotes: (n) => `${n ?? 0}本`,
      unitTracks: (n) => String(n || "Original Songs"),
      unitLists: (n) => `${n ?? 0}本`,
      specialTrackName: "全員合唱"
    },
    en: {
      docTitle: "Honey & Spice (HSGs) Official Site — 10 Heroines, Original Songs & Google Flow",
      skipLink: "Skip to main content",
      navStage: "Stage",
      navMusic: "Music",
      navGallery: "Gallery",
      navPairs: "Pairs",
      navRooms: "Rooms",
      navVee: "EX-01 Vee",
      navCast: "All 10 Cast",
      navGuideline: "Guidelines",
      headerCta: "Free Games",
      menuLabel: "Menu",
      disclosureLine: "#AIGenerated · All Ages · Adults (20–24 / EX-01 26)",
      autoOff: "Auto: OFF",
      autoOn: "Auto: ON",
      viewCloseup: "Close-up",
      viewFull: "Full Body",
      viewMotion: "Motion",
      motionUnavailable: "Motion clip for this character is coming soon",
      zoomBtn: "Expand",
      zoomAria: "Expand image",
      playVoice: "Play Voice",
      stopVoice: "Stop Voice",
      voiceUnavailable: "Voice Soon",
      setOshi: "Set Favorite",
      isOshi: "Favorited",
      oshiBadge: "Fav",
      shareX: "Share on X",
      soloThemeLabel: "Solo Theme (Free Preview)",
      aiAudioLabel: "#AIGenerated (Lyria 4 / SynthID)",
      varInst: "Music Box",
      varInstShort: "Inst",
      playTheme: "Listen",
      pauseTheme: "Pause",
      labelJob: "Role",
      labelCharm: "Profile",
      labelFav: "Favorites",
      labelDiary: "Note",
      offshotsLabel: "Free Offshots (Click to expand)",
      relatedPairsLabel: "Related Pairs",
      toNovel: "Open Novel Mode",
      toArchive: "View Archive",
      guideBarKicker: "3-SEC GUIDE · 4 QUICK ENTRIES",
      guideBarDesc: "Explore 10 adult heroines + EX-01 Vee, free mini-games, Original Songs, and Google Flow video studies in one place.",
      qg1Title: "Play Free Mini-Games",
      qg1Tag: "Quiz & Novel",
      qg2Title: "Listen to Original Songs",
      qg2Tag: "Free Preview",
      qg3Title: "Watch Google Flow Clips",
      qg3Tag: "Video Room",
      qg4Title: "Read Creator Notes",
      qg4Tag: "note",
      entriesEyebrow: "PLAY MODES & SAMPLER",
      entriesTitle: "4 Play Modes & Free Sampler",
      entry1Tag: "Quiz",
      entry1Title: "Heroine Quiz",
      entry1Desc: "Answer a few light questions to find your best match.",
      entry2Tag: "Story",
      entry2Title: "Short Novel",
      entry2Desc: "Read bite-sized dialogues right inside your browser.",
      entry3Tag: "Duos",
      entry3Title: "Pair Dialogues",
      entry3Desc: "Switch across 14 character pairings and read their scenes.",
      entry4Tag: "Relax",
      entry4Title: "Cafe Mode",
      entry4Desc: "Unwind with calm background music and soft visuals.",
      entry5Tag: "Free Pack",
      entry5Title: "Starter Sampler",
      entry5Desc: "A free preview pack on our external store.",
      entryGo: "Open",
      entryOpenExternal: "Visit Store",
      musicEyebrow: "SOUND STAGE",
      musicTitle: "Music Stage (All-10 Chorus, Original Songs & 16 Playlists)",
      musicDesc: "Preview every track for free here. Playback never starts automatically and syncs to the bottom mini player. #AIGenerated (Lyria 4 / SynthID)",
      chorusKicker: "SPECIAL TRACK",
      chorusTitle: "HONEY & SPICE (All 10 Chorus)",
      playSpecialJp: "Play Japanese",
      playSpecialEn: "Play English",
      playSpecialInst: "Play Music Box",
      colNo: "No.",
      colTrack: "Heroine / Track",
      colMood: "Mood",
      colBpm: "BPM",
      colDur: "Time",
      colPlay: "Play",
      flowTitle: "Flow Music Official Playlists (Original Songs / 16 Lists)",
      flowDesc: "Stream curated playlists by language and mood on Flow Music.",
      flowAllLabel: "All 16 Playlists",
      flowAllCount: "16",
      flowJpLabel: "Japanese Vocals",
      flowEnLabel: "English Vocals",
      flowInstLabel: "Music Box / Inst",
      veeName: "Valerie \"Vee\" Sterling",
      veeRole: "Special Guest · English Soul & Jazz Vocalist (Age 26)",
      veeDesc: "A special late-night lounge vocalist bringing an English soul and jazz atmosphere with the full album Electric Honey.",
      veeAlbumLabel: "Album",
      veeAlbumValue: "Electric Honey (10 Tracks · 33 min)",
      veeAgeLabel: "Details",
      veeAgeValue: "Adult Age 26 · All Ages · #AIGenerated",
      veeListen: "Listen on Flow Music",
      veeRoom: "Visit Vee Room",
      galleryEyebrow: "PAMPHLET GALLERY",
      galleryTitle: "Free Gallery",
      galleryDesc: "Click any artwork to expand. Produced from licensed master assets with SynthID verification.",
      galWorld: "World Greeting Panorama",
      galKoma: "Christmas 4-Koma Comic",
      galLineup: "10 Heroines Height Lineup",
      galIntro: "Project Introduction",
      galWorkflow: "Production Workflow",
      newyearTitle: "New Year Kimono Collection (4)",
      pairsEyebrow: "DUO PLAYBOOK",
      pairsTitle: "14 Pair Theatre Map",
      pairsDesc: "Starts with 3 featured pairings. Filter by character or expand all 14 duos.",
      filterAll: "All",
      expandPairs: "Show All 14 Pairs",
      collapsePairs: "Show Top 3 Picks",
      pairPlayLink: "Open Pair Dialogue",
      castEyebrow: "CAST DIRECTORY",
      castTitle: "All 10 Cast Members (Adults 20–24)",
      castDesc: "Select any card to bring that heroine onto the main stage above.",
      roomsEyebrow: "SPECIAL ROOMS",
      roomsTitle: "4 Special Rooms",
      room1Tag: "Video",
      room1Title: "Video Theatre",
      room1Desc: "Dance clips, ambient wallpaper loops, and short reels.",
      room2Tag: "Live",
      room2Title: "Live Stage",
      room2Desc: "Live-style cuts paired with music previews.",
      room3Tag: "Process",
      room3Title: "Making Lab",
      room3Desc: "Notes on workflow and before-and-after comparisons.",
      room4Tag: "Reading",
      room4Title: "Article Archive",
      room4Desc: "Logs, notes, and project updates in one shelf.",
      linksEyebrow: "CHANNELS & ARCHIVE",
      linksTitle: "Social & Stores",
      statLiveLabel: "Live Items",
      statBoothLabel: "BOOTH",
      statGumroadLabel: "Gumroad",
      statNoteLabel: "note Posts",
      statTracksLabel: "JP / EN / Inst",
      statListsLabel: "Playlists",
      socX: "Daily updates",
      socYt: "Video & Music",
      socTt: "Short clips",
      socIg: "Reels",
      socBs: "Updates",
      socNote: "Dev notes",
      socFlow: "16 playlists",
      socBooth: "JP Store",
      socGumroad: "EN Store",
      socItch: "Free Games & Packs",
      socBundleJa: "Season 1 Bundle (JP)",
      socBundleEn: "Season 1 Bundle (EN)",
      guideTitle: "Guidelines & Credits",
      guideBody1: "Honey & Spice (HSGs) is an independent, personal creative project for all ages (R15 equivalent). All visuals, music, and videos are directed and reviewed by a human creator using AI tools with #AIGenerated labeling and SynthID verification.",
      guideBody2: "Every character is an adult (Main 10 cast: ages 20–24 / Special Guest EX-01 Vee: age 26). Audio previews and gallery images on this page are free for personal viewing and listening.",
      guideLinksTitle: "Main Routes",
      footQuiz: "Heroine Quiz",
      footNovel: "Short Novel",
      footPair: "Pair Dialogues",
      footCafe: "Cafe Mode",
      footEn: "English Portal",
      footJa: "Japanese Portal",
      footerCopy: "© Honey & Spice (HSGs) · Personal Creative Project · #AIGenerated · All Ages",
      backToTop: "Back to Top",
      dockIdle: "Standby (press Play to preview audio)",
      dockPlaying: "Playing",
      dockPaused: "Paused",
      dockVoicePlaying: "Playing voice",
      dockVoiceLabel: "Character Voice",
      dockPlay: "Play",
      dockPause: "Pause",
      dockCloseAria: "Close",
      dockReopen: "Open Player",
      lbPrevAria: "Previous image",
      lbNextAria: "Next image",
      lbCloseAria: "Close",
      offshotCaption: (name, idx) => `${name} Offshot ${idx}`,
      stageZoomCaption: (name, modeLabel) => `${name} (${modeLabel})`,
      shareText: (name) => `${name} | Honey & Spice (HSGs) Official Site #AIGenerated`,
      unitItems: (n) => `${n ?? 0}`,
      unitVols: (n) => `${n ?? 0}`,
      unitNotes: (n) => `${n ?? 0}`,
      unitTracks: (n) => String(n || "Original Songs"),
      unitLists: (n) => `${n ?? 0}`,
      specialTrackName: "All 10 Chorus"
    }
  };

  const state = {
    lang: document.documentElement.getAttribute("data-lang") === "en" ? "en" : "ja",
    heroId: 1,
    viewMode: "closeup",
    motionIndex: 0,
    stageVariant: "jp",
    autoRotate: false,
    autoTimer: null,
    oshiId: loadOshi(),
    pairFilter: 0,
    pairsExpanded: false,
    dockActivated: false,
    dockDismissed: false,
    // Audio state: exclusive between voice and track
    audioKind: "track", // "track" | "voice"
    audioSourceKey: "solo:1:jp",
    audioHeroId: 1, // 0 means All 10 Chorus
    audioVariant: "jp",
    audioUrl: assetPath(DATA.THEME_SONGS["1"].audioUrl),
    audioTitle: "",
    audioDuration: DATA.THEME_SONGS["1"].durationSec || 0,
    isPlaying: false,
    // Lightbox gallery queue
    lbItems: [],
    lbIndex: 0,
    lbPrevFocus: null
  };

  const $ = (id) => document.getElementById(id);

  const audioEl = $("shared-audio");

  function loadOshi() {
    try {
      const v = Number(window.localStorage.getItem("hsgs_oshi_id"));
      return v >= 1 && v <= 10 ? v : 0;
    } catch {
      return 0;
    }
  }

  function saveOshi(id) {
    try {
      if (id > 0) window.localStorage.setItem("hsgs_oshi_id", String(id));
      else window.localStorage.removeItem("hsgs_oshi_id");
    } catch {
      // ignore storage restrictions
    }
  }

  function stripDecor(str) {
    return String(str || "")
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, "")
      .replace(/[\u2605\u2606\u2728\u2661\u2665\u2b50]/g, "")
      .replace(/\s{2,}/g, " ")
      .replace(/·\s*$/, "")
      .trim();
  }

  function hexToRgb(hex) {
    const clean = String(hex || "#c8103a").replace("#", "");
    const num = parseInt(clean.length === 3 ? clean.replace(/(.)/g, "$1$1") : clean, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `${r}, ${g}, ${b}`;
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}:${String(rem).padStart(2, "0")}`;
  }

  function getHero(id) {
    return DATA.HEROINES.find((h) => h.id === id) || DATA.HEROINES[0];
  }

  function heroDisplayName(h) {
    return state.lang === "en" ? toTitleCase(h.nameEn) : h.nameJa;
  }

  function toTitleCase(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }

  function t(key) {
    return I18N[state.lang][key];
  }

  function applyHeroTheme(h) {
    const root = document.documentElement;
    root.style.setProperty("--hero-main", h.colors.main);
    root.style.setProperty("--hero-deep", h.colors.deep);
    root.style.setProperty("--hero-accent", h.colors.accent);
    root.style.setProperty("--hero-rgb", hexToRgb(h.colors.main));
  }

  function getSongUrl(heroId, variant) {
    if (heroId === 0) {
      const v = DATA.SPECIAL_SONG.variants[variant] || DATA.SPECIAL_SONG.variants.jp;
      return { url: assetPath(v.url), durationSec: v.durationSec };
    }
    const s = DATA.THEME_SONGS[String(heroId)];
    if (!s) return { url: "", durationSec: 0 };
    if (variant === "en") return { url: assetPath(s.enAudioUrl), durationSec: s.durationSec };
    if (variant === "inst") return { url: assetPath(s.instUrl), durationSec: s.durationSec };
    return { url: assetPath(s.audioUrl), durationSec: s.durationSec };
  }

  function buildTrackLabel(heroId, variant) {
    const vText = variant === "en" ? "EN" : variant === "inst" ? "Inst" : "JP";
    if (heroId === 0) {
      return `HONEY & SPICE — ${t("specialTrackName")} (${vText})`;
    }
    const h = getHero(heroId);
    return `HONEY & SPICE — ${h.no} ${heroDisplayName(h)} (${vText})`;
  }

  /* ---- Rendering: Static i18n ---- */
  function applyStaticI18n() {
    const dict = I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.documentElement.setAttribute("data-lang", state.lang);
    document.title = dict.docTitle;

    const skip = $("skip-link");
    if (skip) skip.textContent = dict.skipLink;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && typeof dict[key] === "string") {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      const active = btn.getAttribute("data-set-lang") === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const menuToggle = $("menu-toggle");
    if (menuToggle) menuToggle.setAttribute("aria-label", dict.menuLabel);

    const stageZoom = $("stage-zoom-btn");
    if (stageZoom) stageZoom.setAttribute("aria-label", dict.zoomAria);

    const dockClose = $("dock-close-btn");
    if (dockClose) dockClose.setAttribute("aria-label", dict.dockCloseAria);

    $("lightbox-prev").setAttribute("aria-label", dict.lbPrevAria);
    $("lightbox-next").setAttribute("aria-label", dict.lbNextAria);
    $("lightbox-close").setAttribute("aria-label", dict.lbCloseAria);

    // Roadmap language switch
    const roadBtn = $("gallery-roadmap-btn");
    const roadImg = $("gallery-roadmap-img");
    if (roadBtn && roadImg) {
      const src = assetPath(state.lang === "en" ? DATA.gallery.workflowEn : DATA.gallery.workflowJa);
      roadBtn.setAttribute("data-lightbox-img", src);
      roadImg.src = src;
      roadImg.alt = dict.galWorkflow;
    }

    // Store summary stats with unified units per language
    const sum = DATA.storeSummary || {};
    $("stat-live").textContent = dict.unitItems(sum.totalLiveItems ?? 0);
    $("stat-booth").textContent = dict.unitItems(sum.boothVolumes ?? 0);
    $("stat-gumroad").textContent = dict.unitItems(sum.gumroadProducts ?? 0);
    $("stat-note").textContent = dict.unitNotes(sum.notePublished ?? 0);
    $("stat-tracks").textContent = dict.unitTracks(sum.originalSongsLabel);
    $("stat-lists").textContent = dict.unitLists(sum.flowMusicPlaylists ?? 0);

    // Update chorus meta
    const sv = DATA.SPECIAL_SONG.variants;
    $("chorus-meta").textContent = `JP ${formatTime(sv.jp.durationSec)} / EN ${formatTime(sv.en.durationSec)} / Inst ${formatTime(sv.inst.durationSec)}`;

    // Sampler link switches by language
    const sampler = $("entry-sampler-link");
    if (sampler) {
      sampler.href = state.lang === "en" ? DATA.links.samplerGumroad : DATA.links.samplerBooth;
    }

    // Auto button label
    updateAutoButton();
  }

  function renderEmblemImg(h, opts = {}) {
    const { lazy = true, decorative = true, cls = "emblem-img" } = opts;
    const src = assetPath(h.emblem || `./assets/heroines/emblem_${h.pad}.webp`);
    const alt = decorative
      ? ""
      : escapeHtml(`${heroDisplayName(h)} ${state.lang === "en" ? "Official Emblem" : "公式シンボル"}`);
    const loadAttr = lazy ? ' loading="lazy"' : "";
    return `<img class="${cls}" src="${src}" alt="${alt}"${loadAttr} decoding="async">`;
  }

  /* ---- Rendering: Left Rail ---- */
  function renderRail() {
    const list = $("hero-rail-list");
    list.innerHTML = "";
    DATA.HEROINES.forEach((h) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.role = "tab";
      btn.className = "rail-item" + (h.id === state.heroId ? " is-active" : "");
      btn.setAttribute("aria-selected", String(h.id === state.heroId));
      btn.dataset.heroId = String(h.id);

      const surname = state.lang === "en" ? h.surnameEn : h.surnameJa;
      const oshiMark = state.oshiId === h.id ? '<span class="rail-oshi-mark" aria-hidden="true"></span>' : "";

      btn.innerHTML = `
        <img class="rail-thumb" src="${assetPath(`./assets/heroines/thumb_${h.pad}.webp`)}" alt="${escapeHtml(heroDisplayName(h))}" loading="lazy" decoding="async">
        <span class="rail-meta">
          <span class="rail-num tabular">${h.no}${oshiMark}</span>
          <span class="rail-name">${escapeHtml(surname)}</span>
        </span>
      `;
      btn.addEventListener("click", () => selectHero(h.id, { userInitiated: true }));
      list.appendChild(btn);
    });
  }

  /* ---- Rendering: Main Theatre Stage ---- */
  function renderStage() {
    const h = getHero(state.heroId);
    applyHeroTheme(h);

    const motions = DATA.MOTION_MAP[String(h.id)] || [];
    if (state.viewMode === "motion" && motions.length === 0) {
      state.viewMode = "closeup";
    }
    if (state.motionIndex >= motions.length) {
      state.motionIndex = 0;
    }

    // Media display
    const imgEl = $("stage-image");
    const vidEl = $("stage-video");
    const picksEl = $("stage-motion-picks");
    const motionBtn = $("view-motion-btn");

    motionBtn.disabled = motions.length === 0;
    motionBtn.title = motions.length === 0 ? t("motionUnavailable") : "";

    document.querySelectorAll("[data-view-mode]").forEach((btn) => {
      const m = btn.getAttribute("data-view-mode");
      const active = m === state.viewMode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (state.viewMode === "motion" && motions.length > 0) {
      const clip = motions[state.motionIndex];
      const clipSrc = assetPath(clip.src);
      const clipPoster = assetPath(clip.poster);
      imgEl.hidden = true;
      vidEl.hidden = false;
      vidEl.poster = clipPoster;
      if (vidEl.getAttribute("src") !== clipSrc) {
        vidEl.src = clipSrc;
      }
      const p = vidEl.play();
      if (p && typeof p.catch === "function") p.catch(() => {});

      if (motions.length > 1) {
        picksEl.hidden = false;
        picksEl.innerHTML = "";
        motions.forEach((m, idx) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "motion-pick-btn" + (idx === state.motionIndex ? " is-active" : "");
          b.textContent = stripDecor(state.lang === "en" ? m.labelEn : m.labelJa);
          b.addEventListener("click", () => {
            state.motionIndex = idx;
            renderStage();
          });
          picksEl.appendChild(b);
        });
      } else {
        picksEl.hidden = true;
        picksEl.innerHTML = "";
      }
    } else {
      vidEl.pause();
      vidEl.hidden = true;
      imgEl.hidden = false;
      picksEl.hidden = true;
      picksEl.innerHTML = "";

      const src = assetPath(state.viewMode === "full"
        ? `./assets/heroines/full_${h.pad}.webp`
        : `./assets/heroines/closeup_${h.pad}.webp`);
      imgEl.src = src;
      imgEl.alt = heroDisplayName(h);
      imgEl.classList.toggle("is-full", state.viewMode === "full");
    }

    // Caption
    $("stage-cap-no").textContent = h.no;
    $("stage-cap-vol").textContent = h.vol;
    $("stage-cap-cohort").textContent = state.lang === "en" ? h.cohortEn : h.cohortJa;
    $("stage-cap-tagline").textContent = state.lang === "en" ? h.taglineEn : h.taglineJa;

    // Emblem (official v3 Plan A circular WebP, click to zoom in lightbox)
    const stageEmb = $("stage-emblem");
    const embSrc = assetPath(h.emblem || `./assets/heroines/emblem_${h.pad}.webp`);
    const embLabel = state.lang === "en"
      ? `${heroDisplayName(h)} Official Emblem`
      : `${heroDisplayName(h)} 公式シンボル`;
    const embAria = state.lang === "en"
      ? `Expand official emblem of ${heroDisplayName(h)}`
      : `${heroDisplayName(h)} の公式シンボルを拡大`;
    stageEmb.innerHTML = `<button type="button" class="stage-emblem-btn" aria-label="${escapeHtml(embAria)}">${renderEmblemImg(h, { lazy: false, decorative: false })}</button>`;
    const embBtn = stageEmb.querySelector(".stage-emblem-btn");
    if (embBtn) {
      const embLore = state.lang === "en" ? `${h.no} ${h.nameEn} · ${h.jobEn}` : `${h.no} ${h.nameJa} · ${h.jobJa}`;
      embBtn.addEventListener("click", () => openLightbox([{ src: embSrc, caption: embLabel, lore: embLore }], 0, embBtn));
    }

    // Identity
    $("stage-archetype").textContent = state.lang === "en" ? h.archetypeEn : h.archetypeJa;
    $("stage-hero-name").textContent = heroDisplayName(h);
    $("stage-hero-reading").textContent = state.lang === "en" ? h.readingEn : h.readingJa;
    $("stage-quote").textContent = stripDecor(state.lang === "en" ? h.catchphraseEn : h.catchphraseJa);

    // Voice button
    const voiceUrl = DATA.VOICE_MAP[String(h.id)];
    const voiceBtn = $("voice-play-btn");
    const voiceLabel = $("voice-btn-label");
    const voiceActive = state.isPlaying && state.audioKind === "voice" && state.audioHeroId === h.id;
    voiceBtn.disabled = !voiceUrl;
    voiceBtn.classList.toggle("is-active", voiceActive);
    voiceLabel.textContent = !voiceUrl
      ? t("voiceUnavailable")
      : voiceActive
        ? t("stopVoice")
        : t("playVoice");

    // Oshi toggle
    const isOshi = state.oshiId === h.id;
    const oshiBtn = $("oshi-toggle-btn");
    oshiBtn.classList.toggle("is-active", isOshi);
    oshiBtn.setAttribute("aria-pressed", String(isOshi));
    $("oshi-btn-label").textContent = isOshi ? t("isOshi") : t("setOshi");

    // X Share
    const shareText = encodeURIComponent(I18N[state.lang].shareText(heroDisplayName(h)));
    const shareUrl = encodeURIComponent(DATA.portalUrl);
    $("share-x-btn").href = `https://x.com/intent/tweet?text=${shareText}&url=${shareUrl}`;

    // Solo theme box
    const song = DATA.THEME_SONGS[String(h.id)];
    $("stage-song-title").textContent = song.title;
    $("stage-song-bpm").textContent = `${song.bpm} BPM`;
    $("stage-song-dur").textContent = formatTime(song.durationSec);
    const mood = state.lang === "en" ? song.moodEn : song.moodJa;
    $("stage-song-mood").textContent = `${mood} · ${t("aiAudioLabel")}`;

    document.querySelectorAll("[data-stage-variant]").forEach((btn) => {
      const v = btn.getAttribute("data-stage-variant");
      const active = v === state.stageVariant;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const stageSongPlaying =
      state.isPlaying &&
      state.audioKind === "track" &&
      state.audioHeroId === h.id &&
      state.audioVariant === state.stageVariant;
    const songPlayBtn = $("stage-song-play-btn");
    songPlayBtn.textContent = stageSongPlaying ? t("pauseTheme") : t("playTheme");
    songPlayBtn.classList.toggle("is-active", stageSongPlaying);

    // Profile details
    $("stage-job").textContent = state.lang === "en" ? h.jobEn : h.jobJa;
    $("stage-charm").textContent = state.lang === "en" ? h.charmEn : h.charmJa;
    $("stage-fav").textContent = state.lang === "en" ? h.favEn : h.favJa;
    $("stage-diary").textContent = stripDecor(state.lang === "en" ? h.diaryEn : h.diaryJa);

    // Offshots (3 images)
    const offshots = DATA.OFFSHOTS_MAP[String(h.id)] || [];
    const offWrap = $("stage-offshots");
    offWrap.innerHTML = "";
    const offLore = state.lang === "en"
      ? `${stripDecor(h.catchphraseEn)} — ${h.taglineEn}`
      : `${stripDecor(h.catchphraseJa)} — ${h.taglineJa}`;
    const offItems = offshots.map((src, idx) => ({
      src: assetPath(src),
      caption: I18N[state.lang].offshotCaption(heroDisplayName(h), idx + 1),
      lore: offLore
    }));
    offItems.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "offshot-btn";
      btn.setAttribute("aria-label", item.caption);
      btn.innerHTML = `<img src="${item.src}" alt="${escapeHtml(item.caption)}" loading="eager" decoding="async">`;
      btn.addEventListener("click", () => openLightbox(offItems, idx, btn));
      offWrap.appendChild(btn);
    });

    // Related pair chips
    const pairChips = $("stage-pair-chips");
    pairChips.innerHTML = "";
    const related = DATA.PAIRS.filter((p) => p.a === h.id || p.b === h.id);
    related.forEach((p) => {
      const otherId = p.a === h.id ? p.b : p.a;
      const other = getHero(otherId);
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "pair-chip";
      chip.textContent = `${other.no} ${state.lang === "en" ? other.surnameEn : other.surnameJa}`;
      chip.addEventListener("click", () => {
        state.pairFilter = h.id;
        state.pairsExpanded = true;
        renderPairs();
        const el = $("pairs");
        if (el) el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      });
      pairChips.appendChild(chip);
    });

    // Archive link
    const arch = DATA.ARCHIVE_LINKS[String(h.id)];
    if (arch) {
      $("stage-archive-link").href = state.lang === "en" ? arch.en : arch.ja;
    }
  }

  /* ---- Rendering: Tracklist ---- */
  function renderTracklist() {
    const body = $("tracklist-body");
    body.innerHTML = "";
    DATA.HEROINES.forEach((h) => {
      const s = DATA.THEME_SONGS[String(h.id)];
      const isHeroPlaying = state.isPlaying && state.audioKind === "track" && state.audioHeroId === h.id;
      const row = document.createElement("div");
      row.className = "track-row" + (isHeroPlaying ? " is-playing" : "");
      const mood = state.lang === "en" ? s.moodEn : s.moodJa;

      row.innerHTML = `
        <span class="track-num">${h.no}</span>
        <span class="track-name-cell">
          <img class="track-mini-thumb" src="${assetPath(`./assets/heroines/thumb_${h.pad}.webp`)}" alt="" loading="lazy" decoding="async">
          <span class="track-title-wrap">
            <span class="track-hero-label">${escapeHtml(heroDisplayName(h))}</span>
            <span class="track-sub-label">${escapeHtml(s.title)}</span>
          </span>
        </span>
        <span class="track-mood col-hide-sm">${escapeHtml(mood)}</span>
        <span class="col-num col-bpm">${s.bpm}</span>
        <span class="col-num col-hide-sm">${formatTime(s.durationSec)}</span>
        <span class="col-actions">
          <button type="button" class="track-play-chip${isHeroPlaying && state.audioVariant === "jp" ? " is-playing" : ""}" data-track-hero="${h.id}" data-track-var="jp">JP</button>
          <button type="button" class="track-play-chip${isHeroPlaying && state.audioVariant === "en" ? " is-playing" : ""}" data-track-hero="${h.id}" data-track-var="en">EN</button>
          <button type="button" class="track-play-chip${isHeroPlaying && state.audioVariant === "inst" ? " is-playing" : ""}" data-track-hero="${h.id}" data-track-var="inst">${escapeHtml(t("varInstShort"))}</button>
        </span>
      `;
      row.querySelectorAll("[data-track-hero]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const hid = Number(btn.getAttribute("data-track-hero"));
          const v = btn.getAttribute("data-track-var");
          toggleTrack(hid, v);
        });
      });
      body.appendChild(row);
    });
  }

  /* ---- Rendering: New Year Gallery ---- */
  function renderNewYear() {
    const grid = $("newyear-grid");
    grid.innerHTML = "";
    const items = DATA.gallery.newyear.map((n) => ({
      src: assetPath(n.img),
      caption: state.lang === "en" ? n.nameEn : n.nameJa
    }));
    items.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "newyear-card";
      btn.innerHTML = `
        <img src="${item.src}" alt="${escapeHtml(item.caption)}" loading="lazy" decoding="async">
        <span>${escapeHtml(item.caption)}</span>
      `;
      btn.addEventListener("click", () => openLightbox(items, idx, btn));
      grid.appendChild(btn);
    });
  }

  /* ---- Rendering: 14 Pairs ---- */
  function renderPairs() {
    const filterBar = $("pair-filter-bar");
    filterBar.innerHTML = "";

    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "filter-chip" + (state.pairFilter === 0 ? " is-active" : "");
    allBtn.textContent = t("filterAll");
    allBtn.addEventListener("click", () => {
      state.pairFilter = 0;
      renderPairs();
    });
    filterBar.appendChild(allBtn);

    DATA.HEROINES.forEach((h) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "filter-chip" + (state.pairFilter === h.id ? " is-active" : "");
      b.textContent = `${h.no} ${state.lang === "en" ? h.surnameEn : h.surnameJa}`;
      b.addEventListener("click", () => {
        state.pairFilter = h.id;
        renderPairs();
      });
      filterBar.appendChild(b);
    });

    const filtered = state.pairFilter === 0
      ? DATA.PAIRS
      : DATA.PAIRS.filter((p) => p.a === state.pairFilter || p.b === state.pairFilter);

    const visible = (state.pairFilter === 0 && !state.pairsExpanded)
      ? filtered.slice(0, 3)
      : filtered;

    const grid = $("pairs-grid");
    grid.innerHTML = "";
    visible.forEach((p) => {
      const ha = getHero(p.a);
      const hb = getHero(p.b);
      const card = document.createElement("article");
      card.className = "pair-card";
      const cat = stripDecor(state.lang === "en" ? p.catEn : p.catJa);
      const name = state.lang === "en" ? p.nameEn : p.nameJa;
      const dyn = state.lang === "en" ? p.dynEn : p.dynJa;
      const koma = state.lang === "en" ? p.komaEn : p.komaJa;

      card.innerHTML = `
        <div class="pair-card-head">
          <div class="pair-avatars">
            <img class="pair-avatar-img" src="${assetPath(`./assets/heroines/thumb_${ha.pad}.webp`)}" alt="${escapeHtml(heroDisplayName(ha))}" loading="lazy" decoding="async">
            <img class="pair-avatar-img" src="${assetPath(`./assets/heroines/thumb_${hb.pad}.webp`)}" alt="${escapeHtml(heroDisplayName(hb))}" loading="lazy" decoding="async">
            <span class="emblem-box pair-emblem-mini" aria-hidden="true">${renderEmblemImg(ha)}</span>
            <span class="emblem-box pair-emblem-mini" aria-hidden="true">${renderEmblemImg(hb)}</span>
          </div>
          <span class="pair-num">PAIR ${String(p.num).padStart(2, "0")}</span>
        </div>
        <div>
          <p class="pair-cat">${escapeHtml(cat)}</p>
          <h3 class="pair-title">${escapeHtml(name)}</h3>
          <p class="pair-members">${escapeHtml(ha.no + " " + (state.lang === "en" ? ha.surnameEn : ha.surnameJa))} × ${escapeHtml(hb.no + " " + (state.lang === "en" ? hb.surnameEn : hb.surnameJa))}</p>
        </div>
        <p class="pair-dyn">${escapeHtml(dyn)}</p>
        <p class="pair-koma">${escapeHtml(koma)}</p>
        <a class="pair-link" href="./game.html?mode=pair">${escapeHtml(t("pairPlayLink"))}</a>
      `;
      grid.appendChild(card);
    });

    const expBtn = $("pairs-expand-btn");
    expBtn.hidden = state.pairFilter !== 0;
    expBtn.setAttribute("aria-expanded", String(state.pairsExpanded));
    expBtn.textContent = state.pairsExpanded ? t("collapsePairs") : t("expandPairs");
  }

  /* ---- Rendering: Cast Directory ---- */
  function renderCast() {
    const grid = $("cast-grid");
    grid.innerHTML = "";
    DATA.HEROINES.forEach((h) => {
      const card = document.createElement("article");
      card.className = "cast-card" + (h.id === state.heroId ? " is-active" : "");
      const role = state.lang === "en" ? h.archetypeEn : h.archetypeJa;
      const oshi = state.oshiId === h.id ? `<span class="cast-oshi-badge">${escapeHtml(t("oshiBadge"))}</span>` : "";

      card.innerHTML = `
        <button type="button" class="cast-select-btn" data-select-cast="${h.id}">
          <span class="cast-thumb-wrap">
            <img src="${assetPath(`./assets/heroines/closeup_${h.pad}.webp`)}" alt="${escapeHtml(heroDisplayName(h))}" loading="lazy" decoding="async">
          </span>
          <span class="cast-body">
            <span class="cast-head-row">
              <span class="cast-no">${h.no} · ${h.vol}</span>
              <span class="emblem-box cast-emblem-badge" aria-hidden="true">${renderEmblemImg(h)}</span>
            </span>
            <h3 class="cast-name">${escapeHtml(heroDisplayName(h))}</h3>
            <p class="cast-role">${escapeHtml(role)}</p>
          </span>
        </button>
        <div class="cast-card-foot">
          <a class="cast-novel-link" href="./game.html?mode=novel&hero=${h.id}">${escapeHtml(t("toNovel"))}</a>
          ${oshi}
        </div>
      `;
      card.querySelector("[data-select-cast]").addEventListener("click", () => {
        selectHero(h.id, { userInitiated: true });
        $("stage").scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      });
      grid.appendChild(card);
    });
  }

  /* ---- Audio Exclusive Controller ---- */
  function stopAudio(resetTime = false) {
    audioEl.pause();
    if (resetTime) {
      try { audioEl.currentTime = 0; } catch {}
    }
    state.isPlaying = false;
    syncAudioUI();
  }

  function startAudioSource({ kind, heroId, variant, url, durationSec, title }) {
    if (!url) return;
    const isSame = state.audioKind === kind && state.audioUrl === url;
    if (!isSame) {
      audioEl.pause();
      audioEl.src = url;
      state.audioKind = kind;
      state.audioHeroId = heroId;
      state.audioVariant = variant;
      state.audioUrl = url;
      state.audioDuration = durationSec || 0;
      state.audioTitle = title;
      state.audioSourceKey = `${kind}:${heroId}:${variant}`;
    }
    // Reveal dock on first play or reopen if dismissed
    if (!state.dockActivated || state.dockDismissed) {
      state.dockActivated = true;
      state.dockDismissed = false;
      $("music-dock").hidden = false;
      $("dock-reopen-btn").hidden = true;
      document.body.classList.remove("dock-hidden");
    }
    const p = audioEl.play();
    state.isPlaying = true;
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        state.isPlaying = false;
        syncAudioUI();
      });
    }
    syncAudioUI();
  }

  function toggleTrack(heroId, variant) {
    const { url, durationSec } = getSongUrl(heroId, variant);
    if (!url) return;
    const isSameActive = state.isPlaying && state.audioKind === "track" && state.audioUrl === url;
    if (isSameActive) {
      stopAudio(false);
      return;
    }
    startAudioSource({
      kind: "track",
      heroId,
      variant,
      url,
      durationSec,
      title: buildTrackLabel(heroId, variant)
    });
  }

  function toggleVoice(heroId) {
    const url = assetPath(DATA.VOICE_MAP[String(heroId)]);
    if (!url) return;
    const isSameActive = state.isPlaying && state.audioKind === "voice" && state.audioHeroId === heroId;
    if (isSameActive) {
      stopAudio(true);
      return;
    }
    const h = getHero(heroId);
    startAudioSource({
      kind: "voice",
      heroId,
      variant: "jp",
      url,
      durationSec: 0,
      title: `${h.no} ${heroDisplayName(h)} — ${t("dockVoiceLabel")}`
    });
  }

  function syncAudioUI() {
    const dock = $("music-dock");
    dock.classList.toggle("is-active", state.isPlaying);
    dock.classList.toggle("is-idle", !state.isPlaying);
    if (!state.dockActivated && !state.isPlaying) {
      dock.hidden = true;
      document.body.classList.add("dock-hidden");
    }

    if (state.audioKind === "voice") {
      const h = getHero(state.audioHeroId);
      $("dock-title").textContent = `${h.no} ${heroDisplayName(h)} — ${t("dockVoiceLabel")}`;
      $("dock-sub").textContent = state.isPlaying ? t("dockVoicePlaying") : t("dockPaused");
      $("dock-variants").style.display = "none";
    } else {
      $("dock-title").textContent = buildTrackLabel(state.audioHeroId, state.audioVariant);
      $("dock-sub").textContent = state.isPlaying
        ? `${t("dockPlaying")} · ${t("aiAudioLabel")}`
        : (audioEl.currentTime > 0 ? t("dockPaused") : t("dockIdle"));
      $("dock-variants").style.display = "inline-flex";
      document.querySelectorAll("[data-dock-variant]").forEach((btn) => {
        const v = btn.getAttribute("data-dock-variant");
        const active = v === state.audioVariant;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
    }

    $("dock-play-btn").textContent = state.isPlaying ? t("dockPause") : t("dockPlay");
    updateDockTime();
    renderStageAudioButtonsOnly();
    renderTracklist();
  }

  function renderStageAudioButtonsOnly() {
    const h = getHero(state.heroId);
    const voiceUrl = DATA.VOICE_MAP[String(h.id)];
    const voiceActive = state.isPlaying && state.audioKind === "voice" && state.audioHeroId === h.id;
    const voiceBtn = $("voice-play-btn");
    if (voiceBtn) {
      voiceBtn.disabled = !voiceUrl;
      voiceBtn.classList.toggle("is-active", voiceActive);
      $("voice-btn-label").textContent = !voiceUrl ? t("voiceUnavailable") : (voiceActive ? t("stopVoice") : t("playVoice"));
    }
    const stageSongPlaying =
      state.isPlaying &&
      state.audioKind === "track" &&
      state.audioHeroId === h.id &&
      state.audioVariant === state.stageVariant;
    const spBtn = $("stage-song-play-btn");
    if (spBtn) {
      spBtn.textContent = stageSongPlaying ? t("pauseTheme") : t("playTheme");
      spBtn.classList.toggle("is-active", stageSongPlaying);
    }
  }

  function updateDockTime() {
    const cur = audioEl.currentTime || 0;
    const dur = Number.isFinite(audioEl.duration) && audioEl.duration > 0
      ? audioEl.duration
      : state.audioDuration;
    $("dock-time").textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
  }

  /* ---- Hero Selection & Auto Rotate ---- */
  function selectHero(id, opts = {}) {
    if (id < 1 || id > 10) return;
    state.heroId = id;
    state.motionIndex = 0;
    renderRail();
    renderStage();
    renderCast();
    if (opts.userInitiated && state.autoRotate) {
      restartAutoTimer();
    }
  }

  function updateAutoButton() {
    const btn = $("stage-auto-btn");
    btn.classList.toggle("is-active", state.autoRotate);
    btn.setAttribute("aria-pressed", String(state.autoRotate));
    btn.textContent = state.autoRotate ? t("autoOn") : t("autoOff");
  }

  function restartAutoTimer() {
    if (state.autoTimer) window.clearInterval(state.autoTimer);
    if (!state.autoRotate) return;
    state.autoTimer = window.setInterval(() => {
      const nextId = state.heroId >= 10 ? 1 : state.heroId + 1;
      selectHero(nextId);
    }, 5500);
  }

  /* ---- Lightbox ---- */
  function openLightbox(items, startIndex, triggerEl) {
    if (!items || items.length === 0) return;
    state.lbItems = items;
    state.lbIndex = startIndex || 0;
    state.lbPrevFocus = triggerEl || document.activeElement;
    renderLightboxItem();
    const lb = $("lightbox");
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    $("lightbox-close").focus();
  }

  function closeLightbox() {
    const lb = $("lightbox");
    if (lb.hidden) return;
    lb.hidden = true;
    document.body.style.overflow = "";
    if (state.lbPrevFocus && typeof state.lbPrevFocus.focus === "function") {
      state.lbPrevFocus.focus();
    }
    state.lbPrevFocus = null;
  }

  function renderLightboxItem() {
    const item = state.lbItems[state.lbIndex];
    if (!item) return;
    const img = $("lightbox-img");
    img.src = item.src;
    img.alt = item.caption || "";
    $("lightbox-caption").textContent = item.caption || "";
    const loreEl = $("lightbox-lore");
    if (loreEl) {
      const loreText = item.lore || "";
      loreEl.textContent = loreText;
      loreEl.hidden = !loreText;
    }
    const multi = state.lbItems.length > 1;
    $("lightbox-prev").hidden = !multi;
    $("lightbox-next").hidden = !multi;
  }

  function stepLightbox(delta) {
    if (state.lbItems.length <= 1) return;
    state.lbIndex = (state.lbIndex + delta + state.lbItems.length) % state.lbItems.length;
    renderLightboxItem();
  }

  /* ---- Language Switch ---- */
  function setLang(lang) {
    if (lang !== "ja" && lang !== "en") return;
    if (ASSET_BASE === ".." && lang === "ja") {
      window.location.href = "../index.html";
      return;
    }
    state.lang = lang;
    applyStaticI18n();
    renderRail();
    renderStage();
    renderNewYear();
    renderPairs();
    renderCast();
    syncAudioUI();
  }

  /* ---- Utility ---- */
  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ---- Event Wiring ---- */
  function bindEvents() {
    // Language switch
    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.getAttribute("data-set-lang")));
    });

    // Mobile drawer
    const menuToggle = $("menu-toggle");
    const drawer = $("mobile-drawer");
    menuToggle.addEventListener("click", () => {
      const open = drawer.hidden;
      drawer.hidden = !open;
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    // Auto rotate toggle
    $("stage-auto-btn").addEventListener("click", () => {
      state.autoRotate = !state.autoRotate;
      updateAutoButton();
      if (state.autoRotate) restartAutoTimer();
      else if (state.autoTimer) window.clearInterval(state.autoTimer);
    });

    // View mode tabs (closeup / full / motion)
    document.querySelectorAll("[data-view-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-view-mode");
        if (mode === "motion" && !(DATA.MOTION_MAP[String(state.heroId)] || []).length) return;
        state.viewMode = mode;
        renderStage();
      });
    });

    // Stage zoom button
    $("stage-zoom-btn").addEventListener("click", (e) => {
      const h = getHero(state.heroId);
      const motions = DATA.MOTION_MAP[String(h.id)] || [];
      let src = assetPath(`./assets/heroines/closeup_${h.pad}.webp`);
      let modeLabel = t("viewCloseup");
      if (state.viewMode === "full") {
        src = assetPath(`./assets/heroines/full_${h.pad}.webp`);
        modeLabel = t("viewFull");
      } else if (state.viewMode === "motion" && motions.length > 0) {
        src = assetPath(motions[state.motionIndex].poster);
        modeLabel = t("viewMotion");
      }
      openLightbox([{ src, caption: I18N[state.lang].stageZoomCaption(heroDisplayName(h), modeLabel) }], 0, e.currentTarget);
    });

    // Voice play
    $("voice-play-btn").addEventListener("click", () => toggleVoice(state.heroId));

    // Oshi toggle
    $("oshi-toggle-btn").addEventListener("click", () => {
      state.oshiId = state.oshiId === state.heroId ? 0 : state.heroId;
      saveOshi(state.oshiId);
      renderRail();
      renderStage();
      renderCast();
    });

    // Stage solo variant tabs
    document.querySelectorAll("[data-stage-variant]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.stageVariant = btn.getAttribute("data-stage-variant");
        renderStage();
      });
    });

    // Stage solo play
    $("stage-song-play-btn").addEventListener("click", () => {
      toggleTrack(state.heroId, state.stageVariant);
    });

    // Special All-10 Chorus buttons
    document.querySelectorAll("[data-play-special]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const v = btn.getAttribute("data-play-special");
        toggleTrack(0, v);
      });
    });

    // Pairs expand toggle
    $("pairs-expand-btn").addEventListener("click", () => {
      state.pairsExpanded = !state.pairsExpanded;
      renderPairs();
    });

    // Static lightbox triggers (gallery, chorus covers, Vee)
    document.querySelectorAll("[data-lightbox-img]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.getAttribute("data-lightbox-img");
        const cap = state.lang === "en"
          ? btn.getAttribute("data-lightbox-cap-en")
          : btn.getAttribute("data-lightbox-cap-ja");
        const lore = state.lang === "en"
          ? btn.getAttribute("data-lightbox-lore-en")
          : btn.getAttribute("data-lightbox-lore-ja");
        openLightbox([{ src, caption: cap || "", lore: lore || "" }], 0, btn);
      });
    });

    // Dock controls
    $("dock-play-btn").addEventListener("click", () => {
      if (state.isPlaying) {
        stopAudio(false);
      } else if (state.audioKind === "voice") {
        toggleVoice(state.audioHeroId);
      } else {
        toggleTrack(state.audioHeroId, state.audioVariant);
      }
    });

    document.querySelectorAll("[data-dock-variant]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const v = btn.getAttribute("data-dock-variant");
        if (state.audioKind !== "track") {
          state.audioHeroId = state.heroId;
        }
        state.audioVariant = v;
        if (state.isPlaying) {
          const { url, durationSec } = getSongUrl(state.audioHeroId, v);
          startAudioSource({
            kind: "track",
            heroId: state.audioHeroId,
            variant: v,
            url,
            durationSec,
            title: buildTrackLabel(state.audioHeroId, v)
          });
        } else {
          const { url, durationSec } = getSongUrl(state.audioHeroId, v);
          state.audioKind = "track";
          state.audioUrl = url;
          state.audioDuration = durationSec;
          syncAudioUI();
        }
      });
    });

    $("dock-close-btn").addEventListener("click", () => {
      stopAudio(false);
      state.dockDismissed = true;
      $("music-dock").hidden = true;
      $("dock-reopen-btn").hidden = false;
      document.body.classList.add("dock-hidden");
    });

    $("dock-reopen-btn").addEventListener("click", () => {
      state.dockDismissed = false;
      $("music-dock").hidden = false;
      $("dock-reopen-btn").hidden = true;
      document.body.classList.remove("dock-hidden");
    });

    // Shared audio element events
    audioEl.addEventListener("timeupdate", updateDockTime);
    audioEl.addEventListener("loadedmetadata", updateDockTime);
    audioEl.addEventListener("ended", () => {
      state.isPlaying = false;
      try { audioEl.currentTime = 0; } catch {}
      syncAudioUI();
    });
    audioEl.addEventListener("pause", () => {
      if (state.isPlaying) {
        state.isPlaying = false;
        syncAudioUI();
      }
    });

    // Lightbox events
    $("lightbox-backdrop").addEventListener("click", closeLightbox);
    $("lightbox-close").addEventListener("click", closeLightbox);
    $("lightbox-prev").addEventListener("click", () => stepLightbox(-1));
    $("lightbox-next").addEventListener("click", () => stepLightbox(1));

    document.addEventListener("keydown", (e) => {
      if ($("lightbox").hidden) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") stepLightbox(-1);
      else if (e.key === "ArrowRight") stepLightbox(1);
    });
  }

  /* ---- Init ---- */
  function init() {
    applyStaticI18n();
    renderRail();
    renderStage();
    renderTracklist();
    renderNewYear();
    renderPairs();
    renderCast();
    syncAudioUI();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
