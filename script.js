const keywordMap = {
    'wisdom': ['wise', 'intelligent', 'smart', 'clever', '智慧', '聪明', '睿'],
    'strength': ['strong', 'powerful', 'brave', 'courage', '力量', '勇敢', '刚强'],
    'happiness': ['happy', 'joy', 'blessing', 'fortune', '幸福', '快乐', '福'],
    'elegance': ['elegant', 'graceful', 'refined', '优雅', '文雅'],
    'peace': ['peaceful', 'calm', 'tranquil', 'serene', '平静', '安宁', '安'],
    'love': ['love', 'affection', 'kindness', '爱', '仁爱'],
    'success': ['success', 'prosper', 'achievement', '成功', '成就'],
    'pure': ['pure', 'clean', 'innocent', '纯洁', '洁净'],
    'noble': ['noble', 'dignified', '高贵', '尊贵'],
    'beauty': ['beautiful', 'pretty', 'gorgeous', '美丽', '漂亮'],
    'freedom': ['free', 'liberty', '自由'],
    'harmony': ['harmony', 'balance', '和谐'],
    'bright': ['bright', 'brilliant', 'radiant', '明亮', '光明'],
    'gentle': ['gentle', 'soft', 'tender', '温柔', '柔和'],
    'modern': ['modern', 'contemporary', '现代'],
    'traditional': ['traditional', 'classic', '传统'],
    'poetic': ['poetic', 'romantic', '诗意', '浪漫'],
    'cloud': ['cloud', '云'],
    'moon': ['moon', '月'],
    'star': ['star', '星'],
    'bamboo': ['bamboo', '竹'],
    'plum': ['plum', '梅'],
    'orchid': ['orchid', '兰'],
    'chrysanthemum': ['chrysanthemum', '菊'],
    'pine': ['pine', '松'],
    'dragon': ['dragon', '龙'],
    'phoenix': ['phoenix', '凤'],
    'tiger': ['tiger', '虎'],
    'jade': ['jade', 'precious', '玉', '琪', '瑶', '琳'],
    'spring': ['spring', '春'],
    'summer': ['summer', '夏'],
    'autumn': ['autumn', 'fall', '秋'],
    'winter': ['winter', '冬'],
    'water': ['water', 'river', 'ocean', '水', '江', '河', '海', '洋'],
    'fire': ['fire', '火'],
    'earth': ['earth', '土'],
    'wind': ['wind', '风'],
    'cambridge': ['scholarly', 'learned', 'knowledge', '剑桥', '博学', '文', '墨', '书']
};

const translations = {
    en: {
        title: 'Chinese Name Generator',
        'welcome-title': 'Welcome!',
        'welcome-desc': 'Choose a name generation method that best suits your needs.',
        'quick-title': 'Quick Generate',
        'quick-desc': 'Simple and fast, ask gender and meaning then generate',
        'detail-title': 'Generate in Detail',
        'detail-desc': 'Customize every aspect for a perfect name',
        'history-title': 'Generated Names',
        'gender-question': 'What is the gender?',
        'male': 'Male',
        'female': 'Female',
        'meaning-question': 'What meaning do you hope the name carries?',
        'meaning-placeholder': 'You can use words like: wisdom, strength, happiness, elegance, peace, love, success, pure, noble, beauty, freedom, harmony, bright, gentle, modern, traditional, poetic, cloud, moon, star, bamboo, plum, orchid, chrysanthemum, pine, dragon, phoenix, tiger, jade, cambridge...',
        'surname-question': 'Do you have a specific surname in mind?',
        'yes': 'Yes',
        'no': 'No',
        'surname-input-question': 'Please enter the surname:',
        'surname-placeholder': 'Enter Chinese surname (e.g., 李, 王, 张, 邓)',
        'length-question': 'How many characters would you like the name to be?',
        'two-char': 'Two Characters',
        'three-char': 'Three Characters',
        'four-char': 'Four Characters',
        'style-question': 'What style of name do you prefer?',
        'elegant': 'Elegant',
        'strong': 'Strong',
        'gentle': 'Gentle',
        'modern': 'Modern',
        'traditional': 'Traditional',
        'poetic': 'Poetic',
        'favorite-char-question': 'Do you have any favorite characters or imagery?',
        'favorite-placeholder': 'e.g., cloud, moon, bamboo, plum, orchid, pine, jade, dragon, phoenix... (optional)',
        'avoid-question': 'Are there any characters or pronunciations you wish to avoid?',
        'avoid-placeholder': 'Enter characters to avoid (optional)',
        'generating': 'Generating your name...',
        'your-name': 'Your Chinese Name',
        'meaning-label': 'Meaning and寓意',
        'feedback-label': 'Feedback (optional)',
        'feedback-placeholder': 'Tell us what you think! You can ask for:\n- Change surname to: 邓\n- Keep the same surname\n- More like Cambridge\n- Less strong\n- More elegant',
        'save': 'Save',
        'exit': 'Exit',
        'regenerate': 'Regenerate',
        'back': 'Back',
        'next': 'Next',
        'error-surname': 'Sorry, we cannot generate a name with this surname. Please try another surname.',
        'no-history': 'No names generated yet',
        'keep-surname': 'Keep this surname for next time'
    },
    zh: {
        title: '中文名字生成器',
        'welcome-title': '欢迎！',
        'welcome-desc': '请选择最适合您需求的名字生成方式。',
        'quick-title': '快速生成',
        'quick-desc': '简单快速，询问性别和寓意后直接生成',
        'detail-title': '详细生成',
        'detail-desc': '定制每个方面，获得完美的名字',
        'history-title': '已生成的名字',
        'gender-question': '请问性别是？',
        'male': '男',
        'female': '女',
        'meaning-question': '您希望名字有什么寓意？',
        'meaning-placeholder': '您可以使用：智慧、力量、幸福、优雅、平安、爱、成功、纯洁、高贵、美丽、自由、和谐、明亮、温柔、现代、传统、诗意、云、月、星、竹、梅、兰、菊、松、龙、凤、虎、玉、剑桥...',
        'surname-question': '您有指定的姓氏吗？',
        'yes': '是',
        'no': '否',
        'surname-input-question': '请输入姓氏：',
        'surname-placeholder': '请输入中文姓氏（例如：李、王、张、邓）',
        'length-question': '您希望名字是几个字的？',
        'two-char': '两字',
        'three-char': '三字',
        'four-char': '四字',
        'style-question': '您偏好什么风格的名字？',
        'elegant': '优雅',
        'strong': '刚强',
        'gentle': '温柔',
        'modern': '现代',
        'traditional': '传统',
        'poetic': '诗意',
        'favorite-char-question': '您有喜爱的字或意象吗？',
        'favorite-placeholder': '例如：云、月、竹、梅、兰、松、玉、龙、凤...（可选）',
        'avoid-question': '有必须避讳的字或读音吗？',
        'avoid-placeholder': '请输入需要避讳的字（可选）',
        'generating': '正在为您生成名字...',
        'your-name': '您的中文名字',
        'meaning-label': '寓意解析',
        'feedback-label': '反馈（选填）',
        'feedback-placeholder': '告诉我们您的想法！您可以要求：\n- 换姓氏为：邓\n- 保留这个姓氏\n- 更多像剑桥的感觉\n- 不要太刚强\n- 更优雅一些',
        'save': '保存',
        'exit': '退出',
        'regenerate': '重新生成',
        'back': '返回',
        'next': '下一步',
        'error-surname': '抱歉，无法用该姓氏生成名字。请尝试其他姓氏。',
        'no-history': '暂无生成的名字',
        'keep-surname': '保留这个姓氏下次使用'
    }
};

