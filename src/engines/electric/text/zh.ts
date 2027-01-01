import type { ElectricText } from '../catalog';
import { housing } from './housing/zh';
import { stator } from './stator/zh';
import { rotor } from './rotor/zh';
import { gearbox } from './gearbox/zh';
import { inverter } from './inverter/zh';
import { electronics } from './electronics/zh';
import { wiring } from './wiring/zh';

const text: ElectricText = {
  name: 'Volkswagen APP 310',
  tagline: 'ID.3 和 ID.4 的后驱动单元：电机、逆变器和单速齿轮箱合为一体，重 90 kg。',
  specs: [
    ['峰值功率', '150 kW'],
    ['峰值扭矩', '310 Nm'],
    ['最高转速', '16,000 rpm'],
    ['减速比', '12.976 : 1'],
    ['电压', '150 至 475 V'],
    ['重量', '90 kg，含逆变器'],
  ],
  subsystems: { all: '全部', rotating: '转子与齿轮', topend: '定子与传感器', fuel: '逆变器', block: '壳体' },
  noteTitle: '与发动机相比',
  primer: {
    title: '电驱动如何转动',
    steps: [
      ['开关。', '逆变器把电池的直流电变成三路交流电。'],
      ['磁场。', '三路电流依次达到峰值，因此定子的磁场沿圆周移动。'],
      ['牵引。', '转子中的磁铁被磁场吸引，与它同步转动。'],
      ['齿轮。', '两对齿轮把转子转速降低约 13 倍，并把扭矩提高同样的倍数。'],
    ],
    noteTitle: '外形的依据',
    note: '大众的培训手册展示了大部分零件，并给出功率、速比、齿数和重量。亚琛工业大学（RWTH Aachen）的研究和 Munro 的拆解补充了电机的细节。磁极数、槽数和其他所有尺寸均为估计。每个零件都注明了可靠程度。',
    hint: '打开“透视”和“运行”即可看到磁场：红色的齿是北极，蓝色的齿是南极。',
  },
  repairNote:
    '生命危险：这个驱动单元的电压高达 475 V，断电后仍会保持一段时间。只有合格的高压技师才能断电并打开它。这里不显示拧紧力矩和间隙，因为没有免费的官方资料。顺序是本模型的顺序，不是大众的规定。请只按 erWin 的维修手册操作。',
  parts: { ...housing, ...stator, ...rotor, ...gearbox, ...inverter, ...electronics },
  wiring,
};

export default text;
