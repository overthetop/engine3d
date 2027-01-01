import type { JetText } from '../catalog';
import { fan } from './fan/zh';
import { gearing } from './gearing/zh';
import { fuelPower } from './fuel-power/zh';
import { compressor } from './compressor/zh';
import { hotSection } from './hot-section/zh';
import { turbine } from './turbine/zh';
import { wiring } from './wiring/zh';

const text: JetText = {
  name: 'CFM56-7B 涡扇发动机',
  tagline: '波音 737 NG 的发动机：两根轴一根套着一根，风扇宽 1.55 米。',
  specs: [
    ['型号', 'CFM56-7B20 至 -7B27'],
    ['起飞推力', '91.6–121.4 kN'],
    ['风扇直径', '1,550 毫米'],
    ['最高转速，风扇 / 核心机', '5,382 / 15,183 转/分'],
    ['起飞排气温度限制', '950 °C'],
    ['长 × 宽 × 高', '2,508 × 2,118 × 1,829 毫米'],
    ['干重', '2,386 kg'],
  ],
  subsystems: { all: '全部', rotating: '转子', topend: '气流通道', fuel: '热端', block: '机匣与系统' },
  noteTitle: '涡扇的特点',
  primer: {
    title: '涡扇发动机如何产生推力',
    steps: [
      ['风扇：', '把大量空气推向后方，其中约六分之五从核心机外侧流过。'],
      ['压气机：', '增压级和压气机把其余空气压到约 30 倍的压力，并使其大幅升温。'],
      ['燃烧室：', '燃油在这里不停地燃烧，温度高于周围金属的熔点。'],
      ['涡轮：', '燃气推动五个叶轮，带动压气机和风扇，然后从喷管喷出。'],
    ],
    noteTitle: '一切同时进行',
    note: '活塞发动机在同一个气缸里依次完成四个冲程。这里每一步都有自己的位置，而且从不停歇，所以小小的发动机也能平稳地烧掉大量燃油。显示的温度是起飞时的典型值。',
    hint: '打开“透视”和“运行”，跟着空气走：蓝色是冷空气，黄色是压缩空气，橙色是高温燃气。',
  },
  repairNote:
    '按法律规定，航空发动机只能由获批准的人员按制造商现行手册维修：这台发动机在车间用 CFM TP.SM.10，在翼上用 Boeing D633A101-CFM。手册不公开，所以本页不引用其中的数值。“维修”中的内容来自 EASA 型号合格证 E.004、FAA 适航指令（AD）和 NTSB 报告 AAR-19/03，截至 2026 年底。新的规定可能取代它们。主要尺寸、级数和齿轮比为公开数据。内部形状、除 24 片风扇叶片以外的叶片数量，以及许多附件的位置均为估计。拆卸顺序有所简化。',
  parts: { ...fan, ...gearing, ...fuelPower, ...compressor, ...hotSection, ...turbine },
  wiring,
};

export default text;