const surnameData = {
    '李': { pinyin: 'Li', valid: true },
    '王': { pinyin: 'Wang', valid: true },
    '张': { pinyin: 'Zhang', valid: true },
    '刘': { pinyin: 'Liu', valid: true },
    '陈': { pinyin: 'Chen', valid: true },
    '杨': { pinyin: 'Yang', valid: true },
    '黄': { pinyin: 'Huang', valid: true },
    '赵': { pinyin: 'Zhao', valid: true },
    '周': { pinyin: 'Zhou', valid: true },
    '吴': { pinyin: 'Wu', valid: true },
    '徐': { pinyin: 'Xu', valid: true },
    '孙': { pinyin: 'Sun', valid: true },
    '马': { pinyin: 'Ma', valid: true },
    '朱': { pinyin: 'Zhu', valid: true },
    '胡': { pinyin: 'Hu', valid: true },
    '林': { pinyin: 'Lin', valid: true },
    '郭': { pinyin: 'Guo', valid: true },
    '何': { pinyin: 'He', valid: true },
    '高': { pinyin: 'Gao', valid: true },
    '罗': { pinyin: 'Luo', valid: true },
    '郑': { pinyin: 'Zheng', valid: true },
    '梁': { pinyin: 'Liang', valid: true },
    '谢': { pinyin: 'Xie', valid: true },
    '宋': { pinyin: 'Song', valid: true },
    '唐': { pinyin: 'Tang', valid: true },
    '许': { pinyin: 'Xu', valid: true },
    '韩': { pinyin: 'Han', valid: true },
    '冯': { pinyin: 'Feng', valid: true },
    '邓': { pinyin: 'Deng', valid: true },
    '曹': { pinyin: 'Cao', valid: true },
    '彭': { pinyin: 'Peng', valid: true },
    '曾': { pinyin: 'Zeng', valid: true },
    '萧': { pinyin: 'Xiao', valid: true },
    '田': { pinyin: 'Tian', valid: true },
    '董': { pinyin: 'Dong', valid: true },
    '袁': { pinyin: 'Yuan', valid: true },
    '潘': { pinyin: 'Pan', valid: true },
    '于': { pinyin: 'Yu', valid: true },
    '蒋': { pinyin: 'Jiang', valid: true },
    '蔡': { pinyin: 'Cai', valid: true },
    '余': { pinyin: 'Yu', valid: true },
    '杜': { pinyin: 'Du', valid: true },
    '叶': { pinyin: 'Ye', valid: true },
    '程': { pinyin: 'Cheng', valid: true },
    '苏': { pinyin: 'Su', valid: true },
    '魏': { pinyin: 'Wei', valid: true },
    '吕': { pinyin: 'Lyu', valid: true },
    '丁': { pinyin: 'Ding', valid: true },
    '任': { pinyin: 'Ren', valid: true },
    '沈': { pinyin: 'Shen', valid: true },
    '姚': { pinyin: 'Yao', valid: true },
    '卢': { pinyin: 'Lu', valid: true },
    '姜': { pinyin: 'Jiang', valid: true },
    '崔': { pinyin: 'Cui', valid: true },
    '钟': { pinyin: 'Zhong', valid: true },
    '谭': { pinyin: 'Tan', valid: true },
    '陆': { pinyin: 'Lu', valid: true },
    '汪': { pinyin: 'Wang', valid: true },
    '范': { pinyin: 'Fan', valid: true },
    '金': { pinyin: 'Jin', valid: true },
    '石': { pinyin: 'Shi', valid: true },
    '廖': { pinyin: 'Liao', valid: true },
    '贾': { pinyin: 'Jia', valid: true },
    '夏': { pinyin: 'Xia', valid: true },
    '韦': { pinyin: 'Wei', valid: true },
    '付': { pinyin: 'Fu', valid: true },
    '方': { pinyin: 'Fang', valid: true },
    '白': { pinyin: 'Bai', valid: true },
    '邹': { pinyin: 'Zou', valid: true },
    '孟': { pinyin: 'Meng', valid: true },
    '熊': { pinyin: 'Xiong', valid: true },
    '秦': { pinyin: 'Qin', valid: true },
    '邱': { pinyin: 'Qiu', valid: true },
    '江': { pinyin: 'Jiang', valid: true },
    '尹': { pinyin: 'Yin', valid: true },
    '薛': { pinyin: 'Xue', valid: true },
    '闫': { pinyin: 'Yan', valid: true },
    '段': { pinyin: 'Duan', valid: true },
    '雷': { pinyin: 'Lei', valid: true },
    '侯': { pinyin: 'Hou', valid: true },
    '史': { pinyin: 'Shi', valid: true },
    '龙': { pinyin: 'Long', valid: true },
    '贺': { pinyin: 'He', valid: true },
    '顾': { pinyin: 'Gu', valid: true },
    '毛': { pinyin: 'Mao', valid: true },
    '郝': { pinyin: 'Hao', valid: true },
    '龚': { pinyin: 'Gong', valid: true },
    '邵': { pinyin: 'Shao', valid: true },
    '万': { pinyin: 'Wan', valid: true },
    '钱': { pinyin: 'Qian', valid: true },
    '严': { pinyin: 'Yan', valid: true },
    '覃': { pinyin: 'Qin', valid: true },
    '武': { pinyin: 'Wu', valid: true },
    '戚': { pinyin: 'Qi', valid: true },
    '明': { pinyin: 'Ming', valid: true }
};

