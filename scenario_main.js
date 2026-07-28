/**
 * 放課後ラブ・オフサイド！ 完全シナリオデータ
 *
 * エンジン側は `window.GAME_SCENARIO` を参照する。ES Modules 環境では
 * `import GAME_SCENARIO from "./scenario_main.js"` も利用できる。
 * effects / requirements はエンジンに依存しない宣言形式で保持している。
 */

const PORTRAIT_SPEAKERS = new Set(["juri", "souka", "shokiko", "miyuki", "shoji"]);

const line = (speaker, text, expression = "normal", position = "center") => ({
  speaker,
  text,
  portrait: PORTRAIT_SPEAKERS.has(speaker) ? { character: speaker, expression, position } : null
});

const choice = (id, label, effects, dialogue, options = {}) => ({
  id,
  label,
  effects,
  dialogue,
  requirements: options.requirements || [],
  failure: options.failure || null,
  flags: options.flags || [],
  ending: options.ending || null
});

const event = (id, title, date, background, cast, dialogue, choices, options = {}) => ({
  id,
  title,
  date,
  background,
  cast,
  dialogue,
  choices,
  route: options.route || "common",
  requirements: options.requirements || [],
  next: options.next || null,
  notes: options.notes || ""
});

const GAME_SCENARIO = {
  id: "after_school_love_offside",
  title: "放課後ラブ・オフサイド！",
  version: "1.0.0",
  locale: "ja-JP",
  entryEvent: "common_01_opening_ceremony",
  schema: {
    expressions: ["normal", "smiling", "surprising", "embarrassed"],
    positions: ["left", "center", "right"],
    effectExamples: ["stats.speech += 3", "affection.juri += 12", "flags.show_evidence = true"],
    requirementExamples: ["stats.stamina >= 25", "flags.margin_script === true"]
  },
  initialState: {
    stats: { exercise: 20, knowledge: 20, speech: 20, appearance: 20, charm: 10, money: 18000, classFriendship: 50, stamina: 100 },
    affection: { juri: 0, souka: 0, shokiko: 0, miyuki: 0, shoji: 0 },
    routeStats: { dependence: 0, psychologicalDistance: 0, problemProgress: 0, independence: 0, voyageLog: 0, substitution: 0 },
    flags: {},
    inventory: [],
    visits: { juri: 0, souka: 0, shokiko: 0, miyuki: 0, shoji: 0 }
  },
  characters: {
    souma: { name: "夏海 颯真", shortName: "颯真", portraits: {} },
    juri: { name: "高橋 珠梨", shortName: "珠梨", portraits: { normal: "assets/characters/juri_normal.png", smiling: "assets/characters/juri_smiling.png", surprising: "assets/characters/juri_surprising.png", embarrassed: "assets/characters/juri_embarrassed.png" } },
    souka: { name: "竹重 奏花", shortName: "奏花", portraits: { normal: "assets/characters/souka_normal.png", smiling: "assets/characters/souka_smiling.png", surprising: "assets/characters/souka_surprising.png", embarrassed: "assets/characters/souka_embarrassed.png" } },
    shokiko: { name: "谷藤 翔希子", shortName: "翔希子", portraits: { normal: "assets/characters/shokiko_normal.png", smiling: "assets/characters/shokiko_smiling.png", surprising: "assets/characters/shokiko_surprising.png", embarrassed: "assets/characters/shokiko_embarrassed.png" } },
    miyuki: { name: "高杉 美由紀", shortName: "美由紀", portraits: { normal: "assets/characters/miyuki_noraml.png", smiling: "assets/characters/miyuki_smiling.png", surprising: "assets/characters/miyuki_surprising.png", embarrassed: "assets/characters/miyuki_embarrassed.png" } },
    shoji: { name: "吉本 湘爾", shortName: "湘爾", portraits: { normal: "assets/characters/shoji_normal.png", smiling: "assets/characters/shoji_smiling.png", surprising: "assets/characters/shoji_surprizing.png", embarrassed: "assets/characters/shoji_embarrassed.png" } }
  },
  backgrounds: {
    classroom_day: "assets/background/classroom_day.png",
    school_hallway: "assets/background/school_hallway.png",
    schoolyard: "assets/background/schoolyard.png",
    shopping_street: "assets/background/shopping_street.png",
    classroom_evening: "assets/background/classroom_evening.png",
    school_entrance_rain: "assets/background/school_entrance_rain.png",
    athletic_field_festival: "assets/background/athletic_field_festival.png",
    electronics_club: "assets/background/electronics_club.png",
    music_room: "assets/background/music_room.png",
    archery_dojo: "assets/background/archery_dojo.png",
    school_rooftop: "assets/background/school_rooftop.png",
    beach: "assets/background/beach.png",
    shrine_festival: "assets/background/shrine_festival.png",
    school_night_blackout: "assets/background/school_night_blackout.png",
    festival_stage: "assets/background/festival_stage.png",
    cafe: "assets/background/cafe.png",
    station_christmas: "assets/background/station_christmas.png",
    shrine_new_year: "assets/background/shrine_new_year.png",
    game_arcade: "assets/background/game_arcade.png",
    station_snow: "assets/background/station_snow.png"
  },
  routeRequirements: {
    juri: ["affection.juri >= 180", "stats.speech >= 200", "stats.appearance >= 120", "stats.charm >= 45"],
    souka: ["affection.souka >= 145", "stats.appearance >= 145", "stats.exercise >= 100", "stats.charm >= 40"],
    shokiko: ["affection.shokiko >= 60", "stats.exercise >= 130", "stats.speech >= 110", "stats.charm >= 25"],
    miyuki: ["affection.miyuki >= 185", "stats.charm >= 215", "stats.knowledge >= 140"],
    shoji: ["affection.shoji >= 125", "stats.knowledge >= 115", "stats.appearance >= 110", "stats.charm >= 90"]
  },
  events: {}
};

const E = GAME_SCENARIO.events;

E.common_01_opening_ceremony = event("common_01_opening_ceremony", "四月のオフサイド：始業式", "4月8日", "classroom_day", ["juri", "shoji"], [
  line("narrator", "二年B組。担任不在の教室では、同じ席が二つある座席表を前にざわめきが広がっていた。"),
  line("juri", "出席番号二十六番まで確認しました。でも、この列だけ計算が合いません", "normal", "left"),
  line("shoji", "夏海さんのお席には、別の方のお荷物がございますね。先生を待ちましょうか", "normal", "right"),
  line("souma", "待っている間に、教室の方が先に満席になりそうだな"),
  line("juri", "夏海君、何か考えがありますか？")
], [
  choice("A", "出席番号を確認し、黒板の座席表を書き直す", ["affection.juri += 12", "affection.shoji += 5", "stats.speech += 3", "stats.classFriendship += 4", "flags.show_evidence = true"], [line("souma", "全員の番号を一度だけ確認しよう。推測で直すと、次の人がまた困る"), line("juri", "根拠から直すんですね。はい、私が番号を読み上げます", "smiling"), line("shoji", "では私は、移動する方をご案内します。見事な連携です", "smiling")]),
  choice("B", "荷物を持って空いている席を探す", ["affection.shoji += 10", "stats.charm += 3", "stats.classFriendship += 2"], [line("souma", "俺が動けば、ひとまず収まるか"), line("shoji", "譲るお気持ちは素敵ですが……あちらの方のお席がなくなりました", "surprising"), line("juri", "問題が一つ横へ移動しましたね。今度こそ表を直しましょう")]),
  choice("C", "『今日は全席自由ということで』と冗談を言う", ["affection.shokiko += 8", "stats.speech += 5", "stats.classFriendship += 6", "affection.juri -= 4"], [line("souma", "本日は全席自由席。ただし窓側は早い者勝ち――とか？"), line("narrator", "教室の半分が笑い、残り半分が本当に移動を始めた。"), line("juri", "笑わせる才能は認めます。でも今は、動かないでください", "surprising")])
], { next: "common_02_extension_cord" });

E.common_02_extension_cord = event("common_02_extension_cord", "謎の延長コード", "4月11日", "school_hallway", ["juri", "souka"], [
  line("narrator", "廊下を横切る延長コードの先で、電光掲示板が『サッカー部、新入部員0名』と点滅している。"),
  line("souka", "表示は正しいです。昨日の値を、今日も元気に表示しています", "smiling", "right"),
  line("juri", "それを故障と言うの。あと、コードを跨がせるのは危ないわ", "normal", "left"),
  line("souma", "俺の部の悲しい速報より、先に直すものがありそうだ")
], [
  choice("A", "床のコードを固定する", ["affection.juri += 8", "affection.souka += 6", "stats.charm += 4", "stats.stamina -= 4", "flags.watch_your_step = true"], [line("souma", "表示は転んでからでも笑える。足元は転ぶ前に直そう"), line("juri", "そういう目立たない判断、助かります", "smiling"), line("souka", "では私はテープを……テープを持った手で探していました", "embarrassed")]),
  choice("B", "表示を書き換えて人を集める", ["affection.shokiko += 5", "affection.miyuki += 7", "stats.speech += 6", "stats.classFriendship += 5", "affection.juri -= 2"], [line("souma", "『ゴールはあるが人がいない』。これなら募集広告だ"), line("souka", "事実が、少し前向きになりました", "smiling"), line("juri", "その前向きさで、床も見てください", "normal")]),
  choice("C", "奏花に説明を任せ、黙って工具を渡す", ["affection.souka += 10", "stats.knowledge += 4", "flags.do_not_steal_explanation = true"], [line("souka", "原因は、この……先端が十字の、回す……"), line("souma", "これ？"), line("souka", "そうです。名前は忘れましたが、説明は忘れていません", "smiling"), line("juri", "ドライバーね。最後まで聞いてくれてありがとう、夏海君")])
], { next: "common_03_club_intro" });

E.common_03_club_intro = event("common_03_club_intro", "歓迎会は予定通りにいかない", "4月18日", "schoolyard", ["juri", "souka", "shokiko", "miyuki", "shoji"], [
  line("narrator", "サッカー部の実演へ小型ロボットが乱入し、吹奏楽のリズムに合わせてボールを追い始めた。"),
  line("shokiko", "ぷっ……見て、あの子、ドリブル上手！", "smiling", "left"),
  line("souka", "停止ボタンが、端末を逆さにすると上です", "surprising", "right"),
  line("juri", "今それを発見しないで！　夏海君、お願い！", "surprising"),
  line("miyuki", "さあ、サッカー部対家電。賭けるなら家電ね", "smiling"),
  line("shoji", "進行表にはない競技です。ですが中止の欄もございません", "normal")
], [
  choice("A", "ロボットを相手選手に見立てて実演を続ける", ["affection.shokiko += 12", "affection.miyuki += 8", "stats.exercise += 7", "stats.speech += 4", "stats.classFriendship += 8", "stats.stamina -= 10"], [line("souma", "新入部員候補に、守備の厳しさを教える！"), line("shokiko", "実況します！　背番号ゼロ、充電残量も危うい！", "smiling"), line("miyuki", "家電に股抜きされたら卒業まで語るから", "smiling")]),
  choice("B", "ボールを遠くへ蹴り、ロボットを誘導する", ["affection.souka += 12", "stats.exercise += 10", "stats.charm += 3", "stats.stamina -= 12", "flags.nonverbal_guidance = true"], [line("souma", "音じゃない。こいつはボールの動きを追ってる！"), line("narrator", "大きく蹴ったボールを追い、ロボットは安全な芝へ移動した。"), line("souka", "説明書なしで挙動を読んだ……夏海先輩、機械向きです", "smiling")]),
  choice("C", "実演を止め、安全確認を提案する", ["affection.juri += 10", "affection.shoji += 7", "stats.classFriendship += 4", "stats.stamina -= 5"], [line("souma", "一度止めよう。笑える事故で終わる保証はない"), line("juri", "賛成。観客を下げてから電源を切ります", "normal"), line("shoji", "予定を守るより、人を守る方が先ですね", "smiling")])
], { next: "common_04_blue_star_usb" });

E.common_04_blue_star_usb = event("common_04_blue_star_usb", "青い星の記録媒体", "4月25日", "school_hallway", ["juri", "souka", "shoji"], [
  line("narrator", "青い星のシールが貼られたUSBメモリが、複数の部活資料の間に落ちている。"),
  line("souma", "名前はない。中身を見れば持ち主は分かるかもしれないけど……"),
  line("juri", "分かることと、見ていいことは別ですね", "normal"),
  line("souka", "青い星……前にも貼ったような。どこに貼ったかは忘れました", "normal")
], [
  choice("A", "開かずに落とし物箱へ届ける", ["affection.juri += 7", "affection.shoji += 5", "stats.charm += 5", "flags.blue_star_unchecked = true"], [line("souma", "急がば職員室。持ち主が説明できる場所へ置こう"), line("shoji", "慎重でよろしいと思います", "smiling"), line("juri", "時間はかかっても、境界を守る方が大切です")]),
  choice("B", "ファイル名だけ確認して持ち主を探す", ["affection.souka += 10", "stats.knowledge += 6", "affection.juri += 3", "flags.blue_star_index = true"], [line("souma", "自動実行は切って、一覧だけ……『STAR_NAV_旧型』"), line("souka", "旧型。たぶん私のです。中を開かなかったんですね", "surprising"), line("juri", "必要な情報だけ確認した、と。筋は通っています")]),
  choice("C", "特徴だけ校内放送で知らせる", ["stats.speech += 6", "stats.classFriendship += 6", "affection.shokiko += 4", "affection.miyuki += 4"], [line("souma", "青い星のUSBを拾いました。中身を言える方は――"), line("narrator", "三分後、七人が『自分の星だ』と名乗り出た。"), line("miyuki", "人は星を見ると所有権を主張する。勉強になったわね", "smiling")])
], { next: "common_05_shopping" });

E.common_05_shopping = event("common_05_shopping", "連休の商店街", "5月3日", "shopping_street", ["juri", "shoji", "miyuki", "shokiko"], [
  line("narrator", "親睦会の買い出し。必要品は千八百円、予算は三千円。店先には妙な品が並ぶ。"),
  line("shoji", "余剰は返金するのが会計として美しいですね", "normal", "left"),
  line("miyuki", "予算は使い切るために存在する、という邪教もあるわ", "normal", "right"),
  line("shokiko", "この鶴の箱、開けたらもっと小さい鶴の箱が出そう！", "smiling")
], [
  choice("A", "必要品だけ買い、予算を返す", ["affection.shoji += 8", "affection.juri += 5", "stats.classFriendship += 4", "flags.keep_accounts = true"], [line("souma", "クラスのお金で運試しはしない。残りは返そう"), line("shoji", "きれいな帳簿になりました。ありがとうございます", "smiling"), line("juri", "地味でも、後から誰も困らない選択ですね")]),
  choice("B", "自費で抽選券を買う", ["stats.money -= 1000", "stats.charm += 7", "affection.miyuki += 8", "affection.shokiko += 5", "inventory += old_game,star_keychain"], [line("souma", "余りじゃなく、自分の千円なら問題ない"), line("miyuki", "古い対戦ゲーム。趣味は悪くないわね", "smiling"), line("shokiko", "星は私が命名する！　今日から『ほしお』！", "smiling")]),
  choice("C", "自費でクラス向け装飾を足す", ["stats.money -= 1200", "stats.appearance += 6", "stats.charm += 5", "affection.shoji += 6", "affection.juri += 4", "flags.class_decoration = true"], [line("souma", "この色なら教室の写真にも合う。差額は俺が出すよ"), line("juri", "用途と負担を先に言えるなら賛成です", "smiling"), line("shoji", "文化祭にも使えそうですね")])
], { next: "common_06_midterm_study" });

