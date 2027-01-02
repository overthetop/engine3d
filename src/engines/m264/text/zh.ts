import type { M264Text } from '../catalog';
import { bottomEnd } from './bottom-end/zh';
import { oilTiming } from './oil-timing/zh';
import { topEnd } from './top-end/zh';
import { fuelAir } from './fuel-air/zh';
import { exhaust } from './exhaust/zh';
import { ancillaries } from './ancillaries/zh';
import { wiring } from './wiring/zh';

const text: M264Text = {
  name: '奔驰 M264',
  tagline: '2020 款 GLE 350 的四缸涡轮增压发动机，型号 264.920：两升排量输出 255 hp，气门升程有高低两档。',
  specs: [
    ['发动机代码', 'M264 E20（264.920）'],
    ['排量', '1,991 cc'],
    ['缸径 × 行程', '83.0 × 92.0 mm'],
    ['压缩比', '10.5 : 1'],
    ['功率', '255 hp / 5,800～6,100 转/分'],
    ['扭矩', '370 Nm / 1,800～4,000 转/分'],
    ['最高转速', '6,500 转/分'],
  ],
  subsystems: { all: '全部', rotating: '旋转件', topend: '缸盖', fuel: '燃油与空气', block: '缸体' },
  noteTitle: 'M264 的特点',
  primer: {
    title: '涡轮增压汽油机怎样点火',
    steps: [
      ['进气。', '涡轮把空气压进气缸。负荷小时，进气门只打开一点。'],
      ['压缩。', '活塞把混合气压缩到 10.5:1。喷油器从中央垂直向下喷油。'],
      ['做功。', '火花点燃混合气。曲轴每转 180°，下一个气缸点火，顺序为 1-3-4-2。'],
      ['排气。', '高温废气推动涡轮。气缸分成两对，各走各的通道。'],
    ],
    noteTitle: '为什么凸轮可以滑动',
    note: '小负荷时，发动机要从几乎关闭的节气门吸气，白白耗费力气。低凸轮让进气门开得小一些，节气门就能开得大一些。需要全部动力时，销子在一圈之内把两个凸轮套筒推到高凸轮上。',
    hint: '拖动“拆解”滑块，再选择任意零件，了解它的作用和磨损方式。',
  },
  repairNote:
    '“维修”中的内容来自梅赛德斯-奔驰的维修杂志 StarTuned、技术通报，以及提交给美国道路安全机构 NHTSA 的一次召回。零件号和许多形状来自奔驰零件目录的图纸和真实发动机的照片。注明 M274 的内容来自这款直接前代发动机的手册，用于 M264 时必须核对。拆卸顺序依照本模型。扭矩、机油量和间隙只有在官方资料给出时才列出。操作时只能以 XENTRY 中的维修说明为准。',
  parts: { ...bottomEnd, ...oilTiming, ...topEnd, ...fuelAir, ...exhaust, ...ancillaries },
  wiring,
};

export default text;
