import type { TankText } from '../catalog';
import { bottomEnd } from './bottom-end/ja';
import { topEnd } from './top-end/ja';
import { camDrive } from './cam-drive/ja';
import { cooling } from './cooling/ja';
import { oil } from './oil/ja';
import { fuel } from './fuel/ja';
import { airElectric } from './air-electric/ja';
import { wiring } from './wiring/ja';

const text: TankText = {
  name: 'AVDS-1790 戦車用V12',
  tagline: '独立した12本のシリンダーとターボ2基を備えた、29リットルの空冷ディーゼル。M60戦車のために作られました。',
  specs: [
    ['型式', 'AVDS-1790-2CA、750 hp'],
    ['排気量', '1,790立方インチ（29.3 L）'],
    ['ボア × ストローク', '146.05 × 146.05 mm'],
    ['圧縮比', '16 : 1'],
    ['出力', '750 hp（560 kW）／2,400 rpm'],
    ['トルク', '約1,800 lb-ft（2,440 Nm）'],
    ['着火間隔', '30° / 90°'],
    ['乾燥重量', '4,998ポンド（2,267 kg）'],
  ],
  subsystems: { all: 'すべて', rotating: '回転系', topend: 'ヘッド周り', fuel: '燃料・吸気', block: 'ケース・油' },
  noteTitle: 'この戦車用エンジンの特徴',
  cylinderNames: ['1R', '2R', '3R', '4R', '5R', '6R', '1L', '2L', '3L', '4L', '5L', '6L'],
  primer: {
    title: '独立した12気筒が仕事を分け合うしくみ',
    steps: [
      ['吸気：', 'ターボが空気をシリンダーへ押し込みます。途中に冷却器はありません。'],
      ['圧縮：', 'ピストンが空気を16分の1に縮めます。燃料に火がつくほど熱くなります。'],
      ['膨張：', '燃料が噴射されて燃えます。平均して12気筒のうち3気筒がこの行程にあります。'],
      ['排気：', '燃えたガスはVの谷へ出て、その列のタービンを回します。'],
    ],
    noteTitle: '空気とオイルだけで冷やす',
    note: 'このエンジンに水はありません。2つのファンがフィンの間に風を通し、オイルがピストンと軸受の熱を両側のクーラーへ運びます。左右の列は90°開いているので、着火間隔は30°と90°の交互になります。',
    hint: '「分解」スライダーを動かし、部品を選ぶと、その働きと摩耗のしかたがわかります。',
  },
  repairNote:
    '「修理」の内容は、AVDS-1790-2CAに関する米陸軍の整備書TM 9-2815-220-24（2005年12月）と部品表TM 9-2815-220-24Pに基づきます。どちらも一般公開されています。「WP」は値が載っている作業書の番号です。締め付けトルクは、そこに書かれたとおり、潤滑したねじでの値です。形は簡略化してあり、整備書に寸法がない所は推定です。発煙装置は省き、取り外し順は短くしてあります。作業には必ず最新の整備書を使ってください。',
  parts: { ...bottomEnd, ...topEnd, ...camDrive, ...cooling, ...oil, ...fuel, ...airElectric },
  wiring,
};

export default text;
