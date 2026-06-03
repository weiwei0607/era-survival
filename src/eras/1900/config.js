export const ERA_ID = '1900';

export const ERA_NAME = '1900年 義和團之亂';

export const ERA_DESC = '庚子年，義和拳烽火燃遍華北。八國聯軍的炮火轟開了北京城門，清廷搖搖欲墜。在這個動蕩的時代，你能走多遠？';

export const FACTIONS = [
  {
    id: 'qing-official',
    name: '清廷官員',
    desc: '有官方資源，但政局不穩',
    stats: { '財富': 70, '影響力': 60, '人脈': 60, '聲望': 40 },
    color: '#c44',
  },
  {
    id: 'revolutionary',
    name: '革命黨人',
    desc: '人脈廣，隨時有被抓風險',
    stats: { '財富': 20, '影響力': 40, '人脈': 80, '聲望': 60 },
    color: '#a44',
  },
  {
    id: 'foreign-merchant',
    name: '洋行商人',
    desc: '有錢但被各方猜忌',
    stats: { '財富': 90, '影響力': 40, '人脈': 40, '聲望': 20 },
    color: '#48a',
  },
  {
    id: 'boxer-leader',
    name: '義和團首領',
    desc: '聲望高，但理性選項受限',
    stats: { '財富': 20, '影響力': 20, '人脈': 60, '聲望': 80 },
    color: '#a84',
  },
  {
    id: 'missionary',
    name: '傳教士',
    desc: '消息靈通，可借洋人保護',
    stats: { '財富': 40, '影響力': 60, '人脈': 70, '聲望': 40 },
    color: '#6a6',
  },
];
