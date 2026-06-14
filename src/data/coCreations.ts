import type { StoryDirection, CustomerType, CoCreationOption } from '@/types'

interface CoCreationTemplate {
  direction: StoryDirection
  customerType: CustomerType
  content: string
  options: CoCreationOption[]
}

const CO_CREATION_TEMPLATES: CoCreationTemplate[] = [
  {
    direction: '复仇',
    customerType: '江湖人',
    content: '一位江湖大汉拍案而起：「这恶人作恶多端，怎可让他逍遥法外！改！必须让主角手刃仇人，血债血偿！」',
    options: [
      {
        id: 'revenge-wuxia-adapt',
        text: '顺势改书：「诸位说得是！且看主角如何设计，将仇人引入埋伏，一刀了却恩仇！」',
        serialExpectEffect: 25,
        loyaltyEffect: 20,
        branchPoolEffect: 15,
        satisfactionEffect: 15,
        reputationEffect: 3,
      },
      {
        id: 'revenge-wuxia-compromise',
        text: '折中圆场：「好汉莫急，这仇恨需从长计议。且看主角先寻得证据，再报官请旨，名正言顺复仇！」',
        serialExpectEffect: 10,
        loyaltyEffect: 5,
        branchPoolEffect: 5,
        satisfactionEffect: 5,
        reputationEffect: 1,
      },
      {
        id: 'revenge-wuxia-stick',
        text: '坚持原本：「诸位稍安勿躁，这故事讲究因果循环，仇是要报的，但需等时机成熟。」',
        serialExpectEffect: -10,
        loyaltyEffect: -15,
        branchPoolEffect: 0,
        satisfactionEffect: -10,
        reputationEffect: -2,
      },
    ],
  },
  {
    direction: '复仇',
    customerType: '书生',
    content: '一书生长叹一声：「父债子还，天经地义。这主角怎可如此懦弱？当效仿卧薪尝胆，十年磨一剑！」',
    options: [
      {
        id: 'revenge-scholar-adapt',
        text: '顺势改书：「先生高见！主角听罢此言，幡然醒悟，从此闭门苦读，结交豪杰，以待天时！」',
        serialExpectEffect: 25,
        loyaltyEffect: 20,
        branchPoolEffect: 15,
        satisfactionEffect: 15,
        reputationEffect: 3,
      },
      {
        id: 'revenge-scholar-compromise',
        text: '折中圆场：「先生所言极是。只是主角此刻羽翼未丰，且先隐忍，暗中布局如何？」',
        serialExpectEffect: 10,
        loyaltyEffect: 5,
        branchPoolEffect: 5,
        satisfactionEffect: 5,
        reputationEffect: 1,
      },
      {
        id: 'revenge-scholar-stick',
        text: '坚持原本：「先生莫急，君子报仇十年不晚，且听下回分解。」',
        serialExpectEffect: -10,
        loyaltyEffect: -15,
        branchPoolEffect: 0,
        satisfactionEffect: -10,
        reputationEffect: -2,
      },
    ],
  },
  {
    direction: '姻缘',
    customerType: '妇人',
    content: '一位夫人抹着眼泪：「这小姐与书生郎才女貌，怎可棒打鸳鸯？快让他们私定终身，终成眷属！」',
    options: [
      {
        id: 'romance-lady-adapt',
        text: '顺势改书：「夫人说得是！当夜月上柳梢头，小姐便约了书生后花园相会，私定终身！」',
        serialExpectEffect: 25,
        loyaltyEffect: 20,
        branchPoolEffect: 15,
        satisfactionEffect: 15,
        reputationEffect: 3,
      },
      {
        id: 'romance-lady-compromise',
        text: '折中圆场：「夫人莫急，这姻缘天注定。虽不能即刻成亲，却可让二人先交换信物，私订终身之约。」',
        serialExpectEffect: 10,
        loyaltyEffect: 5,
        branchPoolEffect: 5,
        satisfactionEffect: 5,
        reputationEffect: 1,
      },
      {
        id: 'romance-lady-stick',
        text: '坚持原本：「夫人有所不知，好事多磨，不经一番寒彻骨，怎得梅花扑鼻香？」',
        serialExpectEffect: -10,
        loyaltyEffect: -15,
        branchPoolEffect: 0,
        satisfactionEffect: -10,
        reputationEffect: -2,
      },
    ],
  },
  {
    direction: '姻缘',
    customerType: '书生',
    content: '一书生摇头晃脑：「关关雎鸠，在河之洲。窈窕淑女，君子好逑。这才子怎能不求得佳人归？」',
    options: [
      {
        id: 'romance-scholar-adapt',
        text: '顺势改书：「相公说得好！当夜书生便翻墙而入，与小姐月下吟诗，情投意合！」',
        serialExpectEffect: 25,
        loyaltyEffect: 20,
        branchPoolEffect: 15,
        satisfactionEffect: 15,
        reputationEffect: 3,
      },
      {
        id: 'romance-scholar-compromise',
        text: '折中圆场：「相公所言极是。只是这书生乃是正人君子，不如让他先托媒人说亲，再图后计？」',
        serialExpectEffect: 10,
        loyaltyEffect: 5,
        branchPoolEffect: 5,
        satisfactionEffect: 5,
        reputationEffect: 1,
      },
      {
        id: 'romance-scholar-stick',
        text: '坚持原本：「相公莫急，书中自有颜如玉，且听下回分解。」',
        serialExpectEffect: -10,
        loyaltyEffect: -15,
        branchPoolEffect: 0,
        satisfactionEffect: -10,
        reputationEffect: -2,
      },
    ],
  },
  {
    direction: '神怪',
    customerType: '平民',
    content: '一位老者捻着胡须：「这故事平淡无奇，何不添些狐仙鬼怪？让那狐仙来助主角一臂之力！」',
    options: [
      {
        id: 'supernatural-commoner-adapt',
        text: '顺势改书：「老丈说得妙！当夜三更，忽有一绝色女子推门而入，自称是狐仙，特来相助！」',
        serialExpectEffect: 25,
        loyaltyEffect: 20,
        branchPoolEffect: 15,
        satisfactionEffect: 15,
        reputationEffect: 3,
      },
      {
        id: 'supernatural-commoner-compromise',
        text: '折中圆场：「老丈所言极是。只是这神怪之事不可太过张扬，不如让主角先遇异人，传下天书一卷？」',
        serialExpectEffect: 10,
        loyaltyEffect: 5,
        branchPoolEffect: 5,
        satisfactionEffect: 5,
        reputationEffect: 1,
      },
      {
        id: 'supernatural-commoner-stick',
        text: '坚持原本：「老丈见谅，这书讲的是人间正道，神怪之事只是点缀。」',
        serialExpectEffect: -10,
        loyaltyEffect: -15,
        branchPoolEffect: 0,
        satisfactionEffect: -10,
        reputationEffect: -2,
      },
    ],
  },
  {
    direction: '神怪',
    customerType: '妇人',
    content: '一位夫人合掌念佛：「阿弥陀佛，若有观音菩萨显灵，救苦救难，那才叫精彩呢！」',
    options: [
      {
        id: 'supernatural-lady-adapt',
        text: '顺势改书：「夫人诚心可鉴！只见天空祥云缭绕，观音菩萨现身，点化主角，赐下仙露！」',
        serialExpectEffect: 25,
        loyaltyEffect: 20,
        branchPoolEffect: 15,
        satisfactionEffect: 15,
        reputationEffect: 3,
      },
      {
        id: 'supernatural-lady-compromise',
        text: '折中圆场：「夫人所言极是。只是菩萨不会轻易现身，不如让主角梦中得神人指点如何？」',
        serialExpectEffect: 10,
        loyaltyEffect: 5,
        branchPoolEffect: 5,
        satisfactionEffect: 5,
        reputationEffect: 1,
      },
      {
        id: 'supernatural-lady-stick',
        text: '坚持原本：「夫人莫急，善恶终有报，天道好轮回。」',
        serialExpectEffect: -10,
        loyaltyEffect: -15,
        branchPoolEffect: 0,
        satisfactionEffect: -10,
        reputationEffect: -2,
      },
    ],
  },
  {
    direction: '官场',
    customerType: '官员',
    content: '一位官员捻须微笑：「这官场之道，岂是如此简单？当加些朋党之争、权谋之术才是！」',
    options: [
      {
        id: 'official-official-adapt',
        text: '顺势改书：「大人高见！且看这当朝首辅如何笼络党羽，排除异己，掀起一场官场风暴！」',
        serialExpectEffect: 25,
        loyaltyEffect: 20,
        branchPoolEffect: 15,
        satisfactionEffect: 15,
        reputationEffect: 3,
      },
      {
        id: 'official-official-compromise',
        text: '折中圆场：「大人所言极是。只是这权谋之事不可太过露骨，不如暗写几笔，让看官自行体会？」',
        serialExpectEffect: 10,
        loyaltyEffect: 5,
        branchPoolEffect: 5,
        satisfactionEffect: 5,
        reputationEffect: 1,
      },
      {
        id: 'official-official-stick',
        text: '坚持原本：「大人见谅，这书不过是野史稗闻，不敢妄议朝政。」',
        serialExpectEffect: -10,
        loyaltyEffect: -15,
        branchPoolEffect: 0,
        satisfactionEffect: -10,
        reputationEffect: -2,
      },
    ],
  },
  {
    direction: '官场',
    customerType: '商贾',
    content: '一商人哈哈大笑：「这做官的哪个不爱财？该让那贪官收受贿赂，最终败露才是！」',
    options: [
      {
        id: 'official-merchant-adapt',
        text: '顺势改书：「老板说得是！当夜便有人送来黄金百两，那贪官假意推辞一番，便收入囊中！」',
        serialExpectEffect: 25,
        loyaltyEffect: 20,
        branchPoolEffect: 15,
        satisfactionEffect: 15,
        reputationEffect: 3,
      },
      {
        id: 'official-merchant-compromise',
        text: '折中圆场：「老板所言极是。只是这贪腐之事需有个度，不如让他先收些字画古玩，再图后计？」',
        serialExpectEffect: 10,
        loyaltyEffect: 5,
        branchPoolEffect: 5,
        satisfactionEffect: 5,
        reputationEffect: 1,
      },
      {
        id: 'official-merchant-stick',
        text: '坚持原本：「老板莫急，天网恢恢疏而不漏，贪官迟早会有报应的。」',
        serialExpectEffect: -10,
        loyaltyEffect: -15,
        branchPoolEffect: 0,
        satisfactionEffect: -10,
        reputationEffect: -2,
      },
    ],
  },
]

