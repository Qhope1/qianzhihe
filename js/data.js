// 宝可梦图鉴数据文件 (1-30号) - 关都地区
// 华科计科 计算机基础课程设计

const TYPE_MAP = {
    normal:'一般', fire:'火', water:'水', grass:'草', electric:'电', ice:'冰',
    fighting:'格斗', poison:'毒', ground:'地面', flying:'飞行', psychic:'超能',
    bug:'虫', rock:'岩石', ghost:'幽灵', dragon:'龙', dark:'恶', steel:'钢', fairy:'妖精'
};

const TYPE_COLORS = {
    normal:'#a8a878', fire:'#f08030', water:'#6890f0', grass:'#78c850',
    electric:'#f8d030', ice:'#98d8d8', fighting:'#c03028', poison:'#a040a0',
    ground:'#e0c068', flying:'#a890f0', psychic:'#f85888', bug:'#a8b820',
    rock:'#b8a038', ghost:'#705898', dragon:'#7038f8', dark:'#705848',
    steel:'#b8b8d0', fairy:'#ee99ac'
};

const TYPE_CHART = {
    normal:{normal:1,fire:1,water:1,grass:1,electric:1,ice:1,fighting:1,poison:1,ground:1,flying:1,psychic:1,bug:1,rock:0.5,ghost:0,dragon:1,dark:1,steel:0.5,fairy:1},
    fire:{normal:1,fire:0.5,water:0.5,grass:2,electric:1,ice:2,fighting:1,poison:1,ground:1,flying:1,psychic:1,bug:2,rock:0.5,ghost:1,dragon:0.5,dark:1,steel:2,fairy:1},
    water:{normal:1,fire:2,water:0.5,grass:0.5,electric:1,ice:1,fighting:1,poison:1,ground:2,flying:1,psychic:1,bug:1,rock:2,ghost:1,dragon:0.5,dark:1,steel:1,fairy:1},
    grass:{normal:1,fire:0.5,water:2,grass:0.5,electric:1,ice:1,fighting:1,poison:0.5,ground:2,flying:0.5,psychic:1,bug:0.5,rock:2,ghost:1,dragon:0.5,dark:1,steel:0.5,fairy:1},
    electric:{normal:1,fire:1,water:2,grass:0.5,electric:0.5,ice:1,fighting:1,poison:1,ground:0,flying:2,psychic:1,bug:1,rock:1,ghost:1,dragon:0.5,dark:1,steel:1,fairy:1},
    ice:{normal:1,fire:0.5,water:0.5,grass:2,electric:1,ice:0.5,fighting:1,poison:1,ground:2,flying:2,psychic:1,bug:1,rock:1,ghost:1,dragon:2,dark:1,steel:0.5,fairy:1},
    fighting:{normal:2,fire:1,water:1,grass:1,electric:1,ice:2,fighting:1,poison:0.5,ground:1,flying:0.5,psychic:0.5,bug:0.5,rock:2,ghost:0,dragon:1,dark:2,steel:2,fairy:0.5},
    poison:{normal:1,fire:1,water:1,grass:2,electric:1,ice:1,fighting:1,poison:0.5,ground:0.5,flying:1,psychic:1,bug:1,rock:0.5,ghost:0.5,dragon:1,dark:1,steel:0,fairy:2},
    ground:{normal:1,fire:2,water:1,grass:0.5,electric:2,ice:1,fighting:1,poison:2,ground:1,flying:0,psychic:1,bug:0.5,rock:2,ghost:1,dragon:1,dark:1,steel:2,fairy:1},
    flying:{normal:1,fire:1,water:1,grass:2,electric:0.5,ice:1,fighting:2,poison:1,ground:1,flying:1,psychic:1,bug:2,rock:0.5,ghost:1,dragon:1,dark:1,steel:0.5,fairy:1},
    psychic:{normal:1,fire:1,water:1,grass:1,electric:1,ice:1,fighting:2,poison:2,ground:1,flying:1,psychic:0.5,bug:1,rock:1,ghost:1,dragon:1,dark:0,steel:0.5,fairy:1},
    bug:{normal:1,fire:0.5,water:1,grass:2,electric:1,ice:1,fighting:0.5,poison:0.5,ground:1,flying:0.5,psychic:2,bug:1,rock:1,ghost:0.5,dragon:1,dark:2,steel:0.5,fairy:0.5},
    rock:{normal:1,fire:2,water:1,grass:1,electric:1,ice:2,fighting:0.5,poison:1,ground:0.5,flying:2,psychic:1,bug:2,rock:1,ghost:1,dragon:1,dark:1,steel:0.5,fairy:1},
    ghost:{normal:0,fire:1,water:1,grass:1,electric:1,ice:1,fighting:1,poison:1,ground:1,flying:1,psychic:2,bug:1,rock:1,ghost:2,dragon:1,dark:0.5,steel:1,fairy:1},
    dragon:{normal:1,fire:1,water:1,grass:1,electric:1,ice:1,fighting:1,poison:1,ground:1,flying:1,psychic:1,bug:1,rock:1,ghost:1,dragon:2,dark:1,steel:0.5,fairy:0},
    dark:{normal:1,fire:1,water:1,grass:1,electric:1,ice:1,fighting:0.5,poison:1,ground:1,flying:1,psychic:2,bug:1,rock:1,ghost:2,dragon:1,dark:0.5,steel:1,fairy:0.5},
    steel:{normal:1,fire:0.5,water:0.5,grass:1,electric:0.5,ice:2,fighting:1,poison:1,ground:1,flying:1,psychic:1,bug:1,rock:2,ghost:1,dragon:1,dark:1,steel:0.5,fairy:2},
    fairy:{normal:1,fire:0.5,water:1,grass:1,electric:1,ice:1,fighting:2,poison:0.5,ground:1,flying:1,psychic:1,bug:1,rock:1,ghost:1,dragon:2,dark:2,steel:0.5,fairy:1}
};

