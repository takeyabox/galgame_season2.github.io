(function () {
  "use strict";

  const scenario = window.SCENARIO_DATA;

  if (!scenario) {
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
    elements.chapter_title.textContent = game_state.chapter_title || "芝浦学園";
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
    const start_section = scenario.get_section(START_SECTION_KEY);
    const start_index = start_section ? start_section.start_index : 0;
    game_state.current_index = start_index;
    process_from(start_index);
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
    update_hud();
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

    if (name === "全ヒロイン好感度") {
      Object.keys(game_state.affection).forEach((heroine) => {
        game_state.affection[heroine] = clamp(game_state.affection[heroine] + amount, 0, 800);
      });
      return;
    }

    if (name.endsWith("好感度")) {
      const heroine = name.replace(/好感度$/, "");
      if (Object.prototype.hasOwnProperty.call(game_state.affection, heroine)) {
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

  function show_choice(choice_group) {
    stop_automatic_modes();
    game_state.awaiting_choice_id = choice_group.id;
    selected_multi_options = new Set();
    const is_multi_choice = /二つまで|複数/.test(choice_group.prompt || "");

    elements.choice_prompt.textContent = choice_group.prompt || "あなたなら、どうする？";
    elements.choice_list.innerHTML = "";
    elements.choice_confirm_button.classList.toggle("is-hidden", !is_multi_choice);

    choice_group.options.forEach((option, index) => {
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
      const normal_section = scenario.get_section("N00");
      show_toast("共通ルートからノーマルエンドへ進みます", 2200);
      return normal_section ? normal_section.start_index : null;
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

    if (
      game_state.active_route
      && ROUTE_CONFIG[game_state.active_route]
      && key === ROUTE_CONFIG[game_state.active_route].bad_section
      && route_requirements_met(game_state.active_route, true)
    ) {
      const valentine_section = scenario.get_section(
        ROUTE_CONFIG[game_state.active_route].valentine_section
      );
      if (valentine_section) {
        show_toast("想いが、バレンタインへつながりました", 2000);
        return valentine_section.start_index;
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
      const node = scenario.nodes[index];
      if (!node) {
        break;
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
            is_processing = false;
            show_ending(node.directive.ending || node.directive.text);
            return;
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
    show_ending("物語の終端");
  }

  function advance_story() {
    if (
      elements.title_screen.classList.contains("is-hidden") === false
      || elements.ending_screen.classList.contains("is-hidden") === false
      || elements.modal_layer.classList.contains("is-hidden") === false
      || elements.choice_panel.classList.contains("is-hidden") === false
    ) {
      return;
    }

    if (typing_timer) {
      complete_typewriter();
      play_ui_sound(460);
      return;
    }

    play_ui_sound(520);
    process_from(game_state.current_index + 1);
  }

  function show_ending(payload) {
    stop_automatic_modes();
    stop_typewriter();
    game_state.completed = true;
    const ending_data = payload && typeof payload === "object" ? payload : null;
    const ending_text = ending_data ? ending_data.text : String(payload || "");
    const quoted_title = ending_text.match(/エンド「([^」]+)」/);
    let title = ending_data?.title || (quoted_title ? quoted_title[1] : game_state.chapter_title);
    const ending_type = ending_data?.type || null;

    if (ending_type === "true" || /真ハッピー/.test(ending_text)) {
      title = `TRUE END　${title}`;
    } else if (ending_type === "bad" || /バッドエンド/.test(ending_text)) {
      title = `BAD END　${title}`;
    } else if (
      ending_type === "happy"
      || /通常ハッピー|ハッピーエンド/.test(ending_text)
    ) {
      title = `HAPPY END　${title}`;
    } else if (ending_type === "normal" || /ノーマルエンド/.test(ending_text)) {
      title = `NORMAL END　${title}`;
    }

    game_state.ending_title = title;
    elements.ending_title.textContent = title;
    elements.ending_description.textContent = "選んだ言葉と過ごした季節が、ひとつの結末へつながりました。";
    set_screen("ending");
    quick_save(AUTO_SAVE_KEY, false);
    play_ui_sound(760);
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
    };
    apply_scene_state();

    if (game_state.completed) {
      elements.ending_title.textContent = game_state.ending_title || "エンディング";
      set_screen("ending");
      return;
    }

    set_screen("game");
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

    open_modal("PLAYER STATUS", "颯真の現在地", `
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
        <h3 class="modal-section-title">思い出・所持品</h3>
        <div class="inventory-chips">${inventory_html}</div>
      </section>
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
    document.getElementById("energy_button").addEventListener("click", open_status_modal);
    document.getElementById("money_button").addEventListener("click", open_status_modal);
    document.getElementById("save_button").addEventListener("click", () => open_save_modal("save"));
    document.getElementById("load_button").addEventListener("click", () => open_save_modal("load"));
    document.getElementById("settings_button").addEventListener("click", open_settings_modal);
    document.getElementById("backlog_button").addEventListener("click", open_history_modal);
    document.getElementById("auto_button").addEventListener("click", toggle_auto);
    document.getElementById("skip_button").addEventListener("click", toggle_skip);
    document.getElementById("quick_save_button").addEventListener("click", () => quick_save(QUICK_SAVE_KEY, true));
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
