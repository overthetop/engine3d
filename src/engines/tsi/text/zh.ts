import type { TsiText } from '../catalog';
import { bottomEnd } from './bottom-end/zh';
import { ancillaries } from './ancillaries/zh';
import { topEnd } from './top-end/zh';
import { wiring } from './wiring/zh';

const text: TsiText = {
  name: 'Volkswagen 1.5 TSI evo2 Hybrid',
  tagline: '高尔夫和 T-Roc 全混动车型的汽油机：1.5 升，涡轮增压，加上电驱动共 170 马力。',
  specs: [
    ['排量', '1,498 cc'],
    ['缸径 × 行程', '74.5 × 85.9 mm'],
    ['压缩比', '12.5 : 1'],
    ['发动机', '110 kW（150 马力），4,300 rpm'],
    ['扭矩', '250 Nm，1,750 rpm 起'],
    ['整套动力', '125 kW（170 马力），310 Nm'],
  ],
  subsystems: { all: '全部', rotating: '旋转件', topend: '缸盖与正时', fuel: '燃油与进气', block: '缸体与冷却' },
  noteTitle: 'evo2 的特别之处',
  repairNote:
    '这里不显示拧紧力矩、间隙和加注量，因为这款发动机没有免费的官方资料。顺序是本模型的顺序，不是大众的规定。请只按 erWin 的维修手册操作。',
  primer: {
    title: '米勒循环如何省油',
    steps: [
      ['进气。', '进气门提前关闭，最早在活塞到达下止点前 70°。之后空气膨胀并冷却。'],
      ['压缩。', '较凉的混合气以 12.5:1 压缩而不爆震。对涡轮发动机来说，这个数值很高。'],
      ['做功。', '燃气膨胀的程度大于压缩的程度，更多热量变成功。点火顺序是 1-3-4-2。'],
      ['排气。', '废气经过集成在缸盖里的歧管排出，推动带可调叶片的涡轮。'],
    ],
    noteTitle: '外形的依据',
    note: '大部分零件可在大众的新闻资料和这款发动机美国版的培训手册中看到。缸径、行程和气门角度是准确的，其他尺寸为估计。每个零件都注明了可靠程度。',
    hint: '选择一个零件，看看它的作用，以及要先拆下哪些零件才能够到它。',
  },
  parts: { ...bottomEnd, ...topEnd, ...ancillaries },
  wiring,
};

export default text;