E.common_06_midterm_study = event("common_06_midterm_study", "中間試験対策会", "5月中旬", "classroom_evening", ["juri", "souka", "shokiko", "miyuki", "shoji"], [
  line("shokiko", "開始十分。私の集中力、立派に完走しました！", "smiling", "left"),
  line("juri", "競技時間を勝手に十分にしないの", "normal", "right"),
  line("souka", "この古文の主人公は、変数名を短くしすぎています", "normal"),
  line("miyuki", "勉強会でゲームをする背徳感、経験値が高いわ", "smiling"),
  line("shoji", "皆さん、せめて私の資料を机の上へ出してください", "surprising")
], [
  choice("A", "質問を一問に絞る", ["affection.juri += 10", "stats.knowledge += 10", "stats.speech += 3", "flags.organize_questions = true"], [line("souma", "全部分からない、をやめる。この式の二行目だけ教えて"), line("juri", "いい質問です。分からない地点が分かれば、答えまで一緒に歩けます", "smiling")]),
  choice("B", "一番苦手な翔希子へ説明する", ["affection.shokiko += 9", "affection.souka += 5", "stats.speech += 7", "stats.classFriendship += 7", "stats.stamina -= 7"], [line("souma", "この式はパス回しだ。xがボールで――"), line("shokiko", "分かった！　イコールは審判！", "surprising"), line("souka", "数学的には違いますが、答えは合っています", "smiling")]),
  choice("C", "美由紀のゲームと問題の共通点を指摘する", ["affection.miyuki += 12", "stats.knowledge += 7", "stats.charm += 4", "flags.talk_with_games = true"], [line("souma", "その装備補正、今の連立方程式と同じじゃないか？"), line("miyuki", "答えは教えない。攻撃力をx、防御をyにして自力で倒しなさい", "smiling"), line("souma", "急に問題文が魅力的になった")])
], { next: "common_07_rain" });

E.common_07_rain = event("common_07_rain", "傘が一本足りない", "6月上旬", "school_entrance_rain", ["juri", "souka", "shokiko", "miyuki", "shoji"], [line("narrator", "豪雨の昇降口。颯真の折り畳み傘一本に対し、帰れない生徒は六人。"), line("shokiko", "この傘に全員入る方法を考えよう。縦一列？", "smiling"), line("miyuki", "傘を屋根まで巨大化する方が現実的ね", "normal"), line("souka", "現実の定義が揺れています", "surprising")], [
  choice("A", "最初に困っていた生徒へ傘を貸す", ["affection.shoji += 8", "affection.souka += 4", "stats.charm += 5", "stats.stamina += 3"], [line("souma", "俺は校内で待てる。先に帰る用事がある人が使って"), line("shoji", "相手を選ばない親切は、案外難しいものです", "smiling")]),
  choice("B", "雨が弱まるまで全員で遊ぶ", ["affection.shokiko += 10", "affection.miyuki += 7", "stats.speech += 7", "stats.classFriendship += 5", "stats.stamina += 5"], [line("souma", "ジェスチャーゲーム。お題は『傘を忘れた人』"), line("shokiko", "全員そのままで正解できる！", "smiling"), line("miyuki", "ゲーム設計が雑。でも嫌いじゃない", "smiling")]),
  choice("C", "天気図から弱まる時刻を予測する", ["affection.souka += 8", "affection.juri += 7", "stats.knowledge += 5", "flags.wait_with_evidence = true"], [line("souma", "十分後に弱まる……いや、雲の速度が落ちた。二十分だ"), line("juri", "外れたときに修正できる予測なら、待つ理由になります", "smiling"), line("souka", "二十分後、本当に弱くなりました。傘より観測が役立ちました", "smiling")])
], { next: "common_08_sports_prep" });

E.common_08_sports_prep = event("common_08_sports_prep", "目立たない準備", "体育祭一週間前", "classroom_evening", ["juri", "souka", "shokiko", "miyuki", "shoji"], [line("narrator", "競技練習、放送原稿、機材整理。サッカー部との両立では一つしか引き受けられない。"), line("juri", "全部やる、は禁止です。夏海君の体は一つでしょう？", "normal"), line("miyuki", "分身できたら一人は休ませなさい", "normal")], [
  choice("A", "選手の練習相手になる", ["stats.exercise += 15", "affection.shokiko += 8", "stats.classFriendship += 6", "stats.stamina -= 18"], [line("souma", "走る相手が必要なら任せて"), line("shokiko", "じゃあ負けた方が校歌をダンス付きで歌う！", "smiling"), line("souma", "練習に余計な罰ゲームが増えた")]),
  choice("B", "応援放送の原稿を確認する", ["stats.speech += 12", "affection.juri += 10", "affection.shoji += 5", "stats.stamina -= 10"], [line("souma", "『勝てば正義』は相手校に角が立つ。『最後まで競えば全員が主役』は？"), line("juri", "熱さを残して、誰も下げない。採用です", "smiling"), line("shoji", "読む側も気持ちよい原稿になりました")]),
  choice("C", "倉庫の機材を整理する", ["stats.knowledge += 5", "stats.charm += 6", "affection.souka += 7", "affection.miyuki += 7", "stats.stamina -= 13", "if flags.watch_your_step: flags.loose_fitting = true"], [line("souma", "目立たない仕事ほど、当日に目立つ事故を防ぐ"), line("souka", "この金具、少し緩んでいます", "surprising"), line("miyuki", "地味な宝探しね。レアアイテムは安全性", "smiling")])
], { next: "common_09_sports_day" });

E.common_09_sports_day = event("common_09_sports_day", "体育祭当日", "体育祭当日", "athletic_field_festival", ["juri", "souka", "shokiko", "miyuki", "shoji"], [line("narrator", "入場門が傾き、放送が止まり、リレーの交代選手まで欠けた。選べる役割は一つ。"), line("juri", "放送席が沈黙しています！", "surprising", "left"), line("shokiko", "リレー、あと一人！　颯真先輩、走れる？", "surprising", "right"), line("shoji", "門の支柱も持ちません。皆さんを下げます！", "surprising")], [
  choice("A", "リレーの交代選手として走る", ["stats.exercise += 20", "affection.shokiko += 15", "affection.souka += 7", "stats.classFriendship += 10", "stats.stamina -= 25"], [line("souma", "門から離れて！　走る方は俺が埋める！"), line("shokiko", "急な出番でその返事、主人公っぽい！", "smiling"), line("narrator", "颯真は最終走者へ半歩差でバトンをつないだ。")], { requirements: ["stats.stamina >= 25"], failure: { dialogue: [line("souma", "脚が動かない……昨日までに休むべきだった"), line("shokiko", "無理しないで。私たちだけでつなぐから", "normal")], effects: ["stats.stamina -= 5", "affection.shokiko -= 3"] } }),
  choice("B", "放送席で即興の進行をつなぐ", ["stats.speech += 18", "affection.juri += 16", "affection.miyuki += 5", "stats.classFriendship += 9", "stats.stamina -= 15"], [line("souma", "機材復旧まで、目の前の競技を俺の声でつなぐ！"), line("juri", "原稿はありません。見えたことを、誇張せずお願いします", "normal"), line("souma", "現在、実況者の心拍数が選手を上回りました"), line("juri", "それは事実ですね", "smiling")], { requirements: ["stats.speech >= 70"], failure: { dialogue: [line("souma", "言葉が……続かない"), line("juri", "短くて大丈夫。競技名だけ読んでください", "normal")], effects: ["affection.juri -= 3", "stats.stamina -= 8"] } }),
  choice("C", "入場門を支え、安全を確保する", ["stats.charm += 12", "affection.shoji += 13", "affection.souka += 7", "stats.classFriendship += 8", "stats.stamina -= 20", "if flags.loose_fitting: stats.stamina += 8, affection.all += 2"], [line("souma", "競技より先に、ここを倒さない！"), line("shoji", "皆さんの退避完了です。あと少しだけ支えてください！", "normal"), line("souka", "金具を締めます。足元を見ていたことが、今日につながりました", "smiling")])
], { next: "common_10_missing_envelope" });

E.common_10_missing_envelope = event("common_10_missing_envelope", "勝ったクラスと消えた封筒", "体育祭終了後", "classroom_evening", ["juri", "shokiko", "miyuki", "shoji"], [line("narrator", "打ち上げ費用の封筒が消え、最後に教室を出た颯真へ疑いの目が集まる。"), line("juri", "決めつけないで。最後に出たことと、持ち出したことは同じではありません", "normal"), line("souma", "疑われるのは苦しい。でも先に封筒を見つけよう")], [
  choice("A", "自分の荷物をすべて見せる", ["stats.classFriendship += 2", "affection.juri -= 3", "affection.shoji += 3"], [line("souma", "俺の鞄を全部見てくれ。それで一つ候補が消える"), line("shoji", "潔白は分かりました。でも疑いを当然にしてよいのでしょうか", "normal"), line("juri", "夏海君まで自分を疑う側へ回らないで")]),
  choice("B", "人と備品の移動順を確認する", ["affection.juri += 12", "affection.miyuki += 8", "stats.knowledge += 5", "stats.speech += 4", "flags.sequence_over_rumor = true"], [line("souma", "最後に誰がいたかじゃない。封筒を置いた後、どの箱を動かした？"), line("miyuki", "備品箱を二つ重ねた。なら下の箱を開けなさい", "normal"), line("juri", "ありました。人ではなく順序を調べたから見つかった", "smiling")]),
  choice("C", "芝居がかった調査を始める", ["affection.shokiko += 11", "affection.miyuki += 6", "stats.speech += 7", "stats.classFriendship += 5", "affection.shoji -= 3", "affection.juri -= 4"], [line("souma", "犯人はこの中にいる――たぶん人ではなく箱の中に！"), line("shokiko", "探偵助手、備品箱を確保！", "smiling"), line("shoji", "見つかりましたが、金銭の話を余興にするのは感心しません", "normal")])
], { next: "common_11_three_afternoons" });

E.common_11_three_afternoons = event("common_11_three_afternoons", "三つの放課後", "6月下旬", "school_hallway", ["souka", "shokiko", "miyuki", "shoji"], [line("narrator", "電子研の試験、吹奏楽の練習、弓道具の整理が同時に始まる。"), line("miyuki", "どこへ行っても面倒事。私は『最短そうな場所』に百円", "smiling")], [
  choice("A", "電子技術研究部へ行く", ["affection.juri += 8", "affection.souka += 12", "stats.knowledge += 6", "stats.stamina -= 15"], [line("souma", "案内装置の試験なら短そうだ"), line("souka", "目的地を部室に設定しました。案内先は……倉庫です", "surprising"), line("narrator", "装置は颯真だけを二時間、倉庫へ案内し続けた。")]),
  choice("B", "音が聞こえる方へ行く", ["affection.shokiko += 14", "stats.speech += 5", "stats.charm += 5", "stats.stamina -= 12"], [line("souma", "迷わない場所は音がする方だ"), line("shokiko", "正解！　でも演奏補助の前に即興ダンス審査です！", "smiling"), line("souma", "聞いてない試験が始まった")]),
  choice("C", "静かな弓道場へ行く", ["affection.shoji += 13", "stats.appearance += 4", "stats.charm += 6", "stats.stamina -= 10", "affection.miyuki += 5", "if inventory.old_game: affection.miyuki += 4"], [line("souma", "今日は静かな仕事を選ぶ"), line("shoji", "古い矢筒の整理です。静かですが、埃は元気です", "smiling"), line("miyuki", "予想が外れた。罰としてこの古いゲームを貸すわ", "normal")])
], { next: "common_12_photo" });

E.common_12_photo = event("common_12_photo", "夏服と写真撮影", "7月上旬", "schoolyard", ["juri", "souka", "shokiko", "miyuki", "shoji"], [line("narrator", "クラス広報写真の当日、颯真の寝癖は海風に逆らって立っていた。"), line("miyuki", "頭に独立国家が建国されてる", "smiling"), line("juri", "笑っている場合？　撮影まで三分ですよ", "surprising")], [
  choice("A", "写真に写らない係を選ぶ", ["stats.knowledge += 3", "stats.classFriendship += 2", "affection.juri -= 3", "affection.shoji -= 2", "flags.hide_from_photo = true"], [line("souma", "俺はレフ板を持つ。写らなければ寝癖も歴史に残らない"), line("juri", "隠せば解決、に慣れない方がいいと思います", "normal")]),
  choice("B", "髪だけ整えて撮影する", ["stats.appearance += 7", "affection.juri += 7", "affection.souka += 5", "affection.miyuki += 3", "stats.classFriendship += 4"], [line("souma", "三分なら水で直す。完璧じゃなくても写ろう"), line("miyuki", "左右で別の髪型。前衛芸術ね", "smiling"), line("souka", "でも夏海先輩だと分かります", "smiling")]),
  choice("C", "構図を面白くする", ["stats.speech += 5", "stats.charm += 7", "affection.shokiko += 9", "affection.miyuki += 7", "stats.classFriendship += 6"], [line("souma", "寝癖より目立つ構図にしよう。ゴールの真下へ"), line("shokiko", "颯真先輩の頭からゴールが生えた！", "smiling"), line("miyuki", "卒業アルバム候補。弱みとして保存する", "smiling")])
], { next: "common_13_schedule" });

E.common_13_schedule = event("common_13_schedule", "期末試験と消える予定", "7月中旬", "classroom_evening", ["souka", "juri", "shokiko", "miyuki", "shoji"], [line("narrator", "補習判定の放課後、奏花が夏休みの予定表をなくした。"), line("souka", "予定表がないので、探す予定を立てられません", "surprising"), line("souma", "まず今日の動きを思い出そう")], [
  choice("A", "最初から行動をたどる", ["affection.souka += 12", "affection.juri += 4", "stats.knowledge += 4", "flags.lost_item_route = true"], [line("souma", "朝、教科書を開いた。昼、しおりを移した――その教科書は？"), line("souka", "ここです。しおりが予定表でした", "surprising"), line("juri", "探し物ではなく経路を探したんですね", "smiling")]),
  choice("B", "新しい予定表を作る", ["affection.souka += 5", "affection.shoji += 5", "stats.appearance += 2", "stats.charm += 3"], [line("souma", "なくしたなら新しく作ろう"), line("souka", "ありがとうございます。でも前の予定を思い出せません", "normal"), line("shoji", "親切が、本人の確認を飛ばしてしまいましたね")]),
  choice("C", "未来の予定だからまだ存在しないと言う", ["affection.shokiko += 8", "affection.miyuki += 6", "stats.speech += 5", "affection.souka += 5"], [line("souma", "未来の紙だから、現在にはまだ存在しない"), line("souka", "なるほど……では時間を進めれば", "normal"), line("miyuki", "納得するな。教科書から時間旅行者が出てる", "smiling")])
], { next: "common_14_summer_plans" });

