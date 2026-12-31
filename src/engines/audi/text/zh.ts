import type { AudiText } from '../catalog';
import { bottomEnd } from './bottom-end/zh';
import { timing } from './timing/zh';
import { topEnd } from './top-end/zh';
import { fuelAir } from './fuel-air/zh';
import { ancillaries } from './ancillaries/zh';
import { wiring } from './wiring/zh';

const text: AudiText = {
  name: 'Audi 2.0 TFSI（EA888）',
  tagline: '2017 年美国版 A4 的涡轮增压四缸机，发动机代码 CYMC：两升排量，252 马力。',
  specs: [
    ['发动机代码', 'CYMC（EA888 第三代）'],
    ['排量', '1,984 cc'],
    ['缸径 × 行程', '82.5 × 92.8 mm'],
    ['压缩比', '9.6 : 1'],
    ['功率', '252 马力 / 5,000～6,000 转/分'],
    ['扭矩', '370 Nm / 1,600～4,500 转/分'],
    ['机油（含滤清器）', '5.2 升，VW 502 00 或 504 00'],
  ],
  subsystems: {
    all: '全部',
    rotating: '旋转件',
    topend: '缸盖',
    fuel: '燃油与空气',
    block: '缸体',
  },
  noteTitle: 'EA888 的特点',
  primer: {
    title: '涡轮增压汽油机怎样点火',
    steps: [
      ['进气。', '涡轮把空气压进气缸，喷油器把汽油直接喷入缸内。'],
      ['压缩。', '活塞把混合气压缩到 9.6:1。再高的话，增压时就会爆震。'],
      ['做功。', '火花点燃混合气。曲轴每转 180°，下一个气缸点火，顺序为 1-3-4-2。'],
      ['排气。', '高温废气在缸盖里就与其他气缸的废气汇合，然后驱动涡轮。'],
    ],
    noteTitle: '为什么需要两根平衡轴',
    note: '四缸机的所有活塞同时停在两端，每转让发动机抖动两次。两根带偏心配重的轴以两倍转速旋转，把这股力推回去。',
    hint: '拖动“拆解”滑块，再选择任意零件，了解它的作用和磨损方式。',
  },
  repairNote:
    '“维修”中的内容来自奥迪培训资料 920163 和 920243、2017 年的油液与保养表以及技术通报。拆卸顺序依照本模型；气缸盖部分依照大众对姊妹发动机的说明。发动机代码 CYMC 没有可免费查阅的官方扭矩和间隙资料，所以这里不列出。操作时只能以奥迪维修手册为准。',
  parts: { ...bottomEnd, ...timing, ...topEnd, ...fuelAir, ...ancillaries },
  wiring,
};

export default text;
