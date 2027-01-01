import type { VTwinText } from '../catalog';
import { bottomEnd } from './bottom-end/ja';
import { topEnd } from './top-end/ja';
import { valveDrive } from './valve-drive/ja';
import { oil } from './oil/ja';
import { fuelFire } from './fuel-fire/ja';
import { drive } from './drive/ja';
import { wiring } from './wiring/ja';

const text: VTwinText = {
  name: 'S&S V124 Vツイン',
  tagline: 'プッシュロッド、1本のカムシャフト、燃料噴射を備えた、124立方インチの空冷バイク用エンジン。',
  specs: [
    ['型式', 'S&S V-Series、1984〜1999年の車体用'],
    ['排気量', '124立方インチ（2,026 cc）'],
    ['ボア × ストローク', '104.8 × 117.5 mm'],
    ['圧縮比', '10.8 : 1'],
    ['バルブ', '4、OHV、油圧タペット'],
    ['点火間隔', '315° / 405°'],
    ['最高回転数', '6,200 rpm'],
  ],
  subsystems: { all: 'すべて', rotating: '回転系', topend: 'ヘッド周り', fuel: '燃料と点火', block: 'ケースとオイル' },
  noteTitle: 'このVツインの特徴',
  cylinderNames: ['前', '後'],
  primer: {
    title: 'このVツインが着火するしくみ',
    steps: [
      ['吸気：', 'ピストンが空気を吸い込み、インジェクターがバルブの手前で燃料を加えます。'],
      ['圧縮：', '混合気を10.8:1に圧縮します。良い燃料が早すぎる着火を防ぎます。'],
      ['膨張：', 'ピストンが上に着く直前に、火花が混合気に着火します。'],
      ['排気：', 'ピストンが燃えたガスを排気管へ押し出します。'],
    ],
    noteTitle: '不規則な音がする理由',
    note: '2本のコンロッドが1つのクランクピンを共有し、シリンダーは45°開いています。そのため膨張行程は、クランク角315°の後、次は405°の後に来ます。これが独特の鼓動を生みます。',
    hint: '「分解」スライダーを動かし、部品を選ぶと、その働きと摩耗のしかたがわかります。',
  },
  repairNote:
    '「修理」の内容は、S&S CycleのV-Series取扱説明書510-0365と、フライホイール、クランクケース、オイルポンプ、シリンダー、プッシュロッド、ロッカーカバー、燃料噴射の各説明書に基づきます。ボア4 1/8インチでS&Sの部品だけを使ったこのエンジンにのみ当てはまります。変速機、クラッチ、プライマリードライブ、スターター、排気系はバイク側の部品です。一例であり、修理の数値はありません。取り外し順は簡略化しています。作業には必ずS&Sの最新の資料を使ってください。',
  parts: { ...bottomEnd, ...topEnd, ...valveDrive, ...oil, ...fuelFire, ...drive },
  wiring,
};

export default text;