const maleNames = {
    elegant: [
        { chars: '文', meaning: 'Cultured, scholarly, refined' },
        { chars: '轩', meaning: 'Dignified, elegant, high-spirited' },
        { chars: '睿', meaning: 'Wise, farsighted, intelligent' },
        { chars: '晨', meaning: 'Morning, fresh, new beginnings' },
        { chars: '宇', meaning: 'Universe, vast, broad-minded' },
        { chars: '泽', meaning: 'Kindness, grace, blessings' },
        { chars: '浩', meaning: 'Vast, grand, magnificent' },
        { chars: '博', meaning: 'Learned, knowledgeable, wide' },
        { chars: '彦', meaning: 'Talented scholar, virtuous' },
        { chars: '承', meaning: 'Receive, inherit, continue' },
        { chars: '瑾瑜', meaning: 'Exquisite jade, pure and noble' },
        { chars: '子墨', meaning: 'Scholarly, literary elegance' },
        { chars: '思远', meaning: 'Thoughtful, far-reaching vision' }
    ],
    strong: [
        { chars: '伟', meaning: 'Great, mighty, extraordinary' },
        { chars: '强', meaning: 'Strong, powerful, robust' },
        { chars: '勇', meaning: 'Brave, courageous, valiant' },
        { chars: '毅', meaning: 'Resolute, firm, persistent' },
        { chars: '刚', meaning: 'Unyielding, firm, strong' },
        { chars: '峰', meaning: 'Peak, summit, outstanding' },
        { chars: '涛', meaning: 'Waves, powerful, surging' },
        { chars: '龙', meaning: 'Dragon, imperial, powerful' },
        { chars: '虎', meaning: 'Tiger, brave, fierce' },
        { chars: '震', meaning: 'Thunder, powerful, awe-inspiring' },
        { chars: '浩然', meaning: 'Vast and noble, righteous spirit' },
        { chars: '志强', meaning: 'Strong will, determined' },
        { chars: '傲天', meaning: 'Proud and unyielding' }
    ],
    gentle: [
        { chars: '和', meaning: 'Harmony, gentle, peaceful' },
        { chars: '安', meaning: 'Peaceful, calm, secure' },
        { chars: '宁', meaning: 'Tranquil, peaceful, serene' },
        { chars: '然', meaning: 'Natural, at ease, harmonious' },
        { chars: '温', meaning: 'Warm, gentle, kind' },
        { chars: '良', meaning: 'Good, virtuous, kind-hearted' },
        { chars: '谦', meaning: 'Modest, humble, respectful' },
        { chars: '仁', meaning: 'Benevolent, kind, humane' },
        { chars: '礼', meaning: 'Courteous, polite, respectful' },
        { chars: '信', meaning: 'Trustworthy, sincere, faithful' },
        { chars: '温文', meaning: 'Gentle and cultivated' },
        { chars: '谦和', meaning: 'Modest and harmonious' },
        { chars: '安然', meaning: 'Peaceful and content' }
    ],
    modern: [
        { chars: '辰', meaning: 'Star, time, modern' },
        { chars: '亦', meaning: 'Also, likewise, contemporary' },
        { chars: '之', meaning: 'Of, classical yet modern' },
        { chars: '以', meaning: 'With, by, contemporary' },
        { chars: '可', meaning: 'Can, able, agreeable' },
        { chars: '为', meaning: 'Become, as, modern' },
        { chars: '子', meaning: 'Scholar, master, modern' },
        { chars: '凡', meaning: 'Ordinary, but in a modern way' },
        { chars: '一', meaning: 'One, unique, minimalist' },
        { chars: '诺', meaning: 'Promise, commitment, modern' },
        { chars: '子轩', meaning: 'Modern and elegant' },
        { chars: '亦辰', meaning: 'Contemporary and bright' },
        { chars: '以诺', meaning: 'Modern and trustworthy' }
    ],
    traditional: [
        { chars: '德', meaning: 'Virtue, moral character' },
        { chars: '福', meaning: 'Blessing, fortune, happiness' },
        { chars: '寿', meaning: 'Longevity, long life' },
        { chars: '喜', meaning: 'Happiness, joy' },
        { chars: '禄', meaning: 'Prosperity, salary' },
        { chars: '昌', meaning: 'Prosperous, flourishing' },
        { chars: '盛', meaning: 'Vigorous, prosperous' },
        { chars: '兴', meaning: 'Rise, flourish, prosper' },
        { chars: '荣', meaning: 'Glory, honor, prosperous' },
        { chars: '华', meaning: 'Magnificent, elegant, Chinese' },
        { chars: '德明', meaning: 'Virtuous and bright' },
        { chars: '福昌', meaning: 'Blessed and prosperous' },
        { chars: '荣华', meaning: 'Glory and splendor' }
    ],
    poetic: [
        { chars: '墨', meaning: 'Ink, literary, artistic' },
        { chars: '书', meaning: 'Book, literary, educated' },
        { chars: '风', meaning: 'Wind, elegant, free' },
        { chars: '云', meaning: 'Cloud, free, romantic' },
        { chars: '月', meaning: 'Moon, pure, beautiful' },
        { chars: '竹', meaning: 'Bamboo, integrity, elegant' },
        { chars: '松', meaning: 'Pine, resilient, noble' },
        { chars: '梅', meaning: 'Plum, resilient, pure' },
        { chars: '兰', meaning: 'Orchid, elegant, fragrant' },
        { chars: '菊', meaning: 'Chrysanthemum, noble, pure' },
        { chars: '墨言', meaning: 'Poetic words of ink' },
        { chars: '风眠', meaning: 'Sleeping in the wind' },
        { chars: '云舒', meaning: 'Clouds unfolding gracefully' }
    ]
};

