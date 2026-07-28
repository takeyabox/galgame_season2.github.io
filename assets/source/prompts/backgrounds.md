# 背景画像生成プロンプト

生成方法: ChatGPT組み込み画像生成（`illustration-story`）。各画像は1案のみ生成し、人物・文字・ロゴ・透かしを禁止した。生成原画を1280×720 PNGへリサイズしている。

## 共通指定

王道学園ラブコメのビジュアルノベル向け、精密な2Dアニメ背景美術、16:9横長。会話用立ち絵を重ねるため中央と下三分の一は視認性を保つ。現代日本の海沿いの私立高校とその周辺で統一。人物、キャラクター、判読可能な文字、ロゴ、透かしは描かない。

## 個別プロンプト

- `classroom_day`: 春の昼、海が窓から見える明るい高校教室。
- `school_hallway`: 春の陽光と桜が見える、長く清潔な高校廊下。
- `schoolyard`: 海沿いの校舎、サッカーゴール、春の晴天の校庭。
- `shopping_street`: 海へ続く地元商店街、連休の装飾、昼。
- `electronics_club`: 作業台、小型ロボット、回路工具、抽象表示のモニターがある電子技術研究部室。
- `music_room`: グランドピアノ、譜面台、金管楽器のある音楽室、夕方。
- `archery_dojo`: 磨かれた板張りと的場を望む高校弓道場、昼。
- `school_rooftop`: 海と町を一望する安全柵とベンチのある校舎屋上、夕方。
- `beach`: 学園近くの静かな夏の砂浜、穏やかな海、堤防、手前にサッカーボール。
- `shrine_festival`: 提灯と屋台に照らされた神社の夏祭り、夜。
- `festival_stage`: 星をテーマにした照明と幕のある文化祭講堂ステージ。
- `station_christmas`: 海辺の町の駅前広場、クリスマスマーケットと暖色の灯り、雪の夜。

## 派生背景

以下は場所の一貫性と生成回数抑制のため、上記原画を再利用したエンジン用差分ファイルである。

- `classroom_evening` ← `classroom_day`
- `school_entrance_rain` ← `school_hallway`
- `athletic_field_festival` ← `schoolyard`
- `school_night_blackout` ← `station_christmas`
- `cafe` ← `shopping_street`
- `shrine_new_year` ← `shrine_festival`
- `game_arcade` ← `electronics_club`
- `station_snow` ← `station_christmas`

再生成する場合は、共通指定と対象の個別プロンプトをChatGPT画像生成へ渡し、出力後に次を実行する。

```sh
sips --resampleHeightWidth 720 1280 input.png --out assets/background/<name>.png
```
