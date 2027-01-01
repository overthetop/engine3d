import type { DieselText } from '../catalog';
import { bottomEnd } from './bottom-end/ja';
import { oilTiming } from './oil-timing/ja';
import { topEnd } from './top-end/ja';
import { fuelAir } from './fuel-air/ja';
import { exhaust } from './exhaust/ja';
import { ancillaries } from './ancillaries/ja';
import { wiring } from './wiring/ja';

const text: DieselText = {
  name: 'Volkswagen 2.0\u00a0TDI（EA288）',
  tagline:
    '2015年、米国のGolf、Jetta、Passat、Audi A3に載った2リットルのディーゼル。150馬力で、排気浄化装置を一体で備えます。',
  specs: [
    ['エンジン型式', 'CRUA、CVCA（EA288）'],
    ['排気量', '1,968 cc'],
    ['ボア × ストローク', '81 × 95.5 mm'],
    ['圧縮比', '16.2 : 1'],
    ['最高出力', '150 hp / 3,500～4,000 rpm'],
    ['最大トルク', '320 Nm / 1,750～3,000 rpm'],
  ],
  subsystems: { all: 'すべて', rotating: '回転部', topend: 'ヘッド', fuel: '燃料と空気', block: 'ブロック' },
  noteTitle: 'EA288の特徴',
  primer: {
    title: 'このディーゼルの燃焼',
    steps: [
      ['吸気。', 'ターボが冷えた空気をシリンダーへ押し込みます。まだ燃料は入っていません。'],
      ['圧縮。', 'ピストンが空気を16:1に押し縮めます。温度は500 °Cをはるかに超えます。'],
      ['膨張。', '噴射された燃料が自然に着火します。180°ごとに、1-3-4-2の順で次の気筒が続きます。'],
      ['排気。', 'ガスはターボを回し、すぐ後ろで浄化されます。まず上の容器、次に下の容器です。'],
    ],
    noteTitle: 'コモンレールとは',
    note: '1台のポンプが、共通の管を最大2,000 barの燃料で満たし続けます。インジェクターは開くだけでよく、いつでも、1行程に何度でも噴射できます。主噴射の前の少量の噴射が、エンジンを静かにします。',
    hint: '「分解」スライダーを動かし、部品を選ぶと、その働きと摩耗のしかたがわかります。',
  },
  repairNote:
    '「修理」の内容は、VolkswagenとAudiが米国の道路交通安全局NHTSAに提出した資料に基づきます。Audiの教育プログラム920143、2015年型Audi A3の修理手順23Y9、2015年型車の技術通知と整備表です。トルクはこれらの車だけに当てはまります。モデルの取り外し順は簡略化しています。ほかのトルクとすきまは、無料の公式資料がないため載せていません。資料にない寸法は推定です。作業にはVolkswagenの整備書を使ってください。',
  parts: { ...bottomEnd, ...oilTiming, ...topEnd, ...fuelAir, ...exhaust, ...ancillaries },
  wiring,
};

export default text;