const femaleNames = {
    elegant: [
        { chars: '雅', meaning: 'Elegant, refined, graceful' },
        { chars: '诗', meaning: 'Poetic, literary, artistic' },
        { chars: '梦', meaning: 'Dream, visionary, romantic' },
        { chars: '雪', meaning: 'Snow, pure, beautiful' },
        { chars: '琪', meaning: 'Jade, precious, beautiful' },
        { chars: '琳', meaning: 'Jade, beautiful gem' },
        { chars: '瑶', meaning: 'Precious jade, beautiful' },
        { chars: '婉', meaning: 'Gentle, graceful, beautiful' },
        { chars: '柔', meaning: 'Soft, gentle, tender' },
        { chars: '静', meaning: 'Tranquil, peaceful, calm' },
        { chars: '雅诗', meaning: 'Elegant and poetic' },
        { chars: '梦琪', meaning: 'Dreamlike and precious' },
        { chars: '雪瑶', meaning: 'Snow and precious jade' }
    ],
    strong: [
        { chars: '英', meaning: 'Heroic, outstanding, brave' },
        { chars: '杰', meaning: 'Outstanding, heroic' },
        { chars: '敏', meaning: 'Quick, clever, sharp' },
        { chars: '慧', meaning: 'Bright, intelligent, wise' },
        { chars: '琳', meaning: 'Jade, beautiful and strong' },
        { chars: '婷', meaning: 'Graceful, but with inner strength' },
        { chars: '梅', meaning: 'Plum blossom, resilient' },
        { chars: '竹', meaning: 'Bamboo, integrity and strength' },
        { chars: '松', meaning: 'Pine, resilient and noble' },
        { chars: '冰', meaning: 'Ice, pure and strong' },
        { chars: '英杰', meaning: 'Heroic and outstanding' },
        { chars: '慧敏', meaning: 'Wise and sharp' },
        { chars: '傲雪', meaning: 'Defying the snow, resilient' }
    ],
    gentle: [
        { chars: '柔', meaning: 'Soft, gentle, tender' },
        { chars: '婉', meaning: 'Gentle, graceful, beautiful' },
        { chars: '淑', meaning: 'Virtuous, gentle, kind' },
        { chars: '惠', meaning: 'Kind, gentle, benevolent' },
        { chars: '慈', meaning: 'Kind, loving, compassionate' },
        { chars: '怜', meaning: 'Sympathetic, gentle' },
        { chars: '惜', meaning: 'Cherish, treasure, gentle' },
        { chars: '念', meaning: 'Thoughtful, kind' },
        { chars: '思', meaning: 'Thoughtful, considerate' },
        { chars: '意', meaning: 'Thoughtful, gentle intention' },
        { chars: '柔婉', meaning: 'Soft and gentle' },
        { chars: '淑惠', meaning: 'Virtuous and kind' },
        { chars: '慈念', meaning: 'Loving and thoughtful' }
    ],
    modern: [
        { chars: '伊', meaning: 'She, elegant, modern' },
        { chars: '若', meaning: 'Like, as if, contemporary' },
        { chars: '兮', meaning: 'Classical particle, poetic' },
        { chars: '子', meaning: 'Scholar, modern' },
        { chars: '可', meaning: 'Can, agreeable, modern' },
        { chars: '乐', meaning: 'Joy, happy, modern' },
        { chars: '颜', meaning: 'Color, beauty, modern' },
        { chars: '洛', meaning: 'River, elegant, modern' },
        { chars: '然', meaning: 'Natural, modern' },
        { chars: '一', meaning: 'One, unique, minimalist' },
        { chars: '伊一', meaning: 'Modern and unique' },
        { chars: '若兮', meaning: 'Contemporary and poetic' },
        { chars: '乐颜', meaning: 'Joyful beauty' }
    ],
    traditional: [
        { chars: '秀', meaning: 'Elegant, beautiful, traditional' },
        { chars: '丽', meaning: 'Beautiful, elegant' },
        { chars: '娟', meaning: 'Beautiful, graceful' },
        { chars: '娥', meaning: 'Beautiful, elegant' },
        { chars: '贞', meaning: 'Chaste, faithful, virtuous' },
        { chars: '洁', meaning: 'Pure, clean, virtuous' },
        { chars: '芳', meaning: 'Fragrant, beautiful' },
        { chars: '兰', meaning: 'Orchid, elegant' },
        { chars: '荷', meaning: 'Lotus, pure, beautiful' },
        { chars: '凤', meaning: 'Phoenix, feminine, imperial' },
        { chars: '秀丽', meaning: 'Elegant and beautiful' },
        { chars: '贞洁', meaning: 'Chaste and pure' },
        { chars: '芳兰', meaning: 'Fragrant orchid' }
    ],
    poetic: [
        { chars: '诗', meaning: 'Poetry, literary, artistic' },
        { chars: '词', meaning: 'Lyrics, poetic' },
        { chars: '韵', meaning: 'Rhythm, charm, poetic' },
        { chars: '琴', meaning: 'Qin (musical instrument), artistic' },
        { chars: '棋', meaning: 'Chess, strategic, cultured' },
        { chars: '书', meaning: 'Book, literary, educated' },
        { chars: '画', meaning: 'Painting, artistic' },
        { chars: '月', meaning: 'Moon, romantic, beautiful' },
        { chars: '星', meaning: 'Star, bright, romantic' },
        { chars: '雨', meaning: 'Rain, refreshing, poetic' },
        { chars: '诗韵', meaning: 'Poetic charm' },
        { chars: '琴月', meaning: 'Qin and moon' },
        { chars: '星雨', meaning: 'Starry rain' }
    ]
};

let currentLang = 'en';
let currentMode = null;
let currentStep = 0;
let userData = {};
let generatedNames = [];
let history = [];

function t(key) {
    return translations[currentLang][key] || key;
}

function updateText() {
    document.getElementById('title').textContent = t('title');
    document.getElementById('welcome-title').textContent = t('welcome-title');
    document.getElementById('welcome-desc').textContent = t('welcome-desc');
    document.getElementById('quick-title').textContent = t('quick-title');
    document.getElementById('quick-desc').textContent = t('quick-desc');
    document.getElementById('detail-title').textContent = t('detail-title');
    document.getElementById('detail-desc').textContent = t('detail-desc');
    document.getElementById('history-title').textContent = t('history-title');
}

function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById('lang-' + lang).classList.add('active');
    
    const titleElement = document.querySelector('header h1');
    if (titleElement) {
        titleElement.textContent = t('title');
    }
    
    if (currentStep > 0) {
        renderCurrentStep();
    } else {
        goToWelcome();
    }
    renderHistory();
}