E.common_14_summer_plans = event("common_14_summer_plans", "夏の予定表", "7月下旬", "classroom_day", ["juri", "souka", "shokiko", "miyuki", "shoji"], [line("narrator", "夏休みの誘いが五つ重なった。選べるのは二つまで。"), line("juri", "先に予算と体力を見てくださいね", "normal"), line("shokiko", "全部行って、九月に寝る案は？", "smiling"), line("miyuki", "留年ルートへの分岐ね", "normal")], [
  choice("soccer_camp", "サッカー部強化合宿", ["stats.money -= 4000", "stats.exercise += 28", "stats.classFriendship += 8", "stats.stamina -= 30", "affection.shokiko += 5"], [line("souma", "夏の土台は部活で作る"), line("shokiko", "土産は筋肉痛でよろしく！", "smiling")], { requirements: ["selectedSummerPlans < 2", "stats.money >= 4000"] }),
  choice("electronics", "電子工作体験会", ["stats.money -= 2000", "stats.knowledge += 16", "affection.juri += 12", "affection.souka += 14", "stats.stamina -= 15"], [line("souka", "失敗しても煙が出ない範囲で作ります", "smiling"), line("juri", "それは安全宣言になっていないわ", "surprising")], { requirements: ["selectedSummerPlans < 2", "stats.money >= 2000"] }),
  choice("festival_prep", "商店街夏祭りの準備", ["stats.charm += 12", "affection.shoji += 12", "stats.classFriendship += 12", "stats.stamina -= 18"], [line("shoji", "提灯を百個、皆さんで飾ります"), line("souma", "数を聞く前に引き受けてよかった")], { requirements: ["selectedSummerPlans < 2"] }),
  choice("game_tournament", "ゲーム大会", ["stats.money -= 1500", "stats.charm += 15", "affection.miyuki += 16", "stats.speech += 5", "stats.stamina -= 12"], [line("miyuki", "負けた言い訳は三つまで許可する", "smiling"), line("souma", "始まる前から負けが確定してる？")], { requirements: ["selectedSummerPlans < 2", "stats.money >= 1500"] }),
  choice("outdoor_concert", "吹奏楽部の野外演奏補助", ["stats.exercise += 8", "stats.speech += 7", "affection.shokiko += 16", "stats.classFriendship += 5", "stats.stamina -= 20"], [line("shokiko", "譜面台が飛んだら追う係ね！", "smiling"), line("souma", "演奏補助の運動量じゃないな")], { requirements: ["selectedSummerPlans < 2"] })
], { next: "common_15_beach_compass", notes: "エンジンはこのイベントのみ、選択後に閉じず二件選択する。" });

E.common_15_beach_compass = event("common_15_beach_compass", "海辺のボールと壊れた方位磁針", "8月上旬", "beach", ["souka", "miyuki", "shokiko"], [line("narrator", "海辺で拾った星印の小型機械は、北ではなく校舎を指し続けている。"), line("souka", "昔作ったものに似ています。似ているだけ、かもしれません", "embarrassed"), line("miyuki", "作った本人より、壊した人間の方が詳しいこともある", "normal")], [
  choice("A", "分解せず動きを記録する", ["affection.souka += 12", "stats.knowledge += 7", "flags.old_machine_habit = true"], [line("souma", "開ける前に、どこでどう動くか記録しよう"), line("souka", "失敗した動きも残すんですか？", "normal"), line("souma", "失敗の方が、機械が何を見てるか教えてくれる")]),
  choice("B", "海辺を歩き回って試す", ["stats.exercise += 10", "affection.souka += 7", "affection.shokiko += 7", "stats.charm += 5", "stats.stamina -= 14"], [line("souma", "机の上で分からないなら、足で測る"), line("shokiko", "方位磁針と鬼ごっこ！　海側で反応が鈍い！", "smiling"), line("souka", "光源を拾っている……走行試験、成功です", "smiling")]),
  choice("C", "美由紀に操作を任せる", ["affection.miyuki += 14", "stats.knowledge += 4", "flags.miyuki_knows_old_model = true"], [line("souma", "知ってるなら触ってみて"), line("miyuki", "信用が雑ね。ここを三秒押すと診断モード", "normal"), line("souma", "やっぱり知ってた"), line("miyuki", "壊した側の履歴書は提出しない主義よ", "embarrassed")])
], { next: "common_16_summer_festival" });

E.common_16_summer_festival = event("common_16_summer_festival", "夏祭り", "8月中旬", "shrine_festival", ["juri", "souka", "shokiko", "miyuki", "shoji"], [line("narrator", "手伝いを終えた境内。手元に残った屋台券は一枚、目の前には五人。"), line("shokiko", "一枚を五等分したら、紙の味がするかな？", "smiling"), line("juri", "食べる前提をやめましょう", "surprising"), line("miyuki", "選択肢には性格が出る。観察させてもらうわ", "normal")], [
  choice("A", "人気の屋台に並ぶ", ["affection.juri += 10", "stats.appearance += 3", "stats.speech += 5", "stats.charm += 2", "stats.money -= 800"], [line("souma", "流行ってるりんご飴、追加で買えば皆で味見できる"), line("juri", "話題を知っているんですね。並ぶ時間も退屈しません", "smiling")]),
  choice("B", "誰も並んでいない屋台を選ぶ", ["affection.shokiko += 10", "affection.miyuki += 10", "stats.charm += 6", "stats.money -= 500"], [line("souma", "景品『用途不明の木片』。逆に気になる"), line("shokiko", "伝説の勇者が朝ご飯に使った箸！", "smiling"), line("miyuki", "左右が揃っていないから、伝説の片方ね", "smiling")]),
  choice("C", "迷子案内所へ券を届ける", ["affection.shoji += 9", "affection.souka += 3", "affection.miyuki -= 6", "stats.classFriendship += 8", "stats.charm += 5"], [line("souma", "券をなくした子が泣いてる。これはあの子の一枚にしよう"), line("shoji", "ええ。私たちは自分のお金で楽しめます", "smiling"), line("miyuki", "正しいけど、私の観察対象としては減点", "normal")]),
  choice("D", "不足分を払い、五人で分けられる物を探す", ["affection.all += 5", "stats.speech += 7", "stats.classFriendship += 6", "stats.money -= 1200"], [line("souma", "一枚に五人を合わせるんじゃない。足りない四人分を俺が足す"), line("souka", "割り算ではなく足し算でした", "smiling"), line("juri", "では次は私たちが出します。全員で選びましょう", "smiling")], { requirements: ["stats.speech >= 100", "stats.money >= 1200"], failure: { dialogue: [line("souma", "……財布に五百円しかない"), line("miyuki", "格好をつける前に残高を見なさい", "normal"), line("shoji", "正直に言ってくだされば、皆で代案を考えられます")], effects: ["affection.all -= 3", "stats.speech += 3", "stats.charm += 3"] } })
], { next: "common_17_blackout" });

E.common_17_blackout = event("common_17_blackout", "夏休み最後の停電", "8月31日", "school_night_blackout", ["juri", "souka", "shokiko", "miyuki", "shoji"], [line("narrator", "夜の校舎が停電した。放送、電子研、音楽室、ネットワーク、弓道場で同時に問題が起きる。"), line("souma", "全員には行けない。最初に、一番必要だと思う場所へ走る")], [
  choice("A", "放送室へ向かう", ["affection.juri += 15", "stats.speech += 6", "if flags.show_evidence: affection.juri += 5", "flags.blackout_target = juri"], [line("juri", "緊急電源が不安定です。推測で触りたくありません", "surprising"), line("souma", "ランプの順番を記録しよう。根拠ができてから切り替える"), line("juri", "来てくれてよかった。今のは、ちゃんと理由のある言葉です", "smiling")]),
  choice("B", "電子技術研究部へ向かう", ["affection.souka += 15", "stats.knowledge += 5", "if flags.old_machine_habit: affection.souka += 5", "flags.blackout_target = souka"], [line("souka", "試作機が暗闇で同じ角を回っています", "surprising"), line("souma", "旧型と同じ癖だ。電源より車輪の補正を戻そう"), line("souka", "私の失敗を覚えていてくれたんですね", "embarrassed")]),
  choice("C", "音楽室へ向かう", ["affection.shokiko += 15", "stats.exercise += 5", "stats.stamina -= 10", "flags.blackout_target = shokiko"], [line("shokiko", "自動扉が開かない！　音楽室、今日から密室！", "surprising"), line("souma", "壊さない。廊下の窓から、転がるように出るぞ"), line("shokiko", "脱出方法までダンスっぽい！", "smiling")]),
  choice("D", "ネットワーク管理室へ向かう", ["affection.miyuki += 15", "stats.knowledge += 5", "if flags.miyuki_knows_old_model: affection.miyuki += 5", "flags.blackout_target = miyuki"], [line("miyuki", "停電より先に誰かが旧型プロトコルを叩いてる", "normal"), line("souma", "海辺の機械と同じ？　壊した人なら止め方も知ってるだろ"), line("miyuki", "言うようになったわね。ログを読んで", "smiling")]),
  choice("E", "弓道場へ向かう", ["affection.shoji += 15", "stats.charm += 5", "stats.stamina -= 5", "if flags.keep_accounts: affection.shoji += 5", "flags.blackout_target = shoji"], [line("shoji", "雨漏りで帳簿と弓具が濡れてしまいます", "surprising"), line("souma", "高い弓具から移す。会計順なら優先順位が分かる"), line("shoji", "慌てていても、守る順番を見失わないのですね", "smiling")]),
  choice("F", "自習室へ向かう", ["affection.shokiko += 20", "stats.charm += 5", "stats.stamina -= 10", "flags.blackout_target = shokiko"], [line("narrator", "机に突っ伏した翔希子は、停電にも気づかず眠っていた。"), line("souma", "一番静かな非常事態を見つけた"), line("shokiko", "ん……補習、終わった？　あれ、世界も消灯？", "surprising"), line("souma", "世界より先に校舎から出よう")])
], { next: "route_selection" });

E.route_selection = event("route_selection", "個別ルート判定", "9月1日", "classroom_day", ["juri", "souka", "shokiko", "miyuki", "shoji"], [line("narrator", "停電の翌日。最も心を通わせ、必要な力も身につけた相手が、文化祭準備への協力を頼みに来る。")], [], { notes: "最高好感度、routeRequirements、classFriendship>=16、停電参加を評価。同率は停電対象→夏祭り上昇→訪問回数の順。該当なしはnormal_end。" });

E.normal_end = event("normal_end", "頼れるサッカー部員", "秋", "schoolyard", ["juri", "souka", "shokiko", "miyuki", "shoji"], [line("narrator", "颯真は秋季大会を優先し、五人とは友人のまま文化祭を迎えた。"), line("classmate", "夏海がいると、なんとなく何とかなるよな"), line("souma", "得点したわけでもないのに、変な褒め方だ"), line("narrator", "正確なパスと守備で試合を支えた夜、颯真は文化祭の写真を見る。端に写る一人の少女だけが、カメラではなく颯真を見ていた。")], [], { route: "normal", notes: "friendship>=70で副部長候補、exercise>=200で地区大会、knowledge>=150で学習指導。friendship<=30では記念写真に主人公が写らない。" });

// 高橋珠梨ルート「純白の台本にない言葉」
E.juri_01 = event("juri_01", "完璧な司会者", "9月上旬", "electronics_club", ["juri"], [line("juri", "文化祭ステージの司会、私と組んでもらえませんか。台本は完成しています", "normal"), line("souma", "完成してるのに俺が必要？"), line("juri", "完成した台本どおりに、事故まで完成してくれるとは限りませんから", "smiling")], [
  choice("A", "台本を完全に暗記する", ["affection.juri += 25", "stats.speech += 5"], [line("souma", "まず全部覚える。珠梨が次に何を言うかまで分かるように"), line("juri", "頼もしいです。でも私が言葉を間違えたら、一緒に止まりそうですね", "normal")]),
  choice("B", "余白に事故時の代替案を書く", ["affection.juri += 45", "stats.charm += 4", "flags.margin_script = true"], [line("souma", "暗記より、止まったときの道を作ろう。停電、遅刻、機材不良――"), line("juri", "台本の外へ出るための台本。矛盾しているけど、安心します", "smiling")]),
  choice("C", "珠梨がいれば何とかなると言う", ["affection.juri -= 20", "routeStats.dependence += 1"], [line("souma", "珠梨がいれば何とかなるだろ"), line("juri", "……そう言われると、何とかしない選択肢がなくなります", "normal"), line("souma", "褒めたつもりだった"), line("juri", "だから困るんです")])
], { route: "juri", next: "juri_02" });

E.juri_02 = event("juri_02", "笑ってはいけない機材確認", "9月中旬", "electronics_club", ["juri"], [line("juri", "本日は晴天なり。――『本日は回転寿司』？", "surprising"), line("souma", "音声認識が珠梨にだけ喧嘩を売ってる"), line("juri", "笑ったら原因究明の前に電源を落とします", "embarrassed")], [
  choice("A", "原因が分かるまで笑わない", ["affection.juri += 15", "stats.knowledge += 4"], [line("souma", "笑わない。まずマイク感度と辞書を確認する"), line("juri", "真面目に付き合ってくれて助かります。……顔は震えていますけど", "normal")]),
  choice("B", "珠梨と一緒に誤変換へ突っ込む", ["affection.juri += 50", "stats.speech += 5", "flags.laugh_together = true"], [line("souma", "次のニュースです。生徒会長が海賊王へ就任しました"), line("juri", "校則の適用範囲が海まで広がりますね", "smiling"), line("narrator", "原因を調べるより先に、二人は机へ突っ伏して笑った。")], { requirements: ["stats.speech >= 210"], failure: { dialogue: [line("souma", "ええと……回転寿司だけに、話も回転して……"), line("juri", "機械よりひどい誤変換を生身でしないでください", "normal")], effects: ["affection.juri -= 5"] } }),
  choice("C", "録画してクラスへ見せる", ["affection.juri -= 35", "stats.classFriendship += 4", "flags.public_failure = true"], [line("souma", "これ、皆に見せたら受ける"), line("juri", "私が笑えるか聞く前に、公開を決めるんですね", "normal"), line("narrator", "クラスは笑ったが、珠梨はその輪へ入らなかった。")])
], { route: "juri", next: "juri_03" });

