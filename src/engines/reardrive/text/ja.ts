import type { RearDriveText } from '../catalog';
import { gearhousing } from './gearhousing/ja';
import { motorhousing } from './motorhousing/ja';
import { motor } from './motor/ja';
import { gears } from './gears/ja';
import { inverter } from './inverter/ja';
import { electronics } from './electronics/ja';
import { wiring } from './wiring/ja';

const text: RearDriveText = {
  name: 'テスラ リヤドライブユニット',
  tagline: 'Model 3とModel Yの駆動ユニット3DU。油冷モーター、ギヤ、インバーターが一列に並びます。',
  specs: [
    ['定格出力', '195 kW'],
    ['最大トルク', '400 Nm'],
    ['最高回転数', '18,000 rpm'],
    ['極数／スロット数', '6 / 54'],
    ['減速比', '9.04 : 1'],
    ['電圧', '約350 V'],
  ],
  subsystems: {
    all: 'すべて',
    rotating: 'ローターとギヤ',
    topend: 'ステーター',
    fuel: '電子部品',
    block: 'ケースとオイル',
  },
  noteTitle: 'このドライブユニットでは',
  primer: {
    title: '電池からタイヤまで',
    steps: [
      ['スイッチング', '24個の炭化ケイ素モジュールが、電池の直流を3つの交流に変えます。'],
      ['磁界', '電流がステーターの54本のスロットを流れ、回転する磁界を作ります。'],
      ['引く力', '磁界がローターの磁石を引っ張り、その間の鉄も引き寄せます。'],
      ['ギヤ', '2組のギヤがローターの回転を9分の1に落とし、トルクを同じ倍率だけ高めます。'],
    ],
    noteTitle: '形のよりどころ',
    note: 'Teslaの無料の整備書が、外側の部品とそのシールやボルトを示しています。米国の環境保護庁EPAへの書類から、出力、6極、減速比9.04を取りました。溝、歯、モジュールの数は公表された分解調査によります。トルク、最高回転数、その他の寸法はすべて推定です。どの程度確かかは、部品ごとに書いてあります。',
    hint: '「透視」と「運転」を押すと、赤と青の磁界、金色のオイル、3本のバーを流れる電流が見えます。',
  },
  repairNote:
    '命の危険：この駆動ユニットには約350 Vがかかり、切った後もコンデンサーに電気が残ります。電源を切って開けられるのは、資格のある高電圧技術者だけです。締付トルクとオイル量はここに載せていません。service.tesla.comで無料公開されているTeslaの整備書で、各部品に示したページ名を探してください。手順はこのモデルの順番です。モーターやギヤを開けるためのTeslaの説明書は見つかりませんでした。Teslaはユニットごと交換します。',
  parts: { ...gearhousing, ...motorhousing, ...motor, ...gears, ...inverter, ...electronics },
  wiring,
};

export default text;