function randomChoice(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomSurname() {
    const surnames = Object.keys(surnameData).filter(s => surnameData[s].valid);
    return randomChoice(surnames);
}

function isValidSurname(surname) {
    return surnameData.hasOwnProperty(surname) && surnameData[surname].valid;
}

function getSurnamePinyin(surname) {
    return surnameData[surname]?.pinyin || '';
}

function extractKeywords(text) {
    if (!text) return [];
    const lowerText = text.toLowerCase();
    const keywords = [];
    
    for (const [key, synonyms] of Object.entries(keywordMap)) {
        for (const syn of synonyms) {
            if (lowerText.includes(syn.toLowerCase())) {
                keywords.push(key);
                break;
            }
        }
    }
    
    const chineseKeywordMap = {
        'elegance': ['优雅', '雅致'],
        'wisdom': ['智慧', '聪明', '睿智'],
        'strength': ['力量', '刚强', '勇敢'],
        'happiness': ['幸福', '快乐'],
        'peace': ['平安', '平静'],
        'love': ['爱', '仁爱'],
        'success': ['成功', '成就'],
        'pure': ['纯洁', '洁净'],
        'noble': ['高贵', '尊贵'],
        'beauty': ['美丽', '漂亮'],
        'cambridge': ['剑桥', '博学', '文', '墨']
    };
    
    for (const [key, synonyms] of Object.entries(chineseKeywordMap)) {
        for (const syn of synonyms) {
            if (text.includes(syn) && !keywords.includes(key)) {
                keywords.push(key);
                break;
            }
        }
    }
    
    return [...new Set(keywords)];
}

function parseFeedback(feedback, currentData) {
    if (!feedback) return { ...currentData };
    
    const lowerFeedback = feedback.toLowerCase();
    const newData = { ...currentData };
    
    const surnameMatch = feedback.match(/(?:换|change|use|改为|换成)[：:]\s*([\u4e00-\u9fa5])/);
    if (surnameMatch && surnameMatch[1]) {
        const requestedSurname = surnameMatch[1];
        if (isValidSurname(requestedSurname)) {
            newData.surname = requestedSurname;
            newData.hasSurname = true;
        }
    }
    
    for (const surname of Object.keys(surnameData)) {
        if (feedback.includes(surname) && !surnameMatch) {
            if (isValidSurname(surname)) {
                newData.surname = surname;
                newData.hasSurname = true;
            }
        }
    }
    
    if (lowerFeedback.includes('keep') || lowerFeedback.includes('保留') || lowerFeedback.includes('不要换')) {
        if (currentData.lastResult) {
            const currentSurname = currentData.lastResult.surname;
            newData.surname = currentSurname;
            newData.hasSurname = true;
        }
    }
    
    const styleMap = {
        'elegant': ['优雅', '雅致', '更优雅', 'elegant'],
        'strong': ['刚强', '强壮', '勇敢', 'strong'],
        'gentle': ['温柔', '柔和', 'gentle'],
        'modern': ['现代', 'modern'],
        'traditional': ['传统', 'traditional'],
        'poetic': ['诗意', '浪漫', 'poetic']
    };
    
    for (const [style, keywords] of Object.entries(styleMap)) {
        for (const kw of keywords) {
            if (lowerFeedback.includes(kw.toLowerCase())) {
                newData.style = style;
                break;
            }
        }
    }
    
    const keywords = extractKeywords(feedback);
    if (keywords.length > 0) {
        newData.meaning = (newData.meaning || '') + ' ' + keywords.join(' ');
        newData.favorite = (newData.favorite || '') + ' ' + keywords.join(' ');
    }
    
    return newData;
}

function generateName() {
    const { gender, meaning, surname, length, style, favorite, avoid, mode } = userData;
    
    let finalSurname = surname || getRandomSurname();
    if (surname && !isValidSurname(surname)) {
        return { error: t('error-surname') };
    }

    const namePool = gender === 'male' ? maleNames : femaleNames;
    const keywords = extractKeywords(meaning + ' ' + (favorite || ''));
    
    let selectedStyle = style;
    
    if (!selectedStyle && keywords.length > 0) {
        const styleKeywordMap = {
            'elegant': ['elegance', 'beauty', 'noble', 'pure'],
            'strong': ['strength', 'dragon', 'tiger'],
            'gentle': ['gentle', 'peace', 'love', 'harmony'],
            'modern': ['modern'],
            'traditional': ['traditional'],
            'poetic': ['poetic', 'cloud', 'moon', 'star', 'bamboo', 'plum', 'orchid', 'chrysanthemum', 'pine', 'wind', 'water']
        };
        
        for (const [s, kwList] of Object.entries(styleKeywordMap)) {
            if (keywords.some(k => kwList.includes(k))) {
                selectedStyle = s;
                break;
            }
        }
    }
    
    if (!selectedStyle) {
        selectedStyle = randomChoice(['elegant', 'strong', 'gentle', 'modern', 'traditional', 'poetic']);
    }
    
    let candidates = [...namePool[selectedStyle]];

    if (keywords.length > 0) {
        let filteredCandidates = [];
        
        for (const candidate of candidates) {
            let matchScore = 0;
            const candidateMeaningLower = candidate.meaning.toLowerCase();
            
            for (const keyword of keywords) {
                const synonyms = keywordMap[keyword] || [keyword];
                for (const syn of synonyms) {
                    if (candidateMeaningLower.includes(syn.toLowerCase()) || candidate.chars.includes(syn)) {
                        matchScore++;
                        break;
                    }
                }
            }
            
            if (matchScore > 0) {
                filteredCandidates.push({ candidate, score: matchScore });
            }
        }
        
        if (filteredCandidates.length > 0) {
            filteredCandidates.sort((a, b) => b.score - a.score);
            candidates = filteredCandidates.slice(0, Math.max(5, Math.floor(filteredCandidates.length / 2))).map(x => x.candidate);
        }
    }

    if (favorite) {
        const favoriteLower = favorite.toLowerCase();
        const filtered = candidates.filter(c => 
            c.chars.includes(favorite) || 
            c.meaning.toLowerCase().includes(favoriteLower)
        );
        if (filtered.length > 0) {
            candidates = filtered;
        }
    }

    if (avoid) {
        const filtered = candidates.filter(c => !avoid.split('').some(a => c.chars.includes(a)));
        if (filtered.length > 0) {
            candidates = filtered;
        }
    }

    let nameChars = '';
    let nameMeaning = '';
    
    const targetLength = length || 3;
    const givenNameLength = targetLength - 1;

    if (givenNameLength === 1) {
        const oneCharCandidates = candidates.filter(c => c.chars.length === 1);
        if (oneCharCandidates.length > 0) {
            const selected = randomChoice(oneCharCandidates);
            nameChars = selected.chars;
            nameMeaning = selected.meaning;
        } else {
            const selected = randomChoice(candidates);
            nameChars = selected.chars[0];
            nameMeaning = selected.meaning;
        }
    } else if (givenNameLength === 2) {
        const twoCharCandidates = candidates.filter(c => c.chars.length === 2);
        if (twoCharCandidates.length > 0) {
            const selected = randomChoice(twoCharCandidates);
            nameChars = selected.chars;
            nameMeaning = selected.meaning;
        } else {
            const c1 = randomChoice(candidates.filter(c => c.chars.length >= 1));
            let c2 = randomChoice(candidates.filter(c => c.chars.length >= 1 && c !== c1));
            if (!c2) c2 = c1;
            nameChars = c1.chars[0] + c2.chars[0];
            nameMeaning = c1.meaning + '; ' + c2.meaning;
        }
    } else {
        const twoCharCandidates = candidates.filter(c => c.chars.length === 2);
        if (twoCharCandidates.length >= 2) {
            const c1 = randomChoice(twoCharCandidates);
            let c2 = randomChoice(twoCharCandidates.filter(c => c !== c1));
            if (!c2) c2 = c1;
            nameChars = c1.chars + c2.chars;
            nameMeaning = c1.meaning + '; ' + c2.meaning;
        } else {
            const c1 = randomChoice(candidates);
            const c2 = randomChoice(candidates.filter(c => c !== c1)) || c1;
            const c3 = randomChoice(candidates.filter(c => c !== c1 && c !== c2)) || c1;
            nameChars = c1.chars[0] + c2.chars[0] + c3.chars[0];
            nameMeaning = c1.meaning + '; ' + c2.meaning + '; ' + c3.meaning;
        }
    }

    const fullName = finalSurname + nameChars;
    const pinyin = getSurnamePinyin(finalSurname) + ' ' + nameChars;

    let combinedMeaning = nameMeaning;
    if (meaning) {
        combinedMeaning = `This name carries the meaning of "${meaning}". ${nameMeaning}`;
    }

    return {
        name: fullName,
        pinyin: pinyin,
        meaning: combinedMeaning,
        surname: finalSurname
    };
}

function renderCurrentStep() {
    const container = document.getElementById('step-container');
    
    if (currentMode === 'quick') {
        renderQuickSteps(container);
    } else {
        renderDetailSteps(container);
    }
}

function renderQuickSteps(container) {
    const steps = [
        renderGenderStep,
        renderMeaningStep,
        renderGeneratingStep,
        renderResultStep
    ];
    steps[currentStep](container);
}

function renderDetailSteps(container) {
    const steps = [
        renderSurnameQuestionStep,
        renderSurnameInputStep,
        renderLengthStep,
        renderGenderStep,
        renderStyleStep,
        renderMeaningStep,
        renderFavoriteStep,
        renderAvoidStep,
        renderGeneratingStep,
        renderResultStep
    ];
    
    let adjustedStep = currentStep;
    if (currentStep > 1 && !userData.hasSurname) {
        adjustedStep = currentStep - 1;
    }
    
    steps[adjustedStep](container);
}

function renderGenderStep(container) {
    let html = '<div class="step active question-card">';
    html += '<h2>' + t('gender-question') + '</h2>';
    html += '<div class="btn-grid">';
    html += '<button class="choice-btn ' + (userData.gender === 'male' ? 'selected' : '') + '" data-value="male">' + t('male') + '</button>';
    html += '<button class="choice-btn ' + (userData.gender === 'female' ? 'selected' : '') + '" data-value="female">' + t('female') + '</button>';
    html += '</div>';
    html += '<div class="btn-group">';
    
    const isFirstStepInQuickMode = currentMode === 'quick' && currentStep === 0;
    if (isFirstStepInQuickMode) {
        html += '<button class="btn btn-secondary" id="exit-btn">' + t('exit') + '</button>';
    } else if (currentStep > 0) {
        html += '<button class="btn btn-secondary" id="back-btn">' + t('back') + '</button>';
    }
    
    html += '<button class="btn btn-primary" id="next-btn" ' + (!userData.gender ? 'disabled' : '') + '>' + t('next') + '</button>';
    html += '</div>';
    html += '</div>';
    
    container.innerHTML = html;
    
    const exitBtn = document.getElementById('exit-btn');
    if (exitBtn) {
        exitBtn.addEventListener('click', goToWelcome);
    }
    
    document.querySelectorAll('.choice-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            userData.gender = btn.dataset.value;
            renderCurrentStep();
        });
    });
    
    setupNavigationButtons();
}