E.juri_03 = event("juri_03", "根拠のない味方", "9月下旬", "classroom_evening", ["juri"], [line("classmate", "電子研が他校の制御データを盗んだらしいぞ"), line("souma", "『らしい』の前と後ろが、何もつながってない"), line("juri", "夏海君。私を庇う前に、聞いてほしいことがあります", "normal")], [
  choice("A", "珠梨がするはずがないと断言する", ["affection.juri -= 20", "stats.classFriendship += 3"], [line("souma", "珠梨がそんなことをするはずがない"), line("juri", "信じてくれるのは嬉しい。でも私でなければ、疑ってよいのですか？", "normal")]),
  choice("B", "誰が、何を、いつ見たか尋ねる", ["affection.juri += 55", "stats.knowledge += 5", "if flags.sequence_over_rumor: affection.juri += 15", "flags.protect_facts = true"], [line("souma", "誰が、どのファイルを、いつ見た？　似ている箇所はどこ？"), line("juri", "私ではなく、事実を守ろうとしている", "surprising"), line("souma", "事実が珠梨の味方なら、それが一番強い"), line("juri", "……はい。調べましょう、一緒に", "smiling")]),
  choice("C", "噂が消えるまで触れない", ["affection.juri -= 10", "routeStats.problemProgress += 1"], [line("souma", "下手に触れず、消えるのを待とう"), line("juri", "沈黙の間にも、噂は誰かの中で事実になります", "normal")])
], { route: "juri", next: "juri_04" });

E.juri_04 = event("juri_04", "文化祭前夜", "文化祭前日", "electronics_club", ["juri"], [line("narrator", "一年生が参考データを本番フォルダへ入れたと告白した。"), line("juri", "責任者は私です。私が作ったことにすれば、あの子は守れます", "normal"), line("souma", "それは守ることか、言葉を奪うことか")], [
  choice("A", "珠梨の決定を尊重し秘密を守る", ["affection.juri += 10", "routeStats.psychologicalDistance += 100", "flags.breakup_white_lie = true"], [line("souma", "珠梨が決めたなら、俺は黙る"), line("juri", "ありがとう。あなたは本当に優しい", "smiling"), line("narrator", "その笑顔は、昨日までより完璧で、遠かった。")]),
  choice("B", "一年生本人に説明させる", ["affection.juri += 60", "if flags.do_not_steal_explanation: affection.juri += 15", "flags.share_responsibility = true"], [line("souma", "守るなら、本人が謝り、やり直せる場所を守ろう。説明を代わらない"), line("juri", "失敗を背負うことしか考えていませんでした", "surprising"), line("souma", "珠梨は隣で支えればいい。俺も隣にいる"), line("juri", "責任を、分けるんですね", "embarrassed")]),
  choice("C", "自分が代わりに責任を取る", ["affection.juri -= 45", "stats.charm -= 3"], [line("souma", "なら俺がやったことにする"), line("juri", "関係のない嘘が一つ増えただけです！", "surprising"), line("souma", "……確かに、誰も救えてない")])
], { route: "juri", next: "juri_05" });

E.juri_05 = event("juri_05", "停電したステージ", "文化祭当日", "festival_stage", ["juri"], [line("narrator", "イルミネーションが消え、満員の講堂が暗闇とざわめきに包まれる。"), line("juri", "復旧時刻は不明。台本はここで終わっています", "surprising"), line("souma", "余白なら残ってる")], [
  choice("A", "復旧まで謝罪を続ける", ["affection.juri += 20", "stats.classFriendship -= 3"], [line("souma", "ご迷惑をおかけしています。復旧まで――"), line("juri", "謝る言葉だけで、時間が止まっていく……", "normal")]),
  choice("B", "暗闇を演出へ変える", ["affection.juri += 65", "stats.charm += 8", "stats.classFriendship += 12", "flags.success_outside_script = true"], [line("souma", "皆さん、携帯のライトを一つずつ点けてください。今夜だけの星空です"), line("juri", "予定にはありませんが――星に名前をつける一分間を始めます", "smiling"), line("narrator", "白い光の海で、珠梨は台本を閉じ、颯真を見て笑った。")], { requirements: ["flags.margin_script === true"], failure: { dialogue: [line("souma", "代替案がない……思いつきだけでは客席を動かせない"), line("juri", "まず安全案内を。二人で最低限を守りましょう", "normal")], effects: ["affection.juri += 5"] } }),
  choice("C", "珠梨に進行を任せ復旧へ行く", ["affection.juri -= 25", "stats.knowledge += 5"], [line("souma", "ここは任せた。俺は復旧する"), line("juri", "分かりました。私一人で、何とかします", "normal"), line("narrator", "企画は成功した。その成功の中央に、珠梨だけが立っていた。")])
], { route: "juri", next: "juri_06" });

E.juri_06 = event("juri_06", "人気投票", "11月", "school_rooftop", ["juri"], [line("juri", "非公式人気投票、一位だそうです。喜ぶべきですよね", "smiling"), line("souma", "笑顔が『模範解答』に見える"), line("juri", "失敗しても笑ってもらえる人が、少し羨ましいです", "normal")], [
  choice("A", "一位を素直に祝う", ["affection.juri += 25"], [line("souma", "まずは一位、おめでとう"), line("juri", "ありがとうございます。それも本当の気持ちです", "smiling")]),
  choice("B", "過去にすべった冗談を再演する", ["if flags.laugh_together: affection.juri += 55 else affection.juri -= 10", "if flags.laugh_together: flags.share_uncoolness = true"], [line("souma", "では始業式の幻の演目、『全席自由席』を――"), line("juri", "今なら言えます。あれ、全然面白くなかったです", "smiling"), line("souma", "知ってた"), line("narrator", "二人は格好悪い記憶を、同じ温度で笑った。")]),
  choice("C", "完璧に見えるのも才能だと言う", ["affection.juri -= 25"], [line("souma", "完璧に見えるのも才能だよ"), line("juri", "では私は、才能を休ませることもできないんですね", "normal")])
], { route: "juri", next: "juri_07" });

E.juri_07 = event("juri_07", "クリスマス放送", "12月24日", "classroom_evening", ["juri"], [line("juri", "番組終了まで一分。台本は、ここまでです", "surprising"), line("souma", "一年前なら怖かった余白だ"), line("juri", "今も怖いです。でも、一人ではありません", "embarrassed")], [
  choice("A", "流行の曲を流す", ["affection.juri += 30"], [line("souma", "最後は今年一番流行った曲で"), line("juri", "王道は、皆で同じ気持ちになれる強さがありますね", "smiling")]),
  choice("B", "二人の今年一番の失敗を話す", ["affection.juri += 60", "if flags.share_uncoolness: affection.juri += 10"], [line("souma", "俺は体育祭の実況で自分の心拍数を報告しました"), line("juri", "私は回転寿司を校内放送しました", "smiling"), line("souma", "皆さん、来年も安全に失敗しましょう"), line("juri", "そして、一緒に笑いましょう", "smiling")]),
  choice("C", "珠梨を褒める特別コーナーにする", ["affection.juri -= 20"], [line("souma", "最後の一分は、完璧な珠梨を褒める時間に――"), line("juri", "また、その役へ戻すんですか", "normal")])
], { route: "juri", next: "juri_08" });

E.juri_08 = event("juri_08", "初詣の白いリボン", "1月1日", "shrine_new_year", ["juri"], [line("narrator", "珠梨はいつもの白いリボンを外し、髪をそのまま下ろして現れた。"), line("juri", "お待たせしました。……何か変ですか？", "embarrassed")], [
  choice("A", "似合う髪型について話す", ["affection.juri += 35", "stats.appearance += 3"], [line("souma", "下ろした髪も似合う。風が強い日は結んだ方が歩きやすそうだ"), line("juri", "見た目と実用性を一緒に言うの、夏海君らしいです", "smiling")]),
  choice("B", "リボンがない理由を聞く", ["affection.juri += 20"], [line("souma", "今日はリボン、どうした？"), line("juri", "『いつもの私』を一日休ませてみたくて", "normal")]),
  choice("C", "本人が話すまで普通に接する", ["affection.juri += 55", "flags.see_beyond_appearance = true"], [line("souma", "まず甘酒にする？　おみくじ？"), line("juri", "……気づいていますよね", "embarrassed"), line("souma", "話したくなったら聞く。今日の珠梨も珠梨だ"), line("juri", "完璧でない私でも、隣にいていいですか", "embarrassed")])
], { route: "juri", next: "juri_09" });

E.juri_09 = event("juri_09", "正解のない相談", "1月下旬", "electronics_club", ["juri"], [line("juri", "あの一年生が退部を考えています。私は、何と答えるべきでしょう", "normal"), line("souma", "正しい答えを渡す相談じゃない気がする")], [
  choice("A", "退部しないよう説得する", ["affection.juri += 20"], [line("souma", "後悔するかもしれない。残るよう説得しよう"), line("juri", "残ることだけが正解とは限りませんね", "normal")]),
  choice("B", "選択肢と結果を本人へ説明する", ["affection.juri += 55", "if flags.share_responsibility: affection.juri += 10"], [line("souma", "残る、休む、辞める。それぞれ何が起きるか伝えて、本人に決めてもらおう"), line("juri", "決断を任せるのではなく、決断できるよう隣に立つ", "smiling"), line("souma", "俺たちが覚えたやり方だ")], { requirements: ["stats.speech >= 330"], failure: { dialogue: [line("souma", "うまく整理して伝えられない……"), line("juri", "急がず、紙に書いて一緒に考えましょう", "normal")], effects: ["affection.juri += 5"] } }),
  choice("C", "珠梨の意見に従う", ["affection.juri -= 20"], [line("souma", "珠梨が正しいと思う方でいい"), line("juri", "正解を一人へ戻さないでください", "normal")])
], { route: "juri", next: "juri_final" });

E.juri_bad_end = event("juri_bad_end", "純白の距離", "12月", "classroom_evening", ["juri"], [line("narrator", "珠梨は盗用疑惑の責任を引き受け、役職を辞した。以後も笑顔だが、悩みは話さない。"), line("juri", "あなたは優しいから、私が決めたことを否定しなかった", "smiling"), line("souma", "それで守れたと思ってた"), line("juri", "本当は、止めてほしかったのかもしれません", "normal"), line("narrator", "二人は卒業まで、礼儀正しい友人だった。")], [], { route: "juri", notes: "flags.breakup_white_lieで確定。" });

E.juri_final = event("juri_final", "珠梨バレンタイン", "2月14日", "classroom_evening", ["juri"], [line("narrator", "放課後の放送室。珠梨は台本のない白い紙と、手作りのチョコを机に置いた。"), line("juri", "今日は司会ではありません。だから、順番も正解も決めていません", "embarrassed"), line("souma", "俺も言いたいことを用意した。用意したんだけど……")], [
  choice("A", "用意した完璧な告白をする", ["affection.juri += 20"], [line("souma", "珠梨の誠実さと強さを尊敬しています。これからも――"), line("juri", "合格点の文章です。でも次は、途中で噛んでください", "smiling")], { ending: "juri_happy_standard" }),
  choice("B", "詰まりながら今の気持ちを話す", ["affection.juri += 60"], [line("souma", "好きだ。理由はたくさんあるのに、今は一個も順番に出ない"), line("juri", "ふふっ。私もです。どちらが先に告白したことにします？", "smiling"), line("souma", "同時、でいいだろ"), line("narrator", "白い紙は最後まで白いまま、二人の台本だけが始まった。")], { ending: "juri_happy_true" })
], { route: "juri", requirements: ["affection.juri >= 650", "flags.protect_facts", "flags.share_responsibility", "flags.success_outside_script", "flags.share_uncoolness || flags.see_beyond_appearance", "!flags.breakup_white_lie"], notes: "条件不足時は失恋エンド：弱さを知っただけで支え合えてはいない、と友人関係を選ぶ。" });

// 竹重奏花ルート「星を読む機械と、君までの距離」
E.souka_01 = event("souka_01", "星を追いかける機械", "9月上旬", "school_hallway", ["souka"], [line("souka", "企画書を返してください。星空航海ツアーは、今から存在しなかったことにします", "embarrassed"), line("narrator", "その背後から試作機が颯真を標的に走ってくる。"), line("souma", "企画の方から追いかけてきたぞ！")], [
  choice("A", "全力で走り性能を確かめる", ["affection.souka += 40", "stats.exercise += 5", "stats.stamina -= 15", "routeStats.voyageLog += 1", "flags.chase_data = true"], [line("souma", "直線速度は速い。曲がると二秒遅れる！"), line("souka", "逃げながら測定する人、初めて見ました", "smiling"), line("souma", "最後は一緒に笑えたから成功だ")], { requirements: ["stats.stamina >= 40"] }),
  choice("B", "電源を切り企画縮小を勧める", ["affection.souka += 10", "routeStats.independence -= 1"], [line("souma", "危ない。小さな展示に変えよう"), line("souka", "やっぱり私の企画は、大きすぎたんですね", "normal")]),
  choice("C", "一緒に捕まえると誘う", ["affection.souka += 50", "stats.exercise += 4", "stats.stamina -= 12", "routeStats.independence += 1", "routeStats.voyageLog += 1", "flags.chase_together = true"], [line("souma", "今から一緒に捕まえる。走れるよな？"), line("souka", "はい。右へ追い込みます。夏海先輩は左を！", "surprising"), line("narrator", "挟み撃ちの直後、息を切らした二人は同時に笑った。")], { requirements: ["stats.exercise >= 110"] })
], { route: "souka", next: "souka_02" });

E.souka_02 = event("souka_02", "星空案内人の衣装", "9月下旬", "school_rooftop", ["souka"], [line("souka", "ポスターには案内人が必要だそうです。機械だけでは、案内人ではないのでしょうか", "normal"), line("souma", "見る人は、誰と旅する企画か知りたいんだと思う")], [
  choice("A", "機械だけ撮る", ["affection.souka -= 10"], [line("souma", "機械が主役なら、俺たちは写らなくていい"), line("souka", "私はまた、隠れてもいいんですね", "normal")]),
  choice("B", "制服で自然に撮る", ["affection.souka += 25", "stats.appearance += 3", "stats.classFriendship += 3"], [line("souma", "普段の俺たちで撮ろう。作った人が分かる写真に"), line("souka", "失敗した人も写ります", "embarrassed"), line("souma", "作り直した人も写る")]),
  choice("C", "衣装を整え隣に立つ", ["affection.souka += 55", "stats.appearance += 5", "stats.charm += 5", "stats.classFriendship += 5", "flags.two_person_poster = true"], [line("souma", "襟、少し曲がってる。直していい？"), line("souka", "はい。では先輩の星章も、私が直します", "embarrassed"), line("narrator", "肩が触れる写真で、奏花だけがレンズではなく颯真を見た。")], { requirements: ["stats.appearance >= 160"] }),
  choice("D", "奏花だけモデルにする", ["affection.souka += 15", "stats.appearance += 2", "routeStats.independence -= 1"], [line("souma", "奏花だけ写れば企画は伝わる"), line("souka", "一人で写るのに、一人で作った顔ができません", "normal")])
], { route: "souka", next: "souka_03" });