const DIRECTION_PREFERENCES: Record<CustomerType, StoryDirection[]> = {
  '江湖人': ['复仇', '神怪'],
  '书生': ['姻缘', '复仇'],
  '妇人': ['姻缘', '神怪'],
  '平民': ['神怪', '复仇'],
  '官员': ['官场', '复仇'],
  '商贾': ['官场', '姻缘'],
}

export function generateCoCreationEvent(
  customerId: string,
  customerType: CustomerType,
  socialInfluence: number
): CoCreationTemplate | null {
  if (socialInfluence < 4) return null

  const preferredDirections = DIRECTION_PREFERENCES[customerType] || ['复仇']
  const direction = preferredDirections[Math.floor(Math.random() * preferredDirections.length)]

  const templates = CO_CREATION_TEMPLATES.filter(
    (t) => t.direction === direction && t.customerType === customerType
  )

  if (templates.length === 0) {
    const fallback = CO_CREATION_TEMPLATES.filter((t) => t.direction === direction)
    return fallback.length > 0 ? fallback[0] : CO_CREATION_TEMPLATES[0]
  }

  return templates[Math.floor(Math.random() * templates.length)]
}

export function generateExtendedBranch(
  storyId: string,
  direction: StoryDirection,
  currentBranchId: string
): { id: string; title: string; content: string; tags: string[]; heatModifier: number } {
  const directionContents: Record<StoryDirection, { title: string; content: string; tags: string[]; modifier: number }> = {
    '复仇': {
      title: '观众共创·复仇之章',
      content: '话说那主角受高人指点，学得一身本领，布下天罗地网。那仇人还蒙在鼓里，照常宴饮作乐。这一日，仇人五十大寿，宾客盈门，主角乔装改扮，混入府中...',
      tags: ['复仇', '热血', '高潮'],
      modifier: 20,
    },
    '姻缘': {
      title: '观众共创·姻缘之章',
      content: '自从那日月下私会，小姐与书生便情根深种。奈何老夫人执意要将小姐许配给富家公子。书生心急如焚，求计于高人。高人授计三条，教他如何打动老夫人...',
      tags: ['姻缘', '爱情', '甜蜜'],
      modifier: 18,
    },
    '神怪': {
      title: '观众共创·神怪之章',
      content: '那狐仙果然神通广大，一挥衣袖便招来祥云。她带着主角飞入深山，寻得仙草灵药，又传下符咒天书。主角自此脱胎换骨，踏上了一段奇幻之旅...',
      tags: ['神怪', '奇幻', '冒险'],
      modifier: 22,
    },
    '官场': {
      title: '观众共创·官场之章',
      content: '那贪官自以为得计，却不知朝廷早已派下钦差。钦差微服私访，收集证据。主角也在暗中相助，将那贪官的罪证一一呈上。一场官场大地震，就此拉开序幕...',
      tags: ['官场', '权谋', '斗争'],
      modifier: 19,
    },
  }

  const d = directionContents[direction]
  return {
    id: `${currentBranchId}-co-${direction}-${Date.now()}`,
    title: d.title,
    content: d.content,
    tags: d.tags,
    heatModifier: d.modifier,
  }
}