function renderMeaningStep(container) {
    const isQuickMode = currentMode === 'quick';
    
    let html = '<div class="step active question-card">';
    html += '<h2>' + t('meaning-question') + '</h2>';
    html += '<div class="input-group">';
    html += '<textarea id="meaning-input" placeholder="' + t('meaning-placeholder') + '">' + (userData.meaning || '') + '</textarea>';
    html += '</div>';
    html += '<div class="btn-group">';
    
    if (isQuickMode) {
        html += '<button class="btn btn-secondary" id="exit-btn">' + t('exit') + '</button>';
    } else {
        html += '<button class="btn btn-secondary" id="back-btn">' + t('back') + '</button>';
    }
    
    html += '<button class="btn btn-primary" id="next-btn">' + t('next') + '</button>';
    html += '</div>';
    html += '</div>';
    
    container.innerHTML = html;
    
    const exitBtn = document.getElementById('exit-btn');
    if (exitBtn) {
        exitBtn.addEventListener('click', goToWelcome);
    }
    
    document.getElementById('meaning-input').addEventListener('input', (e) => {
        userData.meaning = e.target.value;
    });
    
    setupNavigationButtons();
}

function renderSurnameQuestionStep(container) {
    container.innerHTML = `
        <div class="step active question-card">
            <h2>${t('surname-question')}</h2>
            <div class="btn-grid">
                <button class="choice-btn ${userData.hasSurname === true ? 'selected' : ''}" data-value="yes">${t('yes')}</button>
                <button class="choice-btn ${userData.hasSurname === false ? 'selected' : ''}" data-value="no">${t('no')}</button>
            </div>
            <div class="btn-group">
                <button class="btn btn-secondary" id="back-btn" onclick="goToWelcome()">${t('exit')}</button>
                <button class="btn btn-primary" id="next-btn" ${userData.hasSurname === undefined ? 'disabled' : ''}>${t('next')}</button>
            </div>
        </div>
    `;
    
    document.querySelectorAll('.choice-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            userData.hasSurname = btn.dataset.value === 'yes';
            renderCurrentStep();
        });
    });
    
    setupNavigationButtons();
}

function renderSurnameInputStep(container) {
    container.innerHTML = `
        <div class="step active question-card">
            <h2>${t('surname-input-question')}</h2>
            <div class="input-group">
                <input type="text" id="surname-input" placeholder="${t('surname-placeholder')}" value="${userData.surname || ''}">
            </div>
            <div class="btn-group">
                <button class="btn btn-secondary" id="back-btn">${t('back')}</button>
                <button class="btn btn-primary" id="next-btn">${t('next')}</button>
            </div>
        </div>
    `;
    
    document.getElementById('surname-input').addEventListener('input', (e) => {
        userData.surname = e.target.value;
    });
    
    setupNavigationButtons();
}