E.souka_03 = event("souka_03", "小さな渦の大成功", "9月末", "cafe", ["souka"], [line("souka", "見てください。磁気撹拌で、クリームソーダに渦ができます", "smiling"), line("souma", "今日は失敗の報告じゃないんだな"), line("souka", "成功も、先輩には報告したくなりました", "embarrassed")], [
  choice("A", "素直に褒める", ["affection.souka += 30", "stats.knowledge += 3", "routeStats.independence += 1"], [line("souma", "すごい。きれいで便利そうだ"), line("souka", "はい。自分でも、そう思います", "smiling")]),
  choice("B", "工夫した点を詳しく聞く", ["affection.souka += 45", "stats.knowledge += 5", "routeStats.independence += 1", "flags.reason_for_success = true"], [line("souma", "泡を崩さず中心だけ回る。どこを変えた？"), line("souka", "磁石の距離です。三回失敗して、四回目で――", "smiling"), line("narrator", "奏花は成功を、自分の言葉で最後まで説明した。")]),
  choice("C", "隣の席へ移る", ["affection.souka += 55", "stats.charm += 5", "routeStats.psychologicalDistance -= 5", "flags.share_success = true"], [line("souma", "もう少し近くで見せて"), line("souka", "装置を、ですよね", "embarrassed"), line("souma", "最初は。今は自慢してる奏花も"), line("souka", "渦の回転数が上がりました", "embarrassed")], { requirements: ["affection.souka >= 220"] }),
  choice("D", "文化祭装置より完成度が高いと言う", ["affection.souka -= 20", "routeStats.independence -= 1"], [line("souma", "文化祭のより、こっちの方が完成度高いな"), line("souka", "比べるために見せたのではありません", "normal")])
], { route: "souka", requirements: ["stats.stamina >= 30"], next: "souka_04" });

E.souka_04 = event("souka_04", "反対向きの星空", "10月上旬", "electronics_club", ["souka"], [line("narrator", "中学時代の映像では、逆走機が落ちた土星模型を載せて走っていた。"), line("souka", "会場中が笑いました。私は、失敗だけを見られたと思っていました", "normal"), line("souma", "今見ると、土星を運ぶ探査機みたいだ")], [
  choice("A", "削除を勧める", ["affection.souka -= 25", "routeStats.independence -= 1"], [line("souma", "嫌な記録なら消そう"), line("souka", "消したら、そこまで作った私も消えそうです", "normal")]),
  choice("B", "原因を一緒に調べる", ["affection.souka += 25", "stats.knowledge += 5"], [line("souma", "左右反転の地点を探そう"), line("souka", "原因なら、失敗を少し離れて見られます", "normal")]),
  choice("C", "動いた記録も残す", ["affection.souka += 55", "stats.knowledge += 4", "routeStats.independence += 1", "routeStats.voyageLog += 1", "flags.failure_is_log = true"], [line("souma", "落ちる前、十七秒は正しく動いてる。全部が失敗じゃない"), line("souka", "失敗までの十七秒も、私の航海記録", "smiling")]),
  choice("D", "土星を運ぶ写真を展示する", ["affection.souka += 50", "stats.charm += 5", "stats.classFriendship += 4", "routeStats.independence += 1", "flags.display_past = true", "flags.laughable_failure = true"], [line("souma", "題名は『初回惑星探査』"), line("souka", "事故写真なのに、少し格好よく見えます", "smiling"), line("souma", "笑われた記録を、一緒に笑える記録へ変えよう")], { requirements: ["flags.share_success === true"] })
], { route: "souka", next: "souka_05" });

E.souka_05 = event("souka_05", "屋上まで、あと七分", "文化祭前日", "school_hallway", ["souka"], [line("souka", "屋上標識を固定し忘れました。施錠まで七分です", "surprising"), line("souma", "謝るのは走りながらでもできる")], [
  choice("A", "教師を探す", ["affection.souka += 20"], [line("souma", "まず先生へ説明しよう"), line("narrator", "安全に許可は取れたが、測定時間には間に合わなかった。")]),
  choice("B", "一人で走る", ["stats.exercise += 5", "stats.stamina -= 18", "affection.souka += 10", "routeStats.substitution += 1"], [line("souma", "俺が行く。場所だけ教えて"), line("souka", "また、私の忘れ物を先輩の成功にしてしまった", "normal")]),
  choice("C", "手を引き一緒に走る", ["affection.souka += 60", "stats.exercise += 5", "stats.stamina -= 20", "routeStats.independence += 1", "routeStats.voyageLog += 1", "flags.seven_minute_run = true"], [line("souma", "説明は走りながら聞く。走れるよな？"), line("souka", "今度は私が右側を走ります！", "surprising"), line("narrator", "固定には間に合い、施錠には間に合わなかった。二人は屋上で星を見ながら教師を待った。"), line("souka", "閉じ込められたのに、成功した気がします", "embarrassed")], { requirements: ["stats.exercise >= 120", "stats.stamina >= 50"] }),
  choice("D", "標識なしの方法へ変更する", ["stats.knowledge += 5", "affection.souka += 25"], [line("souma", "固定できない前提で、星と車輪だけで補正しよう"), line("souka", "縮小ではなく、別の設計ですね", "smiling")])
], { route: "souka", next: "souka_06" });

E.souka_06 = event("souka_06", "星空航海ツアー", "文化祭当日", "festival_stage", ["souka"], [line("narrator", "絡んだケーブルが惑星模型を揺らし、中学時代と同じ光景に奏花の手が止まる。"), line("souka", "また落ちます。私が触ると、また……", "surprising"), line("souma", "今ここで見えるものを、一緒に数えよう")], [
  choice("A", "端末を奪い手動操作する", ["flags.breakup_borrowed_success = true", "affection.souka += 5", "routeStats.substitution += 3", "routeStats.psychologicalDistance += 100"], [line("souma", "貸して。俺が最後まで動かす"), line("souka", "成功しました。先輩の企画として", "normal"), line("narrator", "拍手の中で、奏花は操作卓から一歩離れた。")]),
  choice("B", "中止し故障を隠す", ["affection.souka -= 45", "routeStats.independence -= 2"], [line("souma", "中止しよう。原因は伏せればいい"), line("souka", "失敗を隠すために作った機械ではありません", "normal")]),
  choice("C", "確認できる情報を三つ言わせる", ["affection.souka += 60", "stats.knowledge += 4", "routeStats.independence += 2", "flags.recalculate_position = true"], [line("souma", "車輪、星、加速度。今分かることを三つだけ"), line("souka", "車輪は正常。星位置は取得。加速度だけ異常……振動補正を切ります", "surprising"), line("narrator", "模型は静まり、奏花自身の案内でツアーが再開した。")]),
  choice("D", "前より宇宙らしいと笑う", ["affection.souka += 70", "stats.charm += 5", "routeStats.independence += 2", "routeStats.voyageLog += 1", "flags.second_planet_accident = true", "flags.recalculate_position = true"], [line("souma", "前より宇宙らしい。小惑星帯は揺れるものだろ？"), line("souka", "……予定外の小惑星帯。回避ルートを再計算します", "smiling"), line("narrator", "笑い声は失敗を隠さず、演出へ変えた。")], { requirements: ["flags.laughable_failure === true"] })
], { route: "souka", next: "souka_07" });

E.souka_07 = event("souka_07", "休日の服選び", "11月", "shopping_street", ["souka"], [line("souka", "服は温度と可動域で選べます。似合う、は測れません", "normal"), line("souma", "じゃあ今日は、測れない方を俺が見る")], [
  choice("A", "防寒性と動きやすさで選ぶ", ["affection.souka += 30", "stats.knowledge += 2", "stats.appearance += 3"], [line("souma", "このコートなら走っても裾を踏まない"), line("souka", "先輩は私が走る前提なんですね", "smiling")]),
  choice("B", "明るい色を選ぶ", ["affection.souka += 50", "stats.appearance += 5", "stats.charm += 4", "flags.easy_to_find_color = true"], [line("souma", "淡い青。人混みでも見つけやすい"), line("souka", "見つける予定がある色、ですか", "embarrassed")], { requirements: ["stats.appearance >= 155"] }),
  choice("C", "似合うと言い切り試着を勧める", ["affection.souka += 60", "stats.charm += 5", "routeStats.psychologicalDistance -= 10", "flags.say_it_suits = true"], [line("souma", "俺が選んだ。似合わないはずがない"), line("souka", "根拠が先輩だけです", "embarrassed"), line("souma", "今日は、それで信じて"), line("souka", "……試着してきます", "embarrassed")], { requirements: ["stats.appearance >= 170", "affection.souka >= 320"] }),
  choice("D", "全部同じに見えると言う", ["affection.souka += 10", "stats.speech += 2"], [line("souma", "正直、全部同じに見える"), line("souka", "では先輩の服は私が選びます。反論は禁止です", "smiling")])
], { route: "souka", next: "souka_08" });

E.souka_08 = event("souka_08", "クリスマスの待ち合わせ", "12月24日", "station_christmas", ["souka"], [line("narrator", "奏花は十五分前から人混みに立ち、颯真が自分を見つけるか見守っていた。"), line("souma", "見つけた"), line("souka", "まだ声をかけていません", "embarrassed")], [
  choice("A", "気づかないふりをする", ["affection.souka -= 15"], [line("souma", "どこかな……"), line("souka", "観測済みなのに未発見を装うのは、不正確です", "normal")]),
  choice("B", "手を上げ名前を呼ぶ", ["affection.souka += 35"], [line("souma", "奏花！　ここ！"), line("souka", "はい。正しい待ち合わせです", "smiling")]),
  choice("C", "その服なら必ず見つけると言う", ["affection.souka += 55", "stats.charm += 5", "flags.first_star_meeting = true"], [line("souma", "その服なら、どこにいても見つけられる"), line("souka", "この色を選んだ理由が、今日になりました", "embarrassed")], { requirements: ["flags.easy_to_find_color === true"] }),
  choice("next_A", "来年も機械の改良を手伝う", ["affection.souka += 25"], [line("souma", "来年は改良を手伝う"), line("souka", "共同作業の予定ですね", "normal")]),
  choice("next_B", "また二人で普通に出かける", ["affection.souka += 50", "stats.charm += 4", "flags.next_promise = true"], [line("souma", "機械がなくても、また二人で出かけたい"), line("souka", "目的欄は『普通に』。登録しておきます", "smiling")]),
  choice("next_C", "今日はもう少し近くを歩く", ["affection.souka += 60", "stats.charm += 5", "routeStats.psychologicalDistance -= 10", "flags.half_step_closer = true"], [line("souma", "来年より先に、今日はもう少し近くを歩こう"), line("souka", "距離は何センチですか", "embarrassed"), line("souma", "袖が触れるくらい"), line("souka", "測定しました。維持します", "embarrassed")], { requirements: ["affection.souka >= 550"] }),
  choice("next_D", "コンテストを優先する", ["affection.souka -= 20", "stats.knowledge += 2"], [line("souma", "まずコンテストだな"), line("souka", "はい。今日も研究の続きだったことにします", "normal")]),
  choice("final_A", "本物の星の方がきれいだと言う", ["affection.souka += 20"], [line("souma", "投影より本物の星がきれいだ"), line("souka", "比較対象に私は入っていませんね", "normal")]),
  choice("final_B", "誰と見るかが大切だと言う", ["affection.souka += 50", "flags.light_seen_together = true"], [line("souma", "本物かより、誰と見るかだ"), line("souka", "では今日の光は、ここだけの観測結果です", "smiling")]),
  choice("final_C", "星より奏花を見ていたと伝える", ["affection.souka += 65", "flags.only_star = true"], [line("souma", "今夜は星より、奏花を見てた"), line("souka", "観測対象を変えるなら、事前申請が必要です", "embarrassed"), line("narrator", "そう言いながら、奏花は颯真の袖をつかんだ。")], { requirements: ["affection.souka >= 580", "stats.charm >= 75"] })
], { route: "souka", next: "souka_09", notes: "待ち合わせ・来年・贈り物・最終会話の4段階選択。贈り物は星髪飾り2500円(+35)、手袋2000円(+30)、航海記録ノート800円(+25/記録+1)、なし(-10、次の約束で免除)。" });

E.souka_09 = event("souka_09", "進路と設計者名", "1月下旬", "electronics_club", ["souka"], [line("souma", "共同制作者に俺の名前？　設計にはほとんど触ってない"), line("souka", "一人で発表するのが怖くて、名前を借りました", "normal")], [
  choice("A", "共同制作者として提出する", ["affection.souka += 10", "routeStats.substitution += 2", "routeStats.independence -= 2"], [line("souma", "奏花が安心するなら、このままで"), line("souka", "また、先輩の名前で立つことになります", "normal")]),
  choice("B", "自分の名前だけ消す", ["affection.souka -= 10", "routeStats.psychologicalDistance += 10"], [line("souma", "俺の名前は消す"), line("souka", "隣からも消える、とは言っていませんよね", "surprising")]),
  choice("C", "走行試験協力者へ変更する", ["affection.souka += 55", "routeStats.independence += 2", "flags.designer_is_souka = true"], [line("souma", "俺は走行試験協力者。設計者は竹重奏花"), line("souka", "はい。私が作りました。失敗も含めて", "smiling")]),
  choice("D", "同行するが説明は任せる", ["affection.souka += 60", "routeStats.independence += 2", "flags.only_beside = true", "flags.designer_is_souka = true"], [line("souma", "会場には一緒に行く。説明は奏花がする"), line("souka", "現在地が分からなくなったら？", "normal"), line("souma", "三つ確認して、自分で再計算する"), line("souka", "それなら、隣にいるだけで十分です", "smiling")], { requirements: ["flags.recalculate_position === true"] })
], { route: "souka", next: "souka_final" });

E.souka_bad_end = event("souka_bad_end", "借り物の星空", "冬", "electronics_club", ["souka"], [line("narrator", "颯真の操作で企画は成功し、奏花は判断を彼へ委ねるようになった。"), line("souka", "先輩がいれば、私は自分がどこへ行きたいか決めなくていい", "normal"), line("souma", "それは隣にいることじゃない"), line("narrator", "二人は先輩と後輩へ戻り、機械だけが正確に道を示した。")], [], { route: "souka" });

