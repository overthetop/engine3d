import type { VTwinText } from '../catalog';
import { bottomEnd } from './bottom-end/zh';
import { topEnd } from './top-end/zh';
import { valveDrive } from './valve-drive/zh';
import { oil } from './oil/zh';
import { fuelFire } from './fuel-fire/zh';
import { drive } from './drive/zh';
import { wiring } from './wiring/zh';

const text: VTwinText = {
  name: 'S&S V124 V型双缸机',
  tagline: '124立方英寸的风冷摩托车发动机，采用推杆、单凸轮轴和燃油喷射。',
  specs: [
    ['型号', 'S&S V-Series，适用1984–1999年车架'],
    ['排量', '124立方英寸（2,026毫升）'],
    ['缸径 × 行程', '104.8 × 117.5 毫米'],
    ['压缩比', '10.8 : 1'],
    ['气门', '4，推杆式，液压挺柱'],
    ['点火间隔', '315° / 405°'],
    ['最高转速', '6,200 rpm'],
  ],
  subsystems: { all: '全部', rotating: '旋转部件', topend: '缸盖部分', fuel: '燃油与点火', block: '箱体与机油' },
  noteTitle: '这台V型双缸机的特别之处',
  cylinderNames: ['前缸', '后缸'],
  primer: {
    title: '这台V型双缸机如何点火',
    steps: [
      ['进气：', '活塞吸入空气，喷油器在气门前加入燃油。'],
      ['压缩：', '混合气被压缩到10.8:1。好的燃油能防止它过早着火。'],
      ['做功：', '活塞到达顶部之前，火花点燃混合气。'],
      ['排气：', '活塞把燃烧后的气体推入排气管。'],
    ],
    noteTitle: '为什么声音不均匀',
    note: '两根连杆共用一个曲柄销，两个气缸夹角45°。所以一次做功在曲轴转过315°之后到来，下一次则在405°之后，形成独特的节奏。',
    hint: '拖动“拆解”滑块，再选择任意零件，了解它的作用和磨损方式。',
  },
  repairNote:
    '“维修”中的内容来自S&S Cycle：V-Series用户手册510-0365，以及飞轮、曲轴箱、机油泵、气缸、推杆、摇臂箱盖和燃油喷射的说明书。它们只适用于缸径4 1/8英寸、全部使用S&S零件的这台发动机。变速箱、离合器、初级传动、起动机和排气系统属于摩托车，只是示例，没有维修数值。拆卸顺序经过简化。维修时请始终使用S&S的最新资料。',
  parts: { ...bottomEnd, ...topEnd, ...valveDrive, ...oil, ...fuelFire, ...drive },
  wiring,
};

export default text;