const POKEMON_DATA = [
  {
    "id": 1,
    "name": "妙蛙种子",
    "en": "Bulbasaur",
    "types": [
      "grass",
      "poison"
    ],
    "height": 0.7,
    "weight": 6.9,
    "abilities": [
      "茂盛",
      "叶绿素(隐藏)"
    ],
    "natures": [
      "保守(+特攻 -攻击)",
      "胆小(+速度 -攻击)",
      "大胆(+防御 -攻击)"
    ],
    "flavor": "背上种着一颗种子的宝可梦。出生时就被植入了种子，种子随身体一起长大。",
    "evolution": [
      1,
      2,
      3
    ],
    "stats": {
      "hp": 45,
      "atk": 49,
      "def": 49,
      "spa": 65,
      "spd": 65,
      "spe": 45
    },
    "moves": [
      {
        "name": "撞击",
        "type": "normal",
        "cat": "物理",
        "power": 40,
        "acc": 100,
        "pp": 35
      },
      {
        "name": "藤鞭",
        "type": "grass",
        "cat": "物理",
        "power": 45,
        "acc": 100,
        "pp": 25
      },
      {
        "name": "寄生种子",
        "type": "grass",
        "cat": "变化",
        "power": "-",
        "acc": 90,
        "pp": 10
      },
      {
        "name": "飞叶快刀",
        "type": "grass",
        "cat": "物理",
        "power": 55,
        "acc": 95,
        "pp": 25
      },
      {
        "name": "毒粉",
        "type": "poison",
        "cat": "变化",
        "power": "-",
        "acc": 75,
        "pp": 35
      },
      {
        "name": "污泥",
        "type": "poison",
        "cat": "特殊",
        "power": 65,
        "acc": 100,
        "pp": 20
      }
    ]
  },
  {
    "id": 2,
    "name": "妙蛙草",
    "en": "Ivysaur",
    "types": [
      "grass",
      "poison"
    ],
    "height": 1.0,
    "weight": 13.0,
    "abilities": [
      "茂盛",
      "叶绿素(隐藏)"
    ],
    "natures": [
      "保守(+特攻 -攻击)",
      "胆小(+速度 -攻击)",
      "冷静(+特攻 -速度)"
    ],
    "flavor": "背上花苞中的养分不断成长。为了支撑花苞的重量，粗壮的腿变得更强壮了。",
    "evolution": [
      1,
      2,
      3
    ],
    "stats": {
      "hp": 60,
      "atk": 62,
      "def": 63,
      "spa": 80,
      "spd": 80,
      "spe": 60
    },
    "moves": [
      {
        "name": "藤鞭",
        "type": "grass",
        "cat": "物理",
        "power": 45,
        "acc": 100,
        "pp": 25
      },
      {
        "name": "飞叶快刀",
        "type": "grass",
        "cat": "物理",
        "power": 55,
        "acc": 95,
        "pp": 25
      },
      {
        "name": "生长",
        "type": "normal",
        "cat": "变化",
        "power": "-",
        "acc": "-",
        "pp": 20
      },
      {
        "name": "光合作用",
        "type": "grass",
        "cat": "变化",
        "power": "-",
        "acc": "-",
        "pp": 5
      },
      {
        "name": "污泥",
        "type": "poison",
        "cat": "特殊",
        "power": 65,
        "acc": 100,
        "pp": 20
      },
      {
        "name": "寄生种子",
        "type": "grass",
        "cat": "变化",
        "power": "-",
        "acc": 90,
        "pp": 10
      }
    ]
  },
  {
    "id": 3,
    "name": "妙蛙花",
    "en": "Venusaur",
    "types": [
      "grass",
      "poison"
    ],
    "height": 2.0,
    "weight": 100.0,
    "abilities": [
      "茂盛",
      "叶绿素(隐藏)"
    ],
    "natures": [
      "保守(+特攻 -攻击)",
      "胆小(+速度 -攻击)",
      "沉着(+特防 -攻击)"
    ],
    "flavor": "背上的花朵会散发出令人安心的香气。花瓣的颜色在阳光下会变得更加鲜艳。",
    "evolution": [
      1,
      2,
      3
    ],
    "stats": {
      "hp": 80,
      "atk": 82,
      "def": 83,
      "spa": 100,
      "spd": 100,
      "spe": 80
    },
    "moves": [
      {
        "name": "飞叶快刀",
        "type": "grass",
        "cat": "物理",
        "power": 55,
        "acc": 95,
        "pp": 25
      },
      {
        "name": "污泥炸弹",
        "type": "poison",
        "cat": "特殊",
        "power": 90,
        "acc": 100,
        "pp": 10
      },
      {
        "name": "太阳能光束",
        "type": "grass",
        "cat": "特殊",
        "power": 120,
        "acc": 100,
        "pp": 10
      },
      {
        "name": "地震",
        "type": "ground",
        "cat": "物理",
        "power": 100,
        "acc": 100,
        "pp": 10
      },
      {
        "name": "催眠粉",
        "type": "grass",
        "cat": "变化",
        "power": "-",
        "acc": 75,
        "pp": 15
      },
      {
        "name": "大字爆炎",
        "type": "fire",
        "cat": "特殊",
        "power": 110,
        "acc": 85,
        "pp": 5
      }
    ]
  },
  {
    "id": 4,
    "name": "小火龙",
    "en": "Charmander",
    "types": [
      "fire"
    ],
    "height": 0.6,
    "weight": 8.5,
    "abilities": [
      "猛火",
      "太阳之力(隐藏)"
    ],
    "natures": [
      "胆小(+速度 -攻击)",
      "急躁(+速度 -防御)",
      "天真(+特攻 -防御)"
    ],
    "flavor": "从出生起尾巴上就燃烧着火焰。如果火焰熄灭，它便会死去。",
    "evolution": [
      4,
      5,
      6
    ],
    "stats": {
      "hp": 39,
      "atk": 52,
      "def": 43,
      "spa": 60,
      "spd": 50,
      "spe": 65
    },
    "moves": [
      {
        "name": "抓",
        "type": "normal",
        "cat": "物理",
        "power": 40,
        "acc": 100,
        "pp": 35
      },
      {
        "name": "火花",
        "type": "fire",
        "cat": "特殊",
        "power": 40,
        "acc": 100,
        "pp": 25
      },
      {
        "name": "龙息",
        "type": "dragon",
        "cat": "特殊",
        "power": 60,
        "acc": 100,
        "pp": 20
      },
      {
        "name": "火焰轮",
        "type": "fire",
        "cat": "物理",
        "power": 60,
        "acc": 100,
        "pp": 25
      },
      {
        "name": "劈开",
        "type": "normal",
        "cat": "物理",
        "power": 70,
        "acc": 100,
        "pp": 20
      },
      {
        "name": "瞪眼",
        "type": "normal",
        "cat": "变化",
        "power": "-",
        "acc": 100,
        "pp": 30
      }
    ]
  },
  {
    "id": 5,
    "name": "火恐龙",
    "en": "Charmeleon",
    "types": [
      "fire"
    ],
    "height": 1.1,
    "weight": 19.0,
    "abilities": [
      "猛火",
      "太阳之力(隐藏)"
    ],
    "natures": [
      "胆小(+速度 -攻击)",
      "急躁(+速度 -防御)",
      "开朗(+速度 -特攻)"
    ],
    "flavor": "性格十分好战。遇到强壮的对手时，尾部火焰会变得蓝白相间。",
    "evolution": [
      4,
      5,
      6
    ],
    "stats": {
      "hp": 58,
      "atk": 64,
      "def": 58,
      "spa": 80,
      "spd": 65,
      "spe": 80
    },
    "moves": [
      {
        "name": "劈开",
        "type": "normal",
        "cat": "物理",
        "power": 70,
        "acc": 100,
        "pp": 20
      },
      {
        "name": "喷射火焰",
        "type": "fire",
        "cat": "特殊",
        "power": 90,
        "acc": 100,
        "pp": 15
      },
      {
        "name": "火焰牙",
        "type": "fire",
        "cat": "物理",
        "power": 65,
        "acc": 95,
        "pp": 15
      },
      {
        "name": "龙息",
        "type": "dragon",
        "cat": "特殊",
        "power": 60,
        "acc": 100,
        "pp": 20
      },
      {
        "name": "鬼面",
        "type": "normal",
        "cat": "变化",
        "power": "-",
        "acc": 100,
        "pp": 10
      },
      {
        "name": "龙爪",
        "type": "dragon",
        "cat": "物理",
        "power": 80,
        "acc": 100,
        "pp": 15
      }
    ]
  },
  {
    "id": 6,
    "name": "喷火龙",
    "en": "Charizard",
    "types": [
      "fire",
      "flying"
    ],
    "height": 1.7,
    "weight": 90.5,
    "abilities": [
      "猛火",
      "太阳之力(隐藏)"
    ],
    "natures": [
      "胆小(+速度 -攻击)",
      "保守(+特攻 -攻击)",
      "爽朗(+速度 -特攻)"
    ],
    "flavor": "会在空中翱翔，寻找值得挑战的对手。当它极度愤怒时，尾部火焰会变成蓝白色。",
    "evolution": [
      4,
      5,
      6
    ],
    "stats": {
      "hp": 78,
      "atk": 84,
      "def": 78,
      "spa": 109,
      "spd": 85,
      "spe": 100
    },
    "moves": [
      {
        "name": "喷射火焰",
        "type": "fire",
        "cat": "特殊",
        "power": 90,
        "acc": 100,
        "pp": 15
      },
      {
        "name": "大字爆炎",
        "type": "fire",
        "cat": "特殊",
        "power": 110,
        "acc": 85,
        "pp": 5
      },
      {
        "name": "龙爪",
        "type": "dragon",
        "cat": "物理",
        "power": 80,
        "acc": 100,
        "pp": 15
      },
      {
        "name": "空气斩",
        "type": "flying",
        "cat": "特殊",
        "power": 75,
        "acc": 95,
        "pp": 15
      },
      {
        "name": "过热",
        "type": "fire",
        "cat": "特殊",
        "power": 130,
        "acc": 90,
        "pp": 5
      },
      {
        "name": "翅膀攻击",
        "type": "flying",
        "cat": "物理",
        "power": 60,
        "acc": 100,
        "pp": 35
      }
    ]
  },
  {
    "id": 7,
    "name": "杰尼龟",
    "en": "Squirtle",
    "types": [
      "water"
    ],
    "height": 0.5,
    "weight": 9.0,
    "abilities": [
      "激流",
      "雨盘(隐藏)"
    ],
    "natures": [
      "大胆(+防御 -攻击)",
      "淘气(+防御 -特攻)",
      "保守(+特攻 -攻击)"
    ],
    "flavor": "出生约几个月后，背上的壳就会变硬。它擅长喷水。",
    "evolution": [
      7,
      8,
      9
    ],
    "stats": {
      "hp": 44,
      "atk": 48,
      "def": 65,
      "spa": 50,
      "spd": 64,
      "spe": 43
    },
    "moves": [
      {
        "name": "撞击",
        "type": "normal",
        "cat": "物理",
        "power": 40,
        "acc": 100,
        "pp": 35
      },
      {
        "name": "水枪",
        "type": "water",
        "cat": "特殊",
        "power": 40,
        "acc": 100,
        "pp": 25
      },
      {
        "name": "缩壳",
        "type": "water",
        "cat": "变化",
        "power": "-",
        "acc": "-",
        "pp": 40
      },
      {
        "name": "水之波动",
        "type": "water",
        "cat": "特殊",
        "power": 60,
        "acc": 100,
        "pp": 20
      },
      {
        "name": "泡沫",
        "type": "water",
        "cat": "特殊",
        "power": 40,
        "acc": 100,
        "pp": 30
      },
      {
        "name": "瞪眼",
        "type": "normal",
        "cat": "变化",
        "power": "-",
        "acc": 100,
        "pp": 30
      }
    ]
  },
  {
    "id": 8,
    "name": "卡咪龟",
    "en": "Wartortle",
    "types": [
      "water"
    ],
    "height": 1.0,
    "weight": 22.5,
    "abilities": [
      "激流",
      "雨盘(隐藏)"
    ],
    "natures": [
      "大胆(+防御 -攻击)",
      "淘气(+防御 -特攻)",
      "沉着(+特防 -攻击)"
    ],
    "flavor": "尾巴越大，寿命越长。据说已经活了超过一万年的卡咪龟，尾巴上的毛发变得更加浓密。",
    "evolution": [
      7,
      8,
      9
    ],
    "stats": {
      "hp": 59,
      "atk": 63,
      "def": 80,
      "spa": 65,
      "spd": 80,
      "spe": 58
    },
    "moves": [
      {
        "name": "水枪",
        "type": "water",
        "cat": "特殊",
        "power": 40,
        "acc": 100,
        "pp": 25
      },
      {
        "name": "泡沫光线",
        "type": "water",
        "cat": "特殊",
        "power": 65,
        "acc": 100,
        "pp": 20
      },
      {
        "name": "咬住",
        "type": "dark",
        "cat": "物理",
        "power": 60,
        "acc": 100,
        "pp": 25
      },
      {
        "name": "缩壳",
        "type": "water",
        "cat": "变化",
        "power": "-",
        "acc": "-",
        "pp": 40
      },
      {
        "name": "高速旋转",
        "type": "normal",
        "cat": "物理",
        "power": 50,
        "acc": 100,
        "pp": 40
      },
      {
        "name": "水之波动",
        "type": "water",
        "cat": "特殊",
        "power": 60,
        "acc": 100,
        "pp": 20
      }
    ]
  },
  {
    "id": 9,
    "name": "水箭龟",
    "en": "Blastoise",
    "types": [
      "water"
    ],
    "height": 1.6,
    "weight": 85.5,
    "abilities": [
      "激流",
      "雨盘(隐藏)"
    ],
    "natures": [
      "大胆(+防御 -攻击)",
      "保守(+特攻 -攻击)",
      "沉着(+特防 -攻击)"
    ],
    "flavor": "从背上的炮筒喷射水流，威力足以击穿钢板。精准瞄准猎物一击即中。",
    "evolution": [
      7,
      8,
      9
    ],
    "stats": {
      "hp": 79,
      "atk": 83,
      "def": 100,
      "spa": 85,
      "spd": 105,
      "spe": 78
    },
    "moves": [
      {
        "name": "水炮",
        "type": "water",
        "cat": "特殊",
        "power": 110,
        "acc": 80,
        "pp": 5
      },
      {
        "name": "泡沫光线",
        "type": "water",
        "cat": "特殊",
        "power": 65,
        "acc": 100,
        "pp": 20
      },
      {
        "name": "冰光束",
        "type": "ice",
        "cat": "特殊",
        "power": 90,
        "acc": 100,
        "pp": 10
      },
      {
        "name": "咬碎",
        "type": "dark",
        "cat": "物理",
        "power": 80,
        "acc": 100,
        "pp": 15
      },
      {
        "name": "波导弹",
        "type": "fighting",
        "cat": "特殊",
        "power": 80,
        "acc": "-",
        "pp": 20
      },
      {
        "name": "铁头",
        "type": "steel",
        "cat": "物理",
        "power": 80,
        "acc": 100,
        "pp": 15
      }
    ]
  },
  {
    "id": 10,
    "name": "绿毛虫",
    "en": "Caterpie",
    "types": [
      "bug"
    ],
    "height": 0.3,
    "weight": 2.9,
    "abilities": [
      "鳞粉",
      "逃跑(隐藏)"
    ],
    "natures": [
      "大胆(+防御 -攻击)",
      "淘气(+防御 -特攻)"
    ],
    "flavor": "脚上有许多小吸盘，可以爬上墙壁和玻璃。受到威胁时会释放臭气来驱敌。",
    "evolution": [
      10,
      11,
      12
    ],
    "stats": {
      "hp": 45,
      "atk": 30,
      "def": 35,
      "spa": 20,
      "spd": 20,
      "spe": 45
    },
    "moves": [
      {
        "name": "撞击",
        "type": "normal",
        "cat": "物理",
        "power": 40,
        "acc": 100,
        "pp": 35
      },
      {
        "name": "吐丝",
        "type": "bug",
        "cat": "变化",
        "power": "-",
        "acc": 95,
        "pp": 40
      }
    ]
  },
  {
    "id": 11,
    "name": "铁甲蛹",
    "en": "Metapod",
    "types": [
      "bug"
    ],
    "height": 0.7,
    "weight": 9.9,
    "abilities": [
      "蜕壳"
    ],
    "natures": [
      "大胆(+防御 -攻击)"
    ],
    "flavor": "在硬壳中不断积蓄能量，等待进化。壳一旦裂开便意味着进化的开始。",
    "evolution": [
      10,
      11,
      12
    ],
    "stats": {
      "hp": 50,
      "atk": 20,
      "def": 55,
      "spa": 25,
      "spd": 25,
      "spe": 30
    },
    "moves": [
      {
        "name": "变硬",
        "type": "normal",
        "cat": "变化",
        "power": "-",
        "acc": "-",
        "pp": 30
      }
    ]
  },
  {
    "id": 12,
    "name": "巴大蝶",
    "en": "Butterfree",
    "types": [
      "bug",
      "flying"
    ],
    "height": 1.1,
    "weight": 32.0,
    "abilities": [
      "复眼",
      "有色眼镜(隐藏)"
    ],
    "natures": [
      "胆小(+速度 -攻击)",
      "保守(+特攻 -攻击)",
      "急躁(+速度 -防御)"
    ],
    "flavor": "翅膀上覆盖着鳞粉。对寒冷抵抗力较弱，夜晚会藏在树丛中入眠。",
    "evolution": [
      10,
      11,
      12
    ],
    "stats": {
      "hp": 60,
      "atk": 45,
      "def": 50,
      "spa": 90,
      "spd": 80,
      "spe": 70
    },
    "moves": [
      {
        "name": "起风",
        "type": "flying",
        "cat": "特殊",
        "power": 40,
        "acc": 100,
        "pp": 35
      },
      {
        "name": "催眠粉",
        "type": "grass",
        "cat": "变化",
        "power": "-",
        "acc": 75,
        "pp": 15
      },
      {
        "name": "翅膀攻击",
        "type": "flying",
        "cat": "物理",
        "power": 60,
        "acc": 100,
        "pp": 35
      },
      {
        "name": "虫鸣",
        "type": "bug",
        "cat": "特殊",
        "power": 90,
        "acc": 100,
        "pp": 10
      },
      {
        "name": "精神强念",
        "type": "psychic",
        "cat": "特殊",
        "power": 90,
        "acc": 100,
        "pp": 10
      },
      {
        "name": "空气斩",
        "type": "flying",
        "cat": "特殊",
        "power": 75,
        "acc": 95,
        "pp": 15
      }
    ]
  },
  {
    "id": 13,
    "name": "独角虫",
    "en": "Weedle",
    "types": [
      "bug",
      "poison"
    ],
    "height": 0.3,
    "weight": 3.2,
    "abilities": [
      "鳞粉",
      "逃跑(隐藏)"
    ],
    "natures": [
      "大胆(+防御 -攻击)",
      "淘气(+防御 -特攻)"
    ],
    "flavor": "头顶有毒针。在草地上啃食树叶长大，每年春天会看到大量独角虫。",
    "evolution": [
      13,
      14,
      15
    ],
    "stats": {
      "hp": 40,
      "atk": 35,
      "def": 30,
      "spa": 20,
      "spd": 20,
      "spe": 50
    },
    "moves": [
      {
        "name": "毒针",
        "type": "poison",
        "cat": "物理",
        "power": 15,
        "acc": 100,
        "pp": 35
      },
      {
        "name": "吐丝",
        "type": "bug",
        "cat": "变化",
        "power": "-",
        "acc": 95,
        "pp": 40
      }
    ]
  },
  {
    "id": 14,
    "name": "铁壳蛹",
    "en": "Kakuna",
    "types": [
      "bug",
      "poison"
    ],
    "height": 0.6,
    "weight": 10.0,
    "abilities": [
      "蜕壳"
    ],
    "natures": [
      "大胆(+防御 -攻击)"
    ],
    "flavor": "接近进化前的状态。虽然几乎不动，但体内正在激烈地准备着蜕变。",
    "evolution": [
      13,
      14,
      15
    ],
    "stats": {
      "hp": 45,
      "atk": 25,
      "def": 50,
      "spa": 25,
      "spd": 25,
      "spe": 35
    },
    "moves": [
      {
        "name": "变硬",
        "type": "normal",
        "cat": "变化",
        "power": "-",
        "acc": "-",
        "pp": 30
      }
    ]
  },
  {
    "id": 15,
    "name": "大针蜂",
    "en": "Beedrill",
    "types": [
      "bug",
      "poison"
    ],
    "height": 1.0,
    "weight": 29.5,
    "abilities": [
      "压迫感",
      "虫之预感(隐藏)"
    ],
    "natures": [
      "固执(+攻击 -特攻)",
      "开朗(+速度 -特攻)",
      "莽撞(+攻击 -防御)"
    ],
    "flavor": "三根毒针和尾部的毒针是它的武器。飞行的速度极快，攻击猛烈。",
    "evolution": [
      13,
      14,
      15
    ],
    "stats": {
      "hp": 65,
      "atk": 90,
      "def": 40,
      "spa": 45,
      "spd": 80,
      "spe": 75
    },
    "moves": [
      {
        "name": "双针",
        "type": "bug",
        "cat": "物理",
        "power": 25,
        "acc": 100,
        "pp": 20
      },
      {
        "name": "毒击",
        "type": "poison",
        "cat": "物理",
        "power": 80,
        "acc": 100,
        "pp": 20
      },
      {
        "name": "连斩",
        "type": "bug",
        "cat": "物理",
        "power": 80,
        "acc": 100,
        "pp": 20
      },
      {
        "name": "超级角击",
        "type": "bug",
        "cat": "物理",
        "power": 120,
        "acc": 85,
        "pp": 10
      },
      {
        "name": "燕返",
        "type": "flying",
        "cat": "物理",
        "power": 60,
        "acc": "-",
        "pp": 20
      },
      {
        "name": "破坏光线",
        "type": "normal",
        "cat": "特殊",
        "power": 150,
        "acc": 90,
        "pp": 5
      }
    ]
  },
  {
    "id": 16,
    "name": "波波",
    "en": "Pidgey",
    "types": [
      "normal",
      "flying"
    ],
    "height": 0.3,
    "weight": 1.8,
    "abilities": [
      "锐利目光",
      "蹒跚",
      "健壮胸肌(隐藏)"
    ],
    "natures": [
      "固执(+攻击 -特攻)",
      "开朗(+速度 -特攻)"
    ],
    "flavor": "性情温顺。用翅膀拍打沙土迷对手的眼睛来反击。",
    "evolution": [
      16,
      17,
      18
    ],
    "stats": {
      "hp": 40,
      "atk": 45,
      "def": 40,
      "spa": 35,
      "spd": 35,
      "spe": 56
    },
    "moves": [
      {
        "name": "撞击",
        "type": "normal",
        "cat": "物理",
        "power": 40,
        "acc": 100,
        "pp": 35
      },
      {
        "name": "起风",
        "type": "flying",
        "cat": "特殊",
        "power": 40,
        "acc": 100,
        "pp": 35
      },
      {
        "name": "电光一闪",
        "type": "normal",
        "cat": "物理",
        "power": 40,
        "acc": 100,
        "pp": 30
      },
      {
        "name": "吹飞",
        "type": "normal",
        "cat": "变化",
        "power": "-",
        "acc": "-",
        "pp": 20
      },
      {
        "name": "翅膀攻击",
        "type": "flying",
        "cat": "物理",
        "power": 60,
        "acc": 100,
        "pp": 35
      },
      {
        "name": "聚气",
        "type": "normal",
        "cat": "变化",
        "power": "-",
        "acc": "-",
        "pp": 30
      }
    ]
  },
  {
    "id": 17,
    "name": "比比鸟",
    "en": "Pidgeotto",
    "types": [
      "normal",
      "flying"
    ],
    "height": 1.1,
    "weight": 30.0,
    "abilities": [
      "锐利目光",
      "蹒跚",
      "健壮胸肌(隐藏)"
    ],
    "natures": [
      "固执(+攻击 -特攻)",
      "开朗(+速度 -特攻)"
    ],
    "flavor": "以锋利的爪子为武器，从空中俯冲捕食。守护领地的意识很强。",
    "evolution": [
      16,
      17,
      18
    ],
    "stats": {
      "hp": 63,
      "atk": 60,
      "def": 55,
      "spa": 50,
      "spd": 50,
      "spe": 71
    },
    "moves": [
      {
        "name": "翅膀攻击",
        "type": "flying",
        "cat": "物理",
        "power": 60,
        "acc": 100,
        "pp": 35
      },
      {
        "name": "电光一闪",
        "type": "normal",
        "cat": "物理",
        "power": 40,
        "acc": 100,
        "pp": 30
      },
      {
        "name": "空气斩",
        "type": "flying",
        "cat": "特殊",
        "power": 75,
        "acc": 95,
        "pp": 15
      },
      {
        "name": "高速移动",
        "type": "psychic",
        "cat": "变化",
        "power": "-",
        "acc": "-",
        "pp": 30
      },
      {
        "name": "燕返",
        "type": "flying",
        "cat": "物理",
        "power": 60,
        "acc": "-",
        "pp": 20
      },
      {
        "name": "吹飞",
        "type": "normal",
        "cat": "变化",
        "power": "-",
        "acc": "-",
        "pp": 20
      }
    ]
  },
  {
    "id": 18,
    "name": "大比鸟",
    "en": "Pidgeot",
    "types": [
      "normal",
      "flying"
    ],
    "height": 1.5,
    "weight": 39.5,
    "abilities": [
      "锐利目光",
      "蹒跚",
      "健壮胸肌(隐藏)"
    ],
    "natures": [
      "固执(+攻击 -特攻)",
      "开朗(+速度 -特攻)",
      "淘气(+防御 -特攻)"
    ],
    "flavor": "以2马赫的速度飞行寻找猎物。华丽的飞行姿态令训练家们为之着迷。",
    "evolution": [
      16,
      17,
      18
    ],
    "stats": {
      "hp": 83,
      "atk": 80,
      "def": 75,
      "spa": 70,
      "spd": 70,
      "spe": 101
    },
    "moves": [
      {
        "name": "翅膀攻击",
        "type": "flying",
        "cat": "物理",
        "power": 60,
        "acc": 100,
        "pp": 35
      },
      {
        "name": "空气斩",
        "type": "flying",
        "cat": "特殊",
        "power": 75,
        "acc": 95,
        "pp": 15
      },
      {
        "name": "燕返",
        "type": "flying",
        "cat": "物理",
        "power": 60,
        "acc": "-",
        "pp": 20
      },
      {
        "name": "神鸟猛击",
        "type": "flying",
        "cat": "物理",
        "power": 120,
        "acc": 100,
        "pp": 15
      },
      {
        "name": "顺风",
        "type": "flying",
        "cat": "变化",
        "power": "-",
        "acc": "-",
        "pp": 15
      },
      {
        "name": "报恩",
        "type": "normal",
        "cat": "物理",
        "power": "-",
        "acc": 100,
        "pp": 20
      }
    ]
  },
  {
    "id": 19,
    "name": "小拉达",
    "en": "Rattata",
    "types": [
      "normal"
    ],
    "height": 0.3,
    "weight": 3.5,
    "abilities": [
      "跑跑",
      "飞毛腿",
      "贪吃鬼(隐藏)"
    ],
    "natures": [
      "固执(+攻击 -特攻)",
      "开朗(+速度 -特攻)"
    ],
    "flavor": "门牙终生不断生长。在野外常成群出没，会抢食人类的食物。",
    "evolution": [
      19,
      20
    ],
    "stats": {
      "hp": 30,
      "atk": 56,
      "def": 35,
      "spa": 25,
      "spd": 35,
      "spe": 72
    },
    "moves": [
      {
        "name": "撞击",
        "type": "normal",
        "cat": "物理",
        "power": 40,
        "acc": 100,
        "pp": 35
      },
      {
        "name": "电光一闪",
        "type": "normal",
        "cat": "物理",
        "power": 40,
        "acc": 100,
        "pp": 30
      },
      {
        "name": "必杀门牙",
        "type": "normal",
        "cat": "物理",
        "power": 80,
        "acc": 90,
        "pp": 15
      },
      {
        "name": "咬住",
        "type": "dark",
        "cat": "物理",
        "power": 60,
        "acc": 100,
        "pp": 25
      },
      {
        "name": "聚气",
        "type": "normal",
        "cat": "变化",
        "power": "-",
        "acc": "-",
        "pp": 30
      },
      {
        "name": "接棒",
        "type": "normal",
        "cat": "变化",
        "power": "-",
        "acc": "-",
        "pp": 40
      }
    ]
  },
  {
    "id": 20,
    "name": "拉达",
    "en": "Raticate",
    "types": [
      "normal"
    ],
    "height": 0.7,
    "weight": 18.5,
    "abilities": [
      "跑跑",
      "飞毛腿",
      "贪吃鬼(隐藏)"
    ],
    "natures": [
      "固执(+攻击 -特攻)",
      "开朗(+速度 -特攻)"
    ],
    "flavor": "后腿有力，跑速可达70公里/小时。后牙终生生长，不磨牙便无法进食。",
    "evolution": [
      19,
      20
    ],
    "stats": {
      "hp": 55,
      "atk": 81,
      "def": 60,
      "spa": 50,
      "spd": 70,
      "spe": 97
    },
    "moves": [
      {
        "name": "必杀门牙",
        "type": "normal",
        "cat": "物理",
        "power": 80,
        "acc": 90,
        "pp": 15
      },
      {
        "name": "电光一闪",
        "type": "normal",
        "cat": "物理",
        "power": 40,
        "acc": 100,
        "pp": 30
      },
      {
        "name": "神速",
        "type": "normal",
        "cat": "物理",
        "power": 80,
        "acc": 100,
        "pp": 5
      },
      {
        "name": "咬碎",
        "type": "dark",
        "cat": "物理",
        "power": 80,
        "acc": 100,
        "pp": 15
      },
      {
        "name": "超级角击",
        "type": "bug",
        "cat": "物理",
        "power": 120,
        "acc": 85,
        "pp": 10
      },
      {
        "name": "接棒",
        "type": "normal",
        "cat": "变化",
        "power": "-",
        "acc": "-",
        "pp": 40
      }
    ]
  },
  {
    "id": 21,
    "name": "烈雀",
    "en": "Spearow",
    "types": [
      "normal",
      "flying"
    ],
    "height": 0.3,
    "weight": 2.0,
    "abilities": [
      "锐利目光",
      "狙击手(隐藏)"
    ],
    "natures": [
      "固执(+攻击 -特攻)",
      "开朗(+速度 -特攻)"
    ],
    "flavor": "胆小而好斗。为了喂饱幼崽，无论面对多强的对手都会勇敢迎战。",
    "evolution": [
      21,
      22
    ],
    "stats": {
      "hp": 40,
      "atk": 60,
      "def": 30,
      "spa": 31,
      "spd": 31,
      "spe": 70
    },
    "moves": [
      {
        "name": "啄",
        "type": "flying",
        "cat": "物理",
        "power": 35,
        "acc": 100,
        "pp": 35
      },
      {
        "name": "电光一闪",
        "type": "normal",
        "cat": "物理",
        "power": 40,
        "acc": 100,
        "pp": 30
      },
      {
        "name": "聚气",
        "type": "normal",
        "cat": "变化",
        "power": "-",
        "acc": "-",
        "pp": 30
      },
      {
        "name": "吹飞",
        "type": "normal",
        "cat": "变化",
        "power": "-",
        "acc": "-",
        "pp": 20
      },
      {
        "name": "高速移动",
        "type": "psychic",
        "cat": "变化",
        "power": "-",
        "acc": "-",
        "pp": 30
      },
      {
        "name": "起风",
        "type": "flying",
        "cat": "特殊",
        "power": 40,
        "acc": 100,
        "pp": 35
      }
    ]
  },
  {
    "id": 22,
    "name": "大嘴雀",
    "en": "Fearow",
    "types": [
      "normal",
      "flying"
    ],
    "height": 1.2,
    "weight": 38.0,
    "abilities": [
      "锐利目光",
      "狙击手(隐藏)"
    ],
    "natures": [
      "固执(+攻击 -特攻)",
      "开朗(+速度 -特攻)"
    ],
    "flavor": "领地意识极强，会攻击一切靠近巢穴的活物。翅膀展开后翼展可达两米。",
    "evolution": [
      21,
      22
    ],
    "stats": {
      "hp": 65,
      "atk": 90,
      "def": 65,
      "spa": 61,
      "spd": 61,
      "spe": 100
    },
    "moves": [
      {
        "name": "钻空啄",
        "type": "flying",
        "cat": "物理",
        "power": 80,
        "acc": 100,
        "pp": 20
      },
      {
        "name": "电光一闪",
        "type": "normal",
        "cat": "物理",
        "power": 40,
        "acc": 100,
        "pp": 30
      },
      {
        "name": "燕返",
        "type": "flying",
        "cat": "物理",
        "power": 60,
        "acc": "-",
        "pp": 20
      },
      {
        "name": "神鸟猛击",
        "type": "flying",
        "cat": "物理",
        "power": 120,
        "acc": 100,
        "pp": 15
      },
      {
        "name": "高速移动",
        "type": "psychic",
        "cat": "变化",
        "power": "-",
        "acc": "-",
        "pp": 30
      },
      {
        "name": "报恩",
        "type": "normal",
        "cat": "物理",
        "power": "-",
        "acc": 100,
        "pp": 20
      }
    ]
  },
  {
    "id": 23,
    "name": "阿柏蛇",
    "en": "Ekans",
    "types": [
      "poison"
    ],
    "height": 2.0,
    "weight": 6.9,
    "abilities": [
      "威吓",
      "蜕壳",
      "紧张感(隐藏)"
    ],
    "natures": [
      "固执(+攻击 -特攻)",
      "淘气(+防御 -特攻)"
    ],
    "flavor": "在草地上潜行，悄无声息地靠近猎物。以鸟蛋和鸟幼崽为食。",
    "evolution": [
      23,
      24
    ],
    "stats": {
      "hp": 35,
      "atk": 60,
      "def": 44,
      "spa": 40,
      "spd": 54,
      "spe": 55
    },
    "moves": [
      {
        "name": "撞击",
        "type": "normal",
        "cat": "物理",
        "power": 40,
        "acc": 100,
        "pp": 35
      },
      {
        "name": "毒针",
        "type": "poison",
        "cat": "物理",
        "power": 15,
        "acc": 100,
        "pp": 35
      },
      {
        "name": "咬住",
        "type": "dark",
        "cat": "物理",
        "power": 60,
        "acc": 100,
        "pp": 25
      },
      {
        "name": "瞪眼",
        "type": "normal",
        "cat": "变化",
        "power": "-",
        "acc": 100,
        "pp": 30
      },
      {
        "name": "污泥",
        "type": "poison",
        "cat": "特殊",
        "power": 65,
        "acc": 100,
        "pp": 20
      },
      {
        "name": "紧束",
        "type": "normal",
        "cat": "物理",
        "power": 15,
        "acc": 90,
        "pp": 20
      }
    ]
  },
  {
    "id": 24,
    "name": "阿柏怪",
    "en": "Arbok",
    "types": [
      "poison"
    ],
    "height": 3.5,
    "weight": 65.0,
    "abilities": [
      "威吓",
      "蜕壳",
      "紧张感(隐藏)"
    ],
    "natures": [
      "固执(+攻击 -特攻)",
      "淘气(+防御 -特攻)",
      "慎重(+特防 -速度)"
    ],
    "flavor": "腹部的花纹能吓退对手。用巨大的身体缠紧猎物使其窒息。",
    "evolution": [
      23,
      24
    ],
    "stats": {
      "hp": 60,
      "atk": 95,
      "def": 69,
      "spa": 65,
      "spd": 79,
      "spe": 80
    },
    "moves": [
      {
        "name": "污泥炸弹",
        "type": "poison",
        "cat": "特殊",
        "power": 90,
        "acc": 100,
        "pp": 10
      },
      {
        "name": "咬碎",
        "type": "dark",
        "cat": "物理",
        "power": 80,
        "acc": 100,
        "pp": 15
      },
      {
        "name": "地震",
        "type": "ground",
        "cat": "物理",
        "power": 100,
        "acc": 100,
        "pp": 10
      },
      {
        "name": "冰之牙",
        "type": "ice",
        "cat": "物理",
        "power": 65,
        "acc": 95,
        "pp": 15
      },
      {
        "name": "鬼面",
        "type": "normal",
        "cat": "变化",
        "power": "-",
        "acc": 100,
        "pp": 10
      },
      {
        "name": "毒击",
        "type": "poison",
        "cat": "物理",
        "power": 80,
        "acc": 100,
        "pp": 20
      }
    ]
  },
  {
    "id": 25,
    "name": "皮卡丘",
    "en": "Pikachu",
    "types": [
      "electric"
    ],
    "height": 0.4,
    "weight": 6.0,
    "abilities": [
      "静电",
      "避雷针(隐藏)"
    ],
    "natures": [
      "胆小(+速度 -攻击)",
      "天真(+特攻 -防御)",
      "急躁(+速度 -防御)"
    ],
    "flavor": "脸颊上能储存电力。受到攻击时会释放出积蓄的电力。偶尔会因电力过大而痛苦。",
    "evolution": [
      25,
      26
    ],
    "stats": {
      "hp": 35,
      "atk": 55,
      "def": 40,
      "spa": 50,
      "spd": 50,
      "spe": 90
    },
    "moves": [
      {
        "name": "电光一闪",
        "type": "normal",
        "cat": "物理",
        "power": 40,
        "acc": 100,
        "pp": 30
      },
      {
        "name": "电击",
        "type": "electric",
        "cat": "特殊",
        "power": 40,
        "acc": 100,
        "pp": 30
      },
      {
        "name": "十万伏特",
        "type": "electric",
        "cat": "特殊",
        "power": 90,
        "acc": 100,
        "pp": 15
      },
      {
        "name": "铁尾",
        "type": "steel",
        "cat": "物理",
        "power": 100,
        "acc": 75,
        "pp": 15
      },
      {
        "name": "电磁波",
        "type": "electric",
        "cat": "变化",
        "power": "-",
        "acc": 90,
        "pp": 20
      },
      {
        "name": "打雷",
        "type": "electric",
        "cat": "特殊",
        "power": 110,
        "acc": 70,
        "pp": 10
      }
    ]
  },
  {
    "id": 26,
    "name": "雷丘",
    "en": "Raichu",
    "types": [
      "electric"
    ],
    "height": 0.8,
    "weight": 30.0,
    "abilities": [
      "静电",
      "避雷针(隐藏)"
    ],
    "natures": [
      "胆小(+速度 -攻击)",
      "保守(+特攻 -攻击)",
      "天真(+特攻 -防御)"
    ],
    "flavor": "尾巴接地以稳定电压。电流过强时会将尾巴插入地面释放。",
    "evolution": [
      25,
      26
    ],
    "stats": {
      "hp": 60,
      "atk": 90,
      "def": 55,
      "spa": 90,
      "spd": 80,
      "spe": 110
    },
    "moves": [
      {
        "name": "十万伏特",
        "type": "electric",
        "cat": "特殊",
        "power": 90,
        "acc": 100,
        "pp": 15
      },
      {
        "name": "打雷",
        "type": "electric",
        "cat": "特殊",
        "power": 110,
        "acc": 70,
        "pp": 10
      },
      {
        "name": "铁尾",
        "type": "steel",
        "cat": "物理",
        "power": 100,
        "acc": 75,
        "pp": 15
      },
      {
        "name": "摔打",
        "type": "normal",
        "cat": "物理",
        "power": 80,
        "acc": 75,
        "pp": 20
      },
      {
        "name": "冲浪",
        "type": "water",
        "cat": "特殊",
        "power": 90,
        "acc": 100,
        "pp": 15
      },
      {
        "name": "反射壁",
        "type": "psychic",
        "cat": "变化",
        "power": "-",
        "acc": "-",
        "pp": 20
      }
    ]
  },
  {
    "id": 27,
    "name": "穿山鼠",
    "en": "Sandshrew",
    "types": [
      "ground"
    ],
    "height": 0.6,
    "weight": 12.0,
    "abilities": [
      "沙隐",
      "拨沙(隐藏)"
    ],
    "natures": [
      "固执(+攻击 -特攻)",
      "淘气(+防御 -特攻)",
      "慎重(+特防 -速度)"
    ],
    "flavor": "在干燥的地方生活。受到攻击时会蜷缩身体防御。每天脱一次壳。",
    "evolution": [
      27,
      28
    ],
    "stats": {
      "hp": 50,
      "atk": 75,
      "def": 85,
      "spa": 20,
      "spd": 30,
      "spe": 40
    },
    "moves": [
      {
        "name": "抓",
        "type": "normal",
        "cat": "物理",
        "power": 40,
        "acc": 100,
        "pp": 35
      },
      {
        "name": "滚石",
        "type": "rock",
        "cat": "物理",
        "power": 50,
        "acc": 90,
        "pp": 15
      },
      {
        "name": "变硬",
        "type": "normal",
        "cat": "变化",
        "power": "-",
        "acc": "-",
        "pp": 30
      },
      {
        "name": "砂暴",
        "type": "rock",
        "cat": "变化",
        "power": "-",
        "acc": "-",
        "pp": 10
      },
      {
        "name": "挖洞",
        "type": "ground",
        "cat": "物理",
        "power": 80,
        "acc": 100,
        "pp": 10
      },
      {
        "name": "连斩",
        "type": "bug",
        "cat": "物理",
        "power": 80,
        "acc": 100,
        "pp": 20
      }
    ]
  },
  {
    "id": 28,
    "name": "穿山王",
    "en": "Sandslash",
    "types": [
      "ground"
    ],
    "height": 1.0,
    "weight": 29.5,
    "abilities": [
      "沙隐",
      "拨沙(隐藏)"
    ],
    "natures": [
      "固执(+攻击 -特攻)",
      "淘气(+防御 -特攻)",
      "慎重(+特防 -速度)"
    ],
    "flavor": "背上长满了坚硬的刺。通过滚动撞击来攻击敌人。",
    "evolution": [
      27,
      28
    ],
    "stats": {
      "hp": 75,
      "atk": 100,
      "def": 110,
      "spa": 45,
      "spd": 55,
      "spe": 65
    },
    "moves": [
      {
        "name": "滚石",
        "type": "rock",
        "cat": "物理",
        "power": 50,
        "acc": 90,
        "pp": 15
      },
      {
        "name": "地震",
        "type": "ground",
        "cat": "物理",
        "power": 100,
        "acc": 100,
        "pp": 10
      },
      {
        "name": "劈瓦",
        "type": "fighting",
        "cat": "物理",
        "power": 75,
        "acc": 100,
        "pp": 15
      },
      {
        "name": "铁头",
        "type": "steel",
        "cat": "物理",
        "power": 80,
        "acc": 100,
        "pp": 15
      },
      {
        "name": "挖洞",
        "type": "ground",
        "cat": "物理",
        "power": 80,
        "acc": 100,
        "pp": 10
      },
      {
        "name": "高速旋转",
        "type": "normal",
        "cat": "物理",
        "power": 50,
        "acc": 100,
        "pp": 40
      }
    ]
  },
  {
    "id": 29,
    "name": "尼多兰",
    "en": "NidoranF",
    "types": [
      "poison"
    ],
    "height": 0.4,
    "weight": 7.0,
    "abilities": [
      "毒刺",
      "竞争之心",
      "友谊护卫(隐藏)"
    ],
    "natures": [
      "胆小(+速度 -攻击)",
      "急躁(+速度 -防御)"
    ],
    "flavor": "用有毒的刺反击。因为体型小，容易被更大的宝可梦吃掉。性格温顺。",
    "evolution": [
      29,
      30,
      31
    ],
    "stats": {
      "hp": 55,
      "atk": 47,
      "def": 52,
      "spa": 40,
      "spd": 40,
      "spe": 41
    },
    "moves": [
      {
        "name": "撞击",
        "type": "normal",
        "cat": "物理",
        "power": 40,
        "acc": 100,
        "pp": 35
      },
      {
        "name": "瞪眼",
        "type": "normal",
        "cat": "变化",
        "power": "-",
        "acc": 100,
        "pp": 30
      },
      {
        "name": "毒针",
        "type": "poison",
        "cat": "物理",
        "power": 15,
        "acc": 100,
        "pp": 35
      },
      {
        "name": "啄角",
        "type": "normal",
        "cat": "物理",
        "power": 65,
        "acc": 100,
        "pp": 25
      },
      {
        "name": "协助",
        "type": "normal",
        "cat": "变化",
        "power": "-",
        "acc": "-",
        "pp": 20
      },
      {
        "name": "污泥",
        "type": "poison",
        "cat": "特殊",
        "power": 65,
        "acc": 100,
        "pp": 20
      }
    ]
  },
  {
    "id": 30,
    "name": "尼多娜",
    "en": "Nidorina",
    "types": [
      "poison"
    ],
    "height": 0.8,
    "weight": 20.0,
    "abilities": [
      "毒刺",
      "竞争之心",
      "友谊护卫(隐藏)"
    ],
    "natures": [
      "胆小(+速度 -攻击)",
      "急躁(+速度 -防御)",
      "淘气(+防御 -特攻)"
    ],
    "flavor": "成体的刺尚不坚硬，所以不喜欢打架。它的大耳朵能感知远方动静。",
    "evolution": [
      29,
      30,
      31
    ],
    "stats": {
      "hp": 70,
      "atk": 62,
      "def": 67,
      "spa": 55,
      "spd": 55,
      "spe": 56
    },
    "moves": [
      {
        "name": "啄角",
        "type": "normal",
        "cat": "物理",
        "power": 65,
        "acc": 100,
        "pp": 25
      },
      {
        "name": "踩踏",
        "type": "normal",
        "cat": "物理",
        "power": 65,
        "acc": 100,
        "pp": 20
      },
      {
        "name": "毒针",
        "type": "poison",
        "cat": "物理",
        "power": 15,
        "acc": 100,
        "pp": 35
      },
      {
        "name": "咬住",
        "type": "dark",
        "cat": "物理",
        "power": 60,
        "acc": 100,
        "pp": 25
      },
      {
        "name": "污泥",
        "type": "poison",
        "cat": "特殊",
        "power": 65,
        "acc": 100,
        "pp": 20
      },
      {
        "name": "超级角击",
        "type": "bug",
        "cat": "物理",
        "power": 120,
        "acc": 85,
        "pp": 10
      }
    ]
  }
];

