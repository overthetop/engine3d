import type { M47Text } from '../catalog';
import { bottomEnd } from './bottom-end/ja';
import { timing } from './timing/ja';
import { topEnd } from './top-end/ja';
import { fuelAir } from './fuel-air/ja';
import { ancillaries } from './ancillaries/ja';
import { wiring } from './wiring/ja';

const text: M47Text = {
  name: 'BMW M47 (204D4)',
  tagline: 'X3 2.0dと320dの2リッターディーゼル、M47TU2D20。ターボとコモンレールで150 PSを出します。',
  specs: [
    ['エンジンコード', '204D4 (M47TU2D20)'],
    ['排気量', '1,995 cc'],
    ['ボア×ストローク', '84 × 90 mm'],
    ['圧縮比', '17 : 1'],
    ['最高出力', '150 PS / 4,000 rpm'],
    ['最大トルク', '330 Nm / 2,000 rpm'],
  ],
  subsystems: { all: 'すべて', rotating: '回転部', topend: 'ヘッド', fuel: '燃料・空気', block: 'ブロック' },
  noteTitle: 'M47ならではの特徴',
  primer: {
    title: 'このディーゼルが燃える仕組み',
    steps: [
      ['吸気。', 'ターボが空気だけをシリンダーへ押し込みます。2本の別々のポートが渦を作ります。'],
      ['圧縮。', 'ピストンが空気を17:1に圧縮します。温度は500 °Cをはるかに超えます。'],
      ['燃焼。', '噴射された燃料が自然に着火します。180°ごとに次の気筒が、1-3-4-2の順に続きます。'],
      ['排気。', 'ガスがターボを回します。一部はクーラーを通って吸気に戻ります。'],
    ],
    noteTitle: 'コモンレールとは',
    note: '1台のポンプが、全気筒共通の管を最高1,600 barの燃料で満たしておきます。インジェクターは開くだけでよく、いつでも、1行程に何度でも噴射できます。主噴射の前に少量を噴くと、エンジンが静かになります。',
    hint: '「分解」スライダーを動かし、部品を選ぶと、その働きと摩耗のしかたがわかります。',
  },
  repairNote:
    '「修理」の内容は、このエンジンに関する2001年と2004年のBMWの報道資料、クランクケース換気についてのBMWの技術情報、X3 2.0dのBMW部品カタログにもとづきます。取り外しの順序はこのモデルに従います。X3の締付トルク、すき間、油脂の量は、無料で見られる公式資料がないため載せていません。作業は必ずBMWの修理書に従ってください。',
  parts: { ...bottomEnd, ...timing, ...topEnd, ...fuelAir, ...ancillaries },
  wiring,
};

export default text;
