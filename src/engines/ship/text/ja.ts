import type { ShipText } from '../catalog';
import { structure } from './structure/ja';
import { crankline } from './crankline/ja';
import { running } from './running/ja';
import { cylinder } from './cylinder/ja';
import { valveGear } from './valve-gear/ja';
import { injection } from './injection/ja';
import { starting } from './starting/ja';
import { air } from './air/ja';
import { wiring } from './wiring/ja';

const text: ShipText = {
  name: 'MAN B&W 6S50MC-C8',
  tagline: '高さ9 mを超える船の主機関。減速機なしで、プロペラを毎分最大127回転で直接回します。',
  specs: [
    ['排気量', '2,356 L'],
    ['ボア × ストローク', '500 × 2,000 mm'],
    ['出力', '9,960 kW / 127 rpm'],
    ['燃料消費率', '175 g/kWh'],
    ['質量', '約211 t'],
    ['着火順序', '1-5-3-4-2-6'],
  ],
  subsystems: { all: 'すべて', rotating: '運動部', topend: 'シリンダー', fuel: '燃料と空気', block: '構造' },
  noteTitle: '船舶用エンジンの特徴',
  primer: {
    title: '2つの行程で4つ分の仕事をするしくみ',
    steps: [
      ['圧縮：', '上がるピストンが掃気ポートをふさぎ、続いて排気弁が閉じます。閉じ込められた空気が熱くなります。'],
      ['膨張：', '上死点の近くで燃料が噴射され、自然に着火して、ピストンを2 m押し下げます。'],
      ['排気：', 'まずカバーの弁が開き、ガスが過給機へ勢いよく流れ出ます。'],
      ['掃気：', 'ピストンがポートを開きます。新しい空気が、残った燃焼ガスを上から押し出します。'],
    ],
    noteTitle: '1回転ごとに膨張行程',
    note: 'このページの4ストロークディーゼルは、各シリンダーが2回転に1回着火します。このエンジンは1回転ごとに着火しますが、呼吸のための行程がないので、ガスの入れ替えに送風機が必要です。',
    hint: '「透視」と「運転」をオンにすると、ポートから空気が昇るようすが見えます。続いて部品を選ぶと、その働きがわかります。',
  },
  repairNote:
    '「修理」の内容は、メーカー（現Everllence）の公開資料に基づきます。2010年のプロジェクトガイドS50MC-C8、MC-C機関の解説書、サービスレター（SL）です。締付トルク、油圧、すき間は、このエンジンについて無料の公式資料にないため載せていません。お使いのエンジン番号の取扱説明書で確認し、先に新しいサービスレターを探してください。外形はメーカーの外形図と断面図に従っています。チェーン張り装置、伸縮給油管、ポンプユニット、操縦台、ターニング装置は一部が推定です。取り外し順は省略があります。電線の色、ピン、ヒューズは一般的な例で、メーカーのものではありません。',
  parts: { ...structure, ...crankline, ...running, ...cylinder, ...valveGear, ...injection, ...starting, ...air },
  wiring,
};

export default text;
