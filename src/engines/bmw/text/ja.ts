import type { BmwText } from '../catalog';
import { ancillaries } from './ancillaries/ja';
import { bottomEnd } from './bottom-end/ja';
import { fuelAir } from './fuel-air/ja';
import { timing } from './timing/ja';
import { topEnd } from './top-end/ja';
import { wiring } from './wiring/ja';

const text: BmwText = {
  name: 'BMW S54 直列6気筒',
  tagline: 'E46型M3のガソリンエンジン。6連スロットル、8,000 rpm、ターボなし。',
  specs: [
    ['エンジン型式', 'S54B32'],
    ['排気量', '3,246 cc'],
    ['ボア × ストローク', '87 × 91 mm'],
    ['圧縮比', '11.5 : 1'],
    ['最高出力', '343 PS / 7,900 rpm'],
    ['最高回転数', '8,000 rpm'],
    ['点火順序', '1-5-3-6-2-4'],
  ],
  subsystems: { all: 'すべて', rotating: '回転部', topend: 'ヘッド', fuel: '燃料・空気', block: 'ブロック' },
  noteTitle: 'S54ならでは',
  primer: {
    title: '高回転6気筒の燃え方',
    steps: [
      ['吸気。', 'ピストンが専用のスロットルから空気を吸い、インジェクターが燃料を加えます。'],
      ['圧縮。', '混合気はガソリンの限界に近い11.5:1まで圧縮されます。'],
      ['膨張。', '火花が点火します。クランクが120°回るたびに次のシリンダーが燃えます。'],
      ['排気。', 'ガスは専用のパイプから、隣とタイミングを合わせて出ていきます。'],
    ],
    noteTitle: 'なめらかに回る理由',
    note: '1番と6番、2番と5番、3番と4番のピストンが対で動きます。力が完全に打ち消し合うため、直列6気筒は8,000 rpmでもバランスシャフトが要りません。',
    hint: '「分解」スライダーを動かし、部品を選ぶと、その働きと摩耗のしかたがわかります。',
  },
  repairNote:
    '「修理」の内容は、BMW北米法人のS54B32研修資料、BMWの技術情報SI B11 02 03とSI B11 04 04、E46型M3のBMW部品カタログにもとづきます。取り外しの順序はこのモデルに従います。そうした出典のない数値は載せていません。作業は必ず、その車のBMW修理書に従ってください。',
  parts: { ...bottomEnd, ...timing, ...topEnd, ...fuelAir, ...ancillaries },
  wiring,
};

export default text;
