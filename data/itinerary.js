const outbound = { number: "KE862", route: "PEK T2 → ICN T2", time: "17:30–20:25" };
const inbound = { number: "KE861", route: "ICN T2 → PEK T2", time: "15:00–16:25" };
const hotelAddress = "HOTEL KUKDO, 164 EULJIRO, JUNG-GU, SEOUL";
const hotelPhone = "02-6466-1234";

const rawDays = [
  {
    id: "D1",
    date: "1月1日 周五",
    title: "北京 → 仁川 → Hotel Kukdo",
    hotel: "Hotel Kukdo",
    pace: "晚班进城",
    summary: "KE862 从首都 T2 出发。电子入境申报系统维护，登机前请截图保存第 3 步的纸质入境卡填法。入境后坐 AREX 普通列车，经弘大换乘 2 号线。",
    steps: [
      {
        time: "~14:30前",
        title: "抵达北京首都机场 T2",
        detail: "出门前按大韩航空最新通知核对航站楼。值机托运后吃热餐，随身带笔和护照。",
        flight: outbound,
        mapQuery: "北京首都国际机场T2",
      },
      {
        time: outbound.time,
        title: `${outbound.number} 北京→仁川`,
        detail: "韩国比北京快 1 小时。机上向乘务员领取纸质入境卡，没领到可在仁川入境检查前领取。",
        flight: outbound,
        mapQuery: "인천국제공항 T2",
      },
      {
        time: "20:30–22:00",
        title: "入境、取行李、T-money",
        detail: "递交护照和纸卡，取行李后在仁川 T2 到达厅便利店或 AREX 闸机外充值机，给已有的实体 T-money 现金充 ₩11,000（₩10,000 + ₩1,000）。另一人的 Apple Pay T-money 已充值，确认余额至少 ₩10,700 即可。",
        arrivalCard: [
          ["韩国住址 · Address in Korea", hotelAddress],
          ["酒店电话 · Tel", hotelPhone],
          ["韩文地址（备查）", "서울특별시 중구 을지로 164, 호텔국도"],
          ["入境目的 · Purpose of Visit", "Tour → Individual Travel（自由行）"],
          ["入境日期 / 航班 / 出发地（如需）", `20270101 · ${outbound.number} · BEIJING`],
          ["离境日期 / 航班（航班选填）", `20270105 · ${inbound.number}`],
        ],
        mapQuery: "인천공항 T2",
      },
      {
        time: "22:00–23:50",
        title: "AREX 普通→弘大→2号线",
        detail: "一人刷手机、一人刷实体 T-money，坐 AREX 普通列车（勿坐 Express）。弘大入口站内换乘 2 号线，不出闸。到乙支路 4 街按 Naver Map 估算每人 ₩5,350。",
        transport: "AREX 普通 + 2号线",
        mapQuery: "홍대입구역 AREX",
      },
      {
        time: "~23:45–00:15",
        title: "步行至 Hotel Kukdo",
        detail: "乙支路 4 街站 9／10 出口步行约 1 分钟入住；大件行李一次到位。",
        mapQuery: "Hotel Kukdo 을지로4가",
      },
      {
        time: "入住后",
        title: "酒店周边便利店",
        detail: "热餐；早睡。不再安排夜游。",
        meal: "便利店熟食",
        mapQuery: "을지로4가 편의점",
      },
    ],
    notes: [
      "入住 4 晚：Hotel Kukdo（明洞／乙支路），通常不含早餐。",
      "D2–D4 用 3 日气候卡。T-money 只用于 D1、D5 机场往返，按同价估算每人 ₩10,700，实体卡预计余 ₩300。",
    ],
  },
  {
    id: "D2",
    date: "1月2日 周六",
    title: "色彩化妆 → 景福宫 → 逛乐天／新世界免税店",
    hotel: "Hotel Kukdo",
    pace: "素颜色彩后进宫再买衣",
    summary: "素颜做色彩并化妆，下午景福宫主线，出宫后逛乐天免税店和新世界免税店。BHC 改到 21:00 后。",
    steps: [
      {
        time: "08:30–09:15",
        title: "酒店热餐与充气候卡",
        detail: "早餐后从酒店步行到乙支路 4 街站（을지로4가），在 2 号线站厅的新型交通卡售卡机买两张实体气候卡（기후동행카드），每张充 3 日券。卡费 ₩3,000 + 票价 ₩10,000，两人共 ₩26,000（不含境外卡手续费）。素颜出门，带护照办百货返点。",
        meal: "热餐",
        mapQuery: "을지로4가",
      },
      {
        time: "09:20–09:50",
        title: "素颜步行到色彩店",
        detail: "不出门化妆。店还没定，从 Kukdo 步行到明洞一带。检索「명동 퍼스널 컬러」。",
        transport: "步行",
        mapQuery: "명동 퍼스널 컬러",
      },
      {
        time: "10:00–13:30",
        title: "明洞附近做色彩测试",
        detail: "店还没定。订 10:00。两人先素颜做色彩（约 90 分钟），再化妆。全妆按每人约 60 分钟、先后做，整段按 3 小时。问清化妆是同时还是排队。",
        mapQuery: "명동 퍼스널 컬러",
        booking: "出发前预约 1/2 10:00，两人。店还没定",
      },
      {
        time: "13:30–14:10",
        title: "明洞熟食午餐",
        detail: "店附近热食，彻底加热。不安排生食。",
        meal: "熟食午餐",
        mapQuery: "명동 맛집",
      },
      {
        time: "14:10–14:50",
        title: "地铁前往景福宫",
        detail: "明洞站 4 号线到忠武路，换乘 3 号线到景福宫站，再步行进宫。冬季 16:00 停止入场。",
        transport: "地铁 4 号线转 3 号线",
        mapQuery: "경복궁",
      },
      {
        time: "15:00–16:40",
        title: "景福宫",
        detail: "化完妆再进。勤政殿主线；冬季 09:00–17:00，16:00 停止入场。出宫在光化门前留约 15 分钟拍照。不串昌德宫／北村。出门晚于 15:00 则当天不进宫。",
        mapQuery: "경복궁",
        booking: "散客现场票",
      },
      {
        time: "17:10–18:20",
        title: "逛乐天免税店",
        detail: "3 号线回乙支路一带，乙支路 1 街 7 号出口。Arc'teryx 在乐天本店 7 层，Patagonia 同层可试。带护照，问金卡返点。周六约开到 20:30。",
        transport: "地铁 3 号线",
        mapQuery: "롯데백화점 본점 아크테릭스",
        booking: "金卡返点规则出行前再确认",
      },
      {
        time: "18:20–19:50",
        title: "逛新世界免税店",
        detail: "步行约 10 分钟到本馆。1 层 LV 可烫印：带上已有皮具或名牌，先问能不能做、要不要钱、哪天能取。周六常常当天取不了。取件日必须在 1/5 上午回机场之前，取不回就不要把东西留下。然后上 5 层逛 Patagonia 和 Arc'teryx，和乐天试完再一家成交。",
        transport: "步行",
        mapQuery: "신세계백화점 본점",
      },
      {
        time: "19:50–20:20",
        title: "回酒店放衣服",
        detail: "回 Kukdo 把衣服放下，再出门吃炸鸡。",
        mapQuery: "Hotel Kukdo 을지로4가",
      },
      {
        time: "21:00后",
        title: "BHC 忠武路站店",
        detail: "店内吃。百货占了 18:00–20:00，所以改到 21:00 后。甘口或普通辣。累了改酒店附近热汤。",
        meal: "BHC 炸鸡",
        mapQuery: "BHC 충무로역",
      },
    ],
    notes: [
      "气候卡 3 日：今天充，盖 D2–D4；D5 回机场改刷 T-money。",
      "化妆出门晚于 15:00：当天不进景福宫。乐天和新世界至少留一家成交，BHC 仍放 21:00 后。宫殿改到周一上午，博物馆缩到 2 小时。",
      "新世界时间紧：先放弃 LV 烫印，保 5 层 Patagonia 和 Arc'teryx。烫印不在回程前可取，就不要交件。",
    ],
  },
  {
    id: "D3",
    date: "1月3日 周日",
    title: "圣水逛街 → 首尔林 → 林荫路 MONOROW → 清溪川灯展（看天气）",
    hotel: "Hotel Kukdo",
    pace: "圣水购物，江南和灯展按体力选",
    summary: "上午逛圣水延武装路，想做 WHIPPED HOUSE 洗面奶 DIY 看第 3 步。中午去首尔林 SM 店，再到纛岛试户外背包。下午去林荫路 MONOROW 买包，去了就跳过江南 COEX。晚上看天气去清溪川灯展，回酒店时在乙支路 3 街吃烤肉，肉要烤透。",
    steps: [
      {
        time: "09:00–10:00",
        title: "慢起与热餐",
        detail: "Hotel Kukdo；热餐，少带行李只背小包。",
        meal: "热餐",
        mapQuery: "Hotel Kukdo 을지로4가",
      },
      {
        time: "10:00–10:40",
        title: "2号线到圣水站",
        detail: "乙支路 4 街坐 2 号线到圣水站，从 3 号口出。",
        transport: "地铁 2 号线",
        mapQuery: "성수역",
      },
      {
        time: "10:40–12:00",
        title: "圣水洞咖啡与选品",
        detail: "先逛延武装路，户外服饰留到百货买，背包下午去纛岛试。想做洗面奶，开门时问有没有两个人的空位。没名额或不能在 12:00 前做完，就继续喝咖啡、逛选品店。",
        stops: [
          ["11:00", "WHIPPED HOUSE 洗面奶 DIY（可选）", "未预约，体验约 60 分钟。圣水站 3 号口步行约 3 分钟，서울 성동구 성수이로20길 16。给店员看：혹시 지금 두 명이 팩클렌저 만들기 체험을 할 수 있을까요?", "휩드 하우스 성수"],
        ],
        mapQuery: "성수동 연무장길",
      },
      {
        time: "12:00–12:25",
        title: "步行到首尔林",
        detail: "12:00 从延武装路或 WHIPPED HOUSE 出发，预留 25 分钟步行到首尔林站一带。检索「광야@서울」。",
        transport: "步行",
        mapQuery: "서울숲역 5번출구",
      },
      {
        time: "12:25–13:05",
        title: "首尔林 SM 店",
        detail: "往十里路 83-21，Acro 首尔森林 D 塔地下 1 层 KWANGYA@SEOUL。首尔林站 5 号出口约 70 米。免费，每天 10:30–20:00。办公室不开放。看少女时代、东方神起的专辑和官方周边，没有就走。",
        mapQuery: "KWANGYA@SEOUL 왕십리로 83-21",
      },
      {
        time: "13:05–13:45",
        title: "首尔林附近熟食",
        detail: "热汤或盖饭，彻底加热。不安排生食。",
        meal: "熟食午餐",
        mapQuery: "서울숲역 맛집",
      },
      {
        time: "13:45–14:10",
        title: "首尔林到纛岛站",
        detail: "回到 2 号线圣水站，再坐一站到纛岛，5 号出口步行约 40 米。",
        transport: "地铁 2 号线",
        mapQuery: "뚝섬역 5번출구",
      },
      {
        time: "14:10–15:00",
        title: "圣水买户外背包",
        detail: "Trailhead 圣水店，阿且山路 54 号 1 层。每天 10:00–19:00。试背包。钟路 5 街那家不顺路，没码再周一去。",
        mapQuery: "오스프리 트레일헤드 성수점 아차산로 54",
      },
      {
        time: "15:00–16:40",
        title: "林荫路 MONOROW 买包",
        detail: "纛岛站坐 2 号线往市厅方向到乙支路 3 街，换乘 3 号线往狎鸥亭、新沙方向，新沙站下。只坐 3 号线，不要坐新盆唐线，气候卡不能刷。8 号口出，沿林荫路步行约 6 分钟。每天 11:30–20:30。地址 서울 강남구 압구정로10길 42 1층。",
        transport: "2 号线转 3 号线 · 气候卡",
        mapQuery: "모노로우 서울 강남구 압구정로10길 42",
      },
      {
        time: "15:00–17:10",
        title: "江南 COEX 四站（整段可跳过）",
        detail: "只有没去 MONOROW、包也不重时才去。纛岛站坐 2 号线往圣水、蚕室方向，三成站（삼성역）下。跟 COEX Mall 指示进 B1，先去商场中央，再从东门往三成站方向走。下列时间含找路。",
        stops: [
          ["15:40–16:00", "星空图书馆", "B1 看 13 米书墙，一楼拍全景。免费，10:30–22:00。", "스타필드 코엑스몰 별마당도서관"],
          ["16:00–16:20", "江南 Style 巨手雕塑", "跟 East Gate（동문）标识到东门广场，拍张骑马舞合影。", "코엑스 동문 강남스타일 동상"],
          ["16:20–16:35", "Artium 户外大屏", "往三成站方向走到 K-POP 广场，看 Artium 外墙大屏，不等特定画面。", "코엑스 K-POP 광장"],
          ["16:35–17:00", "Ktown4u", "进 Artium 2 楼 SQUARE 找少女时代、东方神起的专辑和周边。17:00 离店，留 10 分钟回三成站。", "케이타운포유 코엑스"],
        ],
        skipNote: "去了 MONOROW 就跳过这里。新沙站坐 3 号线往景福宫方向到乙支路 3 街，换 2 号线往蚕室方向到乙支路 4 街。若人还在纛岛，15:30 还没买完背包或包太重，就坐 2 号线往汉阳大学方向直达乙支路 4 街。",
        transport: "地铁 2 号线 · 气候卡",
        mapQuery: "스타필드 코엑스몰 별마당도서관 서울 강남구 영동대로 513",
      },
      {
        time: "17:10–18:00",
        title: "回酒店放下背包",
        detail: "从 MONOROW 回：新沙站 3 号线往景福宫方向到乙支路 3 街，换 2 号线往蚕室方向直达乙支路 4 街。若改去了 COEX，就从三成站坐 2 号线往蚕室、圣水方向直达。放包、暖身，出门前看降雪和路况。",
        transport: "地铁 2 号线",
        mapQuery: "Hotel Kukdo 을지로4가",
      },
      {
        time: "18:30–19:30",
        title: "清溪川灯展（看天气）",
        detail: "乙支路 4 街站坐 2 号线两站到乙支路入口站，4 号口出，步行约 5 分钟到 Mirae Asset Center 1，过马路找右手边的 8 号楼梯。仅在允许进入且符合通行方向时下去左转走约 2 分钟，找 SEOUL 倒影（未确认）。周日灯展单向通行，按长通桥至三一桥一侧的灯展 3、4 号入口指示走。可在桥上看灯 15–20 分钟，时段含往返。",
        transport: "地铁 2 号线 · 气候卡",
        mapQuery: "미래에셋 센터원 서울 중구 을지로5길 26",
      },
      {
        time: "19:40–21:00",
        title: "乙支路烤肉",
        detail: "灯展后坐 2 号线内圈往圣水方向一站，乙支路 3 街 8 号口出来就是。金熟成乙支路店，忠武路 46-1 号 1 层。周日写到 23:00。两人各点一份 160 克五花肉或颈肉，约 17,000 韩元一份。店员代烤，给店员看：완전히 익혀 주세요. 생고기랑 날달걀은 빼 주세요。不下雪、取消灯展也来：酒店坐 2 号线外圈往市厅方向一站。吃完再坐内圈一站回乙支路 4 街。",
        meal: "烤肉，烤透",
        transport: "地铁 2 号线 · 气候卡",
        mapQuery: "김숙성 을지로역점 충무로 46-1",
      },
    ],
    notes: [
      "SM 办公室不开放。店里没有想要的专辑就离开，优先试户外背包，再去 MONOROW。",
      "MONOROW 在新沙站只走 3 号线。新盆唐线气候卡不能刷。",
      "江南太冷时跳过巨手，图书馆走室内通道回千禧广场，去 Artium 逛 Ktown4u。大屏路过看一眼即可。",
      "首尔灯展免费，清溪广场至三一桥，至 1/31 每晚 18:00–23:00 亮灯。不必走完全程。",
      "12/31 预报：1/3 傍晚约 −2°C，19 点前后可能下雪。下雪、路滑或疲惫就取消灯展，烤肉照去。",
      "烤肉不点生肉、生蛋。每片看到没有粉色再吃。",
    ],
  },
  {
    id: "D4",
    date: "1月4日 周一",
    title: "博物馆 → 远观塔 → 用山 → BHC",
    hotel: "Hotel Kukdo",
    pace: "西线周一人少",
    summary: "周一上午博物馆精华，下午用山只逛任天堂和宝可梦，天黑后在博物馆庭院远看南山塔，晚上可再吃一顿 BHC。",
    steps: [
      {
        time: "08:30–09:20",
        title: "周一热餐出发",
        detail: "酒店热餐。若周六没进成景福宫，今天上午先去宫殿，博物馆改到下午 2 小时。",
        meal: "热餐",
        mapQuery: "Hotel Kukdo 을지로4가",
      },
      {
        time: "09:20–10:10",
        title: "地铁前往国立中央博物馆",
        detail: "乙支路或忠武路转 4 号线，二村站 2 号出口，步行约 10 分钟。周一 09:30 开馆，17:30 闭馆。",
        transport: "地铁 4 号线",
        mapQuery: "국립중앙박물관",
      },
      {
        time: "10:15–12:15",
        title: "国立中央博物馆",
        detail: "常设免费，只看精华约 2 小时。1 月 4 日不是定期休室日。",
        mapQuery: "국립중앙박물관",
        booking: "常设免费；特展另购",
      },
      {
        time: "12:15–13:00",
        title: "馆内或附近简餐",
        detail: "熟食简餐。限量宝可梦卡盒不排通宵队，下午只逛店。",
        meal: "简餐",
        mapQuery: "국립중앙박물관 식당",
      },
      {
        time: "13:00–13:30",
        title: "二村到用山",
        detail: "短途地铁到用山 I'Park。任天堂店周日到周四约 10:30–20:30。",
        transport: "地铁",
        mapQuery: "용산 아이파크몰",
      },
      {
        time: "13:30–16:20",
        title: "用山 I'Park：任天堂＋宝可梦",
        detail: "只逛任天堂和宝可梦，不买衣服。周一队伍短于周末，卡店仍可能中午停止发号。",
        mapQuery: "용산 아이파크몰 닌텐도",
      },
      {
        time: "16:30–17:20",
        title: "庭院远观南山塔",
        detail: "回到博物馆室外庭院，朝北看南山脊线上的塔。庭院开到 22:00。1 月日落约 17:25，看灯即可离开。雾霾重就取消。不进塔、不爬南山。",
        mapQuery: "국립중앙박물관 야외",
      },
      {
        time: "17:30–20:30",
        title: "回酒店等到炸鸡",
        detail: "回 Kukdo 休息。预办次日登机牌。避开 BHC 的 18:00–20:00。",
        mapQuery: "Hotel Kukdo 을지로4가",
      },
      {
        time: "21:00后",
        title: "BHC 忠武路站店",
        detail: "第二顿可选。累了就改酒店附近热汤。甘口或普通辣。",
        meal: "BHC 炸鸡",
        mapQuery: "BHC 충무로역",
      },
    ],
    notes: [
      "周一人少，所以博物馆和用山放今天。景福宫已在周六。",
      "小鹰圣水没码时，今天下班前可改去钟路 5 街直营（平日 10:00–20:30，钟路 5 街站 6 号出口）。会挤掉远观塔或第二顿炸鸡。",
    ],
  },
  {
    id: "D5",
    date: "1月5日 周二",
    title: "退房 → AREX → KE861 回京",
    hotel: "返程",
    pace: "稳妥转场",
    summary: "退房后乙支路 4 街刷 T-money，2 号线经弘大转 AREX 普通，KE861 飞回北京首都。",
    steps: [
      {
        time: "07:30–09:30",
        title: "早餐、退房、拖箱",
        detail: "酒店多不含早；大件一次带出。气候卡已过期，改刷 T-money。",
        mapQuery: "Hotel Kukdo 을지로4가",
      },
      {
        time: "09:45–10:15",
        title: "乙支路4街进站",
        detail: "气候卡已过期。进站前确认手机和实体 T-money 各有至少 ₩5,350，再分别刷卡进站。",
        transport: "地铁",
        mapQuery: "을지로4가역",
      },
      {
        time: "10:15–11:45",
        title: "2号线→弘大→AREX普通",
        detail: "弘大不出闸换乘 AREX 普通；勿坐 Express。目标 12:00 前到仁川 T2。",
        transport: "2号线 + AREX 普通",
        mapQuery: "인천국제공항 T2",
      },
      {
        time: "12:00前",
        title: "值机、托运、安检",
        detail: "KE861；退税与购物压缩，优先安检与登机口。",
        mapQuery: "인천공항 출국",
      },
      {
        time: inbound.time,
        title: `${inbound.number} 仁川→北京`,
        detail: "抵达北京首都 T2，时刻和航站楼以航司最新通知为准。",
        flight: inbound,
        mapQuery: "北京首都国际机场",
      },
    ],
    notes: [
      "出发前一日再核对 KE861 时刻与航站楼（T2）。",
      "严重延误：取消一切购物，只保退房 → 弘大 → AREX → 值机。",
    ],
  },
];

