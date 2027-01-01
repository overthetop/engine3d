import type { TankText } from '../catalog';
import { bottomEnd } from './bottom-end/zh';
import { topEnd } from './top-end/zh';
import { camDrive } from './cam-drive/zh';
import { cooling } from './cooling/zh';
import { oil } from './oil/zh';
import { fuel } from './fuel/zh';
import { airElectric } from './air-electric/zh';
import { wiring } from './wiring/zh';

const text: TankText = {
  name: 'AVDS-1790 坦克V12',
  tagline: '29升的风冷柴油机，有十二个独立气缸和两台涡轮增压器，为M60坦克而造。',
  specs: [
    ['型号', 'AVDS-1790-2CA，750 hp'],
    ['排量', '1,790立方英寸（29.3 升）'],
    ['缸径 × 行程', '146.05 × 146.05 毫米'],
    ['压缩比', '16 : 1'],
    ['功率', '750 hp（560 千瓦），2,400 rpm'],
    ['扭矩', '约1,800 lb-ft（2,440 Nm）'],
    ['点火间隔', '30° / 90°'],
    ['干重', '4,998磅（2,267公斤）'],
  ],
  subsystems: { all: '全部', rotating: '旋转部件', topend: '缸盖部分', fuel: '燃油与进气', block: '箱体与机油' },
  noteTitle: '这台坦克发动机的特别之处',
  cylinderNames: ['1R', '2R', '3R', '4R', '5R', '6R', '1L', '2L', '3L', '4L', '5L', '6L'],
  primer: {
    title: '十二个独立气缸如何分工',
    steps: [
      ['进气：', '涡轮增压器把空气压入气缸，途中没有冷却器。'],
      ['压缩：', '活塞把空气压缩到十六分之一，热到足以点燃燃油。'],
      ['做功：', '燃油喷入并燃烧。平均有三个气缸处于这一行程。'],
      ['排气：', '燃烧后的气体流向V形夹角，推动本侧的涡轮。'],
    ],
    noteTitle: '只靠空气和机油冷却',
    note: '这台发动机里没有水。两个风扇让空气流过散热片，机油把活塞和轴承的热量带到两侧的冷却器。两排气缸相隔90°，所以点火间隔在30°和90°之间交替。',
    hint: '拖动“拆解”滑块，再选择任意零件，了解它的作用和磨损方式。',
  },
  repairNote:
    '“维修”中的内容来自美国陆军2005年12月的AVDS-1790-2CA手册TM 9-2815-220-24，以及零件手册TM 9-2815-220-24P，两者都已公开发布。“WP”是该数值所在的工作包编号。扭矩按手册所述，适用于润滑过的螺纹。形状经过简化，手册没有给出尺寸的地方是估计值。发烟装置已省略，拆卸顺序也作了缩减。维修时请始终使用最新的手册。',
  parts: { ...bottomEnd, ...topEnd, ...camDrive, ...cooling, ...oil, ...fuel, ...airElectric },
  wiring,
};

export default text;
