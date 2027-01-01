import type { SubmarineText } from '../catalog';
import { frame } from './frame/ja';
import { cranks } from './cranks/ja';
import { cylinders } from './cylinders/ja';
import { injection } from './injection/ja';
import { air } from './air/ja';
import { control } from './control/ja';
import { fluids } from './fluids/ja';
import { generator } from './generator/ja';
import { wiring } from './wiring/ja';

const text: SubmarineText = {
  name: 'Fairbanks-Morse 38D8⅛',
  tagline:
    '1本のシリンダーに2個のピストン。2本のクランクシャフトを持ち、シリンダーヘッドのない2ストロークの潜水艦用ディーゼルです。',
  specs: [
    ['排気量', '170 L'],
    ['内径×行程', '206 × 2 × 254 mm'],
    ['シリンダー／ピストン', '10 / 20'],
    ['出力', '1,600 馬力 / 720 rpm'],
    ['上側クランクシャフト', '12°遅れ'],
    ['着火順序', '1-8-7-3-5-9-4-2-10-6'],
  ],
  subsystems: { all: 'すべて', rotating: '軸系', topend: 'シリンダー', fuel: '空気と燃料', block: 'フレームと補機' },
  noteTitle: '潜水艦の中では',
  primer: {
    title: '2個のピストンが1本のシリンダーを共有するしくみ',
    steps: [
      ['圧縮：', '2個のピストンが近づき、頂部の間の空気を圧縮します。'],
      ['爆発：', '両側から燃料が噴射されて燃え、ピストンを押し離します。'],
      ['排気：', '下側ピストンが先にポートを開き、燃えたガスが吹き出します。'],
      ['掃気：', '上側ピストンが空気ポートを開き、ブロワーの空気がシリンダーを上から下へ洗います。'],
    ],
    noteTitle: '片方のクランクが先行する理由',
    note: '下側クランクシャフトは上側より12°進んで回ります。そのため排気ポートが先に開いて先に閉じ、最後に入った新気がシリンダーに残ります。',
    hint: '「透視」と「運転」をオンにすると、ピストンが出会う様子が見えます。次に部品を選ぶと、役割と摩耗のしかたが分かります。',
  },
  repairNote:
    '「修理」の事実は、米国政府が公開した資料によります。海軍の教科書Engineman 3とEngineman 2（1957年）、Engineman 3 & 2、海軍の情報シート、原子力規制当局の報告書（NUREG/CR-4590）、そして沿岸警備隊の報告書CG-D-11-78です。最後の報告書はメーカーが書いたもので、対象は12気筒のターボ過給型ですが、総分解の間隔は両方の型について9,000～10,000時間としています。このエンジンの締付けトルク、すきま、圧力を示す公開資料はないため、載せていません。メーカーの説明書で確認してください。発電機、操作部、配管と多くの外形は概略です。分解の順序は短くまとめています。線の色、端子番号、ヒューズは代表的な例です。',
  parts: { ...frame, ...cranks, ...cylinders, ...injection, ...air, ...control, ...fluids, ...generator },
  wiring,
};

export default text;
