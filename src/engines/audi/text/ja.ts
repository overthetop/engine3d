import type { AudiText } from '../catalog';
import { bottomEnd } from './bottom-end/ja';
import { timing } from './timing/ja';
import { topEnd } from './top-end/ja';
import { fuelAir } from './fuel-air/ja';
import { ancillaries } from './ancillaries/ja';
import { wiring } from './wiring/ja';

const text: AudiText = {
  name: 'Audi 2.0 TFSI(EA888)',
  tagline: '2017年の米国向けA4が積む4気筒ターボ、エンジンコードCYMC。2リットルで252 PSを出します。',
  specs: [
    ['エンジンコード', 'CYMC（EA888 第3世代）'],
    ['排気量', '1,984 cc'],
    ['ボア × ストローク', '82.5 × 92.8 mm'],
    ['圧縮比', '9.6 : 1'],
    ['最高出力', '252 PS / 5,000～6,000 rpm'],
    ['最大トルク', '370 Nm / 1,600～4,500 rpm'],
    ['オイル量（フィルター含む）', '5.2リットル、VW 502 00または504 00'],
  ],
  subsystems: {
    all: 'すべて',
    rotating: '回転部',
    topend: 'ヘッド',
    fuel: '燃料・空気',
    block: 'ブロック',
  },
  noteTitle: 'EA888ならでは',
  primer: {
    title: 'ガソリンターボの燃え方',
    steps: [
      ['吸気。', 'ターボが空気をシリンダーへ押し込み、インジェクターがガソリンを直接噴きます。'],
      ['圧縮。', 'ピストンが混合気を9.6:1に圧縮します。これ以上だと過給時にノッキングが起きます。'],
      ['膨張。', '火花が点火します。クランクが180°回るたびに、1-3-4-2の順で次のシリンダーが燃えます。'],
      ['排気。', '熱いガスはヘッドの中でほかのシリンダーのガスと合流し、ターボを回します。'],
    ],
    noteTitle: 'バランスシャフトが2本要る理由',
    note: '4気筒ではすべてのピストンが同時に止まるため、1回転に2度エンジンが揺れます。重りの偏った2本の軸が2倍の速さで回り、その揺れを押し返します。',
    hint: '「分解」スライダーを動かし、部品を選ぶと、その働きと摩耗のしかたがわかります。',
  },
  repairNote:
    '「修理」の内容は、アウディの研修資料920163と920243、2017年版の油脂量表と整備表、サービス情報にもとづきます。取り外しの順序はこのモデルに従い、シリンダーヘッドについては姉妹エンジン用のフォルクスワーゲンの手順に従います。エンジンコードCYMCには無料で見られる公式資料がないため、締付トルクとすき間は載せていません。作業は必ずアウディの修理書に従ってください。',
  parts: { ...bottomEnd, ...timing, ...topEnd, ...fuelAir, ...ancillaries },
  wiring,
};

export default text;
