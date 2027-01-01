import type { ElectricText } from '../catalog';
import { housing } from './housing/ja';
import { stator } from './stator/ja';
import { rotor } from './rotor/ja';
import { gearbox } from './gearbox/ja';
import { inverter } from './inverter/ja';
import { electronics } from './electronics/ja';
import { wiring } from './wiring/ja';

const text: ElectricText = {
  name: 'Volkswagen APP 310',
  tagline: 'ID.3とID.4の後輪駆動ユニット。モーター、インバーター、1速ギヤボックスを90 kgの一体にまとめています。',
  specs: [
    ['最高出力', '150 kW'],
    ['最大トルク', '310 Nm'],
    ['最高回転数', '16,000 rpm'],
    ['減速比', '12.976 : 1'],
    ['電圧', '150～475 V'],
    ['重量', '90 kg（インバーター込み）'],
  ],
  subsystems: {
    all: 'すべて',
    rotating: 'ローターとギヤ',
    topend: 'ステーター・センサー',
    fuel: 'インバーター',
    block: 'ハウジング',
  },
  noteTitle: 'エンジンと比べると',
  primer: {
    title: '電気駆動が回るしくみ',
    steps: [
      ['スイッチング。', 'インバーターがバッテリーの直流を三つの交流に変えます。'],
      ['磁界。', '三つの電流が順番にピークを迎えるため、ステーターの磁界は円を描いて動きます。'],
      ['吸引。', 'ローターの磁石が磁界に引かれ、同じ速さで回ります。'],
      ['ギヤ。', '二組のギヤがローターの回転を約13分の1に落とし、トルクを同じ倍率で高めます。'],
    ],
    noteTitle: '形の根拠',
    note: 'フォルクスワーゲンの教育用資料に、ほとんどの部品と、出力、減速比、歯数、重量が載っています。アーヘン工科大学（RWTH Aachen）の研究とMunroの分解が、モーターの細部を補います。極数、溝の数、その他の寸法はすべて推定です。どこまで確かかは部品ごとに示します。',
    hint: '「透視」と「運転」をオンにすると磁界が見えます。赤い歯がN極、青い歯がS極です。',
  },
  repairNote:
    '命の危険：この駆動ユニットには最大475 Vがかかり、電源を切った後もしばらく残ります。電源を切って開けてよいのは、高電圧の有資格者だけです。締付トルクとすきまは、無料の公式資料がないため示していません。順序はこのモデルのもので、フォルクスワーゲンの手順ではありません。作業には必ずerWinの整備書を使ってください。',
  parts: { ...housing, ...stator, ...rotor, ...gearbox, ...inverter, ...electronics },
  wiring,
};

export default text;
