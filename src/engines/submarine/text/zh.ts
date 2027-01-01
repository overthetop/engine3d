import type { SubmarineText } from '../catalog';
import { frame } from './frame/zh';
import { cranks } from './cranks/zh';
import { cylinders } from './cylinders/zh';
import { injection } from './injection/zh';
import { air } from './air/zh';
import { control } from './control/zh';
import { fluids } from './fluids/zh';
import { generator } from './generator/zh';
import { wiring } from './wiring/zh';

const text: SubmarineText = {
  name: 'Fairbanks-Morse 38D8⅛',
  tagline: '潜艇用二冲程柴油机，每个气缸有两个活塞，共有两根曲轴，没有气缸盖。',
  specs: [
    ['排量', '170 升'],
    ['缸径 × 行程', '206 × 2 × 254 毫米'],
    ['气缸 / 活塞', '10 / 20'],
    ['功率', '1600 马力，720 转/分'],
    ['上曲轴', '落后12°'],
    ['点火顺序', '1-8-7-3-5-9-4-2-10-6'],
  ],
  subsystems: { all: '全部', rotating: '曲轴系统', topend: '气缸', fuel: '空气和燃油', block: '机架和系统' },
  noteTitle: '在潜艇里',
  primer: {
    title: '两个活塞怎样共用一个气缸',
    steps: [
      ['压缩：', '两个活塞相向运动，压缩活塞顶之间的空气。'],
      ['做功：', '燃油从两侧喷入并燃烧，把活塞推开。'],
      ['排气：', '下活塞先打开排气口，废气冲出。'],
      ['扫气：', '上活塞打开进气口，鼓风机的空气从上到下吹扫气缸。'],
    ],
    noteTitle: '为什么一根曲轴要超前',
    note: '下曲轴比上曲轴超前12°。因此排气口先打开，也先关闭，最后进入的新鲜空气就留在气缸里。',
    hint: '打开“透视”和“运行”，观看活塞怎样相遇。然后选择一个零件，了解它的作用和磨损方式。',
  },
  repairNote:
    '“维修”中的资料来自美国政府公开发布的文件：海军教材Engineman 3和Engineman 2（1957年）、Engineman 3 & 2、一份海军资料页、核管理机构的报告（NUREG/CR-4590），以及制造商撰写的海岸警卫队报告CG-D-11-78。最后这份针对12缸涡轮增压型，但它给出的大修间隔对两种型号都是9000至10,000小时。没有公开资料给出这台发动机的拧紧力矩、间隙和压力，所以这里不列出，请查阅制造商手册。发电机、操纵装置、管路和许多外形只是近似。拆卸顺序经过简化。导线颜色、端子号和保险丝是典型示例。',
  parts: { ...frame, ...cranks, ...cylinders, ...injection, ...air, ...control, ...fluids, ...generator },
  wiring,
};

export default text;
