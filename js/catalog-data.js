export const FAMOUS_TEAS = [
  {
    id: 'xihu-longjing',
    name: '西湖龙井',
    category: '绿茶',
    region: '江南茶区',
    origin: '浙江杭州西湖区（狮峰、龙井、云栖、虎跑、梅家坞）',
    standard: 'GB/T 18650',
    cultivar: '龙井群体种、龙井43、中茶108',
    craft: '扁形炒青绿茶，经摊放、青锅、回潮、辉锅与十大手工炒制手法定型。',
    flavor: '嫩绿扁平光滑，清高炒豆香与兰花香交织，鲜醇甘爽。',
    priceGuide: '口粮优选钱塘/越州产区雨前茶 180 至 360 元/斤；西湖核心明前偏高。',
    coldBrew: true,
    brew: {
      gongfu: { temp: '82℃', ratio: '3g / 150ml', time: '15 至 20 秒快出' },
      mug: { temp: '85℃', ratio: '3g / 300ml', time: '玻璃杯不加盖泡 90 秒' },
      cold: { temp: '常温软水', ratio: '4g / 500ml', time: '冷藏 4 小时，鲜甜零苦涩' }
    },
    seconds: 20,
    scores: { fresh: 98, aroma: 86, mellow: 70, gentle: 45 }
  },
  {
    id: 'dongting-biluochun',
    name: '洞庭碧螺春',
    category: '绿茶',
    region: '江南茶区',
    origin: '江苏苏州吴中区太湖洞庭东山、西山',
    standard: 'GB/T 18957',
    cultivar: '洞庭山群体小叶种（茶果间作生态）',
    craft: '单锅手工杀青、揉捻、搓团显毫、文火干燥，讲究“手不离茶，茶不离锅”。',
    flavor: '纤细卷曲成螺、满披白毫，自带天然桃李花果香，鲜厚回甘。',
    priceGuide: '日常口粮 220 至 450 元/斤；忌贪便宜买染色或非洞庭粗老芽。',
    coldBrew: true,
    brew: {
      gongfu: { temp: '80℃', ratio: '3g / 150ml', time: '先注水后投茶（上投法），15 秒出汤' },
      mug: { temp: '80℃', ratio: '2.5g / 280ml', time: '上投法赏雪浪翻滚，60 秒即可品饮' },
      cold: { temp: '常温软水', ratio: '4g / 500ml', time: '冷藏 3.5 小时，花果甜韵突出' }
    },
    seconds: 15,
    scores: { fresh: 96, aroma: 92, mellow: 74, gentle: 45 }
  },
  {
    id: 'huangshan-maofeng',
    name: '黄山毛峰',
    category: '绿茶',
    region: '江南茶区',
    origin: '安徽黄山市（桃花峰、云谷寺、富溪等高山乡镇）',
    standard: 'GB/T 19460',
    cultivar: '黄山种、槠叶种、滴水香',
    craft: '传统烘青绿茶，适度杀青、轻揉捻后经初烘、摊凉、复烘足干。',
    flavor: '微卷似雀舌、芽带象牙色黄金片，兰花清香高长，汤清微杏黄、鲜爽醇甜。',
    priceGuide: '日常口粮 160 至 320 元/斤，谷雨前高山一级性价比极高。',
    coldBrew: true,
    brew: {
      gongfu: { temp: '85℃', ratio: '3g / 150ml', time: '20 秒出汤，可连泡 4 巡' },
      mug: { temp: '85℃', ratio: '3g / 300ml', time: '中投法泡 80 秒，清雅解困' },
      cold: { temp: '常温软水', ratio: '4g / 500ml', time: '冷藏 4 小时，兰香清爽' }
    },
    seconds: 20,
    scores: { fresh: 92, aroma: 90, mellow: 72, gentle: 50 }
  },
  {
    id: 'xinyang-maojian',
    name: '信阳毛尖',
    category: '绿茶',
    region: '江北茶区',
    origin: '河南信阳浉河区、平桥区及大别山区（车云山、浉河港）',
    standard: 'GB/T 22737-2008',
    cultivar: '信阳群体中小叶种、福鼎大白、龙井43',
    craft: '细嫩炒青绿茶，重滚筒或手工杀青揉条，采摘匀嫩严格。',
    flavor: '条索紧细圆光直、银绿隐翠，嫩栗香高扬，滋味较江南绿茶更浓厚耐泡。',
    priceGuide: '日常口粮 150 至 340 元/斤，江北高香浓鲜绿茶首选。',
    coldBrew: true,
    brew: {
      gongfu: { temp: '83℃', ratio: '3g / 150ml', time: '15 秒快出，避免过浓偏苦' },
      mug: { temp: '85℃', ratio: '2.5g / 300ml', time: '静置 60 秒饮用，留三分之一续水' },
      cold: { temp: '常温软水', ratio: '4g / 500ml', time: '冷藏 4 小时，板栗甜感明显' }
    },
    seconds: 15,
    scores: { fresh: 94, aroma: 88, mellow: 78, gentle: 42 }
  },
  {
    id: 'luan-guapian',
    name: '六安瓜片',
    category: '绿茶',
    region: '江北茶区',
    origin: '安徽六安金寨县、裕安区、霍山县（核心齐云山）',
    standard: 'DB34/T 237 地理标志',
    cultivar: '大别山本地群体种',
    craft: '中国名茶唯一去芽去梗仅采单片成熟叶，以无烟红炭“拉老火”反复轰焙收尾。',
    flavor: '单片如瓜子、宝绿起霜，带标志性熟栗香与炭火甘香，极其耐泡不苦涩。',
    priceGuide: '日常口粮 160 至 350 元/斤，谷雨大片最见老火功力。',
    coldBrew: true,
    brew: {
      gongfu: { temp: '88℃', ratio: '3.5g / 150ml', time: '25 秒出汤，叶片成熟更耐高温' },
      mug: { temp: '88℃', ratio: '3g / 300ml', time: '焖泡 90 秒依然甘醇不苦' },
      cold: { temp: '常温软水', ratio: '5g / 500ml', time: '冷藏 5 小时，清甜带微焙香' }
    },
    seconds: 25,
    scores: { fresh: 84, aroma: 86, mellow: 85, gentle: 58 }
  },
  {
    id: 'enshi-yulu',
    name: '恩施玉露',
    category: '绿茶',
    region: '江南茶区',
    origin: '湖北恩施土家族苗族自治州（武陵山富硒区）',
    standard: 'DB42/T 610 地理标志',
    cultivar: '当地群体种、鄂茶14号',
    craft: '完整保留唐代古法“蒸青”工艺，100℃ 蒸汽短时杀青约 50 秒锁住叶绿素。',
    flavor: '针形紧细圆直，“干茶绿、汤色绿、叶底绿”三绿显著，鲜明海苔清香带清凉感。',
    priceGuide: '日常口粮 150 至 300 元/斤，喜欢清爽海苔鲜味者的宝藏绿茶。',
    coldBrew: true,
    brew: {
      gongfu: { temp: '80℃', ratio: '3g / 150ml', time: '20 秒出汤，观针形鲜绿舞动' },
      mug: { temp: '82℃', ratio: '3g / 300ml', time: '玻璃杯 75 秒即可饮用' },
      cold: { temp: '常温软水', ratio: '4g / 500ml', time: '冷藏 3.5 小时，海苔鲜甜像冰玉露' }
    },
    seconds: 20,
    scores: { fresh: 97, aroma: 84, mellow: 68, gentle: 48 }
  },
  {
    id: 'fuding-yinzhen',
    name: '福鼎白毫银针',
    category: '白茶',
    region: '华南茶区',
    origin: '福建宁德福鼎市（太姥山、点头镇等）',
    standard: 'GB/T 22291',
    cultivar: '福鼎大白茶、福鼎大毫茶纯单芽',
    craft: '仅采春茶肥壮单芽，不炒不揉，精细日光自然萎凋加低温文火干燥。',
    flavor: '满披银白茸毛如针，汤色浅杏黄清澈，毫香清鲜似鲜芦苇甜，入口丝滑。',
    priceGuide: '白茶塔尖品类，日常尝鲜推荐 30 至 50 克小罐装体验。',
    coldBrew: true,
    brew: {
      gongfu: { temp: '88℃', ratio: '4g / 150ml', time: '环壁轻注勿直冲芽头，25 秒出汤' },
      mug: { temp: '88℃', ratio: '3g / 300ml', time: '泡 120 秒满杯毫香甘甜' },
      cold: { temp: '常温软水', ratio: '4g / 500ml', time: '冷藏 5 小时，清甜如露' }
    },
    seconds: 25,
    scores: { fresh: 92, aroma: 82, mellow: 76, gentle: 78 }
  },
  {
    id: 'fuding-baimudan',
    name: '福鼎白牡丹',
    category: '白茶',
    region: '华南茶区',
    origin: '福建宁德福鼎市',
    standard: 'GB/T 22291',
    cultivar: '福鼎大白茶、福鼎大毫茶一芽一二叶',
    craft: '不炒不揉自然萎凋干燥，兼有芽头的鲜爽与叶片的丰厚花香。',
    flavor: '绿叶夹银毫形如花朵，花毫香馥郁、清甜鲜醇，是新白茶最具性价比的黄金等级。',
    priceGuide: '日常口粮 180 至 380 元/斤，自饮送礼皆宜。',
    coldBrew: true,
    brew: {
      gongfu: { temp: '92℃', ratio: '4g / 150ml', time: '首泡 15 秒，后续逐泡加 5 秒' },
      mug: { temp: '92℃', ratio: '3g / 300ml', time: '静置 90 秒饮用，清爽不涩' },
      cold: { temp: '常温软水', ratio: '5g / 500ml', time: '冷藏 5 小时，花香与甘甜兼得' }
    },
    seconds: 15,
    scores: { fresh: 84, aroma: 88, mellow: 82, gentle: 82 }
  },
  {
    id: 'fuding-shoumei',
    name: '福鼎老寿眉',
    category: '白茶',
    region: '华南茶区',
    origin: '福建宁德福鼎市',
    standard: 'GB/T 22291 / GB/T 31751',
    cultivar: '福鼎大白茶、菜茶群体种（一芽三四叶带梗）',
    craft: '萎凋干燥压饼后合规干仓陈化三年以上，糖类与果胶转化出枣香药香。',
    flavor: '汤色橙黄至琥珀透亮，枣香药香温和，甜润耐泡，极其适合焖泡和煮饮。',
    priceGuide: '日常口粮 120 至 280 元/斤，3 至 5 年陈秋寿眉饼性价比封神。',
    coldBrew: true,
    brew: {
      gongfu: { temp: '100℃', ratio: '5g / 140ml', time: '润茶 5 秒，正泡 12 秒出汤，尾水可煮' },
      mug: { temp: '98℃', ratio: '3g / 350ml', time: '保温杯或马克杯焖泡 3 分钟甘甜如枣汤' },
      cold: { temp: '常温软水', ratio: '5g / 500ml', time: '冷藏 6 小时，清甜似甘蔗水' }
    },
    seconds: 12,
    scores: { fresh: 56, aroma: 74, mellow: 92, gentle: 95 }
  },
  {
    id: 'junshan-yinzhen',
    name: '君山银针',
    category: '黄茶',
    region: '江南茶区',
    origin: '湖南岳阳洞庭湖君山岛',
    standard: 'GB/T 30766（黄茶）',
    cultivar: '君山优良群体选育中小叶种单芽',
    craft: '采摘严守“九不采”，经杀青、初烘、初包与复包双式“闷黄”及足火精制。',
    flavor: '芽头金黄披白毫称“金镶玉”，玻璃杯冲泡“三起三落”，清甜甘醇温和。',
    priceGuide: '产量稀少（黄茶仅占全国产量 0.7%），建议小规格品鉴体验。',
    coldBrew: false,
    brew: {
      gongfu: { temp: '88℃', ratio: '3g / 120ml', time: '25 秒出汤，清甜顺滑' },
      mug: { temp: '88℃', ratio: '3g / 250ml', time: '高透明玻璃杯加盖闷 3 分钟观“三起三落”' },
      cold: { temp: '常温软水', ratio: '4g / 500ml', time: '更推荐热泡赏景，冷泡亦可 5 小时' }
    },
    seconds: 25,
    scores: { fresh: 80, aroma: 76, mellow: 80, gentle: 84 }
  },
  {
    id: 'huoshan-huangya',
    name: '霍山黄芽',
    category: '黄茶',
    region: '江北茶区',
    origin: '安徽六安霍山县（太阳乡、大化坪镇大别山区）',
    standard: 'GB/T 30766（黄茶）',
    cultivar: '霍山本地群体种、迎春良种',
    craft: '高温快炒杀青、初烘后适度包闷黄化、复烘足干，闷黄程度较君山银针更轻灵。',
    flavor: '黄叶黄汤清澈明亮，鲜爽中带着温暖玉米甜香，比绿茶更不伤胃。',
    priceGuide: '日常口粮 180 至 360 元/斤，想喝绿茶但怕胃寒者的理想替代。',
    coldBrew: true,
    brew: {
      gongfu: { temp: '85℃', ratio: '3g / 140ml', time: '20 秒出汤，清鲜甜润' },
      mug: { temp: '85℃', ratio: '3g / 300ml', time: '静置 90 秒即可喝，温和不涩' },
      cold: { temp: '常温软水', ratio: '4g / 500ml', time: '冷藏 4 小时，甜润柔和' }
    },
    seconds: 20,
    scores: { fresh: 84, aroma: 78, mellow: 78, gentle: 80 }
  },
  {
    id: 'anxi-tieguanyin',
    name: '安溪铁观音',
    category: '乌龙茶（青茶）',
    region: '华南茶区',
    origin: '福建泉州安溪县（西坪、祥华、感德、长坑）',
    standard: 'GB/T 19598',
    cultivar: '铁观音（无性系中叶晚生种）',
    craft: '开面采经晒青、摇青、炒青、包揉成半球形，分清香型与传统炭焙浓香型。',
    flavor: '清香型兰花高香鲜爽（“观音韵”）；浓香型橙黄醇厚暖胃，七泡有余香。',
    priceGuide: '日常口粮 150 至 350 元/斤，秋茶香气最扬，春茶汤感最厚。',
    coldBrew: true,
    brew: {
      gongfu: { temp: '100℃', ratio: '7g / 120ml', time: '沸水快冲，10 秒出汤释放兰韵' },
      mug: { temp: '95℃', ratio: '3g / 350ml', time: '控制少投茶，60 秒喝清甜兰花香' },
      cold: { temp: '常温软水', ratio: '5g / 500ml', time: '选清香型冷藏 6 小时，极清爽解腻' }
    },
    seconds: 10,
    scores: { fresh: 74, aroma: 96, mellow: 82, gentle: 70 }
  },
  {
    id: 'wuyi-rougui',
    name: '武夷肉桂',
    category: '乌龙茶（青茶）',
    region: '华南茶区',
    origin: '福建南平武夷山市（正岩牛栏坑、马头岩、慧苑坑等）',
    standard: 'GB/T 18745',
    cultivar: '肉桂（原名玉桂，无性系中生种）',
    craft: '武夷岩茶传统精细做青加木炭走水焙、足火炭焙，重火功激发辛锐桂皮香。',
    flavor: '强烈辛锐桂皮香伴熟果或乳香，汤感厚重霸气有“岩韵”，极适合饭后醒神。',
    priceGuide: '半岩/洲茶口粮 260 至 500 元/斤；警惕假正岩“牛肉”天价坑。',
    coldBrew: false,
    brew: {
      gongfu: { temp: '100℃', ratio: '8g / 120ml', time: '沸水高冲，前两泡 5 至 8 秒即出' },
      mug: { temp: '100℃', ratio: '3g / 350ml', time: '少投茶 45 秒喝焦糖桂皮香' },
      cold: { temp: '常温软水', ratio: '5g / 500ml', time: '更宜滚水热泡激发岩韵火香' }
    },
    seconds: 8,
    scores: { fresh: 52, aroma: 98, mellow: 90, gentle: 76 }
  },
  {
    id: 'wuyi-dahongpao',
    name: '武夷大红袍',
    category: '乌龙茶（青茶）',
    region: '华南茶区',
    origin: '福建南平武夷山市',
    standard: 'GB/T 18745',
    cultivar: '纯种奇丹或肉桂/水仙/名丛大师拼配',
    craft: '武夷岩茶传统做青与炭焙精制，拼配大红袍强调香气与汤水圆润平衡。',
    flavor: '橙黄透亮，幽雅木质花香与熟果香交融，比肉桂更温润包容，岩骨花香显。',
    priceGuide: '日常口粮 200 至 450 元/斤，选大厂标准中火拼配大红袍最稳妥。',
    coldBrew: false,
    brew: {
      gongfu: { temp: '100℃', ratio: '8g / 120ml', time: '沸水环冲，8 秒快出，耐泡 8 巡以上' },
      mug: { temp: '100℃', ratio: '3g / 350ml', time: '60 秒即出醇厚熟果焙火香' },
      cold: { temp: '常温软水', ratio: '5g / 500ml', time: '中轻火款可冷藏 6 小时，炭香清爽' }
    },
    seconds: 8,
    scores: { fresh: 54, aroma: 92, mellow: 92, gentle: 80 }
  },
  {
    id: 'fenghuang-dancong',
    name: '凤凰单丛（鸭屎香 / 蜜兰香）',
    category: '乌龙茶（青茶）',
    region: '华南茶区',
    origin: '广东潮州潮安区凤凰镇（乌岽山核心）',
    standard: '国家地理标志产品',
    cultivar: '凤凰水仙群体优异单株选育',
    craft: '晒青、晾青、碰青摇青后杀青揉捻炭焙，讲究“一树一香”。',
    flavor: '鸭屎香（银花香）似金银花杏仁奶香；蜜兰香似烤番薯蜜叠幽兰香，冷泡封神。',
    priceGuide: '日常口粮 160 至 380 元/斤，避开浓重香精拼配茶，选自然高香。',
    coldBrew: true,
    brew: {
      gongfu: { temp: '100℃', ratio: '6g / 110ml', time: '沸水即冲即出（5 秒），千万别久闷' },
      mug: { temp: '95℃', ratio: '2.5g / 350ml', time: '严控少投茶，45 秒喝高扬花香' },
      cold: { temp: '常温软水', ratio: '5g / 500ml', time: '冷藏 6 小时，公认无糖冷泡天花板' }
    },
    seconds: 5,
    scores: { fresh: 64, aroma: 99, mellow: 84, gentle: 68 }
  },
  {
    id: 'dongding-oolong',
    name: '冻顶乌龙',
    category: '乌龙茶（青茶）',
    region: '华南茶区',
    origin: '中国台湾省南投县鹿谷乡冻顶山（海拔 600–1200m）',
    standard: '台湾原产地名茶体系',
    cultivar: '青心乌龙（软枝乌龙）',
    craft: '中度半发酵，经传统布包团揉成紧结半球形，并以精细木炭中重焙火定韵。',
    flavor: '汤色金黄琥珀，熟果蜜香、烤坚果与淡桂花木质韵并存，圆润生津喉韵长。',
    priceGuide: '日常口粮 260 至 500 元/斤，认准自然焙火甘润、无焦苦感。',
    coldBrew: true,
    brew: {
      gongfu: { temp: '98℃', ratio: '6g / 130ml', time: '温润展开半球后 15 秒出汤' },
      mug: { temp: '95℃', ratio: '3g / 350ml', time: '泡 90 秒，甜润烤坚果香迷人' },
      cold: { temp: '常温软水', ratio: '5g / 500ml', time: '冷藏 8 小时让紧结茶球充分舒展' }
    },
    seconds: 15,
    scores: { fresh: 60, aroma: 92, mellow: 90, gentle: 82 }
  },
  {
    id: 'qimen-hongcha',
    name: '祁门红茶',
    category: '红茶',
    region: '江南茶区',
    origin: '安徽黄山祁门县及周边',
    standard: 'GB/T 13738.2',
    cultivar: '祁门槠叶种',
    craft: '传统工夫红茶初制（萎凋/揉捻/发酵/干燥）叠加精细筛分拼配复火。',
    flavor: '国际盛誉“祁门香”：似玫瑰花香、熟苹果与蜜糖复合清甜，细柔优雅。',
    priceGuide: '日常口粮 160 至 340 元/斤，工夫红茶与香螺口粮性价比皆优。',
    coldBrew: true,
    brew: {
      gongfu: { temp: '90℃', ratio: '3.5g / 130ml', time: '12 秒出汤，避免沸水烫出酸涩' },
      mug: { temp: '90℃', ratio: '3g / 300ml', time: '泡 45 秒直饮，或加牛奶变身鲜奶茶' },
      cold: { temp: '常温软水', ratio: '4g / 500ml', time: '冷藏 5 小时，清甜玫瑰蜜韵' }
    },
    seconds: 12,
    scores: { fresh: 54, aroma: 92, mellow: 88, gentle: 90 }
  },
  {
    id: 'zhengshan-xiaozhong',
    name: '武夷正山小种',
    category: '红茶',
    region: '华南茶区',
    origin: '福建武夷山市星村镇桐木村国家级自然保护区',
    standard: 'GB/T 13738.3',
    cultivar: '武夷山本地中小叶群体种',
    craft: '世界红茶鼻祖；传统以马尾松烟熏焙出松烟桂圆香，现代亦有无烟花果香版。',
    flavor: '传统款带迷人松烟香与桂圆干甜汤；无烟款花果蜜甜清雅，暖胃顺滑。',
    priceGuide: '日常口粮 180 至 380 元/斤，选明白标注“传统烟熏”或“无烟”的透明款。',
    coldBrew: true,
    brew: {
      gongfu: { temp: '92℃', ratio: '4g / 130ml', time: '10 秒快出，感受桂圆汤甜滑感' },
      mug: { temp: '92℃', ratio: '3g / 300ml', time: '泡 60 秒即成秋冬暖手神器' },
      cold: { temp: '常温软水', ratio: '4g / 500ml', time: '选无烟小种冷藏 5 小时，甜似冰蜜桃' }
    },
    seconds: 10,
    scores: { fresh: 48, aroma: 88, mellow: 92, gentle: 94 }
  },
  {
    id: 'yunnan-dianhong',
    name: '云南滇红工夫',
    category: '红茶',
    region: '西南茶区',
    origin: '云南临沧凤庆、保山、普洱、西双版纳',
    standard: 'GB/T 13738.2',
    cultivar: '云南大叶种（凤庆大叶种等）',
    craft: '大叶种全发酵工夫红茶，条索肥硕金毫显露，内含物极丰。',
    flavor: '浓郁烤红薯蜜糖香，汤色红艳挂金圈，滋味浓强饱满、耐泡度远超普通红茶。',
    priceGuide: '日常口粮 100 至 240 元/斤，全网质价比最高的暖胃口粮红茶之一。',
    coldBrew: true,
    brew: {
      gongfu: { temp: '90℃', ratio: '4g / 140ml', time: '10 秒快出，芽头嫩款水温可降至 88℃' },
      mug: { temp: '90℃', ratio: '3g / 350ml', time: '泡 45 秒甘甜饱满，做港式奶茶基底绝配' },
      cold: { temp: '常温软水', ratio: '4g / 500ml', time: '冷藏 5 小时，蜜甜厚实不发涩' }
    },
    seconds: 10,
    scores: { fresh: 44, aroma: 84, mellow: 95, gentle: 92 }
  },
  {
    id: 'yingde-hongcha',
    name: '英德红茶（英红九号）',
    category: '红茶',
    region: '华南茶区',
    origin: '广东清远英德市',
    standard: 'GH/T 1243',
    cultivar: '英红九号（广东省农科院选育大叶特优良种）',
    craft: '现代清洁化连续化红茶工艺，分金毫、金毛毫、红条茶等级。',
    flavor: '外形金毫满披，汤色红亮，独具“蔗甜兰韵”复合香，鲜爽浓强兼备。',
    priceGuide: '日常口粮 120 至 280 元/斤，品质高度稳定，新手零踩雷。',
    coldBrew: true,
    brew: {
      gongfu: { temp: '92℃', ratio: '4g / 140ml', time: '12 秒出汤，甘蔗般清甜扑面' },
      mug: { temp: '92℃', ratio: '3g / 350ml', time: '泡 50 秒直饮或做冰柠红茶俱佳' },
      cold: { temp: '常温软水', ratio: '4g / 500ml', time: '冷藏 5 小时，清甜爽口毫无苦味' }
    },
    seconds: 12,
    scores: { fresh: 56, aroma: 88, mellow: 92, gentle: 92 }
  },
  {
    id: 'puer-shengcha',
    name: '云南普洱生茶',
    category: '黑茶',
    region: '西南茶区',
    origin: '云南西双版纳（易武、勐海）、临沧、普洱等普洱茶地标产区',
    standard: 'GB/T 22111-2008',
    cultivar: '云南大叶种（勐海、勐库、易武群体种）',
    craft: '低温杀青保留活性、揉捻日光晒干成晒青毛茶，未经人工渥堆直接蒸压自然陈化。',
    flavor: '新茶花蜜山野香清冽、回甘生津极快；经年干仓陈化渐转梅子香、樟香与醇厚木质甜。',
    priceGuide: '大厂拼配口粮生饼 120 至 320 元/357g，先喝懂回甘与耐泡度，不必盲追天价单株。',
    coldBrew: false,
    brew: {
      gongfu: { temp: '96℃', ratio: '6g / 140ml', time: '润茶 5 秒，前三泡 6 至 8 秒快出防苦涩' },
      mug: { temp: '95℃', ratio: '2.5g / 350ml', time: '严控少投茶，静置 50 秒感受清冽回甘' },
      cold: { temp: '常温软水', ratio: '4g / 500ml', time: '新生普可冷藏 5 小时解腻生津，老生普宜热泡' }
    },
    seconds: 8,
    scores: { fresh: 78, aroma: 86, mellow: 92, gentle: 56 }
  },
  {
    id: 'puer-shucha',
    name: '云南普洱熟茶',
    category: '黑茶',
    region: '西南茶区',
    origin: '云南普洱、西双版纳、临沧等普洱茶地标产区',
    standard: 'GB/T 22111-2008',
    cultivar: '云南大叶种晒青毛茶',
    craft: '以晒青毛茶经人工控温控湿“渥堆”后发酵精制，散茶或紧压成饼砖沱。',
    flavor: '红浓明亮似红酒，陈香、糯甜、枣香圆润顺滑，饭后刮油解腻暖胃第一名。',
    priceGuide: '大厂口粮饼 90 至 220 元/357g，认准无堆味无霉味，不必追天价老茶。',
    coldBrew: false,
    brew: {
      gongfu: { temp: '100℃', ratio: '6g / 140ml', time: '先沸水润茶 10 秒倒掉，正泡 10 秒出汤' },
      mug: { temp: '100℃', ratio: '4g / 350ml', time: '沸水泡 90 秒，久泡不涩，可配胎菊作菊普' },
      cold: { temp: '热萃兑凉', ratio: '5g / 500ml', time: '先少许沸水醒茶 1 分钟再加凉水冰镇' }
    },
    seconds: 10,
    scores: { fresh: 24, aroma: 62, mellow: 98, gentle: 99 }
  },
  {
    id: 'anhua-fuzhuan',
    name: '安化茯砖茶',
    category: '黑茶',
    region: '江南茶区',
    origin: '湖南益阳安化县',
    standard: 'GB/T 9833.3',
    cultivar: '安化当地中小叶群体种及良种',
    craft: '紧压砖茶经烘房控温控湿“发花”，自然滋生有益优势菌冠突散囊菌（“金花”）。',
    flavor: '砖内满布金黄色菌花，独有干爽菌花香，汤色橙红透亮，极其解油腻。',
    priceGuide: '日常口粮 80 至 200 元/斤，家里常备火锅烧烤后煮一壶极舒坦。',
    coldBrew: false,
    brew: {
      gongfu: { temp: '100℃', ratio: '5g / 150ml', time: '先润茶 15 秒，正泡 15 秒出汤' },
      mug: { temp: '100℃', ratio: '4g / 350ml', time: '沸水焖泡 2 分钟或小壶煮 3 分钟最佳' },
      cold: { temp: '热煮放凉', ratio: '5g / 500ml', time: '煮沸 3 分钟滤出冰镇，解腻胜过冰阔落' }
    },
    seconds: 15,
    scores: { fresh: 28, aroma: 68, mellow: 94, gentle: 98 }
  },
  {
    id: 'guangxi-liubao',
    name: '广西六堡茶',
    category: '黑茶',
    region: '华南茶区',
    origin: '广西梧州苍梧县六堡镇及周边',
    standard: 'GB/T 32719.4-2016',
    cultivar: '广西苍梧本地茶种及大中叶良种',
    craft: '黑茶后发酵工艺，传统经蒸压入篓陈化，成就“船舱茶”百年海外声望。',
    flavor: '典型“红、浓、陈、醇”四绝，优质陈茶带迷人槟榔香与木质甘甜，祛湿顺口。',
    priceGuide: '日常口粮 100 至 260 元/斤，散装或小盒陈化 3 至 5 年即可日常畅饮。',
    coldBrew: false,
    brew: {
      gongfu: { temp: '100℃', ratio: '5g / 140ml', time: '先润茶 10 秒，正泡 12 秒出汤' },
      mug: { temp: '100℃', ratio: '4g / 350ml', time: '保温杯或大杯沸水焖泡 2 分钟醇厚生津' },
      cold: { temp: '热萃冰镇', ratio: '5g / 500ml', time: '热泡浓汤兑凉水冰镇，岭南消暑良方' }
    },
    seconds: 12,
    scores: { fresh: 26, aroma: 66, mellow: 96, gentle: 98 }
  },
  {
    id: 'fuzhou-jasmine',
    name: '福州茉莉花茶',
    category: '再加工花茶',
    region: '华南茶区',
    origin: '福建福州市（国家级非遗、地理标志产品）',
    standard: 'GB/T 22292-2017',
    cultivar: '优质烘青绿茶茶坯 + 福州单瓣/双瓣鲜茉莉',
    craft: '鲜花夜晚吐香与绿茶茶坯层层“窨制”，经多次复窨筛花，达到“见茶不见花”。',
    flavor: '既有绿茶冰糖鲜甜，又有鲜灵不腻的真茉莉芬芳，老少通吃、冷热皆封神。',
    priceGuide: '日常口粮 160 至 340 元/斤，认准四窨以上且花香融于茶汤而非香精刺鼻。',
    coldBrew: true,
    brew: {
      gongfu: { temp: '88℃', ratio: '3.5g / 130ml', time: '12 秒快出，闻盖香鲜灵扑鼻' },
      mug: { temp: '88℃', ratio: '3g / 300ml', time: '加盖焖 60 秒再掀盖闻香，满桌清芬' },
      cold: { temp: '常温软水', ratio: '4g / 500ml', time: '冷藏 4 小时，零糖顶级冰镇茉莉清茶' }
    },
    seconds: 12,
    scores: { fresh: 88, aroma: 98, mellow: 76, gentle: 64 }
  },
  {
    id: 'xinhui-chenpi',
    name: '新会陈皮（陈皮白茶 / 小青柑）',
    category: '新会陈皮',
    region: '华南茶区',
    origin: '广东江门新会区银洲湖一线核心产区（梅江、天马、茶坑、东甲、西甲）',
    standard: '国家地理标志保护产品（新会陈皮）',
    cultivar: '茶枝柑（新会大红柑、圈枝柑与驳枝柑）',
    craft: '三瓣开皮、天然日光生晒并遵循“陈久者良”干仓陈化三年以上成陈皮，常与老寿眉白茶或熟普拼配冲煮。',
    flavor: '油胞饱满、清雅柑果香随年份渐转甜润药香与陈香；配白茶中和寒凉，配熟普顺气解腻。',
    priceGuide: '日常泡茶优选 3 至 10 年规范干仓天马/茶坑二红或大红皮；警惕非新会外地柑工艺做旧黑皮。',
    coldBrew: false,
    brew: {
      gongfu: { temp: '100℃', ratio: '3至5g陈皮（可加3g白茶或熟普） / 150ml', time: '沸水快速醒皮 5 至 10 秒倒掉，前三泡闷 30 至 60 秒出汤' },
      mug: { temp: '100℃', ratio: '1小瓣陈皮 + 3g老寿眉 / 350ml', time: '保温杯或陶壶小火慢煮 10 至 15 分钟，柑甜药香尽出' },
      cold: { temp: '热煮放凉', ratio: '4g陈皮 + 4g白牡丹 / 600ml', time: '先沸水煮出柑香滤渣放凉冰镇，夏日清润生津' }
    },
    seconds: 30,
    scores: { fresh: 42, aroma: 96, mellow: 94, gentle: 99 }
  }
];

