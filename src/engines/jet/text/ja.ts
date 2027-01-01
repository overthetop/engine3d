import type { JetText } from '../catalog';
import { fan } from './fan/ja';
import { gearing } from './gearing/ja';
import { fuelPower } from './fuel-power/ja';
import { compressor } from './compressor/ja';
import { hotSection } from './hot-section/ja';
import { turbine } from './turbine/ja';
import { wiring } from './wiring/ja';

const text: JetText = {
  name: 'CFM56-7B ターボファン',
  tagline: 'ボーイング737ネクストジェネレーションのエンジン。軸の中にもう1本の軸が通り、ファンの幅は1.55メートル。',
  specs: [
    ['型式', 'CFM56-7B20～-7B27'],
    ['離陸推力', '91.6～121.4 kN'],
    ['ファン直径', '1,550 mm'],
    ['最高回転数 ファン／コア', '5,382 / 15,183 rpm'],
    ['排気温度の限度（離陸）', '950 °C'],
    ['長さ × 幅 × 高さ', '2,508 × 2,118 × 1,829 mm'],
    ['乾燥重量', '2,386 kg'],
  ],
  subsystems: { all: 'すべて', rotating: '回転部', topend: '空気の通路', fuel: '高温部', block: 'ケース・補機' },
  noteTitle: 'ターボファンならでは',
  primer: {
    title: 'ターボファンが推力を生む仕組み',
    steps: [
      ['ファン：', '大量の空気を後ろへ送り出します。その約6分の5はコアの外側を通り抜けます。'],
      ['圧縮機：', 'ブースターと圧縮機が残りの空気を約30倍の圧力まで押し縮め、強く熱します。'],
      ['燃焼器：', '燃料が絶え間なく燃え続けます。まわりの金属の融点より高い温度です。'],
      ['タービン：', 'ガスが5枚の車輪を回して圧縮機とファンを駆動し、ノズルから噴き出します。'],
    ],
    noteTitle: 'すべてが同時に',
    note: 'ピストンエンジンは、同じシリンダーの中で4つの行程を順番に行います。ここでは各段階に専用の場所があり、止まることがありません。だから小さなエンジンでも大量の燃料をなめらかに燃やせます。表示の温度は離陸時の代表的な値です。',
    hint: '「透視」と「運転」をオンにして空気を追ってみましょう。青は低温、黄は圧縮された空気、オレンジは高温です。',
  },
  repairNote:
    '航空機エンジンの修理は、法律により、認定を受けた人が製造者の最新マニュアルに従って行う場合だけ許されます。このエンジンでは工場用がCFM TP.SM.10、機体上の作業用がBoeing D633A101-CFMです。非公開のため、ここにはその数値を載せていません。「修理」の内容は、EASA型式証明書E.004、FAAの耐空性改善命令（AD）、NTSB報告書AAR-19/03に基づく2026年末時点のものです。新しい規則に置き換わることがあります。主要寸法、段数、歯車比は公表値です。内部の形、24枚のファン動翼以外の翼の数、多くの補機の位置は推定です。取り外し順は簡略化しています。',
  parts: { ...fan, ...gearing, ...fuelPower, ...compressor, ...hotSection, ...turbine },
  wiring,
};

export default text;
