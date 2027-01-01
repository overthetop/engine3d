import type { BmwText } from '../catalog';
import { ancillaries } from './ancillaries/zh';
import { bottomEnd } from './bottom-end/zh';
import { fuelAir } from './fuel-air/zh';
import { timing } from './timing/zh';
import { topEnd } from './top-end/zh';
import { wiring } from './wiring/zh';

const text: BmwText = {
  name: 'BMW S54 直列六缸',
  tagline: 'E46 M3 的汽油机：六个节气门，8,000 转/分，没有涡轮。',
  specs: [
    ['发动机代号', 'S54B32'],
    ['排量', '3,246 cc'],
    ['缸径 × 行程', '87 × 91 mm'],
    ['压缩比', '11.5 : 1'],
    ['功率', '343 马力 / 7,900 转/分'],
    ['最高转速', '8,000 转/分'],
    ['点火顺序', '1-5-3-6-2-4'],
  ],
  subsystems: { all: '全部', rotating: '旋转件', topend: '缸盖', fuel: '燃油与空气', block: '缸体' },
  noteTitle: 'S54 的特点',
  primer: {
    title: '高转速六缸机怎样点火',
    steps: [
      ['进气。', '活塞通过自己的节气门吸入空气，喷油器加入燃油。'],
      ['压缩。', '混合气被压缩到 11.5:1，接近汽油的极限。'],
      ['做功。', '火花点燃混合气。曲轴每转 120°，就有下一个气缸点火。'],
      ['排气。', '废气从各自的管道排出，与相邻气缸配合有序。'],
    ],
    noteTitle: '为什么运转这么平顺',
    note: '1 和 6、2 和 5、3 和 4 缸的活塞成对运动，力完全抵消，所以直列六缸即使在 8,000 转/分也不需要平衡轴。',
    hint: '拖动“拆解”滑块，再选择任意零件，了解它的作用和磨损方式。',
  },
  repairNote:
    '“维修”中的内容来自 BMW 北美公司的 S54B32 培训手册、BMW 技术通报 SI B11 02 03 和 SI B11 04 04，以及 E46 M3 的 BMW 零件目录。拆卸顺序依照本模型。没有这类来源的数值不予列出。操作时只能以您那辆车的 BMW 维修说明为准。',
  parts: { ...bottomEnd, ...timing, ...topEnd, ...fuelAir, ...ancillaries },
  wiring,
};

export default text;
