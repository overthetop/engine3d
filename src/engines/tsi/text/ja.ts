import type { TsiText } from '../catalog';
import { bottomEnd } from './bottom-end/ja';
import { ancillaries } from './ancillaries/ja';
import { topEnd } from './top-end/ja';
import { wiring } from './wiring/ja';

const text: TsiText = {
  name: 'Volkswagen 1.5 TSI evo2 Hybrid',
  tagline: 'ゴルフとT-Rocのフルハイブリッド用ガソリンエンジン。1.5リットル、ターボ付き、電気駆動と合わせて170 PS。',
  specs: [
    ['排気量', '1,498 cc'],
    ['ボア × ストローク', '74.5 × 85.9 mm'],
    ['圧縮比', '12.5 : 1'],
    ['エンジン', '110 kW（150 PS）/ 4,300 rpm'],
    ['トルク', '250 Nm / 1,750 rpmから'],
    ['駆動全体', '125 kW（170 PS）、310 Nm'],
  ],
  subsystems: {
    all: 'すべて',
    rotating: '回転系',
    topend: 'ヘッドとタイミング',
    fuel: '燃料と吸気',
    block: 'ブロックと冷却',
  },
  noteTitle: 'evo2の特徴',
  repairNote:
    '締付トルク、すきま、液量は表示していません。このエンジンについて無料の公式資料がないためです。順序はこのモデルのもので、フォルクスワーゲンの手順ではありません。作業には必ずerWinの整備書を使ってください。',
  primer: {
    title: 'ミラーサイクルが燃料を節約するしくみ',
    steps: [
      ['吸気。', '吸気バルブは早く閉じます。ピストンが下に着く最大70°手前です。その後、空気は膨らんで冷えます。'],
      ['圧縮。', '冷えた混合気は、ノッキングを起こさずに12.5:1まで圧縮されます。ターボエンジンとしては高い値です。'],
      ['膨張。', 'ガスは圧縮されたときよりも大きく膨らむので、熱がより多く仕事に変わります。点火順序は1-3-4-2です。'],
      ['排気。', 'ガスはヘッドに内蔵されたマニホールドを通って出て、可変ベーン付きターボを回します。'],
    ],
    noteTitle: '形の根拠',
    note: 'フォルクスワーゲンの報道資料と、このエンジンの米国仕様の教育用資料に、ほとんどの部品が載っています。ボア、ストローク、バルブ角度は正確です。その他の寸法は推定です。どこまで確かかは部品ごとに示します。',
    hint: '部品を選ぶと、その働きと、先に外すべき部品がわかります。',
  },
  parts: { ...bottomEnd, ...topEnd, ...ancillaries },
  wiring,
};

export default text;
