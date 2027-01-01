import type { ShipText } from '../catalog';
import { structure } from './structure/zh';
import { crankline } from './crankline/zh';
import { running } from './running/zh';
import { cylinder } from './cylinder/zh';
import { valveGear } from './valve-gear/zh';
import { injection } from './injection/zh';
import { starting } from './starting/zh';
import { air } from './air/zh';
import { wiring } from './wiring/zh';

const text: ShipText = {
  name: 'MAN B&W 6S50MC-C8',
  tagline: '高度超过 9 米的船舶主机，不用齿轮箱，以每分钟最多 127 转直接带动螺旋桨。',
  specs: [
    ['排量', '2,356 升'],
    ['缸径 × 行程', '500 × 2,000 毫米'],
    ['功率', '9,960 千瓦，127 转/分'],
    ['燃油消耗率', '175 克/千瓦时'],
    ['重量', '约 211 吨'],
    ['发火顺序', '1-5-3-4-2-6'],
  ],
  subsystems: { all: '全部', rotating: '运动部件', topend: '气缸', fuel: '燃油与空气', block: '机架' },
  noteTitle: '船用机特点',
  primer: {
    title: '两个冲程如何完成四个冲程的工作',
    steps: [
      ['压缩：', '上行的活塞先遮住扫气口，随后排气阀关闭。封在里面的空气变得很热。'],
      ['做功：', '燃油在接近顶部时喷入，自行着火，把活塞向下推动 2 米。'],
      ['排气：', '气缸盖上的阀先打开，燃气冲向涡轮增压器。'],
      ['扫气：', '活塞让出扫气口。新鲜空气把剩余废气从顶部推出去。'],
    ],
    noteTitle: '每转一圈做功一次',
    note: '本页的四冲程柴油机每个气缸两圈才发火一次。这台发动机每圈发火一次，但没有留给呼吸的冲程，所以需要鼓风设备来换气。',
    hint: '打开“透视”和“运行”，观察空气从扫气口上升，再选择任意零件，了解它的作用。',
  },
  repairNote:
    '“维修”中的内容来自厂家（现名 Everllence）的公开资料：2010 年的项目指南 S50MC-C8、MC-C 系列发动机说明书和服务信函（SL）。没有列出拧紧力矩、液压压力和间隙，因为找不到针对这台发动机的免费官方来源。请以带有您发动机编号的说明书为准，并先查找更新的服务信函。外形依据厂家的外形图和剖面图。链条张紧器、伸缩油管、泵站、操纵台和盘车机有一部分是估计。拆卸顺序有所简化。导线颜色、针脚和熔断器是典型示例，并非厂家数据。',
  parts: { ...structure, ...crankline, ...running, ...cylinder, ...valveGear, ...injection, ...starting, ...air },
  wiring,
};

export default text;
