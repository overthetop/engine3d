import type { DieselText } from '../catalog';
import { bottomEnd } from './bottom-end/zh';
import { oilTiming } from './oil-timing/zh';
import { topEnd } from './top-end/zh';
import { fuelAir } from './fuel-air/zh';
import { exhaust } from './exhaust/zh';
import { ancillaries } from './ancillaries/zh';
import { wiring } from './wiring/zh';

const text: DieselText = {
  name: 'Volkswagen 2.0\u00a0TDI（EA288）',
  tagline: '2015年美国版Golf、Jetta、Passat和Audi A3的两升柴油机：150马力，废气净化装置与发动机一体。',
  specs: [
    ['发动机代号', 'CRUA、CVCA（EA288）'],
    ['排量', '1,968 cc'],
    ['缸径 × 行程', '81 × 95.5 mm'],
    ['压缩比', '16.2 : 1'],
    ['功率', '150 hp / 3,500–4,000 rpm'],
    ['扭矩', '320 Nm / 1,750–3,000 rpm'],
  ],
  subsystems: { all: '全部', rotating: '旋转件', topend: '缸盖', fuel: '燃油和空气', block: '缸体' },
  noteTitle: 'EA288的特别之处',
  primer: {
    title: '这台柴油机怎样着火',
    steps: [
      ['进气。', '涡轮把冷却后的空气压入气缸，此时还没有燃油。'],
      ['压缩。', '活塞把空气压缩到16:1，温度远超500 °C。'],
      ['做功。', '燃油喷入后自行着火。每隔180°轮到下一缸，顺序为1-3-4-2。'],
      ['排气。', '废气推动涡轮，紧接着就被净化，先经过上罐，再经过下罐。'],
    ],
    noteTitle: '什么是共轨',
    note: '一个泵让共用的油管始终充满最高2,000 bar的燃油。喷油器只需打开，随时都行，每个行程可开多次。主喷射前的少量喷射让发动机更安静。',
    hint: '拖动“拆解”滑块，再选择任意零件，了解它的作用和磨损方式。',
  },
  repairNote:
    '“维修”中的内容来自Volkswagen和Audi提交给美国道路安全机构NHTSA的文件：Audi培训教材920143、2015款Audi A3的维修规程23Y9，以及2015年款车型的技术通报和保养计划。力矩只适用于这些车型。模型的拆卸顺序经过简化。其他力矩和间隙没有免费的官方来源，因此没有列出。文件中没有的尺寸为估计值。维修时请使用Volkswagen维修手册。',
  parts: { ...bottomEnd, ...oilTiming, ...topEnd, ...fuelAir, ...exhaust, ...ancillaries },
  wiring,
};

export default text;
