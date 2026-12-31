import type { M47Text } from '../catalog';
import { bottomEnd } from './bottom-end/zh';
import { timing } from './timing/zh';
import { topEnd } from './top-end/zh';
import { fuelAir } from './fuel-air/zh';
import { ancillaries } from './ancillaries/zh';
import { wiring } from './wiring/zh';

const text: M47Text = {
  name: 'BMW M47 (204D4)',
  tagline: 'M47TU2D20，X3 2.0d 和 320d 的两升柴油机：凭涡轮增压和共轨输出 150 马力。',
  specs: [
    ['发动机代码', '204D4 (M47TU2D20)'],
    ['排量', '1,995 cc'],
    ['缸径 × 行程', '84 × 90 mm'],
    ['压缩比', '17 : 1'],
    ['功率', '150 马力 / 4,000 转/分'],
    ['扭矩', '330 Nm / 2,000 转/分'],
  ],
  subsystems: { all: '全部', rotating: '旋转件', topend: '缸盖', fuel: '燃油与空气', block: '缸体' },
  noteTitle: 'M47 的特点',
  primer: {
    title: '这台柴油机怎样着火',
    steps: [
      ['进气。', '涡轮只把空气压进气缸。两条独立的进气道让空气旋转起来。'],
      ['压缩。', '活塞把空气压缩到 17:1，温度远远超过 500 °C。'],
      ['做功。', '燃油喷入后自行着火。每转 180°，下一个气缸接着做功，顺序为 1-3-4-2。'],
      ['排气。', '废气驱动涡轮。其中一部分经过冷却器，再回到进气中。'],
    ],
    noteTitle: '什么是共轨',
    note: '一台油泵让各缸共用的油管始终充满最高 1,600 bar 的燃油。喷油器只需打开，随时都行，每个行程还能喷好几次。主喷射之前先喷一点点，发动机就更安静。',
    hint: '拖动“拆解”滑块，再选择任意零件，了解它的作用和磨损方式。',
  },
  repairNote:
    '“维修”中的内容来自 BMW 在 2001 年和 2004 年发布的该发动机新闻资料、BMW 关于曲轴箱通风的技术通报，以及 X3 2.0d 的 BMW 零件目录。拆卸顺序依照本模型。X3 的扭矩、间隙和油液用量没有可免费查阅的官方资料，所以这里不列出。操作时只能以 BMW 维修说明为准。',
  parts: { ...bottomEnd, ...timing, ...topEnd, ...fuelAir, ...ancillaries },
  wiring,
};

export default text;