// ===== 精灵图地址与多重兜底 =====
// 原来直接引 raw.githubusercontent.com：国内访问时快时慢，会偶发加载不出来。
// 现在改成「CDN（jsDelivr）优先 → 原生 raw 兜底 → 静态图 → 占位图」四层。
var SPRITE_CONFIG = {
    useLocalFirst: false,   // 把 assets/sprites/ 放进项目后改成 true，就能完全离线、不依赖网络
    localAnim: 'assets/sprites/anim/',
    localStatic: 'assets/sprites/static/',
    cdnAnim: 'https://cdn.jsdelivr.net/gh/PokeAPI/sprites@master/sprites/pokemon/versions/generation-v/black-white/animated/',
    cdnStatic: 'https://cdn.jsdelivr.net/gh/PokeAPI/sprites@master/sprites/pokemon/',
    rawAnim: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/',
    rawStatic: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/'
};

/** 001 / 025 这种三位编号，本地文件名要用 */
function padDexId(id) {
    var s = String(id);
    while (s.length < 3) { s = '0' + s; }
    return s;
}

/** 一张精灵图的候选地址列表，按优先级排好 */
function spriteChain(id, animated) {
    var p = padDexId(id);
    var list = [];
    if (SPRITE_CONFIG.useLocalFirst) {
        list.push(animated ? (SPRITE_CONFIG.localAnim + p + '.gif') : (SPRITE_CONFIG.localStatic + p + '.png'));
    }
    list.push(animated ? (SPRITE_CONFIG.cdnAnim + id + '.gif') : (SPRITE_CONFIG.cdnStatic + id + '.png'));
    list.push(animated ? (SPRITE_CONFIG.rawAnim + id + '.gif') : (SPRITE_CONFIG.rawStatic + id + '.png'));
    if (animated) {
        list.push(SPRITE_CONFIG.localStatic + p + '.png');
        list.push(SPRITE_CONFIG.cdnStatic + id + '.png');
        list.push(SPRITE_CONFIG.rawStatic + id + '.png');
    }
    return list.filter(function (u, i) { return list.indexOf(u) === i; });
}