E.souka_final = event("souka_final", "星のない待ち合わせ", "2月14日", "station_snow", ["souka"], [line("narrator", "雪と通信障害で遅れた広場に、スマホを持たない奏花がまだ立っていた。"), line("souka", "機械では確認できませんでした。でも、来ると自分で決めました", "embarrassed"), line("souma", "遅くなって、ごめん"), line("souka", "説明より先に、受け取ってください。開発のためではなく、先輩といたいからです", "embarrassed")], [
  choice("A", "遅れた理由を説明して受け取る", ["affection.souka += 20"], [line("souma", "電車が止まり、通信も切れて――でも来た"), line("souka", "はい。二人分の現在地が、今そろいました", "smiling")], { ending: "souka_happy_standard" }),
  choice("B", "機械なしでも見つけ合えると伝える", ["affection.souka += 60"], [line("souma", "機械に頼らなくても、俺たちは見つけ合える。研究の理由がなくても会いたい"), line("souka", "次の約束は端末へ入れません。忘れないと、自分で決めます", "smiling"), line("narrator", "二人は案内機能を切り、雪で見慣れない街を並んで歩いた。")], { ending: "souka_happy_true" }),
  choice("C", "最初から一緒に行こうと手を出す", ["affection.souka += 70"], [line("souma", "次は待ち合わせじゃなく、最初から一緒に行こう"), line("souka", "行き先は？", "embarrassed"), line("souma", "歩きながら決めよう"), line("narrator", "奏花は自分の意思で手を取り、星より先に歩き出した。")], { requirements: ["stats.exercise >= 140", "affection.souka >= 750"], ending: "souka_happy_special" })
], { route: "souka", requirements: ["affection.souka >= 710", "routeStats.independence >= 5", "routeStats.voyageLog >= 5", "flags.failure_is_log", "flags.recalculate_position", "flags.designer_is_souka", "!flags.breakup_borrowed_success", "atLeastTwo(flags.two_person_poster, flags.seven_minute_run, flags.only_star, flags.only_beside)"], notes: "条件不足時は失恋『正確な現在地』。感謝のチョコを渡し、尊敬・依存と恋をまだ区別できないと告げる。" });

// 谷藤翔希子ルート「笑って、さよならを言わない」
E.shokiko_01 = event("shokiko_01", "踊る譜面台", "9月", "music_room", ["shokiko"], [line("narrator", "緩い床板の上で譜面台が左右に揺れる。"), line("shokiko", "見て！　私が吹くと譜面台まで踊る！", "smiling"), line("souma", "踊ってるというより、倒れる予告だな")], [
  choice("A", "固定方法を説明する", ["affection.shokiko += 20", "stats.knowledge += 3"], [line("souma", "脚を三角に開いて重心を――"), line("shokiko", "急に授業になった。眠る準備します", "normal")]),
  choice("B", "譜面台役で倒れる", ["affection.shokiko += 50", "stats.speech += 5", "flags.music_stand_gag = true"], [line("souma", "私は譜面台。限界です……ばたん"), line("shokiko", "起きて譜面台さん！　まだサビ前！", "smiling"), line("narrator", "二人で笑った後、翔希子は自分から脚を固定した。")]),
  choice("C", "練習不足を指摘する", ["affection.shokiko -= 25"], [line("souma", "ふざける前に練習したら？"), line("shokiko", "うん。じゃあ颯真先輩は、帰っていいよ", "normal")])
], { route: "shokiko", next: "shokiko_02" });

E.shokiko_02 = event("shokiko_02", "一曲だけ足りない", "9月下旬", "music_room", ["shokiko"], [line("shokiko", "文化祭の最後の曲、決まらない！　真面目会議が長すぎて音楽が逃げる！", "surprising")], [
  choice("A", "人気曲を選ぶ", ["affection.shokiko += 25"], [line("souma", "皆が知ってる曲なら盛り上がる"), line("shokiko", "正解。でも私たちらしさは、どこに置く？", "normal")]),
  choice("B", "最初に全員で失敗した曲を選ぶ", ["affection.shokiko += 55", "flags.first_failed_song = true"], [line("souma", "最初に全員で音を外した曲。今なら続きを演奏できる"), line("shokiko", "失敗の続編！　それ、最高に私たちらしい！", "smiling")]),
  choice("C", "難曲で技術を見せる", ["affection.shokiko -= 15"], [line("souma", "一番難しい曲で実力を見せよう"), line("shokiko", "誰に勝つ演奏なんだろ", "normal")])
], { route: "shokiko", next: "shokiko_03" });

E.shokiko_03 = event("shokiko_03", "空の段ボール", "10月上旬", "music_room", ["shokiko"], [line("narrator", "部室の隅に、宛名も中身もない引っ越し用段ボールが積まれている。"), line("shokiko", "空箱です！　空っぽだから夢が詰まってます！", "smiling")], [
  choice("A", "中身を確認する", ["affection.shokiko -= 10"], [line("souma", "開けて確認しよう"), line("shokiko", "空だって言ったのに。信じてもらえない箱だ", "normal")]),
  choice("B", "変な基地名を書く", ["affection.shokiko += 35", "flags.cardboard_base = true"], [line("souma", "『銀河系吹奏楽前線基地』"), line("shokiko", "転居先、銀河になりました！", "smiling")]),
  choice("C", "話したくなったら教えてと言う", ["affection.shokiko += 50", "flags.wait_for_story = true"], [line("souma", "何に使うか、話したくなったら教えて"), line("shokiko", "聞かないの？", "surprising"), line("souma", "聞く。でも今日じゃなくていい"), line("shokiko", "じゃあ、箱はここに置いておく", "normal")])
], { route: "shokiko", next: "shokiko_04" });

E.shokiko_04 = event("shokiko_04", "文化祭のアンコール", "文化祭当日", "festival_stage", ["shokiko"], [line("narrator", "アンコール直前、翔希子は転校の電話を受け、舞台袖で動けなくなる。"), line("shokiko", "今戻ったら笑える。戻らなかったら、泣かなくて済む", "normal")], [
  choice("A", "舞台へ戻す", ["affection.shokiko -= 20"], [line("souma", "公演を優先しよう。皆が待ってる"), line("shokiko", "じゃあ最後まで、楽しい私でいるね", "smiling")]),
  choice("B", "転校を止める方法を考える", ["affection.shokiko += 10", "routeStats.dependence += 1"], [line("souma", "今から止める方法を探そう"), line("shokiko", "止められない話だから、言えなかったんだ", "normal")]),
  choice("C", "手拍子を始め、戻るか任せる", ["affection.shokiko += 65", "flags.choose_return = true"], [line("souma", "俺は手拍子を始める。戻るかは翔希子が決めて"), line("narrator", "客席の手拍子だけが曲を作る。やがて翔希子は涙を拭き、自分の足で舞台へ戻った。"), line("shokiko", "ただいま！　続き、私が始めます！", "smiling")])
], { route: "shokiko", next: "shokiko_05" });

E.shokiko_05 = event("shokiko_05", "引っ越しを悪者にする", "11月", "classroom_evening", ["shokiko"], [line("shokiko", "お父さんの転勤。誰も悪くない。だから怒る相手もいないんだ", "normal")], [
  choice("A", "家族はひどいと言う", ["affection.shokiko += 5", "flags.breakup_make_family_villain = true"], [line("souma", "翔希子を転校させるなんてひどい"), line("shokiko", "家族を嫌えば楽になるの？　私は嫌いになりたくない", "normal")]),
  choice("B", "空箱を一緒に組み立てる", ["affection.shokiko += 60", "flags.build_box_together = true"], [line("souma", "何も言えないから、箱を組み立ててもいい？"), line("shokiko", "うん。テープ、そっち押さえて", "normal"), line("narrator", "二人は別れを止めず、別れの準備を一人にもしなかった。")]),
  choice("C", "忘れて遊ぶ", ["affection.shokiko += 15", "routeStats.problemProgress += 1"], [line("souma", "今日は忘れて遊ぼう"), line("shokiko", "今日が終わったら、箱は増えてるけどね", "normal")])
], { route: "shokiko", next: "shokiko_06" });

E.shokiko_06 = event("shokiko_06", "遠くでも演奏する方法", "11月下旬", "music_room", ["shokiko"], [line("shokiko", "転校したら、この曲の途中で私だけ消えるみたい", "normal")], [
  choice("A", "すぐ友達ができると言う", ["affection.shokiko -= 15"], [line("souma", "翔希子なら新しい学校でもすぐ友達ができる"), line("shokiko", "新しい友達で、今の友達を上書きしないで", "normal")]),
  choice("B", "合同演奏用動画を作る", ["affection.shokiko += 55", "stats.knowledge += 4", "flags.remote_ensemble = true"], [line("souma", "離れても同じ曲を演奏できる動画を作ろう。続きを残せる"), line("shokiko", "遠くなることを、音が消える理由にしないんだ", "smiling")]),
  choice("C", "別の趣味を探す", ["affection.shokiko -= 25"], [line("souma", "音楽以外の趣味を探せば――"), line("shokiko", "失う前に、代わりを決めないで", "normal")])
], { route: "shokiko", next: "shokiko_07" });

E.shokiko_07 = event("shokiko_07", "クリスマス公演", "12月24日", "festival_stage", ["shokiko"], [line("narrator", "輸送遅延で楽器の一部が届かない。開演まで十分。"), line("shokiko", "音が足りないなら、私たちが音になる？", "surprising")], [
  choice("A", "届くまで待つ", ["affection.shokiko += 10", "stats.classFriendship -= 3"], [line("souma", "予定どおりの楽器を待とう"), line("shokiko", "予定は待ってくれても、お客さんの時間は進むよ", "normal")]),
  choice("B", "手拍子とダンスへ変える", ["affection.shokiko += 65", "stats.speech += 5", "flags.body_is_instrument = true"], [line("souma", "足りない音は客席の手拍子で作る。翔希子、踊れる？"), line("shokiko", "質問が逆！　颯真先輩、ついて来られる？", "smiling"), line("narrator", "楽器不足の公演は、会場全員の演奏になった。")]),
  choice("C", "中止する", ["affection.shokiko -= 40"], [line("souma", "完全でないなら中止しよう"), line("shokiko", "足りないまま始める勇気も、音楽なのに", "normal")])
], { route: "shokiko", next: "shokiko_08" });

E.shokiko_08 = event("shokiko_08", "年越し通話", "12月31日", "classroom_evening", ["shokiko"], [line("shokiko", "もしもし。今日は面白い話、しなくてもいい？", "normal"), line("souma", "いいよ"), line("narrator", "受話器の向こうに、長い沈黙と小さな呼吸だけがある。")], [
  choice("A", "話し続ける", ["affection.shokiko += 10"], [line("souma", "今日スーパーで――"), line("shokiko", "頑張って埋めなくていいよ", "normal")]),
  choice("B", "面白い話を要求する", ["affection.shokiko -= 35"], [line("souma", "いつもの面白い話、聞かせて"), line("shokiko", "今日は、いつもの私を休ませたい", "normal")]),
  choice("C", "切らずに黙って待つ", ["affection.shokiko += 60", "flags.share_silence = true"], [line("narrator", "颯真は通話を切らず、時計の秒針を一緒に聞いた。"), line("shokiko", "……颯真先輩？"), line("souma", "いるよ"), line("shokiko", "それだけでいい。あけましておめでとう", "embarrassed")])
], { route: "shokiko", next: "shokiko_09" });

E.shokiko_09 = event("shokiko_09", "送別会をしない送別会", "1月", "classroom_day", ["shokiko"], [line("shokiko", "『泣ける送別会』の企画書、題名だけで泣きたくない", "normal")], [
  choice("A", "普通の放課後として遊ぶ", ["affection.shokiko += 60", "flags.not_farewell_party = true"], [line("souma", "送別会をやめよう。いつもの放課後を、いつもより丁寧に遊ぶ"), line("shokiko", "終わりのためじゃなく、今日のために笑うんだね", "smiling")]),
  choice("B", "感動的な送別会にする", ["affection.shokiko -= 20"], [line("souma", "皆の気持ちを込めた送別会に"), line("shokiko", "私は泣く役を最後まで演じるの？", "normal")]),
  choice("C", "何もしない", ["affection.shokiko -= 10"], [line("souma", "嫌なら何もしない"), line("shokiko", "忘れられたいわけじゃないよ", "normal")])
], { route: "shokiko", next: "shokiko_final" });

E.shokiko_bad_end = event("shokiko_bad_end", "最後まで笑わせて", "冬", "station_christmas", ["shokiko"], [line("narrator", "翔希子は最後まで明るい役を演じ、颯真もその笑顔を守ろうとした。"), line("shokiko", "先輩の前では、最後まで面白い私でいられたね", "smiling"), line("souma", "それ、本当に欲しかったこと？"), line("shokiko", "今さら聞くの、遅いよ", "normal")], [], { route: "shokiko" });

E.shokiko_final = event("shokiko_final", "笑い声の続き", "2月14日", "station_snow", ["shokiko"], [line("shokiko", "チョコ、引っ越し荷物に入れたら春まで出ないから今日渡す！", "smiling"), line("souma", "笑ってるけど、手が震えてる"), line("shokiko", "離れても、続きがあるって言って")], [
  choice("A", "毎日連絡すると約束する", ["affection.shokiko += 25"], [line("souma", "毎日必ず連絡する"), line("shokiko", "できなかった日に、約束が敵になりそう", "normal")], { ending: "shokiko_happy_standard" }),
  choice("B", "話せない日も続きを残すと伝える", ["affection.shokiko += 60"], [line("souma", "話せない日があっても、次に話す続きを残そう。沈黙の日も切らない"), line("shokiko", "じゃあ今日の続き。私、颯真先輩が好き", "embarrassed"), line("souma", "俺も。次に会ったら、その先を話そう"), line("narrator", "別れのベルは終止符ではなく、次の小節の合図になった。")], { ending: "shokiko_happy_true" })
], { route: "shokiko", requirements: ["affection.shokiko >= 720", "flags.choose_return", "flags.build_box_together", "flags.remote_ensemble", "flags.share_silence", "!flags.breakup_make_family_villain"], notes: "条件不足時は失恋。離れてからも友人として演奏動画を交換する。" });

// 高杉美由紀ルート「未完成のエンディング」
E.miyuki_01 = event("miyuki_01", "働かないための文化祭作戦", "9月", "classroom_evening", ["miyuki"], [line("miyuki", "文化祭で働かないために、最初だけ全力で仕組みを作る", "normal"), line("souma", "怠けるための努力量じゃない"), line("miyuki", "努力が嫌いなんじゃない。義務にされるのが嫌い")], [
  choice("A", "分担表を作る", ["affection.miyuki += 20", "stats.knowledge += 4"], [line("souma", "普通に分担すれば早い"), line("miyuki", "正しい。だから退屈", "normal")]),
  choice("B", "面倒な仕事をゲーム化する", ["affection.miyuki += 55", "stats.charm += 5", "flags.work_game = true"], [line("souma", "備品運びを制限時間付き協力戦にする"), line("miyuki", "報酬は？"), line("souma", "最下位が次のルールを作る権利"), line("miyuki", "罰が権利。分かってるじゃない", "smiling")]),
  choice("C", "全部任せる", ["affection.miyuki -= 30", "routeStats.dependence += 1"], [line("souma", "美由紀なら全部できるだろ"), line("miyuki", "才能を見た瞬間に荷物を載せる。典型的ね", "normal")])
], { route: "miyuki", next: "miyuki_02" });