export function createStepId(dayId, time, title) {
  const input = `${dayId}\u001f${time}\u001f${title}`;
  let hash = 0x811c9dc5;

  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }

  return `${dayId.toLowerCase()}-${(hash >>> 0).toString(16).padStart(8, "0")}`;
}

export const days = rawDays.map((day) => ({
  ...day,
  steps: day.steps.map((step, index, steps) => ({
    ...step,
    id: createStepId(day.id, step.time, step.title),
    imageQuery: `${day.date.split(" ")[0]} ${step.title} 韩国旅行`,
    mapQuery: step.mapQuery || `${step.title} 서울`,
    ...(index > 0 ? { routeFrom: steps[index - 1].title } : {}),
  })),
}));

export const confirmedBookings = [
  {
    id: "flight-ke862",
    date: "1/1",
    category: "机票",
    title: `${outbound.number} 北京→仁川`,
    status: "已购票",
    details: ["北京首都 T2 → 仁川 T2", `当地 ${outbound.time}（以机票为准）`],
  },
  {
    id: "flight-ke861",
    date: "1/5",
    category: "机票",
    title: `${inbound.number} 仁川→北京`,
    status: "已购票",
    details: ["仁川 T2 → 北京首都 T2", `当地 ${inbound.time}（以机票为准）`],
  },
  {
    id: "hotel-kukdo",
    date: "1/1–1/5",
    category: "酒店",
    title: "Hotel Kukdo × 4 晚",
    status: "已确认",
    details: [hotelAddress, hotelPhone, "明洞／乙支路；通常不含早餐", "乙支路 4 街站 9／10 出口步行约 1 分钟"],
  },
];

