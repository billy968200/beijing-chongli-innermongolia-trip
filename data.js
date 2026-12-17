window.TRIP_DATA = {
  title: "北京-河北崇禮-內蒙古 2026-12-19~27",
  days: [
    {
      dayNumber: 1,
      date: "12/19",
      weekday: "週六",
      region: "北京",
      summary: "深圳出發飛抵北京首都機場，入住西直門觀悅公寓酒店",
      items: [
        {
          id: "d1-flight",
          time: "14:00 - 18:50",
          category: "飛機",
          icon: "✈️",
          title: "深圳寶安機場 T3 → 北京首都國際機場 T3",
          subtitle: "航程約 4 小時 50 分鐘",
          regions: ["深圳", "北京"],
          tags: ["去程航班", "T3 航廈"]
        },
        {
          id: "d1-hotel",
          time: "12/19 晚",
          category: "酒店",
          icon: "🏨",
          title: "觀悅公寓酒店",
          subtitle: "北京西直門地鐵站北京大學人民醫院店",
          regions: ["北京"],
          tags: ["連住第 1 晚", "近北京北站"]
        }
      ]
    },
    {
      dayNumber: 2,
      date: "12/20",
      weekday: "週日",
      region: "北京",
      summary: "北京市區經典一日遊：天安門廣場與故宮博物院",
      items: [
        {
          id: "d2-sight",
          time: "全日行程",
          category: "行程",
          icon: "🏯",
          title: "天安門 + 故宮",
          subtitle: "建議提前 7 天預約天安門廣場及故宮門票，攜帶證件原件",
          regions: ["北京"],
          tags: ["需實名預約", "市區文化"]
        },
        {
          id: "d2-hotel",
          time: "12/20 晚",
          category: "酒店",
          icon: "🏨",
          title: "觀悅公寓酒店",
          subtitle: "北京西直門地鐵站北京大學人民醫院店",
          regions: ["北京"],
          tags: ["連住第 2 晚", "退房準備北上"]
        }
      ]
    },
    {
      dayNumber: 3,
      date: "12/21",
      weekday: "週一",
      region: "崇禮",
      summary: "北京北站搭京張高鐵直達崇禮，租借雪具開啟 3 日滑雪",
      items: [
        {
          id: "d3-hsr",
          time: "11:27 出發",
          category: "高鐵",
          icon: "🚄",
          title: "北京北高鐵站 → 崇禮高鐵站",
          subtitle: "車程 1 小時 43 分鐘（約 13:10 抵達崇禮）",
          regions: ["北京", "崇禮"],
          tags: ["車程 1:43m", "京張高鐵"]
        },
        {
          id: "d3-ski",
          time: "12/21 下午",
          category: "滑雪",
          icon: "⛷️",
          title: "翠雲山銀河滑雪場（出高鐵租雪具）",
          subtitle: "抵達崇禮後先租雪具，開滑第 1 天",
          regions: ["崇禮"],
          tags: ["滑雪 Day 1", "租雪具"]
        },
        {
          id: "d3-hotel",
          time: "12/21 晚",
          category: "酒店",
          icon: "🏨",
          title: "張家口雲臻金陵翠雲山酒店",
          subtitle: "翠雲山滑雪度假區住宿",
          regions: ["崇禮"],
          tags: ["連住第 1 晚", "近銀河滑雪場"]
        }
      ]
    },
    {
      dayNumber: 4,
      date: "12/22",
      weekday: "週二",
      region: "崇禮",
      summary: "翠雲山銀河滑雪場全日暢滑",
      items: [
        {
          id: "d4-ski",
          time: "12/22 全日",
          category: "滑雪",
          icon: "⛷️",
          title: "翠雲山銀河滑雪場",
          subtitle: "全日雪道練習與暢滑",
          regions: ["崇禮"],
          tags: ["滑雪 Day 2"]
        },
        {
          id: "d4-hotel",
          time: "12/22 晚",
          category: "酒店",
          icon: "🏨",
          title: "張家口雲臻金陵翠雲山酒店（2人滑雪）",
          subtitle: "翠雲山滑雪度假區住宿，含 2 人滑雪權益",
          regions: ["崇禮"],
          tags: ["連住第 2 晚", "2人滑雪"]
        }
      ]
    },
    {
      dayNumber: 5,
      date: "12/23",
      weekday: "週三",
      region: "崇禮",
      summary: "翠雲山銀河滑雪場最後一日暢滑，整理雪具準備轉往內蒙",
      items: [
        {
          id: "d5-ski",
          time: "12/23 全日",
          category: "滑雪",
          icon: "⛷️",
          title: "翠雲山銀河滑雪場",
          subtitle: "最後一日暢滑並歸還租借雪具",
          regions: ["崇禮"],
          tags: ["滑雪 Day 3", "歸還雪具"]
        },
        {
          id: "d5-hotel",
          time: "12/23 晚",
          category: "酒店",
          icon: "🏨",
          title: "張家口雲臻金陵翠雲山酒店",
          subtitle: "翠雲山滑雪度假區住宿",
          regions: ["崇禮"],
          tags: ["連住第 3 晚"]
        }
      ]
    },
    {
      dayNumber: 6,
      date: "12/24",
      weekday: "週四",
      region: "呼和浩特",
      summary: "崇禮轉乘至張家口站，搭高鐵前往內蒙古呼和浩特",
      items: [
        {
          id: "d6-transit",
          time: "12/24 上午",
          category: "交通",
          icon: "🚌",
          title: "崇禮去張家口站",
          subtitle: "巴士（打車去崇禮汽車站再轉 902 路）/ 直接 Call 車",
          regions: ["崇禮"],
          tags: ["預留充足轉乘時間", "巴士/打車"]
        },
        {
          id: "d6-hsr",
          time: "14:26 出發",
          category: "高鐵",
          icon: "🚄",
          title: "張家口站 →（內蒙古）呼和浩特站",
          subtitle: "車程 1 小時 42 分鐘（約 16:08 抵達呼和浩特）",
          regions: ["崇禮", "呼和浩特"],
          tags: ["車程 1:42m", "進入內蒙古"]
        },
        {
          id: "d6-hotel",
          time: "12/24 晚",
          category: "酒店",
          icon: "🏨",
          title: "雅瀾甄選酒店（呼和浩特市內蒙古大學南校區｜五里營地鐵站店）",
          subtitle: "近五里營地鐵站，交通便利",
          regions: ["呼和浩特"],
          tags: ["連住第 1 晚", "平安夜"]
        }
      ]
    },
    {
      dayNumber: 7,
      date: "12/25",
      weekday: "週五",
      region: "呼和浩特",
      summary: "聖誕節特別行程：輝騰錫勒草原 + 騎馬 + 火星體驗",
      items: [
        {
          id: "d7-activity",
          time: "12/25 全日",
          category: "活動",
          icon: "🐎",
          title: "(1 Day trip) 輝騰錫勒草原 + 騎馬 + 火星",
          subtitle: "冬季草原風光與騎馬體驗，注意防風極寒保暖",
          regions: ["呼和浩特"],
          tags: ["一日遊", "防風保暖"]
        },
        {
          id: "d7-hotel",
          time: "12/25 晚",
          category: "酒店",
          icon: "🏨",
          title: "雅瀾甄選酒店（呼和浩特市內蒙古大學南校區｜五里營地鐵站店）",
          subtitle: "近五里營地鐵站",
          regions: ["呼和浩特"],
          tags: ["連住第 2 晚"]
        }
      ]
    },
    {
      dayNumber: 8,
      date: "12/26",
      weekday: "週六",
      region: "北京",
      summary: "呼和浩特搭高鐵返回北京北站，入住雍和宮附近酒店",
      items: [
        {
          id: "d8-hsr",
          time: "14:15 出發",
          category: "高鐵",
          icon: "🚄",
          title: "呼和浩特站 → 北京北站",
          subtitle: "車程 2 小時 29 分鐘（約 16:44 抵達北京北站）",
          regions: ["呼和浩特", "北京"],
          tags: ["車程 2:29m", "返回北京"]
        },
        {
          id: "d8-hotel",
          time: "12/26 晚",
          category: "酒店",
          icon: "🏨",
          title: "凡裏 FUN LIST 酒店（北京雍和宮柳芳地鐵站店）",
          subtitle: "近雍和宮與柳芳地鐵站，方便翌日前往首都機場",
          regions: ["北京"],
          tags: ["最後 1 晚", "近機場線"]
        }
      ]
    },
    {
      dayNumber: 9,
      date: "12/27",
      weekday: "週日",
      region: "深圳",
      summary: "清晨前往首都機場 T3，搭機返回深圳",
      items: [
        {
          id: "d9-flight",
          time: "07:45 起飛",
          category: "飛機",
          icon: "✈️",
          title: "北京首都國際機場 T3 → 深圳寶安機場 T3",
          subtitle: "早班機建議 05:45 前抵達機場辦理登機",
          regions: ["北京", "深圳"],
          tags: ["返程航班", "早班機提醒"]
        }
      ]
    }
  ],
  hotelsSummary: [
    {
      name: "觀悅公寓酒店",
      branch: "北京西直門地鐵站北京大學人民醫院店",
      dates: "12/19 - 12/21（2 晚）",
      city: "北京",
      note: "靠近西直門交通樞紐與北京北站，12/21 搭 11:27 高鐵最方便"
    },
    {
      name: "張家口雲臻金陵翠雲山酒店",
      branch: "翠雲山銀河滑雪場度假區（12/22 含 2 人滑雪）",
      dates: "12/21 - 12/24（3 晚）",
      city: "河北崇禮",
      note: "連住 3 晚，12/21 抵達崇禮高鐵站後先租借雪具"
    },
    {
      name: "雅瀾甄選酒店",
      branch: "呼和浩特市內蒙古大學南校區｜五里營地鐵站店",
      dates: "12/24 - 12/26（2 晚）",
      city: "內蒙古呼和浩特",
      note: "近地鐵五里營站，作為 12/25 草原一日遊基地"
    },
    {
      name: "凡裏 FUN LIST 酒店",
      branch: "北京雍和宮柳芳地鐵站店",
      dates: "12/26 - 12/27（1 晚）",
      city: "北京",
      note: "12/27 為 07:45 早機，建議提前預約送機或早班機場快線"
    }
  ],
  defaultChecklist: [
    { id: "c1", category: "證件與預約", text: "身分證 / 回鄉證 / 護照原件（高鐵、機場、故宮必備）", checked: false },
    { id: "c2", category: "證件與預約", text: "天安門廣場 + 故宮博物院實名預約", checked: false },
    { id: "c3", category: "證件與預約", text: "確認 3 段高鐵票與來回機票訂單", checked: false },
    { id: "c4", category: "滑雪裝備", text: "滑雪護目鏡、頭盔、護臀/護膝（或現場租借）", checked: false },
    { id: "c5", category: "滑雪裝備", text: "防水滑雪手套、速乾排汗內衣、滑雪襪", checked: false },
    { id: "c6", category: "滑雪裝備", text: "防風面罩 / 脖圍（崇禮與草原極寒防凍）", checked: false },
    { id: "c7", category: "防寒衣物", text: "高蓬鬆羽絨外套 + 防風外層", checked: false },
    { id: "c8", category: "防寒衣物", text: "保暖發熱內衣褲、刷毛中層、防滑雪地靴", checked: false },
    { id: "c9", category: "隨身與電子", text: "暖寶寶貼（手機防低溫關機 + 身體保暖）", checked: false },
    { id: "c10", category: "隨身與電子", text: "高容量充電寶、護唇膏、保濕面霜、防曬霜（雪地紫外線強）", checked: false }
  ]
};