E.miyuki_02 = event("miyuki_02", "勝つまで帰れない対戦", "9月下旬", "game_arcade", ["miyuki"], [line("miyuki", "一勝するまで帰れない。安心して、終電は調べてある", "smiling"), line("souma", "俺が負ける前提の優しさだ")], [
  choice("A", "わざと負ける", ["affection.miyuki -= 25"], [line("souma", "これで一勝。帰れるな"), line("miyuki", "手を抜かれた勝利ほど、時間の無駄はない", "normal")]),
  choice("B", "本気で勝つ", ["affection.miyuki += 55", "flags.real_match = true"], [line("souma", "勝つまで、じゃない。本気で一回勝ちに行く"), line("miyuki", "その台詞、負けた後も覚えてなさい", "smiling"), line("narrator", "颯真は十七連敗し、十八戦目に美由紀の残り体力を一だけ上回った。")]),
  choice("C", "操作を教わる", ["affection.miyuki += 35", "stats.knowledge += 4"], [line("souma", "勝つ前に、何を見てるか教えて"), line("miyuki", "素直な初心者は嫌いじゃない。二度同じ技を食らったら膝蹴り", "smiling")])
], { route: "miyuki", next: "miyuki_03" });

E.miyuki_03 = event("miyuki_03", "未完成の最終ステージ", "10月", "game_arcade", ["miyuki"], [line("narrator", "美由紀の自作ゲーム。最終面には敵も出口もなく、夕暮れの街だけがある。"), line("miyuki", "未完成。評価は禁止", "normal")], [
  choice("A", "バグだと指摘する", ["affection.miyuki -= 15"], [line("souma", "出口がない。進行不能バグだ"), line("miyuki", "見れば分かる感想をありがとう", "normal")]),
  choice("B", "NPCへ変な行動を試す", ["affection.miyuki += 40", "stats.speech += 4"], [line("souma", "出口がないなら、全NPCの椅子を逆向きにする"), line("miyuki", "世界の救済を諦めるのが早い", "smiling")]),
  choice("C", "出口を探さず景色を見る", ["affection.miyuki += 60", "flags.stay_in_last_stage = true"], [line("souma", "この夕焼け、きれいだ。クリアしなくても少し歩きたい"), line("miyuki", "終わらせることだけが遊びじゃない、と", "surprising"), line("souma", "美由紀が作った場所だから見たい"), line("miyuki", "……セーブして。そこは消さない", "embarrassed")])
], { route: "miyuki", next: "miyuki_04" });

E.miyuki_04 = event("miyuki_04", "推薦状", "10月中旬", "school_rooftop", ["miyuki"], [line("narrator", "ベンチに大学の推薦書が伏せてある。"), line("miyuki", "見たなら返して。将来イベントはスキップ対象", "normal")], [
  choice("A", "進路を話し合う", ["affection.miyuki -= 20"], [line("souma", "大事なことだ。ちゃんと考えよう"), line("miyuki", "『ちゃんと』を押しつける人、多すぎ", "normal")]),
  choice("B", "見なかったことにする", ["affection.miyuki += 10"], [line("souma", "見てない。落とし物だけ返す"), line("miyuki", "逃げ方としては及第点", "normal")]),
  choice("C", "ゲームアイテムに見立てて返す", ["affection.miyuki += 55", "flags.recommendation_item = true"], [line("souma", "重要アイテム『推薦状』。使う・捨てる・保留する。所有者だけ選択可能"), line("miyuki", "四つ目。所持したまま別ルートへ行く", "smiling"), line("souma", "その選択肢も美由紀のものだ")])
], { route: "miyuki", next: "miyuki_05" });

E.miyuki_05 = event("miyuki_05", "才能を使う義務", "10月下旬", "school_rooftop", ["miyuki"], [line("miyuki", "使える才能を使わないのは、悪いこと？", "normal"), line("souma", "誰のゲームの選択肢？"), line("miyuki", "私の。強制イベント付き")], [
  choice("A", "もったいないと言う", ["affection.miyuki -= 45", "flags.breakup_talent_duty = true"], [line("souma", "使わないのはもったいない"), line("miyuki", "そう。私自身より、性能が惜しいのね", "normal")]),
  choice("B", "使わない才能も本人の物と言う", ["affection.miyuki += 55", "flags.talent_belongs_to_her = true"], [line("souma", "使わない才能も美由紀の物だ。使い道を他人が決める権利はない"), line("miyuki", "役に立たなくても、所持していていい", "embarrassed")]),
  choice("C", "選択肢の作り方が悪いと言う", ["affection.miyuki += 65", "stats.charm += 5", "flags.bad_choice_design = true"], [line("souma", "そのゲーム、選択肢の作り方が悪い。『今日は決めない』がない"), line("miyuki", "レビューが的確すぎて腹が立つ", "smiling"), line("souma", "低評価？"), line("miyuki", "お気に入り登録", "embarrassed")])
], { route: "miyuki", next: "miyuki_06" });

E.miyuki_06 = event("miyuki_06", "文化祭の隠し部屋", "文化祭前日", "classroom_evening", ["miyuki"], [line("miyuki", "脱出ゲームの隠し部屋、出口がない。私の最終面と同じ", "normal")], [
  choice("A", "無理に謎を足す", ["affection.miyuki -= 15"], [line("souma", "数字パズルを足そう"), line("miyuki", "終わらせるための宿題ね", "normal")]),
  choice("B", "出口だけ作る", ["affection.miyuki += 25"], [line("souma", "非常口だけ置こう"), line("miyuki", "安全。でも作品としては無言", "normal")]),
  choice("C", "プレイヤーが出口を作る仕組みにする", ["affection.miyuki += 65", "flags.player_makes_exit = true"], [line("souma", "壁のパネルを動かして、客が出口を作る"), line("miyuki", "用意された正解じゃなく、自分で終わらせる", "smiling"), line("souma", "終わらせない選択も残せる"), line("miyuki", "採用。私の最終面にも", "embarrassed")])
], { route: "miyuki", next: "miyuki_07" });

E.miyuki_07 = event("miyuki_07", "匿名ゲーム大会", "11月", "game_arcade", ["miyuki"], [line("classmate", "この作者、高杉先輩じゃないか？　天才なら名乗ればいいのに"), line("miyuki", "作品より作者を先に攻略しないで", "normal")], [
  choice("A", "実績を説明する", ["affection.miyuki -= 25"], [line("souma", "美由紀は大会優勝歴も――"), line("miyuki", "頼んでない履歴書を読むな", "normal")]),
  choice("B", "噂を否定する", ["affection.miyuki += 15"], [line("souma", "作者探しはやめよう"), line("miyuki", "守ってはいる。でもゲームの話が消えた", "normal")]),
  choice("C", "名乗るまで内容だけ評価する", ["affection.miyuki += 60", "flags.evaluate_work_only = true"], [line("souma", "作者が誰でも、この終わらない夕焼けが好きだ"), line("miyuki", "……匿名の作者が、少しだけ喜んでた", "embarrassed")])
], { route: "miyuki", next: "miyuki_08" });

E.miyuki_08 = event("miyuki_08", "クリスマスの最終戦", "12月24日", "game_arcade", ["miyuki"], [line("miyuki", "卒業前、最後の公式戦。手加減したら膝", "normal"), line("souma", "勝っても？"), line("miyuki", "検討する")], [
  choice("A", "勝利を譲る", ["affection.miyuki -= 30"], [line("souma", "最後くらい花を持たせる"), line("miyuki", "同情で作ったエンディング、最低", "normal")]),
  choice("B", "本気で戦う", ["affection.miyuki += 65", "flags.final_real_match = true"], [line("souma", "勝っても負けても、全力で終わらせる"), line("miyuki", "終わったら次の対戦を予約する。それが条件", "smiling"), line("narrator", "決着後、二人は無言で再戦ボタンを押した。")]),
  choice("C", "時間切れを狙う", ["affection.miyuki += 10"], [line("souma", "終わらせなければ負けない"), line("miyuki", "その逃げ、嫌いではないけど今日は違う", "normal")])
], { route: "miyuki", next: "miyuki_09" });

E.miyuki_09 = event("miyuki_09", "応募期限", "1月下旬", "classroom_evening", ["miyuki"], [line("miyuki", "推薦もゲーム応募も今日まで。送信ボタンが急に重い", "normal")], [
  choice("A", "代わりに押す", ["affection.miyuki -= 40", "routeStats.substitution += 2"], [line("souma", "俺が押す"), line("miyuki", "それは私の選択じゃない", "normal")]),
  choice("B", "どちらでも応援すると言う", ["affection.miyuki += 30"], [line("souma", "どちらでも応援する"), line("miyuki", "優しい観客席ね。少し遠い", "normal")]),
  choice("C", "最終ステージを先に見せてと言う", ["affection.miyuki += 65", "flags.finished_last_stage = true"], [line("souma", "押す前に、最終ステージの続きを見せて"), line("miyuki", "進路より先にゲーム？", "surprising"), line("souma", "美由紀が何を選びたいか、一番書いてある"), line("miyuki", "出口は作った。二人で出る仕様に", "embarrassed")])
], { route: "miyuki", next: "miyuki_final" });

E.miyuki_bad_end = event("miyuki_bad_end", "CONTINUE? NO", "冬", "game_arcade", ["miyuki"], [line("narrator", "颯真は美由紀の才能を正しい進路へ押し、彼女は期待どおりの推薦を選んだ。"), line("miyuki", "あなたは私の性能が好きだった。私は、使わない私も見てほしかった", "normal"), line("narrator", "画面のCONTINUE?で、美由紀はNOを選んだ。")], [], { route: "miyuki" });

E.miyuki_final = event("miyuki_final", "二人用モード", "2月14日", "game_arcade", ["miyuki"], [line("miyuki", "卒業記念。チョコと完成版。どちらから開ける？", "embarrassed"), line("souma", "ゲーム。美由紀が何を残したか見たい"), line("narrator", "最終面には二人分の椅子と、プレイヤーが作る出口があった。")], [
  choice("A", "卒業後も会いたいと言う", ["affection.miyuki += 35"], [line("souma", "卒業後も会いたい"), line("miyuki", "曖昧な継続条件。でも許可する", "embarrassed")], { ending: "miyuki_happy_standard" }),
  choice("B", "次回作の二人用モードを要求する", ["affection.miyuki += 65"], [line("souma", "次回作、二人用モードを要求する。ゲームだけじゃなくて生活も"), line("miyuki", "要求が重い。却下するには面白すぎる", "smiling"), line("souma", "採用？"), line("miyuki", "テストプレイから。期限は卒業後ずっと", "embarrassed")], { ending: "miyuki_happy_true" })
], { route: "miyuki", requirements: ["affection.miyuki >= 755", "flags.talent_belongs_to_her || flags.bad_choice_design", "flags.player_makes_exit", "flags.evaluate_work_only", "flags.finished_last_stage", "!flags.breakup_talent_duty"], notes: "条件不足時は失恋。完成版ゲームだけを受け取り、美由紀は一人で卒業する。" });

// 吉本湘爾ルート「正解より、あなたの望みを」
E.shoji_01 = event("shoji_01", "弓道喫茶", "9月", "archery_dojo", ["shoji"], [line("shoji", "文化祭は弓道喫茶。伝統を損なわず、親しみやすく――難題ですね", "normal"), line("souma", "真面目と面白いの間に的を置こう")], [
  choice("A", "正統派和風企画にする", ["affection.shoji += 30"], [line("souma", "まず王道の和風で整える"), line("shoji", "安心します。ただ、皆さんが入りやすいでしょうか", "normal")]),
  choice("B", "表情が変わる妙な的を作る", ["affection.shoji += 60", "stats.charm += 5", "flags.funny_target = true"], [line("souma", "当たるたび、的の顔が真顔から大笑いに変わる"), line("shoji", "ふふ……矢が刺さるほど嬉しそうな的……っ", "smiling"), line("narrator", "湘爾は説明途中で笑いのツボに入り、五分間復帰しなかった。")]),
  choice("C", "お嬢様らしさを宣伝に使う", ["affection.shoji -= 25"], [line("souma", "湘爾のお嬢様感を前面に出そう"), line("shoji", "私自身を看板にする相談でしたか", "normal")])
], { route: "shoji", next: "shoji_02" });

E.shoji_02 = event("shoji_02", "笑ってはいけない作法教室", "9月下旬", "archery_dojo", ["shoji"], [line("narrator", "正座から立とうとした颯真の足が痺れ、奇妙な中腰で止まる。"), line("shoji", "夏海さん、その姿勢は……礼法のどちらに……っ", "embarrassed")], [
  choice("A", "何事もなく続ける", ["affection.shoji += 20"], [line("souma", "これは通常姿勢です"), line("shoji", "無理に威厳を守ると、余計に面白いです", "smiling")]),
  choice("B", "姿勢に名前をつける", ["affection.shoji += 55", "flags.crane_pose = true"], [line("souma", "秘技・生まれたての鶴"), line("shoji", "鶴なのに立てない……ふふ、だめです、弓を持てません", "smiling"), line("souma", "笑ってくれたなら、転んだ価値はある")]),
  choice("C", "指導が悪いと言う", ["affection.shoji -= 35"], [line("souma", "説明が分かりにくかった"), line("shoji", "失敗を私のせいにして笑いへ変えるのは違います", "normal")])
], { route: "shoji", next: "shoji_03" });

E.shoji_03 = event("shoji_03", "道場の噂", "10月", "school_hallway", ["shoji"], [line("classmate", "弓道部、寄付金を使い込んだってSNSで見た"), line("shoji", "帳簿は合っています。でも家の名まで噂に出ています", "normal")], [
  choice("A", "嘘だと投稿する", ["affection.shoji += 5", "stats.classFriendship -= 2"], [line("souma", "根拠のない嘘だと投稿する"), line("shoji", "こちらも根拠を示さなければ、同じ言い合いです", "normal")]),
  choice("B", "本人へ事実確認する", ["affection.shoji += 60", "stats.knowledge += 4", "flags.confirm_dojo_facts = true"], [line("souma", "まず湘爾に聞く。見せられる帳簿と、見せられない事情を分けよう"), line("shoji", "私の名を守る前に、私の言葉を聞いてくださるのですね", "smiling")]),
  choice("C", "話題中に宣伝する", ["affection.shoji -= 30"], [line("souma", "注目されてる間に文化祭を宣伝しよう"), line("shoji", "疑いを客寄せに使うのですか", "normal")])
], { route: "shoji", next: "shoji_04" });