export const bookingRows = [
  ["1/2 早上", "购买气候卡并充 3 日券 ×2", "乙支路 4 街站 2 号线新型售卡机，含卡费共 ₩26,000。充值当天生效，覆盖 1/2–1/4。", "高"],
  ["出发前", "T-money 机场往返", "备 ₩10,000 和 ₩1,000 纸币各一张，D1 给实体卡充 ₩11,000。Apple Pay 已充值，核对余额至少 ₩10,700。", "高"],
  ["出发前", "明洞色彩测试 10:00", "1/2 两人，店还没定。素颜先色彩再化妆。出门晚于 15:00 则景福宫改周一上午", "高"],
  ["1/2", "景福宫", "周六下午入场，最晚 16:00；冬季 17:00 闭馆。不要改到周二", "中"],
  ["1/3", "圣水买户外背包", "纛岛站 5 号出口，每天 10:00–19:00。没码再周一去钟路 5 街，平日到 20:30", "中"],
  ["1/3下午", "MONOROW 买包", "新沙站 3 号线 8 号口，林荫路。每天 11:30–20:30。不要坐新盆唐线。去了就跳过 COEX", "中"],
  ["1/3晚上", "乙支路烤肉", "金熟成，乙支路 3 街 8 号口。灯展后顺路。周日到 23:00。肉烤透，不点生肉生蛋", "低"],
  ["1/2下午", "乐天／新世界金卡返点", "景福宫之后。Arc'teryx、Patagonia 只在乐天本店 7 层、新世界本店 5 层买。周六约开到 20:30", "高"],
  ["1/2傍晚", "新世界 LV 烫印", "本馆 1 层。先问能否做、费用和取件日。取件必须在 1/5 上午前；当天取不了或赶不上就不要交", "低"],
  ["1/3", "首尔林 SM 店", "KWANGYA@SEOUL，地下 1 层，免费。出发前看 @kwangya_seoul 有没有想买的专辑", "低"],
  ["1/4", "国立中央博物馆", "周一开馆 09:30–17:30；庭院到 22:00，用来远看南山塔", "中"],
  ["出发前", "航班与航站楼复核", "大韩航空 KE862／KE861，首都和仁川均为 T2，以最新机票为准。", "高"],
];

