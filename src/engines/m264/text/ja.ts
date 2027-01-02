import type { M264Text } from '../catalog';
import { bottomEnd } from './bottom-end/ja';
import { oilTiming } from './oil-timing/ja';
import { topEnd } from './top-end/ja';
import { fuelAir } from './fuel-air/ja';
import { exhaust } from './exhaust/ja';
import { ancillaries } from './ancillaries/ja';
import { wiring } from './wiring/ja';

const text: M264Text = {
  name: 'メルセデス・ベンツ M264',
  tagline:
    '2020年型GLE 350の4気筒ターボエンジン、型式264.920。2リットルから255 hpを出し、バルブリフトを2段階に切り替えます。',
  specs: [
    ['エンジンコード', 'M264 E20（264.920）'],
    ['排気量', '1,991 cc'],
    ['ボア × ストローク', '83.0 × 92.0 mm'],
    ['圧縮比', '10.5 : 1'],
    ['最高出力', '255 hp / 5,800～6,100 rpm'],
    ['最大トルク', '370 Nm / 1,800～4,000 rpm'],
    ['最高回転数', '6,500 rpm'],
  ],
  subsystems: { all: 'すべて', rotating: '回転部', topend: 'ヘッド', fuel: '燃料・空気', block: 'ブロック' },
  noteTitle: 'M264ならでは',
  primer: {
    title: 'ターボ付きガソリンエンジンの燃焼',
    steps: [
      ['吸気。', 'ターボが空気をシリンダーへ押し込みます。負荷が低いと吸気バルブは少しだけ開きます。'],
      ['圧縮。', 'ピストンが混合気を10.5:1に圧縮します。インジェクターが中央から真下へ燃料を噴きます。'],
      ['膨張。', '火花が点火します。クランクが180°回るたびに、1-3-4-2の順で次のシリンダーが燃えます。'],
      ['排気。', '熱いガスがタービンを回します。2気筒ずつ、別々の通路で届きます。'],
    ],
    noteTitle: 'カム山がスライドする理由',
    note: '負荷が低いとき、エンジンは閉じたスロットルから空気を吸うために力を無駄にします。低いカム山なら吸気バルブの開きが小さくなり、そのぶんスロットルを開けておけます。全開時はピンが2本のスリーブを1回転のうちに高いカム山へずらします。',
    hint: '「分解」スライダーを動かし、部品を選ぶと、その働きと摩耗のしかたがわかります。',
  },
  repairNote:
    '「修理」の内容は、メルセデス・ベンツの整備情報誌StarTuned、サービス情報、米国の道路交通安全局NHTSAに届け出られたリコールにもとづきます。部品番号と多くの形は、メルセデスの部品カタログの図と実物のエンジンの写真によるものです。M274と書いた項目は直接の前身エンジンの資料によるもので、M264では確認が必要です。取り外しの順序はこのモデルに従います。締付トルク、オイル量、すき間は、公式資料にあるものだけを載せています。作業は必ずXENTRYの修理手順に従ってください。',
  parts: { ...bottomEnd, ...oilTiming, ...topEnd, ...fuelAir, ...exhaust, ...ancillaries },
  wiring,
};

export default text;
