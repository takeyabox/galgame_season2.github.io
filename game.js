(function () {
  "use strict";

  const scenario = window.SCENARIO_DATA;
  const weekly_system = scenario && scenario.weekly_system;

  if (!scenario || !weekly_system) {
    document.body.innerHTML = "<p style=\"padding:2rem;color:white\">scenario.js を読み込めませんでした。</p>";
    return;
  }

  const STORAGE_PREFIX = "shibaura_gakuen_";
  const QUICK_SAVE_KEY = STORAGE_PREFIX + "save_quick";
  const AUTO_SAVE_KEY = STORAGE_PREFIX + "save_auto";
  const SETTINGS_KEY = STORAGE_PREFIX + "settings";
  const START_SECTION_KEY = "C01-1";
  const HISTORY_LIMIT = 120;

  const CHARACTER_NAMES = Object.freeze({
    natsumi: "夏海 颯真",
    juri: "高橋 珠梨",
    souka: "竹重 奏花",
    shokiko: "谷藤 翔希子",
    miyuki: "高杉 美由紀",
    shoji: "吉本 湘爾",
  });

  const SPEAKER_ROMAJI = Object.freeze({
    "颯真": "SOUMA",
    "珠梨": "JURI",
    "奏花": "SOUKA",
    "翔希子": "SHOKIKO",
    "美由紀": "MIYUKI",
    "湘爾": "SHOJI",
    "ナレーション": "NARRATION",
  });

  const ROUTE_CONFIG = Object.freeze({
    J: {
      heroine: "珠梨",
      route_name: "珠梨ルート",
      invitation_title: "珠梨ルート成立",
      start_section: "J1",
      bad_section: "JB",
      valentine_section: "JV",
      common_affection: 180,
      final_affection: 650,
      stats: { 話術: 200, 容姿: 120, 魅力: 45 },
    },
    K: {
      heroine: "奏花",
      route_name: "奏花ルート",
      invitation_title: "奏花ルート成立",
      start_section: "K1",
      bad_section: "KB",
      valentine_section: "KV",
      common_affection: 145,
      final_affection: 710,
      stats: { 容姿: 145, 運動: 100, 魅力: 40 },
    },
    T: {
      heroine: "翔希子",
      route_name: "翔希子ルート",
      invitation_title: "翔希子ルート成立",
      start_section: "T1",
      bad_section: "TB",
      valentine_section: "TV",
      common_affection: 60,
      final_affection: 720,
      stats: { 運動: 130, 話術: 110, 魅力: 25 },
    },
    M: {
      heroine: "美由紀",
      route_name: "美由紀ルート",
      invitation_title: "美由紀ルート成立",
      start_section: "M1",
      bad_section: "MB",
      valentine_section: "MV",
      common_affection: 185,
      final_affection: 755,
      stats: { 魅力: 215, 知識: 140 },
    },
    Y: {
      heroine: "湘爾",
      route_name: "湘爾ルート",
      invitation_title: "湘爾ルート成立",
      start_section: "Y1",
      bad_section: "YB",
      valentine_section: "YV",
      common_affection: 125,
      final_affection: 530,
      stats: { 知識: 115, 容姿: 110, 魅力: 90 },
    },
  });

  const INITIAL_STATS = Object.freeze({
    運動: 20,
    知識: 20,
    話術: 20,
    容姿: 20,
    魅力: 10,
    所持金: 18000,
    クラス友好度: 50,
    体力: 100,
  });

  const STAT_CAPS = Object.freeze({
    運動: 280,
    知識: 280,
    話術: 280,
    容姿: 280,
    魅力: 280,
    所持金: 99999,
    クラス友好度: 100,
    体力: 100,
  });

  const DEFAULT_SETTINGS = Object.freeze({
    text_speed: 26,
    auto_delay: 1700,
    sound_enabled: true,
    text_scale: 1,
  });

  const elements = {
    game_shell: document.getElementById("game_shell"),
    title_screen: document.getElementById("title_screen"),
    game_screen: document.getElementById("game_screen"),
    ending_screen: document.getElementById("ending_screen"),
    ending_title: document.getElementById("ending_title"),
    ending_description: document.getElementById("ending_description"),
    scene_background: document.getElementById("scene_background"),
    sprite_left: document.getElementById("sprite_left"),
    sprite_center: document.getElementById("sprite_center"),
    sprite_right: document.getElementById("sprite_right"),
    chapter_title: document.getElementById("chapter_title"),
    chapter_splash: document.getElementById("chapter_splash"),
    chapter_splash_route: document.getElementById("chapter_splash_route"),
    chapter_splash_title: document.getElementById("chapter_splash_title"),
    week_value: document.getElementById("week_value"),
    date_value: document.getElementById("date_value"),
    slot_value: document.getElementById("slot_value"),
    weekly_panel: document.getElementById("weekly_panel"),
    weekly_kicker: document.getElementById("weekly_kicker"),
    weekly_title: document.getElementById("weekly_title"),
    weekly_note: document.getElementById("weekly_note"),
    weekly_energy_value: document.getElementById("weekly_energy_value"),
    weekly_money_value: document.getElementById("weekly_money_value"),
    weekly_category_tabs: document.getElementById("weekly_category_tabs"),
    weekly_action_grid: document.getElementById("weekly_action_grid"),
    weekly_back_button: document.getElementById("weekly_back_button"),
    dialogue_box: document.getElementById("dialogue_box"),
    dialogue_text: document.getElementById("dialogue_text"),
    speaker_name: document.getElementById("speaker_name"),
    speaker_name_jp: document.getElementById("speaker_name_jp"),
    speaker_name_en: document.getElementById("speaker_name_en"),
    next_indicator: document.getElementById("next_indicator"),
    choice_panel: document.getElementById("choice_panel"),
    choice_prompt: document.getElementById("choice_prompt"),
    choice_list: document.getElementById("choice_list"),
    choice_confirm_button: document.getElementById("choice_confirm_button"),
    energy_button: document.getElementById("energy_button"),
    energy_value: document.getElementById("energy_value"),
    money_value: document.getElementById("money_value"),
    auto_button: document.getElementById("auto_button"),
    skip_button: document.getElementById("skip_button"),
    modal_layer: document.getElementById("modal_layer"),
    modal_card: document.getElementById("modal_card"),
    modal_kicker: document.getElementById("modal_kicker"),
    modal_title: document.getElementById("modal_title"),
    modal_content: document.getElementById("modal_content"),
    toast: document.getElementById("toast"),
    continue_button: document.getElementById("continue_button"),
  };

  const sprite_elements = Object.freeze({
    left: elements.sprite_left,
    center: elements.sprite_center,
    right: elements.sprite_right,
  });

  let game_state = create_new_state();
  let settings = load_settings();
  let typing_timer = null;
  let typing_text = "";
  let typing_position = 0;
  let auto_timer = null;
  let toast_timer = null;
  let splash_timer = null;
  let is_processing = false;
  let selected_multi_options = new Set();
  let audio_context = null;

  function create_new_state() {
    return {
      version: 1,
      current_index: 0,
      current_node_id: null,
      background: "classroom_day.png",
      sprites: {
        left: null,
        center: null,
        right: null,
      },
      current_speaker_character_id: null,
      stats: { ...INITIAL_STATS },
      affection: {
        珠梨: 0,
        奏花: 0,
        翔希子: 0,
        美由紀: 0,
        湘爾: 0,
      },
      route_stats: {},
      flags: [],
      inventory: [],
      history: [],
      chapter_title: "四月のオフサイド",
      chapter_key: START_SECTION_KEY,
      active_route: null,
      awaiting_choice_id: null,
      branch_runtime: null,
      last_condition: null,
      completed: false,
      ending_title: null,
      calendar_phase: "common",
      calendar_month_index: 0,
      calendar_week_index: 0,
      calendar_slot_index: 0,
      current_date: "4月8日",
      current_week_label: "4月 第1週",
      current_slot_label: "平日行動1",
      awaiting_weekly_action: false,
      weekly_action_category: "すべて",
      action_counts: {},
      visit_counts: {
        珠梨: 0,
        奏花: 0,
        翔希子: 0,
        美由紀: 0,
        湘爾: 0,
      },
      visit_affection: {
        珠梨: 0,
        奏花: 0,
        翔希子: 0,
        美由紀: 0,
        湘爾: 0,
      },
      date_counts: {
        amusement_park: 0,
        three_dimensional_maze: 0,
        shopping_street: 0,
        movie_theater: 0,
        game_arcade: 0,
      },
      active_visit: null,
      active_date: null,
      scheduled_runtime: null,
      system_dialogue: null,
      system_resume: null,
      force_rest_next: false,
      monthly_judgment: {
        month: null,
        status: "normal",
      },
      monthly_history: [],
      played_at: Date.now(),
    };
  }

  function load_settings() {
    try {
      const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY));
      return { ...DEFAULT_SETTINGS, ...(saved || {}) };
    } catch (error) {
      return { ...DEFAULT_SETTINGS };
    }
  }

  function save_settings() {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }

  function apply_settings() {
    elements.game_shell.style.setProperty("--text-scale", String(settings.text_scale));
    elements.dialogue_text.style.fontSize = `calc(clamp(0.92rem, 1.55vw, 1.34rem) * ${settings.text_scale})`;
  }

  function clamp(value, minimum, maximum) {
    return Math.min(maximum, Math.max(minimum, value));
  }

  function escape_html(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function get_section_by_title(title) {
    return scenario.sections.find((section) => section.title === title) || null;
  }

  function get_section_for_node(node) {
    return node && node.section_uid ? scenario.get_section(node.section_uid) : null;
  }

  function format_number(value) {
    return new Intl.NumberFormat("ja-JP").format(value);
  }

  function play_ui_sound(pitch) {
    if (!settings.sound_enabled) {
      return;
    }

    try {
      if (!audio_context) {
        audio_context = new (window.AudioContext || window.webkitAudioContext)();
      }
      const oscillator = audio_context.createOscillator();
      const gain = audio_context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = pitch || 520;
      gain.gain.setValueAtTime(0.025, audio_context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audio_context.currentTime + 0.055);
      oscillator.connect(gain);
      gain.connect(audio_context.destination);
      oscillator.start();
      oscillator.stop(audio_context.currentTime + 0.06);
    } catch (error) {
      settings.sound_enabled = false;
    }
  }

  function show_toast(message, duration) {
    window.clearTimeout(toast_timer);
    elements.toast.textContent = message;
    elements.toast.classList.remove("is-hidden");
    toast_timer = window.setTimeout(() => {
      elements.toast.classList.add("is-hidden");
    }, duration || 1800);
  }

  function update_hud() {
    elements.energy_value.textContent = String(game_state.stats.体力);
    elements.money_value.textContent = `${format_number(game_state.stats.所持金)}円`;
    elements.week_value.textContent = game_state.current_week_label || "予定";
    elements.date_value.textContent = game_state.current_date || "—";
    elements.slot_value.textContent = game_state.current_slot_label || "—";
    elements.weekly_energy_value.textContent = String(game_state.stats.体力);
    elements.weekly_money_value.textContent = `${format_number(game_state.stats.所持金)}円`;
    elements.chapter_title.textContent = game_state.chapter_title || "芝浦学園";
    elements.energy_button.classList.toggle("is-low", game_state.stats.体力 <= 20);
  }

  function set_screen(screen_name) {
    elements.title_screen.classList.toggle("is-hidden", screen_name !== "title");
    elements.game_screen.classList.toggle("is-hidden", screen_name !== "game");
    elements.ending_screen.classList.toggle("is-hidden", screen_name !== "ending");
  }

  function new_game() {
    stop_automatic_modes();
    game_state = create_new_state();
    apply_scene_state();
    set_screen("game");
    start_current_calendar_slot();
    play_ui_sound(620);
  }

  function apply_scene_state() {
    set_background(game_state.background, true);
    Object.keys(sprite_elements).forEach((position) => {
      const sprite = game_state.sprites[position];
      if (sprite) {
        set_sprite(position, sprite, true);
      } else {
        clear_sprite(position);
      }
    });
    update_character_speaking_state(game_state.current_speaker_character_id);
    update_hud();
  }

  function update_character_speaking_state(character_id) {
    const active_character_id = character_id || null;
    game_state.current_speaker_character_id = active_character_id;

    Object.values(sprite_elements).forEach((element) => {
      const sprite_character_id = element.dataset.character || null;
      const is_visible = !element.classList.contains("is-hidden");
      const has_active_speaker = Boolean(active_character_id && is_visible);
      element.classList.toggle(
        "is-speaking",
        has_active_speaker && sprite_character_id === active_character_id
      );
      element.classList.toggle(
        "is-listening",
        has_active_speaker && sprite_character_id !== active_character_id
      );
    });
  }

  function set_background(file_name, immediate) {
    if (!file_name) {
      return;
    }

    game_state.background = file_name;
    const asset_path = `assets/background/${file_name}`;
    if (immediate || elements.scene_background.src.endsWith(asset_path)) {
      elements.scene_background.src = asset_path;
      return;
    }

    elements.scene_background.classList.add("is-changing");
    const preload = new Image();
    preload.onload = () => {
      elements.scene_background.src = asset_path;
      requestAnimationFrame(() => {
        elements.scene_background.classList.remove("is-changing");
      });
    };
    preload.onerror = () => {
      elements.scene_background.classList.remove("is-changing");
    };
    preload.src = asset_path;
  }

  function set_sprite(position, sprite, immediate) {
    const element = sprite_elements[position];
    if (!element || !sprite || !sprite.file_name) {
      return;
    }

    const changed_character = element.dataset.character !== sprite.character_id;
    game_state.sprites[position] = {
      file_name: sprite.file_name,
      asset_path: sprite.asset_path || `assets/characters/${sprite.file_name}`,
      character_id: sprite.character_id,
      expression: sprite.expression,
    };

    element.src = game_state.sprites[position].asset_path;
    element.alt = CHARACTER_NAMES[sprite.character_id] || "キャラクター";
    element.dataset.character = sprite.character_id || "";
    element.dataset.expression = sprite.expression || "";
    element.classList.remove("is-hidden");
    update_character_speaking_state(game_state.current_speaker_character_id);

    if (!immediate && changed_character) {
      element.classList.add("is-entering");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => element.classList.remove("is-entering"));
      });
    }
  }

  function clear_sprite(position) {
    const element = sprite_elements[position];
    if (!element) {
      return;
    }
    game_state.sprites[position] = null;
    element.classList.add("is-hidden");
    element.removeAttribute("src");
    element.alt = "";
    delete element.dataset.character;
    delete element.dataset.expression;
    element.classList.remove("is-speaking", "is-listening");
  }

  function get_calendar_months() {
    return game_state.calendar_phase === "route"
      ? weekly_system.route_months
      : weekly_system.common_months;
  }

  function get_current_calendar_context() {
    const months = get_calendar_months();
    const month = months[game_state.calendar_month_index];
    const week = month && month.weeks[game_state.calendar_week_index];
    const slot = week && week.slots[game_state.calendar_slot_index];
    return { months, month, week, slot };
  }

  function get_section_by_reference(reference) {
    return scenario.get_section(reference) || get_section_by_title(reference);
  }

  function is_route_bad(route_key) {
    const rule = weekly_system.route_bad_rules[route_key];
    if (!rule) {
      return false;
    }

    if ((rule.flags || []).some((flag) => game_state.flags.includes(flag))) {
      return true;
    }

    const route_stat_results = Object.entries(rule.route_stats || {}).map(([name, value]) => (
      (game_state.route_stats[name] || 0) >= value
    ));
    if (route_stat_results.length === 0) {
      return false;
    }
    return rule.route_stat_mode === "any"
      ? route_stat_results.some(Boolean)
      : route_stat_results.every(Boolean);
  }

  function get_valentine_bad_section(route_key) {
    const route = ROUTE_CONFIG[route_key];
    if (!route) {
      return null;
    }
    const valentine_section = scenario.get_section(route.valentine_section);
    if (!valentine_section) {
      return null;
    }
    return valentine_section.child_uids
      .map((section_uid) => scenario.get_section(section_uid))
      .find((section) => section && /^条件不足/.test(section.title)) || null;
  }

  function get_valentine_resolution(route_key) {
    if (route_key === "N") {
      return {
        section_reference: "N00",
        heroine: null,
        outcome: "bad",
      };
    }

    const route = ROUTE_CONFIG[route_key];
    if (!route) {
      return null;
    }
    if (is_route_bad(route_key)) {
      return {
        section_reference: route.bad_section,
        heroine: route.heroine,
        outcome: "bad",
      };
    }
    if (!route_requirements_met(route_key, true)) {
      const bad_section = get_valentine_bad_section(route_key);
      return {
        section_reference: bad_section ? bad_section.uid : route.bad_section,
        heroine: route.heroine,
        outcome: "bad",
      };
    }
    return {
      section_reference: route.valentine_section,
      heroine: route.heroine,
      outcome: "happy",
    };
  }

  function start_valentine_resolution() {
    const resolution = get_valentine_resolution(game_state.active_route);
    if (!resolution) {
      return false;
    }
    game_state.current_date = "2月14日";
    game_state.current_week_label = "2月 第2週";
    game_state.current_slot_label = "休日行動1";
    update_hud();
    start_scheduled_event({
      section_key: resolution.section_reference,
      title: resolution.outcome === "happy"
        ? `${resolution.heroine}バレンタイン・ハッピーエンド`
        : `${resolution.heroine || "共通ルート"}バレンタイン・バッドエンド`,
      heroines: resolution.heroine ? [resolution.heroine] : [],
      tags: ["valentine_ending"],
    });
    return true;
  }

  function get_route_event_tags(section_key) {
    const tags = [];
    if (/^[JKTMY][1-5]$/.test(section_key)) {
      tags.push("culture_prep");
    }
    if (/^(J5|K6|T4|M6|Y4)$/.test(section_key)) {
      tags.push("class_event", "school_event", "major_event", "support_eligible");
    }
    if (/^(J7|K8|T7|M8|Y8)$/.test(section_key)) {
      tags.push("major_event");
    }
    return tags;
  }

  function resolve_calendar_slot(slot) {
    if (!slot || slot.kind !== "route") {
      return slot;
    }

    const route_key = game_state.active_route;
    if (slot.date === "2月14日") {
      const resolution = get_valentine_resolution(route_key);
      if (!resolution) {
        return { ...slot, kind: "free" };
      }
      const section = get_section_by_reference(resolution.section_reference);
      return {
        ...slot,
        kind: "event",
        section_key: resolution.section_reference,
        title: resolution.outcome === "happy"
          ? `${resolution.heroine}バレンタイン・ハッピーエンド`
          : `${resolution.heroine || "共通ルート"}バレンタイン・バッドエンド`,
        heroines: resolution.heroine ? [resolution.heroine] : [],
        tags: ["valentine_ending"],
        section_title: section ? section.title : null,
      };
    }

    const route_entry = slot.events_by_route[route_key];
    if (!route_entry) {
      return { ...slot, kind: "free" };
    }

    const bad_route = is_route_bad(route_key);
    const route_entries = Array.isArray(route_entry)
      ? route_entry
      : (Array.isArray(route_entry.events) ? route_entry.events : [route_entry]);
    const normalized_entries = route_entries
      .map((entry) => (
        typeof entry === "string" ? { section_key: entry } : entry
      ))
      .filter((entry) => !(
        (entry.condition === "bad" && !bad_route)
        || (entry.condition === "not_bad" && bad_route)
        || entry.section_key === ROUTE_CONFIG[route_key]?.bad_section
      ));
    if (normalized_entries.length === 0) {
      return { ...slot, kind: "free" };
    }

    const route = ROUTE_CONFIG[route_key];
    const resolved_events = normalized_entries.map((entry) => {
      const section = get_section_by_reference(entry.section_key);
      return {
        ...slot,
        date: entry.date || slot.date,
        kind: "event",
        section_key: entry.section_key,
        title: section
          ? section.title.replace(/^[A-Z]{1,3}[\dA-Z-]*[　\s]+/, "")
          : entry.section_key,
        heroines: route ? [route.heroine] : [],
        tags: get_route_event_tags(entry.section_key),
      };
    });
    return {
      ...resolved_events[0],
      pending_route_events: resolved_events.slice(1),
    };
  }

  function set_calendar_hud(month, week, slot) {
    game_state.current_date = slot.date;
    game_state.current_week_label = `${month.label} 第${week.week}週`;
    game_state.current_slot_label = slot.slot_label;
    update_hud();
  }

  function start_current_calendar_slot() {
    if (game_state.completed) {
      return;
    }

    const context = get_current_calendar_context();
    if (!context.month || !context.week || !context.slot) {
      start_valentine_resolution();
      return;
    }

    const slot = resolve_calendar_slot(context.slot);
    set_calendar_hud(context.month, context.week, slot);
    game_state.awaiting_weekly_action = false;
    game_state.system_dialogue = null;
    game_state.system_resume = null;

    if (slot.kind === "event") {
      start_scheduled_event(slot);
      return;
    }

    if (game_state.force_rest_next) {
      const rest_action = weekly_system.free_actions.find((action) => action.id === "rest_home");
      game_state.force_rest_next = false;
      perform_free_action(rest_action, true);
      return;
    }

    show_weekly_panel();
  }

  function advance_calendar_position() {
    const context = get_current_calendar_context();
    if (!context.month || !context.week) {
      start_valentine_resolution();
      return;
    }

    game_state.calendar_slot_index += 1;
    if (game_state.calendar_slot_index < context.week.slots.length) {
      start_current_calendar_slot();
      return;
    }

    game_state.calendar_slot_index = 0;
    game_state.calendar_week_index += 1;
    if (game_state.calendar_week_index < context.month.weeks.length) {
      start_current_calendar_slot();
      return;
    }

    game_state.calendar_week_index = 0;
    game_state.calendar_month_index += 1;

    if (!context.month.transition_only) {
      run_month_end_judgment(context.month.label);
      return;
    }

    start_current_calendar_slot();
  }

  function start_scheduled_event(slot) {
    const section = get_section_by_reference(slot.section_key);
    if (!section) {
      show_toast(`${slot.section_key} のシナリオが見つかりません`);
      advance_calendar_position();
      return;
    }

    const tags = slot.tags || [];
    game_state.scheduled_runtime = {
      type: "event",
      section_key: slot.section_key,
      end_index: section.end_index,
      tags,
      heroines: slot.heroines || [],
      exhausted: false,
      exhaustion_penalty_applied: false,
      pending_route_events: slot.pending_route_events || [],
    };
    if (tags.includes("valentine_ending")) {
      game_state.chapter_title = slot.title;
      game_state.chapter_key = slot.section_key;
      update_hud();
    }
    game_state.awaiting_weekly_action = false;
    elements.weekly_panel.classList.add("is-hidden");
    elements.dialogue_box.classList.remove("is-hidden");

    if (
      game_state.monthly_judgment.status === "isolation"
      && tags.includes("culture_prep")
    ) {
      apply_numeric_change("体力", -5);
      show_toast("孤立状態：文化祭準備の体力消費+5", 2200);
    }

    if (game_state.stats.体力 === 0 && tags.includes("major_event")) {
      apply_event_exhaustion_penalty();
    }

    game_state.current_index = section.start_index;
    process_from(section.start_index);
  }

  function apply_event_exhaustion_penalty() {
    const runtime = game_state.scheduled_runtime;
    if (!runtime || runtime.exhaustion_penalty_applied) {
      return;
    }
    runtime.exhausted = true;
    runtime.exhaustion_penalty_applied = true;
    runtime.heroines.forEach((heroine) => {
      if (Object.prototype.hasOwnProperty.call(game_state.affection, heroine)) {
        game_state.affection[heroine] = clamp(game_state.affection[heroine] - 10, 0, 800);
      }
    });
    update_hud();
    show_toast("体力0：行事後半に参加できず、関連好感度-10", 2600);
  }

  function finish_scheduled_content() {
    const runtime = game_state.scheduled_runtime;
    game_state.scheduled_runtime = null;

    if (!runtime) {
      advance_calendar_position();
      return;
    }

    if (runtime.type === "date") {
      const active_date = game_state.active_date;
      game_state.active_date = null;
      if (active_date) {
        apply_numeric_change(`${active_date.heroine}好感度`, active_date.affection_gain);
        update_hud();
        show_system_dialogue(
          `${active_date.heroine}との${active_date.destination_name}デートを最後まで楽しんだ。二人の距離が、出かける前より少し近くなった。`,
          `${active_date.destination_name}デート・好感度+${active_date.affection_gain}`,
          { type: "calendar_advance" }
        );
        return;
      }
      advance_calendar_position();
      return;
    }

    if (runtime.type === "visit") {
      const active_visit = game_state.active_visit;
      game_state.active_visit = null;
      if (active_visit && active_visit.concentration_penalty) {
        apply_numeric_change(`${active_visit.heroine}好感度`, -3);
        show_system_dialogue(
          "疲れで返事が一拍遅れ、相手の話へ集中しきれなかった。",
          "集中力不足",
          { type: "calendar_advance" }
        );
        return;
      }
      advance_calendar_position();
      return;
    }

    if (runtime.type === "event" && runtime.pending_route_events?.length > 0) {
      const [next_event, ...remaining_events] = runtime.pending_route_events;
      game_state.current_date = next_event.date;
      game_state.current_slot_label = next_event.slot_label;
      update_hud();
      start_scheduled_event({
        ...next_event,
        pending_route_events: remaining_events,
      });
      return;
    }

    if (runtime.section_key === "R00") {
      game_state.calendar_phase = "route";
      game_state.calendar_month_index = 0;
      game_state.calendar_week_index = 0;
      game_state.calendar_slot_index = 0;
      start_current_calendar_slot();
      return;
    }

    advance_calendar_position();
  }

  function get_action_categories() {
    return ["すべて", ...new Set(weekly_system.free_actions.map((action) => action.category))];
  }

  function show_weekly_panel() {
    stop_automatic_modes();
    update_character_speaking_state(null);
    game_state.awaiting_weekly_action = true;
    game_state.weekly_action_category = game_state.weekly_action_category || "すべて";
    elements.choice_panel.classList.add("is-hidden");
    elements.dialogue_box.classList.add("is-hidden");
    elements.weekly_panel.classList.remove("is-hidden");
    elements.weekly_back_button.classList.add("is-hidden");
    const is_route_week = game_state.calendar_phase === "route";
    elements.weekly_title.textContent = is_route_week
      ? "今週の行動を選ぶ"
      : "この日の行動を選ぶ";
    elements.weekly_kicker.textContent = `${game_state.current_week_label}・${game_state.current_slot_label}`;
    elements.weekly_note.textContent = game_state.stats.体力 <= 20
      ? "体力が少ないため、部活動や遠出の上昇効果が半減します。会話でも集中を欠く場合があります。"
      : (is_route_week
        ? "個別ルート中の自由行動は週に一回です。体力と所持金を確認して選んでください。"
        : "行動はこの枠を一つ使用します。体力と所持金を確認して選んでください。");
    render_action_categories();
    render_free_actions();
    update_hud();
    quick_save(AUTO_SAVE_KEY, false);
  }

  function render_action_categories() {
    elements.weekly_category_tabs.innerHTML = "";
    get_action_categories().forEach((category) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `weekly-tab${game_state.weekly_action_category === category ? " is-active" : ""}`;
      button.textContent = category;
      button.addEventListener("click", () => {
        game_state.weekly_action_category = category;
        render_action_categories();
        render_free_actions();
      });
      elements.weekly_category_tabs.appendChild(button);
    });
  }

  function render_free_actions() {
    const category = game_state.weekly_action_category;
    const actions = weekly_system.free_actions.filter((action) => (
      category === "すべて" || action.category === category
    ));
    elements.weekly_action_grid.innerHTML = "";

    actions.forEach((action) => {
      const is_date_action = (
        action.id === "heroine_visit"
        && game_state.active_route
        && ROUTE_CONFIG[game_state.active_route]
      );
      const can_afford = !action.price || game_state.stats.所持金 >= action.price;
      const reduced = (
        game_state.stats.体力 <= weekly_system.low_energy_threshold
        && action.tags.some((tag) => tag === "club" || tag === "outing")
      );
      const action_name = is_date_action ? "デート" : action.name;
      const effect_label = is_date_action
        ? "行き先の対応パラメータで好感度上昇"
        : action.effect_label;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "weekly-action";
      button.disabled = !can_afford;
      button.innerHTML = `
        <span class="weekly-action-category">${escape_html(action.category)}</span>
        <strong class="weekly-action-name">${escape_html(action_name)}</strong>
        <span class="weekly-action-effect">${escape_html(effect_label)}</span>
        ${reduced ? "<span class=\"weekly-action-warning\">体力不足：上昇効果半減</span>" : ""}
        ${!can_afford ? "<span class=\"weekly-action-warning\">所持金不足</span>" : ""}
      `;
      button.addEventListener("click", () => {
        if (action.id === "heroine_visit") {
          if (is_date_action) {
            show_date_destination_panel();
          } else {
            show_heroine_visit_panel();
          }
        } else {
          perform_free_action(action, false);
        }
      });
      elements.weekly_action_grid.appendChild(button);
    });
  }

  function show_heroine_visit_panel() {
    const action = weekly_system.free_actions.find((item) => item.id === "heroine_visit");
    elements.weekly_title.textContent = "会いに行く相手を選ぶ";
    elements.weekly_note.textContent = action.narratives[
      (game_state.action_counts[action.id] || 0) % action.narratives.length
    ];
    elements.weekly_category_tabs.innerHTML = "";
    elements.weekly_action_grid.innerHTML = "";
    elements.weekly_back_button.classList.remove("is-hidden");

    Object.entries(weekly_system.heroine_visits)
      .filter(([route_key]) => (
        !game_state.active_route
        || game_state.active_route === "N"
        || game_state.active_route === route_key
      ))
      .forEach(([route_key, visit]) => {
        const count = game_state.visit_counts[visit.heroine] || 0;
        const location = visit.locations[count % visit.locations.length];
        const common_earned = game_state.visit_affection[visit.heroine] || 0;
        const cap_reached = game_state.calendar_phase === "common"
          && common_earned >= weekly_system.visit_common_affection_cap;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "weekly-action weekly-visit";
        button.innerHTML = `
          <span class="weekly-action-category">${escape_html(location)}</span>
          <strong class="weekly-action-name">${escape_html(visit.heroine)}に会いに行く</strong>
          <span class="weekly-action-effect">訪問${count + 1}回目・体力-${visit.energy_cost}</span>
          ${count >= 6 ? "<span class=\"weekly-action-warning\">7回目以降：好感度上昇減少</span>" : ""}
          ${cap_reached ? "<span class=\"weekly-action-warning\">共通ルート訪問好感度は上限60</span>" : ""}
        `;
        button.addEventListener("click", () => perform_heroine_visit(route_key));
        elements.weekly_action_grid.appendChild(button);
      });
  }

  function get_date_affection_gain(parameter_total) {
    const tier = weekly_system.date_affection_tiers.find((entry) => (
      parameter_total >= entry.minimum_total
    ));
    return tier ? tier.affection : 0;
  }

  function show_date_destination_panel() {
    const route_key = game_state.active_route;
    const route = ROUTE_CONFIG[route_key];
    const route_dates = weekly_system.date_events[route_key];
    if (!route || !route_dates) {
      show_heroine_visit_panel();
      return;
    }

    elements.weekly_title.textContent = `${route.heroine}とのデート先を選ぶ`;
    elements.weekly_note.textContent = "行き先ごとに重要となるパラメータが異なります。同じ行き先へ行けるのは二回までです。";
    elements.weekly_category_tabs.innerHTML = "";
    elements.weekly_action_grid.innerHTML = "";
    elements.weekly_back_button.classList.remove("is-hidden");

    Object.entries(weekly_system.date_destinations).forEach(([destination_id, destination]) => {
      const visit_count = game_state.date_counts[destination_id] || 0;
      const limit_reached = visit_count >= weekly_system.date_visit_limit;
      const parameter_label = destination.parameters.join("・");
      const button = document.createElement("button");
      button.type = "button";
      button.className = "weekly-action weekly-visit";
      button.disabled = limit_reached;
      button.innerHTML = `
        <span class="weekly-action-category">${escape_html(destination.name)}・${visit_count}/2回</span>
        <strong class="weekly-action-name">${escape_html(destination.name)}へ誘う</strong>
        <span class="weekly-action-effect">重要パラメータ：${escape_html(parameter_label)}</span>
        ${limit_reached ? "<span class=\"weekly-action-warning\">この行き先のイベントは完了済み</span>" : ""}
      `;
      button.addEventListener("click", () => perform_date(destination_id));
      elements.weekly_action_grid.appendChild(button);
    });
  }

  function perform_date(destination_id) {
    const route_key = game_state.active_route;
    const route = ROUTE_CONFIG[route_key];
    const route_dates = weekly_system.date_events[route_key];
    const destination = weekly_system.date_destinations[destination_id];
    const action = weekly_system.free_actions.find((item) => item.id === "heroine_visit");
    if (!route || !route_dates || !destination || !action) {
      return;
    }

    const visit_count = game_state.date_counts[destination_id] || 0;
    if (visit_count >= weekly_system.date_visit_limit) {
      show_toast("同じ行き先へ行けるのは二回までです");
      return;
    }

    const parameter_total = destination.parameters.reduce((total, parameter) => (
      total + (game_state.stats[parameter] || 0)
    ), 0);
    const action_count = game_state.action_counts[action.id] || 0;
    game_state.action_counts[action.id] = action_count + 1;
    game_state.awaiting_weekly_action = false;

    if (parameter_total <= weekly_system.date_refusal_threshold) {
      apply_numeric_change(`${route.heroine}好感度`, -5);
      update_hud();
      show_toast(`${route.heroine}好感度-5`, 2200);
      show_system_dialogue(
        route_dates.refusal,
        `${destination.name}デート・誘い失敗`,
        { type: "calendar_advance" }
      );
      return;
    }

    const event = route_dates.destinations[destination_id][visit_count];
    if (!event || !event.section_key) {
      show_toast("デートイベントが見つかりません");
      advance_calendar_position();
      return;
    }

    const affection_gain = get_date_affection_gain(parameter_total);
    game_state.date_counts[destination_id] = visit_count + 1;
    game_state.active_date = {
      route_key,
      heroine: route.heroine,
      destination_id,
      destination_name: destination.name,
      visit_number: visit_count + 1,
      affection_gain,
      parameter_total,
    };
    show_toast(`${destination.name}${visit_count + 1}回目・成功時好感度+${affection_gain}`, 2400);
    show_system_dialogue(
      `${route.heroine}を${destination.name}へ誘った。約束の時間に二人で待ち合わせ、いつもの自由行動とは違う一日が始まった。`,
      `${route.heroine}と${destination.name}へ`,
      { type: "date_start", section_reference: event.section_key }
    );
  }

  function get_sprite_data(file_name) {
    const match = String(file_name || "").match(/^([a-z]+)_(.+)\.png$/);
    return {
      file_name,
      asset_path: `assets/characters/${file_name}`,
      character_id: match ? match[1] : "natsumi",
      expression: match ? match[2] : "nomal",
    };
  }

  function perform_free_action(action, forced) {
    if (!action) {
      return;
    }

    const low_energy_reduction = (
      game_state.stats.体力 <= weekly_system.low_energy_threshold
      && action.tags.some((tag) => tag === "club" || tag === "outing")
    );
    const actual_effects = [];
    action.effects.forEach((effect) => {
      let amount = effect.amount;
      if (
        low_energy_reduction
        && amount > 0
        && effect.target !== "体力"
        && effect.target !== "所持金"
      ) {
        amount = Math.max(1, Math.floor(amount / 2));
      }
      apply_numeric_change(effect.target, amount);
      actual_effects.push(`${effect.target}${amount >= 0 ? "+" : ""}${format_number(amount)}`);
    });

    const action_count = game_state.action_counts[action.id] || 0;
    game_state.action_counts[action.id] = action_count + 1;
    game_state.awaiting_weekly_action = false;
    set_background(action.background, false);
    Object.keys(sprite_elements).forEach(clear_sprite);
    set_sprite("left", get_sprite_data(action.sprite), false);

    if (game_state.stats.体力 === 0 && !action.tags.includes("rest")) {
      game_state.force_rest_next = true;
    }

    show_toast(
      `${forced ? "強制休養：" : ""}${actual_effects.join(" / ")}`,
      2400
    );
    show_system_dialogue(
      action.narratives[action_count % action.narratives.length],
      forced ? "体力0・強制休養" : action.name,
      { type: "calendar_advance" }
    );
  }

  function perform_heroine_visit(route_key) {
    const visit = weekly_system.heroine_visits[route_key];
    const action = weekly_system.free_actions.find((item) => item.id === "heroine_visit");
    if (!visit || !action) {
      return;
    }

    const previous_count = game_state.visit_counts[visit.heroine] || 0;
    const visit_number = previous_count + 1;
    game_state.visit_counts[visit.heroine] = visit_number;
    const section_reference = visit_number <= visit.section_keys.length
      ? visit.section_keys[visit_number - 1]
      : visit.repeat_section_title;
    const starting_energy = game_state.stats.体力;
    const low_energy = starting_energy <= weekly_system.low_energy_threshold;
    game_state.active_visit = {
      heroine: visit.heroine,
      route_key,
      common_cap: game_state.calendar_phase === "common",
      low_energy,
      concentration_penalty: low_energy && (visit_number % 2 === 0 || starting_energy <= 10),
    };
    apply_numeric_change("体力", -visit.energy_cost);
    if (game_state.stats.体力 === 0) {
      game_state.force_rest_next = true;
    }

    const action_count = game_state.action_counts[action.id] || 0;
    game_state.action_counts[action.id] = action_count + 1;
    game_state.awaiting_weekly_action = false;
    show_toast(`体力-${visit.energy_cost}・${visit.heroine}訪問${visit_number}回目`, 2200);
    show_system_dialogue(
      action.narratives[action_count % action.narratives.length],
      `${visit.heroine}のいる場所へ`,
      { type: "visit_start", section_reference }
    );
  }

  function start_visit_section(section_reference) {
    const section = get_section_by_reference(section_reference);
    if (!section) {
      game_state.active_visit = null;
      show_toast("訪問会話が見つかりません");
      advance_calendar_position();
      return;
    }

    game_state.scheduled_runtime = {
      type: "visit",
      section_key: section.key || section.title,
      end_index: section.end_index,
      tags: ["visit"],
      heroines: game_state.active_visit ? [game_state.active_visit.heroine] : [],
    };
    process_from(section.start_index);
  }

  function start_date_section(section_reference) {
    const section = get_section_by_reference(section_reference);
    if (!section) {
      game_state.active_date = null;
      show_toast("デートイベントが見つかりません");
      advance_calendar_position();
      return;
    }

    game_state.scheduled_runtime = {
      type: "date",
      section_key: section.key || section.title,
      end_index: section.end_index,
      tags: ["date", "outing"],
      heroines: game_state.active_date ? [game_state.active_date.heroine] : [],
    };
    process_from(section.start_index);
  }

  function show_system_dialogue(text, title, resume) {
    stop_automatic_modes();
    update_character_speaking_state("natsumi");
    elements.weekly_panel.classList.add("is-hidden");
    elements.choice_panel.classList.add("is-hidden");
    elements.dialogue_box.classList.remove("is-hidden");
    elements.speaker_name_jp.textContent = "ナレーション";
    elements.speaker_name_en.textContent = "NARRATION";
    elements.dialogue_box.classList.add("is-narration");
    game_state.system_dialogue = { text, title };
    game_state.system_resume = resume;
    game_state.chapter_title = title;
    update_hud();
    game_state.history.push({
      speaker: "ナレーション",
      text,
      line_number: null,
      kind: "system",
    });
    trim_history();
    start_typewriter(text);
    quick_save(AUTO_SAVE_KEY, false);
  }

  function run_month_end_judgment(month_label) {
    const friendship = game_state.stats.クラス友好度;
    const rules = weekly_system.monthly_friendship;
    let status = "normal";
    let narration = `${month_label}の月末。クラスとの距離は大きく変わらず、次の月へ進んだ。`;

    if (friendship >= rules.support_threshold) {
      status = "support";
      Object.keys(game_state.affection).forEach((heroine) => {
        game_state.affection[heroine] = clamp(
          game_state.affection[heroine] + rules.support_affection,
          0,
          800
        );
      });
      narration = `${month_label}の月末。クラスメイトが行事の仕事を分けてくれた。全員との関係が少し近づき、次の月は大きな行事で体力を支えてもらえる。`;
    } else if (friendship <= rules.rumor_threshold) {
      const highest_value = Math.max(...Object.values(game_state.affection));
      const highest_heroine = Object.keys(game_state.affection)
        .find((heroine) => game_state.affection[heroine] === highest_value);
      Object.keys(game_state.affection).forEach((heroine) => {
        game_state.affection[heroine] = clamp(
          game_state.affection[heroine] + rules.rumor_affection,
          0,
          800
        );
      });
      if (highest_heroine) {
        game_state.affection[highest_heroine] = clamp(
          game_state.affection[highest_heroine] + rules.highest_heroine_extra,
          0,
          800
        );
      }
      status = friendship <= rules.isolation_threshold ? "isolation" : "bad_rumor";
      narration = status === "isolation"
        ? `${month_label}の月末。行事の担当表に俺の名前を書ける欄がなく、悪い噂より先に孤立している事実が残った。`
        : `${month_label}の月末。廊下で俺が近づくと話が止まり、説明しなかった空白が悪い噂で埋められていた。`;
    }

    game_state.monthly_judgment = { month: month_label, status };
    game_state.monthly_history.push({
      month: month_label,
      friendship,
      status,
    });
    update_hud();
    show_system_dialogue(narration, `${month_label}・月末判定`, { type: "calendar_continue" });
  }

  function apply_sprite_directive(node) {
    const directive = node.directive;
    if (node.operation === "sprites_set") {
      Object.keys(sprite_elements).forEach(clear_sprite);
    }

    (directive.sprites || []).forEach((sprite) => {
      if (sprite.position) {
        set_sprite(sprite.position, sprite, false);
      }
    });
  }

  function apply_clear_directive(node) {
    (node.directive.positions || []).forEach((position) => {
      if (position.position) {
        clear_sprite(position.position);
      }
    });
  }

  function parse_signed_change(item) {
    const match = item.match(
      /^(運動|知識|話術|容姿|魅力|所持金|クラス友好度|友好度|体力|珠梨好感度|奏花好感度|翔希子好感度|美由紀好感度|湘爾好感度|全ヒロイン好感度|自立度|航海記録|心理距離|代行度)([+-])([\d,]+)/
    );
    if (!match) {
      return null;
    }
    return {
      name: match[1],
      amount: Number(match[3].replace(/,/g, "")) * (match[2] === "-" ? -1 : 1),
    };
  }

  function apply_numeric_change(name, amount) {
    if (name === "友好度") {
      name = "クラス友好度";
    }

    if (
      name === "体力"
      && amount < 0
      && game_state.monthly_judgment.status === "support"
      && game_state.scheduled_runtime
      && game_state.scheduled_runtime.type === "event"
      && game_state.scheduled_runtime.tags.includes("support_eligible")
    ) {
      amount = -Math.max(1, Math.ceil(Math.abs(amount) * 0.7));
    }

    if (name === "全ヒロイン好感度") {
      Object.keys(game_state.affection).forEach((heroine) => {
        game_state.affection[heroine] = clamp(game_state.affection[heroine] + amount, 0, 800);
      });
      return;
    }

    if (name.endsWith("好感度")) {
      const heroine = name.replace(/好感度$/, "");
      if (Object.prototype.hasOwnProperty.call(game_state.affection, heroine)) {
        if (
          amount > 0
          && game_state.active_visit
          && game_state.active_visit.heroine === heroine
        ) {
          if (game_state.active_visit.low_energy) {
            amount = Math.max(1, Math.floor(amount / 2));
          }
          if (game_state.active_visit.common_cap) {
            const earned = game_state.visit_affection[heroine] || 0;
            const remaining = Math.max(
              0,
              weekly_system.visit_common_affection_cap - earned
            );
            amount = Math.min(amount, remaining);
            game_state.visit_affection[heroine] = earned + amount;
          }
        }
        game_state.affection[heroine] = clamp(game_state.affection[heroine] + amount, 0, 800);
      }
      return;
    }

    if (Object.prototype.hasOwnProperty.call(game_state.stats, name)) {
      game_state.stats[name] = clamp(
        game_state.stats[name] + amount,
        name === "所持金" ? -99999 : 0,
        STAT_CAPS[name]
      );
      if (name === "体力" && game_state.stats.体力 === 0) {
        game_state.force_rest_next = true;
        if (
          game_state.scheduled_runtime
          && game_state.scheduled_runtime.type === "event"
          && game_state.scheduled_runtime.tags.includes("major_event")
        ) {
          apply_event_exhaustion_penalty();
        }
      }
      return;
    }

    game_state.route_stats[name] = Math.max(0, (game_state.route_stats[name] || 0) + amount);
  }

  function add_unique(collection, value) {
    if (value && !collection.includes(value)) {
      collection.push(value);
    }
  }

  function apply_state_change(payload) {
    if (Array.isArray(payload)) {
      let changed = false;
      payload.forEach((effect) => {
        if (effect.when && !evaluate_condition(effect.when)) {
          return;
        }
        if (effect.type === "number") {
          const amount = effect.operation === "subtract" ? -effect.value : effect.value;
          apply_numeric_change(effect.target, amount);
          changed = true;
        } else if (effect.type === "flag") {
          add_unique(game_state.flags, effect.target);
          changed = true;
        } else if (effect.type === "flags") {
          (effect.targets || []).forEach((target) => add_unique(game_state.flags, target));
          changed = true;
        } else if (effect.type === "inventory") {
          (effect.targets || []).forEach((target) => add_unique(game_state.inventory, target));
          changed = true;
        }
      });
      update_hud();
      if (changed && !game_state.completed) {
        show_toast("物語の状態が更新されました", 1100);
      }
      return;
    }

    const items = String(payload || "").split(/\s+\/\s+/);
    let changed = false;

    items.forEach((item) => {
      const numeric_change = parse_signed_change(item);
      if (numeric_change) {
        apply_numeric_change(numeric_change.name, numeric_change.amount);
        changed = true;
      }

      const conditional_flag = item.match(/「([^」]+)」所持時.*フラグ「([^」]+)」/);
      if (conditional_flag) {
        if (has_flag_or_item(conditional_flag[1])) {
          add_unique(game_state.flags, conditional_flag[2]);
          changed = true;
        }
      } else {
        const flag_matches = [...item.matchAll(/フラグ「([^」]+)」/g)];
        flag_matches.forEach((match) => {
          add_unique(game_state.flags, match[1]);
          changed = true;
        });
      }

      const inventory_match = item.match(/^所持品(.+)$/);
      if (inventory_match) {
        [...inventory_match[1].matchAll(/「([^」]+)」/g)].forEach((match) => {
          add_unique(game_state.inventory, match[1]);
          changed = true;
        });
      }
    });

    update_hud();
    if (changed && !game_state.completed) {
      show_toast("物語の状態が更新されました", 1100);
    }
  }

  function has_flag_or_item(name) {
    return game_state.flags.includes(name) || game_state.inventory.includes(name);
  }

  function get_condition_value(name) {
    const clean_name = name.trim();
    if (clean_name === "好感度") {
      if (game_state.active_route && ROUTE_CONFIG[game_state.active_route]) {
        const heroine = ROUTE_CONFIG[game_state.active_route].heroine;
        return game_state.affection[heroine] || 0;
      }
      return Math.max(...Object.values(game_state.affection));
    }
    if (clean_name.endsWith("好感度")) {
      return game_state.affection[clean_name.replace(/好感度$/, "")] || 0;
    }
    if (Object.prototype.hasOwnProperty.call(game_state.stats, clean_name)) {
      return game_state.stats[clean_name];
    }
    return game_state.route_stats[clean_name] || 0;
  }

  function evaluate_condition(condition) {
    if (Array.isArray(condition)) {
      return condition.every((requirement) => {
        if (requirement.type === "stat") {
          const value = get_condition_value(requirement.target);
          if (requirement.comparator === "gte") {
            return value >= requirement.value;
          }
          return true;
        }
        if (requirement.type === "possession") {
          return has_flag_or_item(requirement.target) === requirement.expected;
        }
        return true;
      });
    }

    if (!condition) {
      return true;
    }

    const condition_text = String(condition);
    const price_match = condition_text.match(/([\d,]+)円/);
    if (
      price_match
      && game_state.stats.所持金 < Number(price_match[1].replace(/,/g, ""))
    ) {
      return false;
    }
    const required_flags = [...condition_text.matchAll(/「([^」]+)」所持/g)];
    if (required_flags.some((match) => !has_flag_or_item(match[1]))) {
      return false;
    }

    const forbidden_flags = [...condition_text.matchAll(/「([^」]+)」未所持/g)];
    if (forbidden_flags.some((match) => has_flag_or_item(match[1]))) {
      return false;
    }

    const numeric_conditions = [...condition_text.matchAll(
      /(運動|知識|話術|容姿|魅力|所持金|クラス友好度|体力|[^\d・、／\s]+好感度|好感度|自立度|航海記録|心理距離|代行度)(\d[\d,]*)以上/g
    )];

    return numeric_conditions.every((match) => (
      get_condition_value(match[1]) >= Number(match[2].replace(/,/g, ""))
    ));
  }

  function get_context_condition(option, target_section) {
    if (option.requirements && option.requirements.length > 0) {
      return option.requirements;
    }
    if (option.condition_text) {
      return option.condition_text;
    }
    if (option.condition) {
      return option.condition;
    }

    const child_sections = target_section.child_uids
      .map((uid) => scenario.get_section(uid))
      .filter(Boolean);
    const explicit_flag_section = child_sections.find((section) => /「[^」]+」所持時/.test(section.title));
    if (explicit_flag_section) {
      return explicit_flag_section.title;
    }

    if (child_sections.some((section) => /好感度条件達成/.test(section.title))) {
      const route = ROUTE_CONFIG[game_state.active_route];
      return route ? `好感度${route.final_affection}以上` : null;
    }

    return null;
  }

  function select_conditional_child(option, target_section) {
    const child_sections = target_section.child_uids
      .map((uid) => scenario.get_section(uid))
      .filter(Boolean);
    const success_section = child_sections.find((section) => (
      /条件達成|所持時$/.test(section.title)
      && !/未所持|不足/.test(section.title)
    ));
    const failure_section = child_sections.find((section) => (
      /不足|未所持|条件不足/.test(section.title)
    ));

    const option_condition = option.requirements && option.requirements.length > 0
      ? option.requirements
      : (option.condition_text || option.condition);

    if (!success_section && failure_section && option_condition) {
      const condition_met = evaluate_condition(option_condition);
      return {
        section: condition_met ? target_section : failure_section,
        condition_met,
        end_index: condition_met
          ? failure_section.start_index
          : failure_section.end_index,
      };
    }

    if (!success_section || !failure_section) {
      return {
        section: target_section,
        condition_met: evaluate_condition(option_condition),
        end_index: target_section.end_index,
      };
    }

    const condition = get_context_condition(option, target_section);
    const condition_met = evaluate_condition(condition);
    return {
      section: condition_met ? success_section : failure_section,
      condition_met,
      end_index: condition_met ? success_section.end_index : failure_section.end_index,
    };
  }

  function is_aggressive_choice(option) {
    return /全力|走|追い|一人で|二人で|本気|休まず|強行|直接|説得|止める|代わりに|最後まで|飛び込|急い|前へ出|取り返す/.test(
      option.text || ""
    );
  }

  function show_choice(choice_group) {
    stop_automatic_modes();
    update_character_speaking_state(null);
    game_state.awaiting_choice_id = choice_group.id;
    selected_multi_options = new Set();
    const is_multi_choice = /二つまで|複数/.test(choice_group.prompt || "");

    let visible_options = [...choice_group.options];
    const low_energy = game_state.stats.体力 <= weekly_system.low_energy_threshold;
    if (low_energy) {
      const reduced_options = visible_options.filter((option) => !is_aggressive_choice(option));
      if (reduced_options.length > 0) {
        visible_options = reduced_options;
      }
    }
    if (
      game_state.monthly_judgment.status === "isolation"
      && game_state.scheduled_runtime
      && game_state.scheduled_runtime.tags.includes("class_event")
      && visible_options.length > 2
    ) {
      visible_options = visible_options.slice(0, 2);
    }

    const restriction_note = [
      low_energy && visible_options.length < choice_group.options.length ? "体力不足で一部非表示" : null,
      game_state.monthly_judgment.status === "isolation"
        && visible_options.length < choice_group.options.length
        ? "孤立状態で選択肢減少"
        : null,
    ].filter(Boolean).join("／");
    elements.choice_prompt.textContent = restriction_note
      ? `${choice_group.prompt || "あなたなら、どうする？"}（${restriction_note}）`
      : (choice_group.prompt || "あなたなら、どうする？");
    elements.choice_list.innerHTML = "";
    elements.choice_confirm_button.classList.toggle("is-hidden", !is_multi_choice);

    visible_options.forEach((option, index) => {
      const option_condition = option.requirements && option.requirements.length > 0
        ? option.requirements
        : (option.condition_text || option.condition);
      const condition_label = option.condition_text || option.condition;
      const condition_met = evaluate_condition(option_condition);
      const button = document.createElement("button");
      button.type = "button";
      button.className = `choice-button${condition_met ? " condition-met" : ""}`;
      button.dataset.optionId = option.id;
      button.innerHTML = `
        <span class="choice-number">${escape_html(option.option_key || String(index + 1).padStart(2, "0"))}</span>
        <span class="choice-text">${escape_html(option.text)}</span>
        ${condition_label
          ? `<span class="choice-condition">${condition_met ? "条件達成" : escape_html(condition_label)}</span>`
          : ""}
      `;
      button.addEventListener("click", () => {
        play_ui_sound(condition_met ? 660 : 360);
        if (is_multi_choice) {
          if (selected_multi_options.has(option.id)) {
            selected_multi_options.delete(option.id);
            button.classList.remove("is-selected");
          } else if (selected_multi_options.size < 2) {
            selected_multi_options.add(option.id);
            button.classList.add("is-selected");
          } else {
            show_toast("選べる予定は二つまでです");
          }
          elements.choice_confirm_button.disabled = selected_multi_options.size === 0;
          return;
        }
        commit_choices(choice_group, [option]);
      });
      elements.choice_list.appendChild(button);
    });

    elements.choice_confirm_button.disabled = true;
    elements.choice_panel.classList.remove("is-hidden");
    elements.dialogue_box.classList.add("is-hidden");
    quick_save(AUTO_SAVE_KEY, false);
  }

  function commit_choices(choice_group, selected_options) {
    if (selected_options.length === 0) {
      return;
    }

    const all_targets = choice_group.options
      .map((option) => scenario.get_section(option.target_section_uid))
      .filter(Boolean);
    let resume_index = Math.max(...all_targets.map((section) => section.end_index));
    const target_levels = new Set(all_targets.map((section) => section.level));
    const first_node_after_targets = scenario.nodes[resume_index];
    const generic_failure_section = (
      target_levels.size === 1
      && first_node_after_targets
      && first_node_after_targets.type === "heading"
      && /不足/.test(first_node_after_targets.title)
    )
      ? scenario.get_section(first_node_after_targets.section_uid)
      : null;

    if (generic_failure_section) {
      resume_index = generic_failure_section.end_index;
    }

    const entries = selected_options.map((option) => {
      const target_section = scenario.get_section(option.target_section_uid);
      let resolved = select_conditional_child(option, target_section);
      if (
        generic_failure_section
        && (option.requirements?.length || option.condition_text || option.condition)
        && !evaluate_condition(
          option.requirements?.length
            ? option.requirements
            : (option.condition_text || option.condition)
        )
      ) {
        resolved = {
          section: generic_failure_section,
          condition_met: false,
          end_index: generic_failure_section.end_index,
        };
      }
      return {
        option_id: option.id,
        section_uid: resolved.section.uid,
        start_index: resolved.section.start_index,
        end_index: resolved.end_index,
        condition_met: resolved.condition_met,
      };
    });

    const first_entry = entries.shift();
    game_state.awaiting_choice_id = null;
    game_state.branch_runtime = {
      queue: entries,
      current_end_index: first_entry.end_index,
      resume_index,
    };

    const chosen_text = selected_options.map((option) => option.text).join("／");
    game_state.history.push({
      speaker: "選択",
      text: chosen_text,
      line_number: choice_group.source_line,
      kind: "choice",
    });
    trim_history();

    elements.choice_panel.classList.add("is-hidden");
    elements.dialogue_box.classList.remove("is-hidden");
    quick_save(AUTO_SAVE_KEY, false);
    process_from(first_entry.start_index);
  }

  function resolve_branch_boundary(index) {
    const branch = game_state.branch_runtime;
    if (!branch || index < branch.current_end_index) {
      return index;
    }

    if (branch.queue.length > 0) {
      const next_entry = branch.queue.shift();
      branch.current_end_index = next_entry.end_index;
      return next_entry.start_index;
    }

    const resume_index = branch.resume_index;
    game_state.branch_runtime = null;
    return resume_index;
  }

  function route_requirements_met(route_key, final_check) {
    const route = ROUTE_CONFIG[route_key];
    if (!route) {
      return false;
    }

    const affection_required = final_check ? route.final_affection : route.common_affection;
    if ((game_state.affection[route.heroine] || 0) < affection_required) {
      return false;
    }

    return Object.entries(route.stats).every(([name, value]) => (
      (game_state.stats[name] || 0) >= value
    ));
  }

  function select_common_route() {
    const eligible_routes = Object.keys(ROUTE_CONFIG)
      .filter((route_key) => route_requirements_met(route_key, false))
      .sort((left, right) => {
        const left_name = ROUTE_CONFIG[left].heroine;
        const right_name = ROUTE_CONFIG[right].heroine;
        return game_state.affection[right_name] - game_state.affection[left_name];
      });

    if (eligible_routes.length === 0) {
      game_state.active_route = "N";
      const route_section = scenario.get_section("R00");
      show_toast("個別ルート条件不足。バレンタインまで季節が進みます", 2400);
      return route_section ? route_section.end_index : null;
    }

    const route_key = eligible_routes[0];
    const route = ROUTE_CONFIG[route_key];
    const invitation_section = get_section_by_title(route.invitation_title);
    game_state.active_route = route_key;
    show_toast(`${route.route_name}に入りました`, 2200);
    return invitation_section ? invitation_section.start_index : null;
  }

  function get_route_label() {
    if (!game_state.active_route || game_state.active_route === "N") {
      return "COMMON ROUTE";
    }
    return ROUTE_CONFIG[game_state.active_route].route_name.toUpperCase();
  }

  function handle_special_heading(node) {
    const section = get_section_for_node(node);
    const key = section ? section.key : null;

    if (key === "R00" && !game_state.active_route) {
      const route_index = select_common_route();
      if (route_index !== null) {
        return route_index;
      }
    }

    return null;
  }

  function get_route_jump(directive) {
    const route_target = directive && directive.route_jump
      ? directive.route_jump
      : (String(directive?.text || directive || "").match(/個別ルート([JKTMY]1)へ/) || [])[1];
    if (!route_target) {
      return null;
    }
    const route_key = route_target[0];
    const section = scenario.get_section(route_target);
    game_state.active_route = route_key;
    return section ? section.start_index : null;
  }

  function should_show_chapter_splash(node, section) {
    if (!section || node.level > 3) {
      return false;
    }
    if (!section.key) {
      return false;
    }
    if (/^(?:[CJKTMY]\d+(?:-\d+)?-?[A-F]|C13-[SEFGM])$/.test(section.key)) {
      return false;
    }
    return true;
  }

  function update_chapter(node) {
    const section = get_section_for_node(node);
    if (!section || node.level > 3) {
      return;
    }

    const is_meta_heading = /^(発生条件|解放条件|ルート進入判定|ハッピー条件|条件不足)/.test(
      section.title
    );
    const is_choice_branch = Boolean(
      section.key
      && /(?:\d[A-F]|-[A-F]|C13-[SEFGM])$/.test(section.key)
    );
    if (is_meta_heading || is_choice_branch) {
      return;
    }

    const clean_title = section.title.replace(/^[A-Z]{1,3}[\dA-Z-]*[　\s]+/, "");
    game_state.chapter_title = clean_title || section.title;
    game_state.chapter_key = section.key || game_state.chapter_key;
    update_hud();

    if (should_show_chapter_splash(node, section)) {
      window.clearTimeout(splash_timer);
      elements.chapter_splash_route.textContent = get_route_label();
      elements.chapter_splash_title.textContent = clean_title || section.title;
      elements.chapter_splash.classList.remove("is-hidden");
      splash_timer = window.setTimeout(() => {
        elements.chapter_splash.classList.add("is-hidden");
      }, 1500);
    }
  }

  function find_speaker_romaji(speaker) {
    const key = Object.keys(SPEAKER_ROMAJI).find((name) => speaker.includes(name));
    return key ? SPEAKER_ROMAJI[key] : "STORY";
  }

  function display_dialogue(node, add_to_history) {
    game_state.current_index = node.index;
    game_state.current_node_id = node.id;
    game_state.awaiting_choice_id = null;

    const is_narration = node.channel === "narration";
    const display_speaker = is_narration ? "ナレーション" : node.speaker;
    update_character_speaking_state(node.character_id);
    elements.speaker_name_jp.textContent = display_speaker;
    elements.speaker_name_en.textContent = find_speaker_romaji(display_speaker);
    elements.dialogue_box.classList.toggle("is-narration", is_narration);
    elements.dialogue_box.classList.remove("is-hidden");
    elements.choice_panel.classList.add("is-hidden");

    if (add_to_history !== false) {
      game_state.history.push({
        speaker: display_speaker,
        text: node.text,
        line_number: node.source_line,
        kind: node.channel,
      });
      trim_history();
    }

    start_typewriter(node.text);
    game_state.played_at = Date.now();
    quick_save(AUTO_SAVE_KEY, false);
  }

  function trim_history() {
    if (game_state.history.length > HISTORY_LIMIT) {
      game_state.history.splice(0, game_state.history.length - HISTORY_LIMIT);
    }
  }

  function start_typewriter(text) {
    stop_typewriter();
    typing_text = text;
    typing_position = 0;
    elements.dialogue_text.textContent = "";
    elements.next_indicator.classList.add("is-hidden");

    if (game_state.skip_mode || settings.text_speed <= 1) {
      complete_typewriter();
      return;
    }

    typing_timer = window.setInterval(() => {
      const character = typing_text[typing_position];
      elements.dialogue_text.textContent += character;
      typing_position += 1;
      if (typing_position >= typing_text.length) {
        complete_typewriter();
      }
    }, settings.text_speed);
  }

  function stop_typewriter() {
    if (typing_timer) {
      window.clearInterval(typing_timer);
      typing_timer = null;
    }
  }

  function complete_typewriter() {
    stop_typewriter();
    typing_position = typing_text.length;
    elements.dialogue_text.textContent = typing_text;
    elements.next_indicator.classList.remove("is-hidden");

    if (game_state.auto_mode) {
      window.clearTimeout(auto_timer);
      auto_timer = window.setTimeout(advance_story, settings.auto_delay);
    } else if (game_state.skip_mode) {
      window.clearTimeout(auto_timer);
      auto_timer = window.setTimeout(advance_story, 90);
    }
  }

  function stop_automatic_modes() {
    game_state.auto_mode = false;
    game_state.skip_mode = false;
    window.clearTimeout(auto_timer);
    elements.auto_button.classList.remove("is-active");
    elements.skip_button.classList.remove("is-active");
  }

  function toggle_auto() {
    game_state.auto_mode = !game_state.auto_mode;
    game_state.skip_mode = false;
    elements.auto_button.classList.toggle("is-active", game_state.auto_mode);
    elements.skip_button.classList.remove("is-active");
    window.clearTimeout(auto_timer);
    if (game_state.auto_mode && !typing_timer) {
      auto_timer = window.setTimeout(advance_story, settings.auto_delay);
    }
    play_ui_sound(game_state.auto_mode ? 660 : 420);
  }

  function toggle_skip() {
    game_state.skip_mode = !game_state.skip_mode;
    game_state.auto_mode = false;
    elements.skip_button.classList.toggle("is-active", game_state.skip_mode);
    elements.auto_button.classList.remove("is-active");
    window.clearTimeout(auto_timer);
    if (game_state.skip_mode) {
      if (typing_timer) {
        complete_typewriter();
      } else {
        auto_timer = window.setTimeout(advance_story, 80);
      }
    }
    play_ui_sound(game_state.skip_mode ? 620 : 420);
  }

  function process_from(start_index) {
    if (is_processing || game_state.completed) {
      return;
    }

    is_processing = true;
    let index = start_index;
    let safety_count = 0;

    while (index < scenario.nodes.length && safety_count < 12000) {
      safety_count += 1;
      index = resolve_branch_boundary(index);
      if (
        game_state.scheduled_runtime
        && index >= game_state.scheduled_runtime.end_index
      ) {
        is_processing = false;
        finish_scheduled_content();
        return;
      }
      const node = scenario.nodes[index];
      if (!node) {
        break;
      }
      if (
        node.condition
        && evaluate_condition(node.condition) !== (node.condition_expected !== false)
      ) {
        index += 1;
        continue;
      }
      game_state.current_index = index;
      game_state.current_node_id = node.id;

      if (node.type === "heading") {
        const special_jump = handle_special_heading(node);
        if (special_jump !== null) {
          index = special_jump;
          continue;
        }
        update_chapter(node);
        index += 1;
        continue;
      }

      if (node.type === "directive") {
        if (node.operation === "background") {
          set_background(node.directive.file_name, false);
        } else if (node.operation === "sprites_set" || node.operation === "sprites_update") {
          apply_sprite_directive(node);
        } else if (node.operation === "sprites_clear") {
          apply_clear_directive(node);
        } else if (node.operation === "choice_start") {
          if (
            game_state.scheduled_runtime
            && game_state.scheduled_runtime.type === "event"
            && game_state.scheduled_runtime.exhausted
          ) {
            is_processing = false;
            show_system_dialogue(
              "立っているのも難しくなり、行事の後半は保健室で休むことになった。",
              "行事後半・不参加",
              { type: "scheduled_finish" }
            );
            return;
          }
          const choice_group = scenario.get_choice_group(node.choice_group_id);
          if (choice_group) {
            is_processing = false;
            show_choice(choice_group);
            return;
          }
        } else if (node.operation === "state_change") {
          apply_state_change(node.directive.effects || node.directive.text);
          const route_jump = get_route_jump(node.directive);
          if (route_jump !== null) {
            index = route_jump;
            continue;
          }
          if (node.directive.ending || /エンド.*回収|タイトルへ/.test(node.directive.text || "")) {
            const ending_started = show_ending(node.directive.ending || node.directive.text);
            if (ending_started) {
              is_processing = false;
              return;
            }
          }
        } else if (node.operation === "condition") {
          game_state.last_condition = evaluate_condition(
            node.directive.requirements || node.directive.text
          );
        }
        index += 1;
        continue;
      }

      if (node.type === "dialogue") {
        is_processing = false;
        display_dialogue(node, true);
        return;
      }

      index += 1;
    }

    is_processing = false;
    start_valentine_resolution();
  }

  function advance_story() {
    if (
      elements.title_screen.classList.contains("is-hidden") === false
      || elements.ending_screen.classList.contains("is-hidden") === false
      || elements.modal_layer.classList.contains("is-hidden") === false
      || elements.choice_panel.classList.contains("is-hidden") === false
      || elements.weekly_panel.classList.contains("is-hidden") === false
    ) {
      return;
    }

    if (typing_timer) {
      complete_typewriter();
      play_ui_sound(460);
      return;
    }

    if (game_state.system_dialogue) {
      const resume = game_state.system_resume;
      game_state.system_dialogue = null;
      game_state.system_resume = null;
      play_ui_sound(520);
      if (resume && resume.type === "visit_start") {
        start_visit_section(resume.section_reference);
      } else if (resume && resume.type === "date_start") {
        start_date_section(resume.section_reference);
      } else if (resume && resume.type === "scheduled_finish") {
        finish_scheduled_content();
      } else if (resume && resume.type === "calendar_continue") {
        start_current_calendar_slot();
      } else {
        advance_calendar_position();
      }
      return;
    }

    play_ui_sound(520);
    process_from(game_state.current_index + 1);
  }

  function show_ending(payload) {
    const ending_data = payload && typeof payload === "object" ? payload : null;
    const ending_text = ending_data ? ending_data.text : String(payload || "");
    const ending_type = ending_data?.type || null;
    if (
      game_state.current_date !== "2月14日"
      || !["happy", "bad"].includes(ending_type)
    ) {
      return false;
    }

    stop_automatic_modes();
    stop_typewriter();
    game_state.completed = true;
    const quoted_title = ending_text.match(/エンド「([^」]+)」/);
    let title = ending_data?.title || (quoted_title ? quoted_title[1] : game_state.chapter_title);

    if (ending_type === "bad") {
      title = `BAD END　${title}`;
    } else {
      title = `HAPPY END　${title}`;
    }

    game_state.ending_title = title;
    elements.ending_title.textContent = title;
    elements.ending_description.textContent = "選んだ言葉と過ごした季節が、ひとつの結末へつながりました。";
    set_screen("ending");
    quick_save(AUTO_SAVE_KEY, false);
    play_ui_sound(760);
    return true;
  }

  function serialize_state() {
    return {
      saved_at: Date.now(),
      scenario_hash: scenario.source_sha256,
      state: JSON.parse(JSON.stringify(game_state)),
    };
  }

  function quick_save(storage_key, notify) {
    try {
      localStorage.setItem(storage_key, JSON.stringify(serialize_state()));
      update_continue_button();
      if (notify !== false) {
        show_toast("クイックセーブしました");
        play_ui_sound(720);
      }
    } catch (error) {
      if (notify !== false) {
        show_toast("セーブできませんでした");
      }
    }
  }

  function save_to_slot(slot_number) {
    quick_save(`${STORAGE_PREFIX}save_${slot_number}`, false);
    show_toast(`スロット ${slot_number} に保存しました`);
    play_ui_sound(720);
    open_save_modal("save");
  }

  function read_save(storage_key) {
    try {
      const save_data = JSON.parse(localStorage.getItem(storage_key));
      if (!save_data || !save_data.state) {
        return null;
      }
      return save_data;
    } catch (error) {
      return null;
    }
  }

  function load_from_key(storage_key) {
    const save_data = read_save(storage_key);
    if (!save_data) {
      show_toast("セーブデータがありません");
      return;
    }

    stop_automatic_modes();
    close_modal();
    game_state = {
      ...create_new_state(),
      ...save_data.state,
      stats: { ...INITIAL_STATS, ...(save_data.state.stats || {}) },
      sprites: { left: null, center: null, right: null, ...(save_data.state.sprites || {}) },
      action_counts: { ...(save_data.state.action_counts || {}) },
      visit_counts: {
        ...create_new_state().visit_counts,
        ...(save_data.state.visit_counts || {}),
      },
      visit_affection: {
        ...create_new_state().visit_affection,
        ...(save_data.state.visit_affection || {}),
      },
      date_counts: {
        ...create_new_state().date_counts,
        ...(save_data.state.date_counts || {}),
      },
      monthly_judgment: {
        month: null,
        status: "normal",
        ...(save_data.state.monthly_judgment || {}),
      },
    };
    apply_scene_state();

    if (game_state.completed) {
      elements.ending_title.textContent = game_state.ending_title || "エンディング";
      set_screen("ending");
      return;
    }

    set_screen("game");
    if (game_state.awaiting_weekly_action) {
      show_weekly_panel();
      show_toast("セーブデータを読み込みました");
      return;
    }
    if (game_state.system_dialogue) {
      show_system_dialogue(
        game_state.system_dialogue.text,
        game_state.system_dialogue.title,
        game_state.system_resume
      );
      show_toast("セーブデータを読み込みました");
      return;
    }
    if (game_state.awaiting_choice_id) {
      const choice_group = scenario.get_choice_group(game_state.awaiting_choice_id);
      if (choice_group) {
        show_choice(choice_group);
        return;
      }
    }

    const node = scenario.get_node(game_state.current_node_id);
    if (node && node.type === "dialogue") {
      display_dialogue(node, false);
    } else {
      process_from(game_state.current_index);
    }
    show_toast("セーブデータを読み込みました");
    play_ui_sound(620);
  }

  function update_continue_button() {
    const has_save = Boolean(read_save(AUTO_SAVE_KEY) || read_save(QUICK_SAVE_KEY));
    elements.continue_button.disabled = !has_save;
    elements.continue_button.setAttribute("aria-disabled", String(!has_save));
  }

  function open_modal(kicker, title, content_html) {
    stop_automatic_modes();
    elements.modal_kicker.textContent = kicker;
    elements.modal_title.textContent = title;
    elements.modal_content.innerHTML = content_html;
    elements.modal_layer.classList.remove("is-hidden");
    elements.modal_layer.setAttribute("aria-hidden", "false");
    requestAnimationFrame(() => {
      const focus_target = elements.modal_content.querySelector("button, input, select")
        || document.getElementById("modal_close_button");
      focus_target.focus();
    });
  }

  function close_modal() {
    elements.modal_layer.classList.add("is-hidden");
    elements.modal_layer.setAttribute("aria-hidden", "true");
  }

  function open_status_modal() {
    const stat_items = Object.entries(game_state.stats).map(([name, value]) => `
      <div class="stat-item">
        <span class="stat-label">${escape_html(name)}</span>
        <span class="stat-value">${escape_html(format_number(value))}${name === "所持金" ? "円" : ""}</span>
      </div>
    `).join("");

    const affection_rows = Object.entries(game_state.affection).map(([name, value]) => `
      <div class="affection-row">
        <span class="affection-name">${escape_html(name)}</span>
        <span class="affection-track"><span class="affection-fill" style="width:${clamp(value / 8, 0, 100)}%"></span></span>
        <span class="affection-value">${escape_html(value)}</span>
      </div>
    `).join("");

    const inventory = [...game_state.inventory, ...game_state.flags];
    const inventory_html = inventory.length > 0
      ? inventory.map((item) => `<span class="inventory-chip">${escape_html(item)}</span>`).join("")
      : "<p class=\"empty-note\">まだ大切なものや記憶はありません。</p>";
    const judgment_labels = {
      normal: "通常",
      support: "クラス支援",
      bad_rumor: "悪い噂",
      isolation: "孤立",
    };
    const visit_rows = Object.entries(game_state.visit_counts).map(([heroine, count]) => `
      <div class="affection-row">
        <span class="affection-name">${escape_html(heroine)}</span>
        <span class="affection-track"><span class="affection-fill" style="width:${clamp((game_state.visit_affection[heroine] || 0) / 0.6, 0, 100)}%"></span></span>
        <span class="affection-value">${count}回／${game_state.visit_affection[heroine] || 0}</span>
      </div>
    `).join("");
    const date_rows = Object.entries(weekly_system.date_destinations).map(([destination_id, destination]) => {
      const count = game_state.date_counts[destination_id] || 0;
      return `
        <div class="affection-row">
          <span class="affection-name">${escape_html(destination.name)}</span>
          <span class="affection-track"><span class="affection-fill" style="width:${count * 50}%"></span></span>
          <span class="affection-value">${count}/2回</span>
        </div>
      `;
    }).join("");

    open_modal("PLAYER STATUS", "颯真の現在地", `
      <section class="modal-section schedule-summary">
        <p><strong>${escape_html(game_state.current_date)}</strong>　${escape_html(game_state.current_week_label)}・${escape_html(game_state.current_slot_label)}</p>
        <p>月末判定：${escape_html(judgment_labels[game_state.monthly_judgment.status] || "通常")}${game_state.monthly_judgment.month ? `（${escape_html(game_state.monthly_judgment.month)}）` : ""}</p>
      </section>
      <div class="status-layout">
        <section class="modal-section">
          <h3 class="modal-section-title">パラメータ</h3>
          <div class="stat-grid">${stat_items}</div>
        </section>
        <section class="modal-section">
          <h3 class="modal-section-title">ヒロイン好感度</h3>
          <div class="affection-list">${affection_rows}</div>
        </section>
      </div>
      <section class="modal-section" style="margin-top:1rem">
        <h3 class="modal-section-title">通常訪問（回数／共通ルート獲得好感度）</h3>
        <div class="affection-list">${visit_rows}</div>
      </section>
      ${game_state.active_route && ROUTE_CONFIG[game_state.active_route] ? `
        <section class="modal-section" style="margin-top:1rem">
          <h3 class="modal-section-title">デート回数（各行き先2回まで）</h3>
          <div class="affection-list">${date_rows}</div>
        </section>
      ` : ""}
      <section class="modal-section" style="margin-top:1rem">
        <h3 class="modal-section-title">思い出・所持品</h3>
        <div class="inventory-chips">${inventory_html}</div>
      </section>
    `);
  }

  function open_calendar_modal() {
    const context = get_current_calendar_context();
    if (!context.month) {
      open_modal("WEEKLY PLAN", "予定表", "<p class=\"empty-note\">予定はすべて終了しました。</p>");
      return;
    }

    const rows = [];
    context.month.weeks.forEach((week, week_index) => {
      week.slots.forEach((source_slot, slot_index) => {
        const slot = resolve_calendar_slot(source_slot);
        const is_current = (
          week_index === game_state.calendar_week_index
          && slot_index === game_state.calendar_slot_index
        );
        const is_completed = (
          week_index < game_state.calendar_week_index
          || (
            week_index === game_state.calendar_week_index
            && slot_index < game_state.calendar_slot_index
          )
        );
        rows.push(`
          <article class="calendar-row${is_current ? " is-current" : ""}${is_completed ? " is-completed" : ""}">
            <span class="calendar-date">${escape_html(slot.date)}</span>
            <span class="calendar-slot">${escape_html(slot.slot_label)}</span>
            <strong>${escape_html(slot.kind === "event" ? slot.title : "自由行動")}</strong>
          </article>
        `);
      });
    });

    const result_labels = {
      normal: "通常",
      support: "クラス支援",
      bad_rumor: "悪い噂",
      isolation: "孤立",
    };
    open_modal("WEEKLY PLAN", `${context.month.label}の予定`, `
      <p class="calendar-explanation">1か月4週・週3枠。強制イベントは自由行動枠を置き換えます。</p>
      <div class="calendar-list">${rows.join("")}</div>
      <p class="calendar-result">現在の月末効果：${escape_html(result_labels[game_state.monthly_judgment.status] || "通常")}</p>
    `);
  }

  function save_slot_html(storage_key, label, mode, slot_number) {
    const save_data = read_save(storage_key);
    const state = save_data ? save_data.state : null;
    const title = state
      ? (state.ending_title || state.chapter_title || "シナリオ")
      : "データなし";
    const date = save_data
      ? new Date(save_data.saved_at).toLocaleString("ja-JP", {
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      })
      : "—";
    const action_label = mode === "save" ? "保存" : "読込";
    const disabled = mode === "load" && !state;

    return `
      <article class="save-slot">
        <div class="save-slot-number">${escape_html(label)}</div>
        <div>
          <p class="save-slot-title">${escape_html(title)}</p>
          <p class="save-slot-meta">${escape_html(date)}${state && state.active_route ? ` ／ ROUTE ${escape_html(state.active_route)}` : ""}</p>
        </div>
        <button
          class="save-slot-action"
          type="button"
          data-save-key="${escape_html(storage_key)}"
          data-slot-number="${slot_number || ""}"
          data-save-mode="${mode}"
          ${disabled ? "disabled" : ""}
        >${action_label}</button>
      </article>
    `;
  }

  function open_save_modal(mode) {
    const title = mode === "save" ? "セーブ" : "ロード";
    const system_slots = mode === "load"
      ? (
        save_slot_html(AUTO_SAVE_KEY, "AUTO", mode)
        + save_slot_html(QUICK_SAVE_KEY, "QUICK", mode)
      )
      : save_slot_html(QUICK_SAVE_KEY, "QUICK", mode);
    const slots = [1, 2, 3].map((slot_number) => (
      save_slot_html(`${STORAGE_PREFIX}save_${slot_number}`, `SLOT ${slot_number}`, mode, slot_number)
    )).join("");

    open_modal("SAVE DATA", title, `
      <div class="save-list">${system_slots}${slots}</div>
    `);

    elements.modal_content.querySelectorAll("[data-save-mode]").forEach((button) => {
      button.addEventListener("click", () => {
        if (button.dataset.saveMode === "load") {
          load_from_key(button.dataset.saveKey);
        } else if (button.dataset.slotNumber) {
          save_to_slot(button.dataset.slotNumber);
        } else {
          quick_save(QUICK_SAVE_KEY, true);
          open_save_modal("save");
        }
      });
    });
  }

  function open_history_modal() {
    const entries = game_state.history.slice().reverse();
    const history_html = entries.length > 0
      ? entries.map((entry) => `
        <article class="history-entry">
          <p class="history-speaker">${escape_html(entry.speaker)}</p>
          <p class="history-text">${escape_html(entry.text)}</p>
        </article>
      `).join("")
      : "<p class=\"empty-note\">まだ会話履歴がありません。</p>";

    open_modal("BACKLOG", "会話履歴", `<div class="history-list">${history_html}</div>`);
  }

  function open_settings_modal() {
    open_modal("CONFIGURATION", "設定", `
      <div class="settings-list">
        <label class="setting-row">
          <span class="setting-label">文字表示速度<span class="setting-note">台詞が表示される速さ</span></span>
          <select class="setting-select" id="text_speed_setting">
            <option value="42" ${settings.text_speed === 42 ? "selected" : ""}>ゆっくり</option>
            <option value="26" ${settings.text_speed === 26 ? "selected" : ""}>ふつう</option>
            <option value="12" ${settings.text_speed === 12 ? "selected" : ""}>はやい</option>
            <option value="1" ${settings.text_speed === 1 ? "selected" : ""}>一瞬</option>
          </select>
        </label>
        <label class="setting-row">
          <span class="setting-label">オート待ち時間<span class="setting-note">台詞を読み終えてから進むまで</span></span>
          <input class="setting-control" id="auto_delay_setting" type="range" min="800" max="3200" step="200" value="${settings.auto_delay}">
        </label>
        <label class="setting-row">
          <span class="setting-label">文字サイズ<span class="setting-note">会話テキストの大きさ</span></span>
          <select class="setting-select" id="text_scale_setting">
            <option value="0.9" ${settings.text_scale === 0.9 ? "selected" : ""}>小さめ</option>
            <option value="1" ${settings.text_scale === 1 ? "selected" : ""}>標準</option>
            <option value="1.12" ${settings.text_scale === 1.12 ? "selected" : ""}>大きめ</option>
          </select>
        </label>
        <div class="setting-row">
          <span class="setting-label">操作音<span class="setting-note">ボタンと送りの短い効果音</span></span>
          <button class="toggle-button" id="sound_setting" type="button" aria-pressed="${settings.sound_enabled}">
            ${settings.sound_enabled ? "ON" : "OFF"}
          </button>
        </div>
      </div>
      <div class="modal-footer-actions">
        <button class="modal-action danger" id="return_title_setting" type="button">タイトルへ戻る</button>
      </div>
    `);

    document.getElementById("text_speed_setting").addEventListener("change", (event) => {
      settings.text_speed = Number(event.target.value);
      save_settings();
    });
    document.getElementById("auto_delay_setting").addEventListener("input", (event) => {
      settings.auto_delay = Number(event.target.value);
      save_settings();
    });
    document.getElementById("text_scale_setting").addEventListener("change", (event) => {
      settings.text_scale = Number(event.target.value);
      apply_settings();
      save_settings();
    });
    document.getElementById("sound_setting").addEventListener("click", (event) => {
      settings.sound_enabled = !settings.sound_enabled;
      event.currentTarget.setAttribute("aria-pressed", String(settings.sound_enabled));
      event.currentTarget.textContent = settings.sound_enabled ? "ON" : "OFF";
      save_settings();
      play_ui_sound(600);
    });
    document.getElementById("return_title_setting").addEventListener("click", return_to_title);
  }

  function return_to_title() {
    close_modal();
    stop_automatic_modes();
    stop_typewriter();
    game_state.completed = false;
    set_screen("title");
    update_continue_button();
  }

  function bind_events() {
    document.getElementById("new_game_button").addEventListener("click", new_game);
    elements.continue_button.addEventListener("click", () => {
      const key = read_save(AUTO_SAVE_KEY) ? AUTO_SAVE_KEY : QUICK_SAVE_KEY;
      load_from_key(key);
    });
    document.getElementById("title_load_button").addEventListener("click", () => open_save_modal("load"));
    document.getElementById("title_settings_button").addEventListener("click", open_settings_modal);
    document.getElementById("status_button").addEventListener("click", open_status_modal);
    document.getElementById("calendar_button").addEventListener("click", open_calendar_modal);
    document.getElementById("energy_button").addEventListener("click", open_status_modal);
    document.getElementById("money_button").addEventListener("click", open_status_modal);
    document.getElementById("save_button").addEventListener("click", () => open_save_modal("save"));
    document.getElementById("load_button").addEventListener("click", () => open_save_modal("load"));
    document.getElementById("settings_button").addEventListener("click", open_settings_modal);
    document.getElementById("backlog_button").addEventListener("click", open_history_modal);
    document.getElementById("auto_button").addEventListener("click", toggle_auto);
    document.getElementById("skip_button").addEventListener("click", toggle_skip);
    document.getElementById("quick_save_button").addEventListener("click", () => quick_save(QUICK_SAVE_KEY, true));
    elements.weekly_back_button.addEventListener("click", show_weekly_panel);
    document.getElementById("advance_surface").addEventListener("click", advance_story);
    elements.dialogue_box.addEventListener("click", (event) => {
      if (!event.target.closest("button")) {
        advance_story();
      }
    });
    elements.choice_confirm_button.addEventListener("click", () => {
      const choice_group = scenario.get_choice_group(game_state.awaiting_choice_id);
      if (!choice_group) {
        return;
      }
      const options = choice_group.options.filter((option) => selected_multi_options.has(option.id));
      commit_choices(choice_group, options);
    });
    document.getElementById("modal_close_button").addEventListener("click", close_modal);
    document.getElementById("modal_backdrop").addEventListener("click", close_modal);
    document.getElementById("ending_title_button").addEventListener("click", return_to_title);
    document.getElementById("ending_save_button").addEventListener("click", () => {
      quick_save(`${STORAGE_PREFIX}save_3`, false);
      show_toast("クリアデータをスロット3へ保存しました");
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (!elements.modal_layer.classList.contains("is-hidden")) {
          close_modal();
        }
        return;
      }
      if (event.key.toLowerCase() === "h") {
        open_history_modal();
        return;
      }
      if (event.key.toLowerCase() === "a") {
        toggle_auto();
        return;
      }
      if (event.key.toLowerCase() === "s") {
        toggle_skip();
        return;
      }
      if (event.key === "Enter" || event.key === " ") {
        if (event.target.matches("button, input, select")) {
          return;
        }
        event.preventDefault();
        advance_story();
      }
    });
  }

  apply_settings();
  update_continue_button();
  bind_events();
}());