/* Exact official 44 UNESCO 2022 items verified against ihchina.cn (39 crafts + 5 customs, 15 provinces) */
export const UNESCO_44_ITEMS = [
  { id: 1, name: '绿茶制作技艺（西湖龙井）', province: '浙江', year: 2008, group: '绿茶技艺' },
  { id: 2, name: '绿茶制作技艺（婺州举岩制作技艺）', province: '浙江', year: 2008, group: '绿茶技艺' },
  { id: 3, name: '绿茶制作技艺（紫笋茶制作技艺）', province: '浙江', year: 2011, group: '绿茶技艺' },
  { id: 4, name: '绿茶制作技艺（安吉白茶制作技艺）', province: '浙江', year: 2011, group: '绿茶技艺' },
  { id: 5, name: '绿茶制作技艺（黄山毛峰）', province: '安徽', year: 2008, group: '绿茶技艺' },
  { id: 6, name: '绿茶制作技艺（太平猴魁）', province: '安徽', year: 2008, group: '绿茶技艺' },
  { id: 7, name: '绿茶制作技艺（六安瓜片）', province: '安徽', year: 2008, group: '绿茶技艺' },
  { id: 8, name: '绿茶制作技艺（碧螺春制作技艺）', province: '江苏', year: 2011, group: '绿茶技艺' },
  { id: 9, name: '绿茶制作技艺（雨花茶制作技艺）', province: '江苏', year: 2021, group: '绿茶技艺' },
  { id: 10, name: '绿茶制作技艺（赣南客家擂茶制作技艺）', province: '江西', year: 2014, group: '绿茶技艺' },
  { id: 11, name: '绿茶制作技艺（婺源绿茶制作技艺）', province: '江西', year: 2014, group: '绿茶技艺' },
  { id: 12, name: '绿茶制作技艺（信阳毛尖茶制作技艺）', province: '河南', year: 2014, group: '绿茶技艺' },
  { id: 13, name: '绿茶制作技艺（恩施玉露制作技艺）', province: '湖北', year: 2014, group: '绿茶技艺' },
  { id: 14, name: '绿茶制作技艺（都匀毛尖茶制作技艺）', province: '贵州', year: 2014, group: '绿茶技艺' },
  { id: 15, name: '绿茶制作技艺（蒙山茶传统制作技艺）', province: '四川', year: 2021, group: '绿茶技艺' },
  { id: 16, name: '红茶制作技艺（祁门红茶制作技艺）', province: '安徽', year: 2008, group: '红茶技艺' },
  { id: 17, name: '红茶制作技艺（滇红茶制作技艺）', province: '云南', year: 2014, group: '红茶技艺' },
  { id: 18, name: '红茶制作技艺（坦洋工夫茶制作技艺）', province: '福建', year: 2021, group: '红茶技艺' },
  { id: 19, name: '红茶制作技艺（宁红茶制作技艺）', province: '江西', year: 2021, group: '红茶技艺' },
  { id: 20, name: '武夷岩茶（大红袍）制作技艺', province: '福建', year: 2006, group: '乌龙茶技艺' },
  { id: 21, name: '乌龙茶制作技艺（铁观音制作技艺）', province: '福建', year: 2008, group: '乌龙茶技艺' },
  { id: 22, name: '乌龙茶制作技艺（漳平水仙茶制作技艺）', province: '福建', year: 2021, group: '乌龙茶技艺' },
  { id: 23, name: '白茶制作技艺（福鼎白茶制作技艺）', province: '福建', year: 2011, group: '白茶与黄茶技艺' },
  { id: 24, name: '黄茶制作技艺（君山银针茶制作技艺）', province: '湖南', year: 2021, group: '白茶与黄茶技艺' },
  { id: 25, name: '黑茶制作技艺（千两茶制作技艺）', province: '湖南', year: 2008, group: '黑茶与普洱技艺' },
  { id: 26, name: '黑茶制作技艺（茯砖茶制作技艺）', province: '湖南', year: 2008, group: '黑茶与普洱技艺' },
  { id: 27, name: '黑茶制作技艺（南路边茶制作技艺）', province: '四川', year: 2008, group: '黑茶与普洱技艺' },
  { id: 28, name: '普洱茶制作技艺（贡茶制作技艺）', province: '云南', year: 2008, group: '黑茶与普洱技艺' },
  { id: 29, name: '普洱茶制作技艺（大益茶制作技艺）', province: '云南', year: 2008, group: '黑茶与普洱技艺' },
  { id: 30, name: '黑茶制作技艺（下关沱茶制作技艺）', province: '云南', year: 2011, group: '黑茶与普洱技艺' },
  { id: 31, name: '黑茶制作技艺（赵李桥砖茶制作技艺）', province: '湖北', year: 2014, group: '黑茶与普洱技艺' },
  { id: 32, name: '黑茶制作技艺（六堡茶制作技艺）', province: '广西', year: 2014, group: '黑茶与普洱技艺' },
  { id: 33, name: '黑茶制作技艺（长盛川青砖茶制作技艺）', province: '湖北', year: 2021, group: '黑茶与普洱技艺' },
  { id: 34, name: '黑茶制作技艺（咸阳茯茶制作技艺）', province: '陕西', year: 2021, group: '黑茶与普洱技艺' },
  { id: 35, name: '花茶制作技艺（张一元茉莉花茶制作技艺）', province: '北京', year: 2008, group: '花茶与其他技艺' },
  { id: 36, name: '花茶制作技艺（吴裕泰茉莉花茶制作技艺）', province: '北京', year: 2011, group: '花茶与其他技艺' },
  { id: 37, name: '花茶制作技艺（福州茉莉花茶窨制工艺）', province: '福建', year: 2014, group: '花茶与其他技艺' },
  { id: 38, name: '茶点制作技艺（富春茶点制作技艺）', province: '江苏', year: 2008, group: '花茶与其他技艺' },
  { id: 39, name: '德昂族酸茶制作技艺', province: '云南', year: 2021, group: '花茶与其他技艺' },
  { id: 40, name: '庙会（赶茶场）', province: '浙江', year: 2008, group: '5 项相关茶俗' },
  { id: 41, name: '径山茶宴', province: '浙江', year: 2011, group: '5 项相关茶俗' },
  { id: 42, name: '茶艺（潮州工夫茶艺）', province: '广东', year: 2008, group: '5 项相关茶俗' },
  { id: 43, name: '茶俗（白族三道茶）', province: '云南', year: 2014, group: '5 项相关茶俗' },
  { id: 44, name: '茶俗（瑶族油茶习俗）', province: '广西', year: 2021, group: '5 项相关茶俗' }
];