E.shoji_04 = event("shoji_04", "文化祭の大行列", "文化祭当日", "archery_dojo", ["shoji"], [line("narrator", "弓道喫茶は大行列。湘爾は休憩を飛ばし、笑顔のまま手が震えている。"), line("shoji", "お客様をお待たせできません。私はまだ大丈夫です", "normal")], [
  choice("A", "自分も休まず働く", ["affection.shoji += 20", "stats.stamina -= 25"], [line("souma", "俺も休まない。二人なら持つ"), line("shoji", "無理を二倍にしただけかもしれません", "normal")]),
  choice("B", "待ち時間を出し物にする", ["affection.shoji += 65", "stats.speech += 5", "stats.classFriendship += 8", "flags.fun_waiting = true"], [line("souma", "列に表情的当てクイズを回そう。待つ時間も店の中にする"), line("shoji", "では私は交代で休めます。お客様も笑っている……", "smiling"), line("souma", "働かない五分も、仕事のうち")]),
  choice("C", "客数を制限する", ["affection.shoji += 30", "stats.classFriendship -= 3"], [line("souma", "受付を止めて人数を絞る"), line("shoji", "安全な判断です。もっと早く言えればよかった", "normal")])
], { route: "shoji", next: "shoji_05" });

E.shoji_05 = event("shoji_05", "家のために辞める", "11月", "archery_dojo", ["shoji"], [line("shoji", "道場の維持費が負担です。家のため、私が弓道を辞めればよいのです", "normal"), line("souma", "それは家から頼まれた？"), line("shoji", "頼まれる前に察するのが、娘の務めです")], [
  choice("A", "家族優先は立派と言う", ["affection.shoji += 10", "flags.breakup_family_correct = true"], [line("souma", "家族を優先するのは立派だ"), line("shoji", "では、望みを言わずに済みますね", "normal")]),
  choice("B", "本当に頼まれたか確認する", ["affection.shoji += 65", "flags.ask_actual_request = true"], [line("souma", "察した答えじゃなく、実際に頼まれた言葉を確認しよう"), line("shoji", "もし誰も頼んでいなかったら、私は何のために辞めるのでしょう", "surprising"), line("souma", "そのとき初めて、湘爾がどうしたいか聞ける")]),
  choice("C", "辞めるなと否定する", ["affection.shoji += 15"], [line("souma", "弓道を辞めるべきじゃない"), line("shoji", "家を捨てる答えを、代わりに決めないでください", "normal")])
], { route: "shoji", next: "shoji_06" });

E.shoji_06 = event("shoji_06", "数字と気持ち", "11月下旬", "archery_dojo", ["shoji"], [line("narrator", "帳簿では、道場は小規模な体験会で維持できる可能性がある。"), line("shoji", "数字が黒字でも、続けたいと言う資格まで証明できますか", "normal")], [
  choice("A", "収支表だけ見せる", ["affection.shoji += 25", "stats.knowledge += 4"], [line("souma", "数字上は続けられる"), line("shoji", "数字が私の代わりに答えるのですね", "normal")]),
  choice("B", "数字の後で望みを聞く", ["affection.shoji += 60", "flags.ask_her_wish = true"], [line("souma", "続けられる可能性はある。で、湘爾はどうしたい？"), line("shoji", "私は……弓を引きたいです。家族にも、自分の言葉でそう言いたい", "embarrassed")]),
  choice("C", "再建計画を決める", ["affection.shoji -= 25", "routeStats.substitution += 1"], [line("souma", "この計画で再建しよう"), line("shoji", "私の道場なのに、私は承認するだけですか", "normal")])
], { route: "shoji", next: "shoji_07" });

E.shoji_07 = event("shoji_07", "冬服撮影会", "12月", "archery_dojo", ["shoji"], [line("shoji", "道場紹介には、厳かな写真だけを載せるべきでしょうか", "normal"), line("souma", "本当の湘爾は、厳かなまま笑うけど")], [
  choice("A", "厳かな写真だけ撮る", ["affection.shoji += 20", "stats.appearance += 3"], [line("souma", "まず伝統が伝わる写真を"), line("shoji", "間違いではありません。でも少し、よそ行きです", "normal")]),
  choice("B", "真面目と失敗写真を両方載せる", ["affection.shoji += 60", "stats.charm += 5", "flags.both_photos = true"], [line("souma", "的中の一枚と、生まれたての鶴で笑ってる一枚。両方が湘爾だ"), line("shoji", "道場の品格が……ふふ、鶴が……", "smiling"), line("souma", "またツボに入った"), line("shoji", "掲載、します", "smiling")]),
  choice("C", "湘爾だけ目立たせる", ["affection.shoji -= 15", "stats.appearance += 4"], [line("souma", "湘爾を中心に宣伝しよう"), line("shoji", "道場を残したいのであって、私を売りたいのではありません", "normal")])
], { route: "shoji", next: "shoji_08" });

E.shoji_08 = event("shoji_08", "クリスマスの家族会議", "12月24日", "archery_dojo", ["shoji"], [line("narrator", "再建資料を前に、湘爾の家族が答えを待つ。"), line("shoji", "夏海さん。隣にいてくださいますか", "embarrassed")], [
  choice("A", "代わりに説明する", ["affection.shoji += 10", "routeStats.substitution += 2"], [line("souma", "俺から計画を説明します"), line("shoji", "また私の言葉が、資料の後ろへ隠れました", "normal")]),
  choice("B", "資料を渡し黙って隣に座る", ["affection.shoji += 70", "flags.silent_beside = true"], [line("souma", "資料はここ。話すのは湘爾だ"), line("shoji", "……私は道場を続けたいです。家のためだけでなく、私が望むから", "normal"), line("narrator", "声は震えたが、最後まで颯真の助けを借りず、言葉は湘爾から家族へ届いた。")]),
  choice("C", "家族に説得を頼む", ["affection.shoji -= 35"], [line("souma", "皆さんから湘爾を説得して――"), line("shoji", "私を囲んで正解へ戻す会議ではありません", "normal")])
], { route: "shoji", next: "shoji_09" });

E.shoji_09 = event("shoji_09", "新年の一射", "1月1日", "shrine_new_year", ["shoji"], [line("shoji", "結果より、自分で選んだ一射にしたいのです", "normal"), line("souma", "じゃあ教わった時間ごと引く")], [
  choice("A", "中心を狙う", ["affection.shoji += 25", "stats.exercise += 3"], [line("souma", "中心へ"), line("narrator", "矢はわずかに外れた。"), line("shoji", "結果を追うと、姿勢が急ぎますね", "normal")]),
  choice("B", "教わった姿勢を守る", ["affection.shoji += 55", "flags.correct_form = true"], [line("souma", "足、腰、肩。湘爾に教わった順番で"), line("shoji", "はい。的ではなく、自分の射を見ています", "smiling")]),
  choice("C", "一瞬だけ鶴の姿勢を再現する", ["affection.shoji += 65", "flags.new_year_laugh = true"], [line("souma", "秘技・生まれたての――"), line("shoji", "今ここで……ふふっ、構えられません！", "smiling"), line("souma", "笑った後は、正しい姿勢で"), line("narrator", "矢は中心を外れたが、二人の初笑いは境内まで響いた。")], { requirements: ["flags.crane_pose === true"] })
], { route: "shoji", next: "shoji_final" });

E.shoji_bad_end = event("shoji_bad_end", "家のための正解", "冬", "archery_dojo", ["shoji"], [line("narrator", "湘爾は家のために退部し、誰からも立派だと褒められた。"), line("shoji", "夏海さんも正しいと言ってくださいましたから", "smiling"), line("souma", "でも、湘爾が望んだかは聞かなかった"), line("shoji", "もう、答えなくてよい質問です", "normal")], [], { route: "shoji" });

E.shoji_final = event("shoji_final", "正解より、隣の約束", "2月14日", "archery_dojo", ["shoji"], [line("shoji", "これは感謝ではなく、恋愛の意味でお渡しします。曖昧にすると、また察してしまいますから", "embarrassed"), line("souma", "ちゃんと本人の言葉で聞けた"), line("shoji", "お返事も、夏海さんの言葉でお願いします")], [
  choice("A", "道場をずっと手伝うと約束する", ["affection.shoji += 30"], [line("souma", "これからも道場を手伝う"), line("shoji", "嬉しいです。でも働けない日は、いなくなるのでしょうか", "normal")], { ending: "shoji_happy_standard" }),
  choice("B", "手伝えない日も話を聞きに来る", ["affection.shoji += 65"], [line("souma", "手伝えない日も、話を聞きに来る。役に立てなくても隣にいる"), line("shoji", "それなら私も、助けがなくても会いたいと言えます", "embarrassed"), line("souma", "好きだ、湘爾"), line("shoji", "はい。私も、颯真さんが好きです", "smiling")], { ending: "shoji_happy_true" })
], { route: "shoji", requirements: ["affection.shoji >= 530", "flags.ask_actual_request", "flags.ask_her_wish", "flags.silent_beside", "!flags.breakup_family_correct"], notes: "条件不足時は失恋。湘爾は感謝を伝えるが、自分の望みを恋として選ぶにはまだ時間が必要と答える。" });

E.grand_epilogue = event("grand_epilogue", "次の新学期", "翌年4月", "schoolyard", ["juri", "souka", "shokiko", "miyuki", "shoji"], [line("narrator", "すべての物語を見届けた次の春。星浜学園の校門に、五つの時間が重なる。"), line("juri", "台本にはない新入生歓迎、始めましょう", "smiling"), line("souka", "案内機は正門を示しています。でも歩く方向は自分で決めます", "smiling"), line("shokiko", "遠くからでも合奏参加！　音、届いてる？", "smiling"), line("miyuki", "二周目は選択肢を疑いなさい。作者からの助言", "smiling"), line("shoji", "正解より、まずご本人へ尋ねましょう", "smiling"), line("souma", "誰かを助けるだけじゃなく、その人の隣に立つ。次は最初から、忘れない")], [], { route: "grand", requirements: ["allHappyEndings === true"], notes: "全ヒロインハッピーエンド後に解放。" });

GAME_SCENARIO.endingRules = {
  breakupFlags: ["breakup_white_lie", "breakup_borrowed_success", "breakup_make_family_villain", "breakup_talent_duty", "breakup_family_correct"],
  clearBonuses: {
    happy: "対象ヒロインの表情ギャラリーと後日談を解放",
    bad: "危険選択肢の警告表示を周回設定で解放",
    allNormalAndLostLove: "共通ルート開始時の主要能力+5",
    allHappy: "grand_epilogueを解放"
  }
};

GAME_SCENARIO.weeklyActions = {
  soccer_practice: { label: "サッカー部の通常練習", effects: ["stats.exercise += 14", "stats.stamina -= 14", "stats.classFriendship += 2"] },
  soccer_special: { label: "サッカー部の特別練習", effects: ["stats.exercise += 22", "stats.stamina -= 24", "stats.classFriendship += 3"] },
  self_study: { label: "放課後の自習", effects: ["stats.knowledge += 15", "stats.stamina -= 9"] },
  library: { label: "図書室で調べもの", effects: ["stats.knowledge += 11", "stats.charm += 3", "stats.stamina -= 8"] },
  classmates: { label: "クラスメイトと会話", effects: ["stats.speech += 11", "stats.classFriendship += 5", "stats.stamina -= 5"] },
  social_trends: { label: "SNSや流行を確認", effects: ["stats.speech += 7", "stats.charm += 5", "stats.stamina -= 4"] },
  movie: { label: "映画を見る", requirements: ["stats.money >= 1800"], effects: ["stats.charm += 17", "stats.speech += 4", "stats.money -= 1800", "stats.stamina += 5"] },
  town_walk: { label: "町を散策する", requirements: ["stats.money >= 500"], effects: ["stats.charm += 9", "stats.appearance += 3", "stats.money -= 500", "stats.stamina -= 6"] },
  clothes: { label: "洋服を購入する", requirements: ["stats.money >= 5000"], effects: ["stats.appearance += 21", "stats.charm += 5", "stats.money -= 5000"] },
  hair_salon: { label: "美容室へ行く", requirements: ["stats.money >= 3500"], effects: ["stats.appearance += 25", "stats.money -= 3500", "stats.stamina += 3"] },
  part_time_job: { label: "アルバイト", effects: ["stats.money += 3200", "stats.stamina -= 20", "stats.classFriendship -= 1"] },
  class_help: { label: "クラスの仕事を手伝う", effects: ["stats.charm += 5", "stats.classFriendship += 10", "stats.stamina -= 12"] },
  rest: { label: "自宅で休む", effects: ["stats.stamina += 38"] },
  light_exercise: { label: "軽く運動して休む", effects: ["stats.exercise += 5", "stats.stamina += 22"] },
  heroine_visit: { label: "ヒロインのいる場所へ行く", effects: ["targetVisit += 1", "affection.target += visitGain(4, 10)", "stats.stamina -= visitCost(6, 12)"], notes: "通常訪問による共通ルート加算は各60まで。7回目以降は減衰。電子研=juri/souka、音楽室・中庭=shokiko、ゲームセンター・屋上=miyuki、弓道場・和室=shoji。" }
};

GAME_SCENARIO.globalRules = {
  lowStamina: { when: "stats.stamina <= 20", effects: ["hideActiveChoices = true", "trainingEfficiency *= 0.7"], dialoguePenalty: ["souma:集中しろ……返事が半拍遅れてる", "affection.currentHeroine -= 3"] },
  zeroStamina: { when: "stats.stamina <= 0", effects: ["nextAction = rest"], eventDayEffects: ["skipEventSecondHalf = true", "affection.related -= 10"] },
  debt: { when: "borrowedMoney > 0", immediate: ["stats.classFriendship -= 8"], monthEnd: ["stats.classFriendship -= 10", "affection.all -= 3"] },
  badRumor: { when: "stats.classFriendship <= 30", monthEnd: ["affection.all -= 5", "affection.highest -= 5"] },
  isolation: { when: "stats.classFriendship <= 15", effects: ["availableClassChoices -= 1", "cultureFestivalStaminaCost += 5", "routeRestrictions = true"] },
  highFriendship: { when: "stats.classFriendship >= 75", effects: ["classEventSupport = true", "eventStaminaCost -= 5", "denyMisunderstanding = true"] },
  statCaps: { exercise: 280, knowledge: 280, speech: 280, appearance: 280, charm: 280, money: 99999, classFriendship: 100, stamina: 100, commonAffection: 200, totalAffection: 800 }
};

if (typeof window !== "undefined") {
  window.GAME_SCENARIO = GAME_SCENARIO;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = GAME_SCENARIO;
}

export default GAME_SCENARIO;