export const fallbackRows = [
  ["严寒或路滑", "跳过 COEX 户外拍照和清溪川灯展；不爬南山。烤肉仍去乙支路 3 街。", "保暖优先"],
  ["D2 化妆超时", "出门晚于 15:00 不进宫。乐天和新世界至少留一家，BHC 放 21:00 后", "保返点"],
  ["D2 试衣排队", "两家都看，在人少的那家成交", "周六店开到约 20:30"],
  ["D3 圣水超时", "15:30 还没买完户外背包就跳过 COEX。MONOROW 仍去；太晚或包太重就连 MONOROW 一起取消，直接回酒店。", "保户外背包，灯展随体力"],
  ["D4 雾霾或宝可梦大排", "取消远观塔；卡盒不排通宵，只逛任天堂", "保博物馆"],
  ["D5 回程延误风险", "取消一切购物，只保退房→弘大→AREX→值机", "国际航班优先"],
  ["BHC 18–20点排队", "改 17:15 前或 21:00 后；或改近酒店热汤", "不强求店内久坐"],
];

export const hotelSummary = [{ days: "D1–D4", hotel: "Hotel Kukdo（乙支路／明洞）" }];

export const flightSummary = [
  { flight: outbound.number, route: `北京首都 T2 → 仁川 T2（${outbound.time}）` },
  { flight: inbound.number, route: `仁川 T2 → 北京首都 T2（${inbound.time}）` },
];