function getAnimatedSprite(id) { return spriteChain(id, true)[0]; }
function getStaticSprite(id) { return spriteChain(id, false)[0]; }

/** 全部地址都失败时的占位图（内联 SVG，不会再出现破图图标） */
function spritePlaceholder(id) {
    var label = id ? '#' + padDexId(id) : '?';
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120">' +
        '<rect width="120" height="120" rx="14" fill="#1e293b"/>' +
        '<text x="60" y="66" font-size="15" fill="#64748b" font-family="sans-serif" text-anchor="middle">' +
        label + '</text></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

/** <img> 的 onerror：沿着候选链一格一格往下试 */
function onSpriteError(img) {
    var chain = (img.getAttribute('data-sprite-chain') || '').split('|');
    var step = parseInt(img.getAttribute('data-sprite-step') || '0', 10) + 1;
    if (step < chain.length) {
        img.setAttribute('data-sprite-step', step);
        img.src = chain[step];
        return;
    }
    img.onerror = null;
    img.src = spritePlaceholder(img.getAttribute('data-sprite-id'));
}

/** 直接生成带兜底的 <img> 标签 */
function spriteImgTag(id, opts) {
    opts = opts || {};
    var chain = spriteChain(id, opts.animated !== false);
    var cls = opts.cls ? ' class="' + opts.cls + '"' : '';
    var extra = opts.extra ? ' ' + opts.extra : '';
    return '<img src="' + chain[0] + '"' +
        ' data-sprite-id="' + id + '"' +
        ' data-sprite-step="0"' +
        ' data-sprite-chain="' + chain.join('|') + '"' +
        cls + extra +
        ' alt="' + (opts.alt || '') + '"' +
        ' onerror="onSpriteError(this)">';
}

/** 给页面上已有的 <img> 换图（对战页用） */
function setSpriteTo(imgEl, id, animated) {
    if (!imgEl) { return; }
    var chain = spriteChain(id, animated !== false);
    imgEl.setAttribute('data-sprite-id', id);
    imgEl.setAttribute('data-sprite-step', '0');
    imgEl.setAttribute('data-sprite-chain', chain.join('|'));
    imgEl.onerror = function () { onSpriteError(imgEl); };
    imgEl.src = chain[0];
}

function getTypeLabel(type) { return TYPE_MAP[type] || type; }
function getTypeColor(type) { return TYPE_COLORS[type] || '#888'; }
function getPokemonById(id) { return POKEMON_DATA.find(p => p.id === id); }

function getEvoNames(ids) {
    return ids.map(id => { var p = getPokemonById(id); return p ? p.name : '#' + id; });
}

function getStatBar(value, max) {
    var pct = Math.round((value / max) * 100);
    var color = pct > 70 ? '#4ade80' : pct > 40 ? '#fbbf24' : '#f87171';
    return '<div style="display:flex;align-items:center;gap:8px;margin:3px 0;">' +
        '<div style="width:50px;font-size:0.75em;color:rgba(255,255,255,0.4);">HP: ' + max + '</div>' +
        '<div style="flex:1;height:8px;background:rgba(255,255,255,0.05);border-radius:4px;overflow:hidden;">' +
        '<div style="width:' + pct + '%;height:100%;background:' + color + ';border-radius:4px;transition:width 0.5s;"></div>' +
        '</div><div style="width:30px;font-size:0.75em;text-align:right;">' + max + '</div></div>';
}