export const SOLAR_TERMS_TEA = [
  {
    id: 'lichun',
    name: '立春',
    month: 2,
    range: '2月上旬',
    season: '春生',
    farmNote: '海南白沙、四川宜宾与云南低海拔早春茶园陆续开园，拉开中国春茶季序幕。',
    pickTea: '福州茉莉花茶 / 云南早春绿茶',
    drinkTip: '早春乍暖还寒，上午喝一杯鲜灵茉莉花茶疏朗春困，比浓绿茶更温和不刺激。'
  },
  {
    id: 'jingzhe',
    name: '惊蛰',
    month: 3,
    range: '3月上旬',
    season: '春生',
    farmNote: '日均温稳定跨过 10℃，浙江龙井43、苏州洞庭碧螺春、湖北恩施与陕西紫阳陆续萌芽开采。',
    pickTea: '西湖龙井（早生）/ 恩施玉露',
    drinkTip: '82℃ 软水轻泡新茶，感受整冬积蓄的氨基酸鲜甜，切忌沸水闷熟嫩芽。'
  },
  {
    id: 'qingming',
    name: '清明',
    month: 4,
    range: '4月上旬',
    season: '春生',
    farmNote: '江南与江北明前春茶迎来年度高峰：西湖龙井、碧螺春、黄山毛峰、信阳毛尖、福鼎白毫银针集中上市。',
    pickTea: '黄山毛峰 / 福鼎白牡丹',
    drinkTip: '清明前后买口粮不必死磕高价头采单芽，一芽一二叶的白牡丹和毛峰香高耐泡。'
  },
  {
    id: 'guyu',
    name: '谷雨',
    month: 4,
    range: '4月下旬',
    season: '暮春',
    farmNote: '六安瓜片大面积采单片，山东日照露天春茶开园；武夷岩茶与安溪铁观音进入“开面采”黄金窗口。',
    pickTea: '六安瓜片 / 安溪清香铁观音',
    drinkTip: '雨前与谷雨茶内含物质最丰厚，是一年当中囤购大众口粮绿茶性价比最高的节点。'
  },
  {
    id: 'lixia',
    name: '立夏',
    month: 5,
    range: '5月上旬',
    season: '夏长',
    farmNote: '武夷岩茶与安溪春铁观音集中制作焙火，山东日照崂山春茶采收，全年名优春茶圆满收官。',
    pickTea: '信阳毛尖 / 凤凰单丛冷泡',
    drinkTip: '气温攀升，开始启用 500ml 矿泉水瓶冷泡法：5 克单丛或绿茶冷藏 5 小时，零糖解暑。'
  },
  {
    id: 'xiaoman',
    name: '小满',
    month: 5,
    range: '5月下旬',
    season: '夏长',
    farmNote: '春茶精制与武夷岩茶走水焙全面展开，南方湿热渐起，夏茶多酚含量升高适制红茶黑茶。',
    pickTea: '福鼎白牡丹冷泡 / 广西六堡茶',
    drinkTip: '江南岭南梅雨湿气重，上午喝冷泡白茶清润，午后饭后喝一杯熟化六堡祛湿解腻。'
  },
  {
    id: 'xiaoshu',
    name: '小暑',
    month: 7,
    range: '7月上旬',
    season: '盛夏',
    farmNote: '福州与横州伏天茉莉花迎盛花期，气温越高花香越浓，“三伏窨花”造就全年最香茉莉花茶。',
    pickTea: '福州茉莉花茶冷泡 / 霍山黄芽',
    drinkTip: '办公室常备一瓶冰镇冷泡茉莉花茶，3 毛钱成本吊打瓶装饮料，清爽提神无负担。'
  },
  {
    id: 'liqiu',
    name: '立秋',
    month: 8,
    range: '8月上旬',
    season: '秋收',
    farmNote: '秋茶季启幕，昼夜温差拉大，茶树芳香物质重新富集，福建、广东乌龙与白茶产区筹备秋采。',
    pickTea: '凤凰单丛蜜兰香 / 冻顶乌龙',
    drinkTip: '夏秋之交余热未消又添秋燥，不寒不热的半发酵乌龙茶最贴合身体节律。'
  },
  {
    id: 'bailu',
    name: '白露',
    month: 9,
    range: '9月上旬',
    season: '秋收',
    farmNote: '“春茶苦、夏茶涩，要好喝，秋白露”：福鼎白露寿眉与安溪秋铁观音迎来香气天花板。',
    pickTea: '福鼎白露寿眉 / 秋韵铁观音',
    drinkTip: '白露茶既具秋日高扬甜香又价格亲民，极适合买两饼压箱慢慢喝到冬天。'
  },
  {
    id: 'hanlu',
    name: '寒露',
    month: 10,
    range: '10月上旬',
    season: '深秋',
    farmNote: '安溪秋铁观音与武夷岩茶复焙完成，北方茶园逐步封园休眠，茶农开始施冬季基肥。',
    pickTea: '武夷大红袍 / 祁门红茶',
    drinkTip: '秋风转凉，换上中火炭焙大红袍或花蜜香祁门红茶，温润甘醇护脾胃。'
  },
  {
    id: 'lidong',
    name: '立冬',
    month: 11,
    range: '11月上旬',
    season: '冬藏',
    farmNote: '全国大部茶园进入冬季休眠养精蓄锐期，海南极早春茶区开始零星萌动。',
    pickTea: '云南滇红工夫 / 三年陈老寿眉',
    drinkTip: '全发酵红茶配少许热牛奶可自制高香鲜奶茶；老寿眉装进保温杯焖泡半小时甜似枣汤。'
  },
  {
    id: 'daxue',
    name: '大雪',
    month: 12,
    range: '12月上旬至冬至',
    season: '冬藏',
    farmNote: '高寒茶园覆霜休眠、病虫害自然消减，正是次年春茶积累氨基酸的蓄力黄金期。',
    pickTea: '安化金花茯砖 / 云南普洱熟茶 / 甘肃罐罐茶',
    drinkTip: '天寒肉食火锅多，用小陶壶沸水煮 5 克熟普或茯砖，加两颗去核红枣，暖胃解腻满屋生香。'
  }
];