function renderLengthStep(container) {
    container.innerHTML = `
        <div class="step active question-card">
            <h2>${t('length-question')}</h2>
            <div class="btn-grid">
                <button class="choice-btn ${userData.length === 2 ? 'selected' : ''}" data-value="2">${t('two-char')}</button>
                <button class="choice-btn ${userData.length === 3 ? 'selected' : ''}" data-value="3">${t('three-char')}</button>
                <button class="choice-btn ${userData.length === 4 ? 'selected' : ''}" data-value="4">${t('four-char')}</button>
            </div>
            <div class="btn-group">
                <button class="btn btn-secondary" id="back-btn">${t('back')}</button>
                <button class="btn btn-primary" id="next-btn" ${!userData.length ? 'disabled' : ''}>${t('next')}</button>
            </div>
        </div>
    `;
    
    document.querySelectorAll('.choice-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            userData.length = parseInt(btn.dataset.value);
            renderCurrentStep();
        });
    });
    
    setupNavigationButtons();
}

function renderStyleStep(container) {
    container.innerHTML = `
        <div class="step active question-card">
            <h2>${t('style-question')}</h2>
            <div class="btn-grid">
                <button class="choice-btn ${userData.style === 'elegant' ? 'selected' : ''}" data-value="elegant">${t('elegant')}</button>
                <button class="choice-btn ${userData.style === 'strong' ? 'selected' : ''}" data-value="strong">${t('strong')}</button>
                <button class="choice-btn ${userData.style === 'gentle' ? 'selected' : ''}" data-value="gentle">${t('gentle')}</button>
                <button class="choice-btn ${userData.style === 'modern' ? 'selected' : ''}" data-value="modern">${t('modern')}</button>
                <button class="choice-btn ${userData.style === 'traditional' ? 'selected' : ''}" data-value="traditional">${t('traditional')}</button>
                <button class="choice-btn ${userData.style === 'poetic' ? 'selected' : ''}" data-value="poetic">${t('poetic')}</button>
            </div>
            <div class="btn-group">
                <button class="btn btn-secondary" id="back-btn">${t('back')}</button>
                <button class="btn btn-primary" id="next-btn" ${!userData.style ? 'disabled' : ''}>${t('next')}</button>
            </div>
        </div>
    `;
    
    document.querySelectorAll('.choice-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            userData.style = btn.dataset.value;
            renderCurrentStep();
        });
    });
    
    setupNavigationButtons();
}

function renderFavoriteStep(container) {
    container.innerHTML = `
        <div class="step active question-card">
            <h2>${t('favorite-char-question')}</h2>
            <div class="input-group">
                <textarea id="favorite-input" placeholder="${t('favorite-placeholder')}">${userData.favorite || ''}</textarea>
            </div>
            <div class="btn-group">
                <button class="btn btn-secondary" id="back-btn">${t('back')}</button>
                <button class="btn btn-primary" id="next-btn">${t('next')}</button>
            </div>
        </div>
    `;
    
    document.getElementById('favorite-input').addEventListener('input', (e) => {
        userData.favorite = e.target.value;
    });
    
    setupNavigationButtons();
}

function renderAvoidStep(container) {
    container.innerHTML = `
        <div class="step active question-card">
            <h2>${t('avoid-question')}</h2>
            <div class="input-group">
                <textarea id="avoid-input" placeholder="${t('avoid-placeholder')}">${userData.avoid || ''}</textarea>
            </div>
            <div class="btn-group">
                <button class="btn btn-secondary" id="back-btn">${t('back')}</button>
                <button class="btn btn-primary" id="next-btn">${t('next')}</button>
            </div>
        </div>
    `;
    
    document.getElementById('avoid-input').addEventListener('input', (e) => {
        userData.avoid = e.target.value;
    });
    
    setupNavigationButtons();
}

async function renderGeneratingStep(container) {
    container.innerHTML = `
        <div class="step active question-card">
            <h2>${t('generating')}</h2>
            <div style="font-size: 48px; margin: 40px 0;">✨</div>
        </div>
    `;
    
    try {
        const requestData = {
            gender: userData.gender,
            meaning: userData.meaning,
            surname: userData.surname,
            length: userData.length,
            style: userData.style,
            favorite: userData.favorite,
            avoid: userData.avoid,
            feedback: userData.feedback,
            currentLang: currentLang
        };
        
        const response = await fetch('http://localhost:3001/api/generate-name', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestData)
        });
        
        if (!response.ok) {
            throw new Error('API request failed');
        }
        
        const result = await response.json();
        
        if (result.error) {
            userData.lastError = result.error;
            currentStep--;
            if (currentMode === 'detail') {
                currentStep--;
                userData.surname = '';
            }
            renderCurrentStep();
        } else {
            userData.lastResult = {
                name: result.name,
                pinyin: result.pinyin,
                meaning: result.meaning + (result.explanation ? '\n\n' + result.explanation : ''),
                surname: result.surname,
                rarity_score: result.rarity_score,
                rarity_description: result.rarity_description
            };
            generatedNames.push(userData.lastResult);
            currentStep++;
            renderCurrentStep();
        }
    } catch (error) {
        console.error('Error:', error);
        userData.lastError = '连接AI服务失败，请稍后重试。';
        currentStep--;
        renderCurrentStep();
    }
}

