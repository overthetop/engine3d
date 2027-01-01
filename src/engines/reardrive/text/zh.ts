import type { RearDriveText } from '../catalog';
import { gearhousing } from './gearhousing/zh';
import { motorhousing } from './motorhousing/zh';
import { motor } from './motor/zh';
import { gears } from './gears/zh';
import { inverter } from './inverter/zh';
import { electronics } from './electronics/zh';
import { wiring } from './wiring/zh';

const text: RearDriveText = {
  name: '特斯拉后驱动总成',
  tagline: 'Model 3 和 Model Y 的 3DU 驱动总成：油冷电机、齿轮和逆变器排成一列。',
  specs: [
    ['额定功率', '195 kW'],
    ['峰值扭矩', '400 Nm'],
    ['最高转速', '18,000 rpm'],
    ['极数 / 槽数', '6 / 54'],
    ['减速比', '9.04 : 1'],
    ['电压', '约 350 V'],
  ],
  subsystems: { all: '全部', rotating: '转子与齿轮', topend: '定子', fuel: '电子部件', block: '壳体与油路' },
  noteTitle: '在这套电驱动中',
  primer: {
    title: '从电池到车轮',
    steps: [
      ['开关', '24 个碳化硅模块把电池的直流电变成三路交流电。'],
      ['磁场', '电流流过定子的 54 个槽，产生旋转的磁场。'],
      ['牵引', '磁场拉着转子的磁铁转动，也拉动磁铁之间的铁芯。'],
      ['齿轮', '两对齿轮把转子的转速降到九分之一，扭矩则按同样的倍数增大。'],
    ],
    noteTitle: '形状从何而来',
    note: '特斯拉的免费维修手册展示了外部零件及其密封件和螺栓。提交给美国环保署 EPA 的文件给出了功率、6 极和 9.04 的减速比。公开的拆解报告给出了槽数、齿数和模块数。扭矩、最高转速和其他所有尺寸都是估计值。每个零件都注明了可靠程度。',
    hint: '打开“透视”和“运行”，就能看到红蓝两色的磁场、金色的油，以及三根铜排里的电流。',
  },
  repairNote:
    '生命危险：这套驱动总成带有约 350 V 的电压，断电后电容器仍然带电。只有合格的高压技师才能断电并打开它。这里不显示拧紧力矩和油量。请在 service.tesla.com 免费提供的特斯拉维修手册中，按每个零件注明的页面标题查找。顺序是本模型的顺序。我们没有找到特斯拉关于打开电机或齿轮箱的说明：特斯拉会更换整套总成。',
  parts: { ...gearhousing, ...motorhousing, ...motor, ...gears, ...inverter, ...electronics },
  wiring,
};

export default text;
