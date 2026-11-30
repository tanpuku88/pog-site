/** おすすめサイト（相互リンク先）。フッターにも一部を掲載する */
export type RecommendedSite = { name: string; url: string; label: string; desc: string };

/** たんぷく88の関連サイト（自前メディア・公式アカウント） */
export const RELATED_SITES: RecommendedSite[] = [
  {
    name: "たんぷく88公式ハブ",
    url: "https://tanpuku88-hub.web.app/",
    label: "公式ハブ",
    desc: "たんぷく88の各サイト・SNSへの入口をまとめた公式ハブ。予想ブログ、データサイト、グッズやSNSまで、ここからたどれます。",
  },
  {
    name: "たんぷくの当たる無料競馬予想",
    url: "https://xn--n8j053hxwe15nbnjri1cm7s.com/",
    label: "予想ブログ",
    desc: "南関競馬を中心に、無料予想とデータ分析を更新するブログ。重賞の展望・回顧や、馬場・枠・脚質の傾向データの固定ページも充実。",
  },
  {
    name: "南関競馬データ攻略",
    url: "https://nankan-course-9899.web.app",
    label: "データ",
    desc: "南関4場（大井・川崎・船橋・浦和）の出走データを集計したデータサイト。枠・脚質・人気の傾向、馬場・クラス別の勝ち時計、騎手・調教師データまで。",
  },
  {
    name: "フランケルJr.の競馬予想",
    url: "https://frankelkeiba.com/",
    label: "穴予想",
    desc: "たんぷく88の永遠のライバル（という設定）の穴狙い専門サイト。南関全レースの穴予想を毎日更新。人気馬を疑う視点がPOGの穴馬探しにも。",
  },
  {
    name: "サードステージ88（ウイニングポスト攻略）",
    url: "https://winningpost8.net/",
    label: "ゲーム攻略",
    desc: "ウイニングポスト全作品と競馬ゲームの攻略サイト。史実馬データや繁殖・育成のガイドが充実していて、ゲーム内POGの参考にもなります。",
  },
  {
    name: "note（たんぷく88）",
    url: "https://note.com/kikumaamune",
    label: "note",
    desc: "予想パックやコラムを販売するnote。南関の全レースパックやセレクト5など、当サイトとはまた違う形で予想を届けています。",
  },
  {
    name: "YouTube（トリプル馬単伝道師 たんぷく88）",
    url: "https://www.youtube.com/@kikumasamune88",
    label: "YouTube",
    desc: "メインチャンネル。重賞の展望やトリプル馬単の解説、ライブ配信など、動画で競馬を楽しみたいときに。",
  },
];

export const RECOMMENDED_SITES: RecommendedSite[] = [
  {
    name: "競馬の魅力",
    url: "https://www.keibanomiryoku.com/",
    label: "総合情報",
    desc: "レース予想・結果から読み物まで、競馬の話題を幅広く扱う総合情報サイト。週末の重賞チェックや、競馬をもっと楽しみたいときの読み物にもどうぞ。",
  },
  {
    name: "ゆるゆる日和",
    url: "https://yuruyuru-biyori.com/",
    label: "データ・血統",
    desc: "ウイニングポストのデータ検証や血統・産駒分析が充実したサイト。POGドラフト向けの記事もあり、指名馬選びの参考になります。",
  },
  {
    name: "元美浦トラックマンの競馬血統ブログ",
    url: "https://blood-keiba.themedia.jp/",
    label: "血統",
    desc: "競馬専門紙の元美浦トラックマン・高田湊都さんのブログ。血統・配合論を中心に読み解き、クラブ馬POGの主催もしています。血統から指名馬を探したいときに。",
  },
  {
    name: "血統競馬.com（火下遊）",
    url: "https://xn--zuzt4cf1p1qr.com/",
    label: "血統・予想",
    desc: "血統とデータ分析で中央・地方の重賞を読み解く、火下遊さんの競馬予想ブログ。noteの記事は当サイトのトップページにも掲載中。POGの血統視点の参考にどうぞ。",
  },
  {
    name: "POG一口馬主情報局",
    url: "https://pog-info.com/",
    label: "POG情報",
    desc: "POG・一口馬主専門の情報サイト。2歳馬の次走報や新馬戦の予定、各クラブの募集馬情報がまとまっていて、ご自身でもPOG企画を主催。ドラフト前の情報収集に。",
  },
  {
    name: "血統で楽しむ競馬",
    url: "https://keiba-bloodline.com/",
    label: "血統",
    desc: "血統分析ブログ。「週間デビューWatch」で新馬戦の注目馬を血統から読み解きます。POG向けの2歳馬カテゴリや、種牡馬・種付料の情報も充実。",
  },
  {
    name: "この馬を狙え！",
    url: "https://konoumawonerae.blog.jp/",
    label: "新馬戦",
    desc: "新馬戦（メイクデビュー）専門のブログ。開催日ごとにコンピ指数から狙い馬を提示し、結果まで記録しています。当サイトの新馬戦ページとあわせてどうぞ。",
  },
  {
    name: "まとまり系競馬サロン Mラジ",
    url: "https://keiba-mradio.com/",
    label: "ラジオ",
    desc: "「Mの法則」を軸にした競馬予想ラジオ／ポッドキャスト。レース回顧から週末の展望まで、音声でじっくり楽しめます。",
  },
];