function renderResultStep(container) {
    const result = userData.lastResult;
    
    let rarityDisplay = '';
    if (result.rarity_score !== undefined) {
        const score = result.rarity_score;
        let rarityColor = '#4CAF50';
        if (score >= 80) rarityColor = '#9C27B0';
        else if (score >= 60) rarityColor = '#2196F3';
        else if (score >= 40) rarityColor = '#FF9800';
        else rarityColor = '#795548';
        
        rarityDisplay = `
            <div class="result-rarity" style="margin-top: 20px; padding: 20px; background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%); border-radius: 15px;">
                <h4 style="color: #667eea; margin-bottom: 10px;">稀有度评分</h4>
                <div style="display: flex; align-items: center; gap: 15px;">
                    <div style="font-size: 36px; font-weight: bold; color: ${rarityColor};">${score}/100</div>
                    <div style="text-align: left;">
                        <div style="font-weight: 600; color: #333;">${result.rarity_description || '稀有度'}</div>
                        <div style="font-size: 12px; color: #666; margin-top: 5px;">
                            ${score >= 80 ? '🌟 非常稀有！' : score >= 60 ? '✨ 比较稀有' : score >= 40 ? '⭐ 中等常见' : '📌 比较常见'}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    container.innerHTML = `
        <div class="step active result-card">
            <h2>${t('your-name')}</h2>
            ${userData.lastError ? `<div class="error-message">${userData.lastError}</div>` : ''}
            <div class="result-name">${result.name}</div>
            <div class="result-pinyin">${result.pinyin}</div>
            <div class="result-meaning">
                <h4>${t('meaning-label')}</h4>
                <p>${result.meaning}</p>
            </div>
            ${rarityDisplay}
            <div class="checkbox-group" style="margin-top: 20px;">
                <input type="checkbox" id="keep-surname-checkbox">
                <label for="keep-surname-checkbox">${t('keep-surname')}</label>
            </div>
            <div class="feedback-section">
                <label>${t('feedback-label')}</label>
                <textarea id="feedback-input" placeholder="${t('feedback-placeholder')}">${userData.feedback || ''}</textarea>
            </div>
            <div class="action-buttons">
                <button class="btn btn-primary" id="save-btn">${t('save')}</button>
                <button class="btn btn-secondary" id="regenerate-btn">${t('regenerate')}</button>
                <button class="btn btn-secondary" id="exit-btn">${t('exit')}</button>
            </div>
        </div>
    `;
    
    document.getElementById('feedback-input').addEventListener('input', (e) => {
        userData.feedback = e.target.value;
    });
    
    document.getElementById('save-btn').addEventListener('click', () => {
        saveToHistory(result);
        goToWelcome();
    });
    
    document.getElementById('regenerate-btn').addEventListener('click', () => {
        const keepSurname = document.getElementById('keep-surname-checkbox').checked;
        
        if (keepSurname && userData.lastResult) {
            userData.surname = userData.lastResult.surname;
            userData.hasSurname = true;
        }
        
        if (userData.feedback) {
            userData = parseFeedback(userData.feedback, userData);
        }
        
        currentStep--;
        renderCurrentStep();
    });
    
    document.getElementById('exit-btn').addEventListener('click', goToWelcome);
}

function setupNavigationButtons() {
    const backBtn = document.getElementById('back-btn');
    const nextBtn = document.getElementById('next-btn');
    
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            currentStep--;
            renderCurrentStep();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentStep++;
            renderCurrentStep();
        });
    }
}

function goToWelcome() {
    currentStep = 0;
    currentMode = null;
    userData = {};
    
    const container = document.getElementById('step-container');
    container.innerHTML = `
        <div id="welcome-screen" class="step active">
            <div class="welcome-content">
                <h2 id="welcome-title">${t('welcome-title')}</h2>
                <p id="welcome-desc">${t('welcome-desc')}</p>
                <div class="options">
                    <button class="option-btn" id="quick-btn">
                        <h3 id="quick-title">${t('quick-title')}</h3>
                        <p id="quick-desc">${t('quick-desc')}</p>
                    </button>
                    <button class="option-btn" id="detail-btn">
                        <h3 id="detail-title">${t('detail-title')}</h3>
                        <p id="detail-desc">${t('detail-desc')}</p>
                    </button>
                </div>
            </div>
        </div>
    `;
    
    setupModeButtons();
}

function setupModeButtons() {
    document.getElementById('quick-btn').addEventListener('click', () => {
        currentMode = 'quick';
        userData.mode = 'quick';
        currentStep = 0;
        renderCurrentStep();
    });
    
    document.getElementById('detail-btn').addEventListener('click', () => {
        currentMode = 'detail';
        userData.mode = 'detail';
        currentStep = 0;
        renderCurrentStep();
    });
}

function saveToHistory(result) {
    history.unshift({
        name: result.name,
        pinyin: result.pinyin,
        meaning: result.meaning,
        rarity_score: result.rarity_score,
        rarity_description: result.rarity_description,
        timestamp: Date.now()
    });
    
    if (history.length > 20) {
        history.pop();
    }
    
    renderHistory();
}

function renderHistory() {
    const historyList = document.getElementById('history-list');
    
    if (history.length === 0) {
        historyList.innerHTML = `<p style="color: #999; text-align: center;">${t('no-history')}</p>`;
        return;
    }
    
    historyList.innerHTML = history.map((item, index) => {
        let rarityBadge = '';
        if (item.rarity_score !== undefined) {
            const score = item.rarity_score;
            let badgeColor = '#4CAF50';
            if (score >= 80) badgeColor = '#9C27B0';
            else if (score >= 60) badgeColor = '#2196F3';
            else if (score >= 40) badgeColor = '#FF9800';
            else badgeColor = '#795548';
            
            rarityBadge = `<div style="font-size: 11px; color: ${badgeColor}; font-weight: bold; margin-top: 3px;">★ ${score}</div>`;
        }
        
        return `
        <div class="history-item" data-index="${index}">
            <div class="history-name">${item.name}</div>
            <div class="history-meaning">${item.pinyin}</div>
            ${rarityBadge}
        </div>
    `;
    }).join('');
    
    document.querySelectorAll('.history-item').forEach(item => {
        item.addEventListener('click', () => {
            const index = parseInt(item.dataset.index);
            const historyItem = history[index];
            showHistoryDetail(historyItem);
        });
    });
}

function showHistoryDetail(item) {
    const container = document.getElementById('step-container');
    
    let rarityDisplay = '';
    if (item.rarity_score !== undefined) {
        const score = item.rarity_score;
        let rarityColor = '#4CAF50';
        if (score >= 80) rarityColor = '#9C27B0';
        else if (score >= 60) rarityColor = '#2196F3';
        else if (score >= 40) rarityColor = '#FF9800';
        else rarityColor = '#795548';
        
        rarityDisplay = `
            <div class="result-rarity" style="margin-top: 20px; padding: 20px; background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%); border-radius: 15px;">
                <h4 style="color: #667eea; margin-bottom: 10px;">稀有度评分</h4>
                <div style="display: flex; align-items: center; gap: 15px;">
                    <div style="font-size: 36px; font-weight: bold; color: ${rarityColor};">${score}/100</div>
                    <div style="text-align: left;">
                        <div style="font-weight: 600; color: #333;">${item.rarity_description || '稀有度'}</div>
                        <div style="font-size: 12px; color: #666; margin-top: 5px;">
                            ${score >= 80 ? '🌟 非常稀有！' : score >= 60 ? '✨ 比较稀有' : score >= 40 ? '⭐ 中等常见' : '📌 比较常见'}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    container.innerHTML = `
        <div class="step active result-card">
            <h2>${t('your-name')}</h2>
            <div class="result-name">${item.name}</div>
            <div class="result-pinyin">${item.pinyin}</div>
            <div class="result-meaning">
                <h4>${t('meaning-label')}</h4>
                <p>${item.meaning}</p>
            </div>
            ${rarityDisplay}
            <div class="action-buttons">
                <button class="btn btn-primary" id="back-to-welcome-btn">${t('back')}</button>
            </div>
        </div>
    `;
    
    document.getElementById('back-to-welcome-btn').addEventListener('click', goToWelcome);
}

function init() {
    document.getElementById('lang-en').addEventListener('click', () => setLanguage('en'));
    document.getElementById('lang-zh').addEventListener('click', () => setLanguage('zh'));
    
    setupModeButtons();
    renderHistory();
}

document.addEventListener('DOMContentLoaded', init);