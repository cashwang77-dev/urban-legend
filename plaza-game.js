// 都市傳說夜行錄：標題頁與結局頁的留言、「你最怕哪一夜」、各夜結局比例。
// 詞句表與投票選項只能往後加，不能改順序或刪除：線上存的是編號，改了舊留言會變成別句。
PLAZA.init({
  game: 'urban',
  theme: { bg: '#0d1016', fg: '#ece9e2', accent: '#e0505a', on: '#fff', line: 'rgba(255,255,255,.22)', btn: '#1c212b', radius: '8px' },
  words: {
    foe: ['花子', '泰克泰克', '裂嘴女', '轆轤首', '滑瓢'],
    do: ['先把話聽完', '等紅光亮了再閃', '留著靈力放蓄力招', '體力低了先喝熱茶', '先回去整備一下', '把線索都看過'],
    item: ['紙鶴', '暖暖包', '鼈甲糖', '家鄉的柿餅', '羊羹'],
    who: ['小雪', '美咲', '奶奶', '花子', '泰克泰克', '裂嘴女', '轆轤首', '滑瓢']
  },
  lines: [
    ['遇到{0}，{1}。', 'foe', 'do'],
    ['我輸給{0}好幾次。後來{1}，就過了。', 'foe', 'do'],
    ['{0}，我有好好帶到。', 'item'],
    ['聽完{0}的話，反而有點難過。', 'foe'],
    ['{0}那一夜，我不敢關燈。', 'foe'],
    ['{0}，晚安。', 'who'],
    ['小雪，我們回家。'],
    ['一個人玩的時候，記得開燈。'],
    ['走到這裡的人，辛苦了。'],
    ['想在夜巡撐久一點，{0}。', 'do'],
    ['換一種回答，結局真的不一樣。']
  ]
});
window.PZ = {
  on: function () { return PLAZA.on; },
  board: function () {
    return PLAZA.open({
      poll: { id: 'fear', ask: true, title: '你最怕哪一夜？', opts: ['第一夜　花子', '第二夜　泰克泰克', '第三夜　裂嘴女', '第四夜　轆轤首', '第五夜　滑瓢'] },
      id: 'board', title: '夜行者的留言', btn: '看留言'
    });
  },
  // night：夜晚代號；good：是不是結局一；all：兩種結局都看過才顯示另一個名字
  end: function (night, good, names, all) {
    var i = good ? 0 : 1;
    return PLAZA.open({
      poll: { id: 'e-' + night, each: true, mine: i, title: '你走到了「' + names[i] + '」', opts: names.map(function (n, j) { return j === i || all ? n : '？？？'; }) },
      id: 'board', title: '夜行者的留言', btn: '看留言'
    });
  }
};
