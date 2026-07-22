// 《晋阳劫：孤城弈》剧情节点数据
// 节点 ID、跳转、评分与结局判定严格遵循 01_策划文档/16_剧情节点与跳转规格.md
// video 字段严格绑定 01_策划文档/04_视频素材生产表.md 的 59 个成片文件名
// UI 文案遵循 01_策划文档/13_UI文案与界面状态.md
window.JINYANG_STORY = {
  "title": "晋阳劫：孤城弈",
  "subtitle": "三件残物，三段互不相通的晋阳记忆。",
  "version": "1.0.0",
  "startNode": "common_prologue",
  "roleSelectNode": "common_role_select",
  "storageKey": "jinyang-three-remnants-save-v1",
  "roles": {
    "zhao": {
      "key": "zhao",
      "name": "赵怀忠",
      "relic": "甲胄残片",
      "identity": "北汉守城军官",
      "theme": "水门、军报与民坊",
      "desc": "969 年，守城军官在水门与军报之间取舍。"
    },
    "qian": {
      "key": "qian",
      "name": "钱百万",
      "relic": "粮账残页",
      "identity": "晋阳粮商",
      "theme": "军需、饥民与账簿",
      "desc": "979 年，城内粮商在军需、饥民和账簿之间取舍。"
    },
    "sun": {
      "key": "sun",
      "name": "孙离",
      "relic": "断封密信",
      "identity": "宋军低阶小吏",
      "theme": "接收、迁民与残档",
      "desc": "979 年降城之后，宋军小吏在接收、迁民和残档之间取舍。"
    }
  },
  // 结局文案：13_UI文案与界面状态.md
  "endings": {
    "zhao_end_guard": { "title": "临水守将", "line": "军报记录了水门之守，也记录了城中人怎样熬过那一夜。" },
    "zhao_end_survivor": { "title": "断甲残生", "line": "甲片留在残墙下，姓名退到传闻之后。" },
    "zhao_end_false_record": { "title": "名册失真", "line": "胜败之外，最先被改写的是一页军籍。" },
    "qian_end_benevolent": { "title": "仁商民碑", "line": "账簿没有救下城池，却让巷口的人记住了一碗米。" },
    "qian_end_migrant": { "title": "背粮迁洛", "line": "迁徙路上，粮袋比名声更沉。" },
    "qian_end_slandered": { "title": "朱批奸商", "line": "朱笔落下时，账册成了最冷的证词。" },
    "sun_end_merit": { "title": "勋籍留名", "line": "军籍留下功名，也留下沉默。" },
    "sun_end_witness": { "title": "残档证人", "line": "一份副本没有阻止火与水，却让后世多了一条线索。" },
    "sun_end_fugitive": { "title": "无名逃亡", "line": "他从名册里消失，只把密信沉入水声。" }
  },
  "nodes": {
    // ========== 公共节点 ==========
    "common_prologue": {
      "id": "common_prologue",
      "number": "001",
      "video": "成片001_总序章_晋阳残档开启.mp4",
      "role": "common",
      "type": "prologue",
      "title": "总序章",
      "summary": "晋阳旧城的水声、灰烬和残页，被重新归档。",
      "next": "common_role_select"
    },
    "common_role_select": {
      "id": "common_role_select",
      "number": "002",
      "video": "成片002_人物选择_三件遗物.mp4",
      "role": "common",
      "type": "roleSelect",
      "act": "残档 01 / 选择人物",
      "title": "选择一件残物",
      "summary": "三条人物线彼此独立。进入后，本轮无法中途切换人物。",
      "footnote": "选择人物不是选择阵营，而是选择一份被保存下来的历史证词。",
      "options": [
        { "key": "zhao", "label": "甲胄残片", "detail": "969 年，守城军官在水门与军报之间取舍。", "target": "zhao_intro" },
        { "key": "qian", "label": "粮账残页", "detail": "979 年，城内粮商在军需、饥民和账簿之间取舍。", "target": "qian_intro" },
        { "key": "sun", "label": "断封密信", "detail": "979 年降城之后，宋军小吏在接收、迁民和残档之间取舍。", "target": "sun_intro" }
      ]
    },

    // ========== 赵怀忠线 ==========
    "zhao_intro": {
      "id": "zhao_intro",
      "number": "003",
      "video": "成片003_赵怀忠01_开宝围城前情.mp4",
      "role": "zhao",
      "type": "intro",
      "title": "开宝围城前情",
      "summary": "969 年，宋军围城，赵怀忠登城。",
      "next": "zhao_m1_choice"
    },
    "zhao_m1_choice": {
      "id": "zhao_m1_choice",
      "number": "004",
      "video": "成片004_赵怀忠02_第一幕汾水逼城.mp4",
      "role": "zhao",
      "type": "choice",
      "act": "第一幕 · 汾水逼城",
      "title": "第一幕 · 汾水逼城",
      "summary": "水门告急，水门与民坊同时受压。",
      "options": [
        { "key": "A", "label": "守水门", "target": "zhao_m1_a", "score": { "duty": 1 } },
        { "key": "B", "label": "回援民坊", "target": "zhao_m1_b", "score": { "compassion": 1 } }
      ]
    },
    "zhao_m1_a": {
      "id": "zhao_m1_a",
      "number": "005",
      "video": "成片005_赵怀忠03_选择守水门.mp4",
      "role": "zhao",
      "type": "result",
      "title": "选择守水门",
      "summary": "死守水门，断梁顶闸。",
      "next": "zhao_m2_choice"
    },
    "zhao_m1_b": {
      "id": "zhao_m1_b",
      "number": "006",
      "video": "成片006_赵怀忠04_选择回援民坊.mp4",
      "role": "zhao",
      "type": "result",
      "title": "选择回援民坊",
      "summary": "救民坊但水门更险。",
      "next": "zhao_m2_choice"
    },
    "zhao_m2_choice": {
      "id": "zhao_m2_choice",
      "number": "007",
      "video": "成片007_赵怀忠05_第二幕宋营疫病夜议.mp4",
      "role": "zhao",
      "type": "choice",
      "act": "第二幕 · 宋营疫病夜议",
      "title": "第二幕 · 宋营疫病夜议",
      "summary": "得知宋营疫病与援军传闻。",
      "options": [
        { "key": "A", "label": "夜袭宋营", "target": "zhao_m2_a", "score": { "risk": 1 } },
        { "key": "B", "label": "固守待援", "target": "zhao_m2_b", "score": { "duty": 1 } }
      ]
    },
    "zhao_m2_a": {
      "id": "zhao_m2_a",
      "number": "008",
      "video": "成片008_赵怀忠06_选择夜袭宋营.mp4",
      "role": "zhao",
      "type": "result",
      "title": "选择夜袭宋营",
      "summary": "冒险出击，营栅火乱。",
      "next": "zhao_m3_choice"
    },
    "zhao_m2_b": {
      "id": "zhao_m2_b",
      "number": "009",
      "video": "成片009_赵怀忠07_选择固守待援.mp4",
      "role": "zhao",
      "type": "result",
      "title": "选择固守待援",
      "summary": "稳守城防，加固女墙。",
      "next": "zhao_m3_choice"
    },
    "zhao_m3_choice": {
      "id": "zhao_m3_choice",
      "number": "010",
      "video": "成片010_赵怀忠08_第三幕火舟逼门.mp4",
      "role": "zhao",
      "type": "choice",
      "act": "第三幕 · 火舟逼门",
      "title": "第三幕 · 火舟逼门",
      "summary": "水上火攻逼近城门。",
      "options": [
        { "key": "A", "label": "焚舟反击", "target": "zhao_m3_a", "score": { "risk": 1 } },
        { "key": "B", "label": "封门保城", "target": "zhao_m3_b", "score": { "duty": 1 } }
      ]
    },
    "zhao_m3_a": {
      "id": "zhao_m3_a",
      "number": "011",
      "video": "成片011_赵怀忠09_选择焚舟反击.mp4",
      "role": "zhao",
      "type": "result",
      "title": "选择焚舟反击",
      "summary": "水火反击，火舟偏航。",
      "next": "zhao_m4_choice"
    },
    "zhao_m3_b": {
      "id": "zhao_m3_b",
      "number": "012",
      "video": "成片012_赵怀忠10_选择封门保城.mp4",
      "role": "zhao",
      "type": "result",
      "title": "选择封门保城",
      "summary": "封门求稳，门内沉默。",
      "next": "zhao_m4_choice"
    },
    "zhao_m4_choice": {
      "id": "zhao_m4_choice",
      "number": "013",
      "video": "成片013_赵怀忠11_第四幕流民与军粮.mp4",
      "role": "zhao",
      "type": "choice",
      "act": "第四幕 · 流民与军粮",
      "title": "第四幕 · 流民与军粮",
      "summary": "城内粮秩序与流民压力。",
      "options": [
        { "key": "A", "label": "收容流民", "target": "zhao_m4_a", "score": { "compassion": 1 } },
        { "key": "B", "label": "拒收保粮", "target": "zhao_m4_b", "score": { "duty": 1 } }
      ]
    },
    "zhao_m4_a": {
      "id": "zhao_m4_a",
      "number": "014",
      "video": "成片014_赵怀忠12_选择收容流民.mp4",
      "role": "zhao",
      "type": "result",
      "title": "选择收容流民",
      "summary": "冒险开小门，半袋军粮。",
      "next": "zhao_m5_choice"
    },
    "zhao_m4_b": {
      "id": "zhao_m4_b",
      "number": "015",
      "video": "成片015_赵怀忠13_选择拒收保粮.mp4",
      "role": "zhao",
      "type": "result",
      "title": "选择拒收保粮",
      "summary": "闭门保军粮，粮仓沉默。",
      "next": "zhao_m5_choice"
    },
    "zhao_m5_choice": {
      "id": "zhao_m5_choice",
      "number": "016",
      "video": "成片016_赵怀忠14_第五幕撤军前夜军报.mp4",
      "role": "zhao",
      "type": "choice",
      "act": "第五幕 · 撤军前夜军报",
      "title": "第五幕 · 撤军前夜军报",
      "summary": "宋军撤意显现，军报如何写。",
      "options": [
        { "key": "A", "label": "如实记录水攻", "target": "zhao_m5_a", "score": { "truth": 1 } },
        { "key": "B", "label": "写成大捷", "target": "zhao_m5_b", "score": { "falseRecord": 1 } }
      ]
    },
    "zhao_m5_a": {
      "id": "zhao_m5_a",
      "number": "017",
      "video": "成片017_赵怀忠15_选择如实军报.mp4",
      "role": "zhao",
      "type": "result",
      "title": "选择如实军报",
      "summary": "功过并存，将领冷眼。",
      "resolver": "zhao"
    },
    "zhao_m5_b": {
      "id": "zhao_m5_b",
      "number": "018",
      "video": "成片018_赵怀忠16_选择粉饰大捷.mp4",
      "role": "zhao",
      "type": "result",
      "title": "选择粉饰大捷",
      "summary": "史册失真，城头欢呼。",
      "resolver": "zhao"
    },
    "zhao_end_guard": {
      "id": "zhao_end_guard",
      "number": "019",
      "video": "成片019_赵怀忠17_结局临水守将.mp4",
      "role": "zhao",
      "type": "ending",
      "ending": "zhao_end_guard",
      "title": "临水守将"
    },
    "zhao_end_survivor": {
      "id": "zhao_end_survivor",
      "number": "020",
      "video": "成片020_赵怀忠18_结局断甲残生.mp4",
      "role": "zhao",
      "type": "ending",
      "ending": "zhao_end_survivor",
      "title": "断甲残生"
    },
    "zhao_end_false_record": {
      "id": "zhao_end_false_record",
      "number": "021",
      "video": "成片021_赵怀忠19_结局名册失真.mp4",
      "role": "zhao",
      "type": "ending",
      "ending": "zhao_end_false_record",
      "title": "名册失真"
    },

    // ========== 钱百万线 ==========
    "qian_intro": {
      "id": "qian_intro",
      "number": "022",
      "video": "成片022_钱百万01_太平兴国围城前情.mp4",
      "role": "qian",
      "type": "intro",
      "title": "太平兴国围城前情",
      "summary": "979 年，围城粮道，钱百万清仓。",
      "next": "qian_m1_choice"
    },
    "qian_m1_choice": {
      "id": "qian_m1_choice",
      "number": "023",
      "video": "成片023_钱百万02_第一幕军需征粮.mp4",
      "role": "qian",
      "type": "choice",
      "act": "第一幕 · 军需征粮",
      "title": "第一幕 · 军需征粮",
      "summary": "军需与民粮冲突。",
      "options": [
        { "key": "A", "label": "交军需", "target": "qian_m1_a", "score": { "official": 1 } },
        { "key": "B", "label": "留民粮", "target": "qian_m1_b", "score": { "people": 1 } }
      ]
    },
    "qian_m1_a": {
      "id": "qian_m1_a",
      "number": "024",
      "video": "成片024_钱百万03_选择交军需.mp4",
      "role": "qian",
      "type": "result",
      "title": "选择交军需",
      "summary": "先保军防，空仓回声。",
      "next": "qian_m2_choice"
    },
    "qian_m1_b": {
      "id": "qian_m1_b",
      "number": "025",
      "video": "成片025_钱百万04_选择留民粮.mp4",
      "role": "qian",
      "type": "result",
      "title": "选择留民粮",
      "summary": "暗留民粮，虚账落笔。",
      "next": "qian_m2_choice"
    },
    "qian_m2_choice": {
      "id": "qian_m2_choice",
      "number": "026",
      "video": "成片026_钱百万05_第二幕饥民夜求米.mp4",
      "role": "qian",
      "type": "choice",
      "act": "第二幕 · 饥民夜求米",
      "title": "第二幕 · 饥民夜求米",
      "summary": "夜半求粮，灯下犹豫。",
      "options": [
        { "key": "A", "label": "夜开小仓", "target": "qian_m2_a", "score": { "people": 1 } },
        { "key": "B", "label": "严锁仓门", "target": "qian_m2_b", "score": { "survival": 1 } }
      ]
    },
    "qian_m2_a": {
      "id": "qian_m2_a",
      "number": "027",
      "video": "成片027_钱百万06_选择夜开小仓.mp4",
      "role": "qian",
      "type": "result",
      "title": "选择夜开小仓",
      "summary": "冒险分粮，脚印暴露。",
      "next": "qian_m3_choice"
    },
    "qian_m2_b": {
      "id": "qian_m2_b",
      "number": "028",
      "video": "成片028_钱百万07_选择严锁仓门.mp4",
      "role": "qian",
      "type": "result",
      "title": "选择严锁仓门",
      "summary": "闭仓保命，账房不眠。",
      "next": "qian_m3_choice"
    },
    "qian_m3_choice": {
      "id": "qian_m3_choice",
      "number": "029",
      "video": "成片029_钱百万08_第三幕账簿亏空.mp4",
      "role": "qian",
      "type": "choice",
      "act": "第三幕 · 账簿亏空",
      "title": "第三幕 · 账簿亏空",
      "summary": "发现粮账与实仓不符，军府传唤。",
      "options": [
        { "key": "A", "label": "交出账簿", "target": "qian_m3_a", "score": { "truth": 1 } },
        { "key": "B", "label": "隐匿账页", "target": "qian_m3_b", "score": { "conceal": 1 } }
      ]
    },
    "qian_m3_a": {
      "id": "qian_m3_a",
      "number": "030",
      "video": "成片030_钱百万09_选择交出账簿.mp4",
      "role": "qian",
      "type": "result",
      "title": "选择交出账簿",
      "summary": "接受审问，堂下背影。",
      "next": "qian_m4_choice"
    },
    "qian_m3_b": {
      "id": "qian_m3_b",
      "number": "031",
      "video": "成片031_钱百万10_选择隐匿账页.mp4",
      "role": "qian",
      "type": "result",
      "title": "选择隐匿账页",
      "summary": "藏起证据，假账入匣。",
      "next": "qian_m4_choice"
    },
    "qian_m4_choice": {
      "id": "qian_m4_choice",
      "number": "032",
      "video": "成片032_钱百万11_第四幕降书入城.mp4",
      "role": "qian",
      "type": "choice",
      "act": "第四幕 · 降书入城",
      "title": "第四幕 · 降书入城",
      "summary": "北汉末路已近，最后粮袋。",
      "options": [
        { "key": "A", "label": "助守供粮", "target": "qian_m4_a", "score": { "official": 1 } },
        { "key": "B", "label": "准备随降", "target": "qian_m4_b", "score": { "survival": 1 } }
      ]
    },
    "qian_m4_a": {
      "id": "qian_m4_a",
      "number": "033",
      "video": "成片033_钱百万12_选择助守供粮.mp4",
      "role": "qian",
      "type": "result",
      "title": "选择助守供粮",
      "summary": "最后供粮，空仓落尘。",
      "next": "qian_m5_choice"
    },
    "qian_m4_b": {
      "id": "qian_m4_b",
      "number": "034",
      "video": "成片034_钱百万13_选择准备随降.mp4",
      "role": "qian",
      "type": "result",
      "title": "选择准备随降",
      "summary": "保家求生，商号封门。",
      "next": "qian_m5_choice"
    },
    "qian_m5_choice": {
      "id": "qian_m5_choice",
      "number": "035",
      "video": "成片035_钱百万14_第五幕城门将开.mp4",
      "role": "qian",
      "type": "choice",
      "act": "第五幕 · 城门将开",
      "title": "第五幕 · 城门将开",
      "summary": "城降前最后抉择，账与粮并置。",
      "options": [
        { "key": "A", "label": "带账求证", "target": "qian_m5_a", "score": { "truth": 1 } },
        { "key": "B", "label": "焚账散粮", "target": "qian_m5_b", "score": { "people": 1 } }
      ]
    },
    "qian_m5_a": {
      "id": "qian_m5_a",
      "number": "036",
      "video": "成片036_钱百万15_选择带账求证.mp4",
      "role": "qian",
      "type": "result",
      "title": "选择带账求证",
      "summary": "把真相带出城，宋吏验册。",
      "resolver": "qian"
    },
    "qian_m5_b": {
      "id": "qian_m5_b",
      "number": "037",
      "video": "成片037_钱百万16_选择焚账散粮.mp4",
      "role": "qian",
      "type": "result",
      "title": "选择焚账散粮",
      "summary": "烧账开仓，最后分粮。",
      "resolver": "qian"
    },
    "qian_end_benevolent": {
      "id": "qian_end_benevolent",
      "number": "038",
      "video": "成片038_钱百万17_结局仁商民碑.mp4",
      "role": "qian",
      "type": "ending",
      "ending": "qian_end_benevolent",
      "title": "仁商民碑"
    },
    "qian_end_migrant": {
      "id": "qian_end_migrant",
      "number": "039",
      "video": "成片039_钱百万18_结局背粮迁洛.mp4",
      "role": "qian",
      "type": "ending",
      "ending": "qian_end_migrant",
      "title": "背粮迁洛"
    },
    "qian_end_slandered": {
      "id": "qian_end_slandered",
      "number": "040",
      "video": "成片040_钱百万19_结局朱批奸商.mp4",
      "role": "qian",
      "type": "ending",
      "ending": "qian_end_slandered",
      "title": "朱批奸商"
    },

    // ========== 孙离线 ==========
    "sun_intro": {
      "id": "sun_intro",
      "number": "041",
      "video": "成片041_孙离01_降城之后前情.mp4",
      "role": "sun",
      "type": "intro",
      "title": "降城之后前情",
      "summary": "979 年城门出降，孙离入城。",
      "next": "sun_m1_choice"
    },
    "sun_m1_choice": {
      "id": "sun_m1_choice",
      "number": "042",
      "video": "成片042_孙离02_第一幕接收城门.mp4",
      "role": "sun",
      "type": "choice",
      "act": "第一幕 · 接收城门",
      "title": "第一幕 · 接收城门",
      "summary": "接收降城，降册清点，老弱队尾。",
      "options": [
        { "key": "A", "label": "严查降册", "target": "sun_m1_a", "score": { "official": 1 } },
        { "key": "B", "label": "放过老弱", "target": "sun_m1_b", "score": { "compassion": 1 } }
      ]
    },
    "sun_m1_a": {
      "id": "sun_m1_a",
      "number": "043",
      "video": "成片043_孙离03_选择严查降册.mp4",
      "role": "sun",
      "type": "result",
      "title": "选择严查降册",
      "summary": "严格执行，逐名核对。",
      "next": "sun_m2_choice"
    },
    "sun_m1_b": {
      "id": "sun_m1_b",
      "number": "044",
      "video": "成片044_孙离04_选择放过老弱.mp4",
      "role": "sun",
      "type": "result",
      "title": "选择放过老弱",
      "summary": "暗中放行，木刀入泥。",
      "next": "sun_m2_choice"
    },
    "sun_m2_choice": {
      "id": "sun_m2_choice",
      "number": "045",
      "video": "成片045_孙离05_第二幕残档密室.mp4",
      "role": "sun",
      "type": "choice",
      "act": "第二幕 · 残档密室",
      "title": "第二幕 · 残档密室",
      "summary": "搜查官府残档，三份残档。",
      "options": [
        { "key": "A", "label": "上缴残档", "target": "sun_m2_a", "score": { "official": 1 } },
        { "key": "B", "label": "私藏副本", "target": "sun_m2_b", "score": { "evidence": 1 } }
      ]
    },
    "sun_m2_a": {
      "id": "sun_m2_a",
      "number": "046",
      "video": "成片046_孙离06_选择上缴残档.mp4",
      "role": "sun",
      "type": "result",
      "title": "选择上缴残档",
      "summary": "上缴给宋军，军吏收录。",
      "next": "sun_m3_choice"
    },
    "sun_m2_b": {
      "id": "sun_m2_b",
      "number": "047",
      "video": "成片047_孙离07_选择私藏副本.mp4",
      "role": "sun",
      "type": "result",
      "title": "选择私藏副本",
      "summary": "留下另一份记忆，空盒障眼。",
      "next": "sun_m3_choice"
    },
    "sun_m3_choice": {
      "id": "sun_m3_choice",
      "number": "048",
      "video": "成片048_孙离08_第三幕迁民令下.mp4",
      "role": "sun",
      "type": "choice",
      "act": "第三幕 · 迁民令下",
      "title": "第三幕 · 迁民令下",
      "summary": "迁民命令，孙离分队。",
      "options": [
        { "key": "A", "label": "催迁富户", "target": "sun_m3_a", "score": { "official": 1 } },
        { "key": "B", "label": "护送民众", "target": "sun_m3_b", "score": { "compassion": 1 } }
      ]
    },
    "sun_m3_a": {
      "id": "sun_m3_a",
      "number": "049",
      "video": "成片049_孙离09_选择催迁富户.mp4",
      "role": "sun",
      "type": "result",
      "title": "选择催迁富户",
      "summary": "按军令催迁，旧宅落锁。",
      "next": "sun_m4_choice"
    },
    "sun_m3_b": {
      "id": "sun_m3_b",
      "number": "050",
      "video": "成片050_孙离10_选择护送民众.mp4",
      "role": "sun",
      "type": "result",
      "title": "选择护送民众",
      "summary": "照顾老幼，水囊递出。",
      "next": "sun_m4_choice"
    },
    "sun_m4_choice": {
      "id": "sun_m4_choice",
      "number": "051",
      "video": "成片051_孙离11_第四幕焚城命令.mp4",
      "role": "sun",
      "type": "choice",
      "act": "第四幕 · 焚城命令",
      "title": "第四幕 · 焚城命令",
      "summary": "毁城命令到来，火把成列。",
      "options": [
        { "key": "A", "label": "点火执行", "target": "sun_m4_a", "score": { "official": 1 } },
        { "key": "B", "label": "拖延留路", "target": "sun_m4_b", "score": { "compassion": 1 } }
      ]
    },
    "sun_m4_a": {
      "id": "sun_m4_a",
      "number": "052",
      "video": "成片052_孙离12_选择点火执行.mp4",
      "role": "sun",
      "type": "result",
      "title": "选择点火执行",
      "summary": "执行焚城，街巷成灰。",
      "next": "sun_m5_choice"
    },
    "sun_m4_b": {
      "id": "sun_m4_b",
      "number": "053",
      "video": "成片053_孙离13_选择拖延留路.mp4",
      "role": "sun",
      "type": "result",
      "title": "选择拖延留路",
      "summary": "暗留逃生路，湿草压火。",
      "next": "sun_m5_choice"
    },
    "sun_m5_choice": {
      "id": "sun_m5_choice",
      "number": "054",
      "video": "成片054_孙离14_第五幕水灌故城.mp4",
      "role": "sun",
      "type": "choice",
      "act": "第五幕 · 水灌故城",
      "title": "第五幕 · 水灌故城",
      "summary": "火后引水，焦城将灌。",
      "options": [
        { "key": "A", "label": "标注水道", "target": "sun_m5_a", "score": { "official": 1 } },
        { "key": "B", "label": "暗留坐标", "target": "sun_m5_b", "score": { "evidence": 1 } }
      ]
    },
    "sun_m5_a": {
      "id": "sun_m5_a",
      "number": "055",
      "video": "成片055_孙离15_选择标注水道.mp4",
      "role": "sun",
      "type": "result",
      "title": "选择标注水道",
      "summary": "完成任务，水入旧城。",
      "resolver": "sun"
    },
    "sun_m5_b": {
      "id": "sun_m5_b",
      "number": "056",
      "video": "成片056_孙离16_选择暗留坐标.mp4",
      "role": "sun",
      "type": "result",
      "title": "选择暗留坐标",
      "summary": "为后世留下线索，残档入墙。",
      "resolver": "sun"
    },
    "sun_end_merit": {
      "id": "sun_end_merit",
      "number": "057",
      "video": "成片057_孙离17_结局勋籍留名.mp4",
      "role": "sun",
      "type": "ending",
      "ending": "sun_end_merit",
      "title": "勋籍留名"
    },
    "sun_end_witness": {
      "id": "sun_end_witness",
      "number": "058",
      "video": "成片058_孙离18_结局残档证人.mp4",
      "role": "sun",
      "type": "ending",
      "ending": "sun_end_witness",
      "title": "残档证人"
    },
    "sun_end_fugitive": {
      "id": "sun_end_fugitive",
      "number": "059",
      "video": "成片059_孙离19_结局无名逃亡.mp4",
      "role": "sun",
      "type": "ending",
      "ending": "sun_end_fugitive",
      "title": "无名逃亡"
    }
  }
};
