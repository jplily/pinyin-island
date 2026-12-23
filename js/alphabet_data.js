/**
 * 拼音冒险岛 - 标准顺序拼音全表（63 个：单韵母6 + 声母23 + 复韵母9 + 鼻韵母9 + 整体认读16）
 * 注意：声母一律使用中国小学标准呼读音对应的汉字合成，避免 TTS 读成英文字母！
 */

window.PINYIN_ALPHABET = [
  {
    groupId: 'g_single_vowels',
    title: '一、单韵母（6个）',
    titleJa: '1. 単母音（6個）',
    desc: '拼音的基石！先练准这 6 个单韵母的口型和四个声调。',
    descJa: 'ピンインの土台！まずはこの6つの口の形と四声をマスター。',
    color: '#FF7B54',
    items: [
      { id: 'py_a', symbol: 'a', readText: '啊', emoji: '👧', mnemonic: '张大嘴巴 a a a', mnemonicJa: '口を大きく開けて a', tip: '嘴巴张到最大，舌头自然平放。点下面听同声母四声对比！', tones: [{ label: 'mā', text: '妈' }, { label: 'má', text: '麻' }, { label: 'mǎ', text: '马' }, { label: 'mà', text: '骂' }], jpHard: false },
      { id: 'py_o', symbol: 'o', readText: '喔', emoji: '🐓', mnemonic: '公鸡打鸣 o o o', mnemonicJa: '唇を丸くして o', tip: '双唇拢圆，舌头稍微往后缩。点下面听标准四声对比！', tones: [{ label: 'pō', text: '坡' }, { label: 'pó', text: '婆' }, { label: 'pǒ', text: '叵' }, { label: 'pò', text: '破' }], jpHard: false },
      { id: 'py_e', symbol: 'e', readText: 'e_pure', emoji: '🦢', mnemonic: '白鹅倒影 e e e', mnemonicJa: '日本語の「え」じゃない e', tip: '嘴角向两边轻轻咧开，舌根往后缩，不要读成日语「え」。', tones: [{ label: 'gē', text: '哥' }, { label: 'gé', text: '格' }, { label: 'gě', text: '葛' }, { label: 'gè', text: '个' }], jpHard: true },
      { id: 'py_i', symbol: 'i', readText: '衣', emoji: '👕', mnemonic: '牙齿对齐 i i i', mnemonicJa: '歯をそろえて笑顔で i', tip: '嘴角向两边微笑拉开，上下牙轻轻对齐。', tones: [{ label: 'ī', text: '衣' }, { label: 'í', text: '姨' }, { label: 'ǐ', text: '椅' }, { label: 'ì', text: '意' }], jpHard: false },
      { id: 'py_u', symbol: 'u', readText: '乌', emoji: '🐦', mnemonic: '嘴巴突出 u u u', mnemonicJa: '唇を前に突き出して u', tip: '双唇收圆向前突出，比日语「う」更圆更向前！', tones: [{ label: 'ū', text: '乌' }, { label: 'ú', text: '无' }, { label: 'ǔ', text: '五' }, { label: 'ù', text: '雾' }], jpHard: true },
      { id: 'py_v', symbol: 'ü', readText: '迂', emoji: '🐟', mnemonic: '小鱼吐泡 ü ü ü', mnemonicJa: '口笛の形で「いー」ü', tip: '先发扁扁的 i，保持舌头不动，把嘴唇撮成吹口哨的小圆孔！', tones: [{ label: 'ǖ', text: '迂' }, { label: 'ǘ', text: '鱼' }, { label: 'ǚ', text: '雨' }, { label: 'ǜ', text: '玉' }], jpHard: true }
    ]
  },
  {
    groupId: 'g_initials',
    title: '二、声母（23个）',
    titleJa: '2. 子音・声母（23個）',
    desc: '按小学标准顺序挨个攻破！采用标准呼读音，重点标出了日语孩子易错音。',
    descJa: '小学校の順番どおりに1つずつ攻略！日本語話者が苦手な音に🔥マーク付き。',
    color: '#38BDF8',
    items: [
      { id: 'py_b', symbol: 'b', readText: '波', emoji: '📻', mnemonic: '听广播 b b b', mnemonicJa: 'ティッシュは動かない b', tip: '双唇紧闭轻轻弹开，不送气（纸巾不动）。', sampleBlend: 'b + ā → bā（八）', sampleWord: '八', jpHard: true },
      { id: 'py_p', symbol: 'p', readText: '坡', emoji: '⛰️', mnemonic: '爬山坡 p p p', mnemonicJa: 'ティッシュを吹っ飛ばす p', tip: '双唇紧闭猛吹一口强气流（把纸巾吹飞）！', sampleBlend: 'p + á → pá（爬）', sampleWord: '爬', jpHard: true },
      { id: 'py_m', symbol: 'm', readText: '摸', emoji: '🙈', mnemonic: '两个门洞 m m m', mnemonicJa: '唇を閉じて鼻から m', tip: '双唇闭拢，声音从鼻腔轻轻出来。', sampleBlend: 'm + ā → mā（妈）', sampleWord: '妈', jpHard: false },
      { id: 'py_f', symbol: 'f', readText: '佛', emoji: '✈️', mnemonic: '一根拐杖 f f f', mnemonicJa: '上の前歯を下唇に軽くタッチ f', tip: '上面大门牙轻轻搭在下嘴唇上，从缝隙吹气！', sampleBlend: 'f + ēi → fēi（飞）', sampleWord: '飞机', jpHard: true },
      { id: 'py_d', symbol: 'd', readText: '得', emoji: '🥁', mnemonic: '小鼓敲响 d d d', mnemonicJa: '息を出さない d', tip: '舌尖顶住上牙龈，轻轻放开不吹强风。', sampleBlend: 'd + à → dà（大）', sampleWord: '大', jpHard: true },
      { id: 'py_t', symbol: 't', readText: '特', emoji: '☂️', mnemonic: '一把伞柄 t t t', mnemonicJa: '強い息を弾き出す t', tip: '舌尖位置和 d 一样，猛地冲出一股强气流！', sampleBlend: 't + ù → tù（兔）', sampleWord: '兔子', jpHard: true },
      { id: 'py_n', symbol: 'n', readText: '呢', emoji: '🚪', mnemonic: '一个门洞 n n n', mnemonicJa: '鼻に抜ける n', tip: '舌尖顶住上牙龈，让气流从鼻子里出来。', sampleBlend: 'n + ǐ → nǐ（你）', sampleWord: '你好', jpHard: false },
      { id: 'py_l', symbol: 'l', readText: '勒', emoji: '🥢', mnemonic: '一根小棍 l l l', mnemonicJa: '舌の両脇から息を出す l', tip: '舌尖轻抵上牙龈弹开，声音清亮不带鼻音。', sampleBlend: 'l + è → lè（乐）', sampleWord: '乐', jpHard: false },
      { id: 'py_g', symbol: 'g', readText: '哥', emoji: '🕊️', mnemonic: '一只白鸽 g g g', mnemonicJa: '喉の奥で息を止める g', tip: '舌根抬起贴近软腭，轻轻放开不送气。', sampleBlend: 'g + ē → gē（哥）', sampleWord: '哥哥', jpHard: true },
      { id: 'py_k', symbol: 'k', readText: '科', emoji: '🐸', mnemonic: '一群蝌蚪 k k k', mnemonicJa: '喉の奥から強く吹く k', tip: '舌根堵住后猛地咳嗽般冲出强气流！', sampleBlend: 'k + àn → kàn（看）', sampleWord: '看', jpHard: true },
      { id: 'py_h', symbol: 'h', readText: '喝', emoji: '🥤', mnemonic: '喝口水 h h h', mnemonicJa: '手を温めるようにハァー h', tip: '牙齿不碰嘴唇，舌根抬起像哈气一样摩擦出声。', sampleBlend: 'h + uā → huā（花）', sampleWord: '花', jpHard: true },
      { id: 'py_j', symbol: 'j', readText: '基', emoji: '🐥', mnemonic: '一只小鸡 j j j', mnemonicJa: 'スマイル口で息なし j', tip: '嘴角微笑，舌面前部贴硬腭，轻轻不送气。', sampleBlend: 'j + ú → jú（橘）', sampleWord: '橘子', jpHard: false },
      { id: 'py_q', symbol: 'q', readText: '欺', emoji: '🎈', mnemonic: '七个气球 q q q', mnemonicJa: 'スマイル口＋強い息 q', tip: '嘴角微笑拉开，送出一股清晰的气流（别卷舌！）。', sampleBlend: 'q + ī → qī（七）', sampleWord: '七', jpHard: true },
      { id: 'py_x', symbol: 'x', readText: '希', emoji: '🍉', mnemonic: '切西瓜 x x x', mnemonicJa: 'スマイル口で摩擦する x', tip: '微笑露齿，舌尖抵下齿，气流轻轻滑出。', sampleBlend: 'x + ī → xī（西）', sampleWord: '西瓜', jpHard: true },
      { id: 'py_zh', symbol: 'zh', readText: '知', emoji: '🧶', mnemonic: '织毛衣 zh zh zh', mnemonicJa: '舌を丸めて息なし zh', tip: '舌尖向上卷抵住硬腭前部，轻轻放开不送气。', sampleBlend: 'zh + ū → zhū（猪）', sampleWord: '猪', jpHard: true },
      { id: 'py_ch', symbol: 'ch', readText: '吃', emoji: '🍙', mnemonic: '大口吃 ch ch ch', mnemonicJa: '舌を丸めて強い息 ch', tip: '舌尖上卷，蓄气后猛地吹出强气流！', sampleBlend: 'ch + ī → chī（吃）', sampleWord: '吃', jpHard: true },
      { id: 'py_sh', symbol: 'sh', readText: '狮', emoji: '🦁', mnemonic: '大狮子 sh sh sh', mnemonicJa: '舌を丸めてシュッと sh', tip: '舌尖向上卷起靠近上颚，气流持续摩擦出来。', sampleBlend: 'sh + í → shí（十）', sampleWord: '狮子', jpHard: true },
      { id: 'py_r', symbol: 'r', readText: 'ri_initial', emoji: '☀️', mnemonic: '红太阳 r r r', mnemonicJa: '舌を丸めて喉を震わせる r', tip: '保持 sh 的卷舌位置不动，声带震动发浊音，别弹舌！', sampleBlend: 'r + è → rè（热）', sampleWord: '热', jpHard: true },
      { id: 'py_z', symbol: 'z', readText: '资', emoji: '✍️', mnemonic: '写个2 z z z', mnemonicJa: '平らな舌で息なし z', tip: '舌头放平抵住上牙背，不卷舌、不送气。', sampleBlend: 'z + ǐ → zǐ（子）', sampleWord: '子', jpHard: true },
      { id: 'py_c', symbol: 'c', readText: '雌', emoji: '🦔', mnemonic: '小刺猬 c c c', mnemonicJa: '平らな舌で強い息 c', tip: '舌头放平抵牙背，猛地吹出一股细强气流！', sampleBlend: 'c + ì → cì（次）', sampleWord: '次', jpHard: true },
      { id: 'py_s', symbol: 's', readText: '思', emoji: '🐛', mnemonic: '春蚕吐丝 s s s', mnemonicJa: '平らな舌でスッと s', tip: '舌尖平抵下牙背，气流从牙缝细细吹出。', sampleBlend: 's + ì → sì（四）', sampleWord: '四', jpHard: true },
      { id: 'py_y', symbol: 'y', readText: '衣', emoji: '🌳', mnemonic: '大树杈 y y y', mnemonicJa: '大文字の「i」みたい y', tip: '读音和单韵母 i 相同，用来领头组成音节。', sampleBlend: 'y + ú → yú（鱼）', sampleWord: '鱼', jpHard: false },
      { id: 'py_w', symbol: 'w', readText: '乌', emoji: '🏠', mnemonic: '小屋顶 w w w', mnemonicJa: '唇を丸めて w', tip: '读音和单韵母 u 相同，双唇圆圆向前突出。', sampleBlend: 'w + ǔ → wǔ（五）', sampleWord: '五', jpHard: false }
    ]
  },
  {
    groupId: 'g_compound_vowels',
    title: '三、复韵母（9个）',
    titleJa: '3. 二重母音・複韻母（9個）',
    desc: '两个单韵母牵手滑行！注意嘴巴要从前一个口型自然滑向后一个口型。',
    descJa: '2つの母音をなめらかに滑らせるよ！口の動きの変化を意識しよう。',
    color: '#F472B6',
    items: [
      { id: 'py_ai', symbol: 'ai', readText: '哀', emoji: '❤️', mnemonic: '挨在一起 ai ai ai', mnemonicJa: 'a から i へスライド', tip: '先张大嘴发 a，再快速滑向微笑的 i。', tones: [{ label: 'bāi', text: '掰' }, { label: 'bái', text: '白' }, { label: 'bǎi', text: '百' }, { label: 'bài', text: '拜' }], jpHard: false },
      { id: 'py_ei', symbol: 'ei', readText: 'ei_pure', emoji: '🥛', mnemonic: '小水杯 ei ei ei', mnemonicJa: 'e から i へスライド', tip: '先发半开嘴的 e，再自然滑向 i。', tones: [{ label: 'fēi', text: '飞' }, { label: 'féi', text: '肥' }, { label: 'fěi', text: '匪' }, { label: 'fèi', text: '肺' }], jpHard: false },
      { id: 'py_ui', symbol: 'ui', readText: '威', emoji: '🧣', mnemonic: '戴围巾 ui ui ui', mnemonicJa: 'u → e → i の変化', tip: '嘴巴先圆圆发 u，再迅速滑向 ei。', tones: [{ label: 'wēi', text: '威' }, { label: 'wéi', text: '围' }, { label: 'wěi', text: '尾' }, { label: 'wèi', text: '位' }], jpHard: true },
      { id: 'py_ao', symbol: 'ao', readText: '凹', emoji: '🧥', mnemonic: '穿棉袄 ao ao ao', mnemonicJa: 'a から丸い o へ', tip: '先大口发 a，再收圆嘴唇滑向 o。', tones: [{ label: 'māo', text: '猫' }, { label: 'máo', text: '毛' }, { label: 'mǎo', text: '卯' }, { label: 'mào', text: '帽' }], jpHard: false },
      { id: 'py_ou', symbol: 'ou', readText: '欧', emoji: '🪷', mnemonic: '白莲藕 ou ou ou', mnemonicJa: 'o からさらに丸い u へ', tip: '嘴唇先圆发 o，再缩得更小滑向 u。', tones: [{ label: 'zhōu', text: '舟' }, { label: 'zhóu', text: '轴' }, { label: 'zhǒu', text: '肘' }, { label: 'zhòu', text: '皱' }], jpHard: false },
      { id: 'py_iu', symbol: 'iu', readText: '优', emoji: '📮', mnemonic: '去邮局 iu iu iu', mnemonicJa: 'i → o → u の変化', tip: '先微笑发 i，再快速收圆嘴唇滑向 ou。', tones: [{ label: 'yōu', text: '优' }, { label: 'yóu', text: '油' }, { label: 'yǒu', text: '友' }, { label: 'yòu', text: '右' }], jpHard: true },
      { id: 'py_ie', symbol: 'ie', readText: '耶', emoji: '🥥', mnemonic: '大椰树 ie ie ie', mnemonicJa: 'i から e へスライド', tip: '先发短促的 i，再张开滑向 ê。', tones: [{ label: 'yē', text: '耶' }, { label: 'yé', text: '爷' }, { label: 'yě', text: '也' }, { label: 'yè', text: '叶' }], jpHard: false },
      { id: 'py_ve', symbol: 'üe', readText: '约', emoji: '🌙', mnemonic: '弯月亮 üe üe üe', mnemonicJa: '丸い ü から e へ', tip: '先撮圆嘴发 ü，再迅速展开滑向 ê！', tones: [{ label: 'xuē', text: '靴' }, { label: 'xué', text: '学' }, { label: 'xuě', text: '雪' }, { label: 'xuè', text: '血' }], jpHard: true },
      { id: 'py_er', symbol: 'er', readText: '儿', emoji: '👂', mnemonic: '小耳朵 er er er', mnemonicJa: 'e を言いながら舌を巻く er', tip: '发 e 的同时立刻把舌尖向上卷起！（普通话中 er 只有 2/3/4 声）', tones: [{ label: 'ér', text: '儿' }, { label: 'ěr', text: '耳' }, { label: 'èr', text: '二' }], jpHard: true }
    ]
  },
  {
    groupId: 'g_nasal_vowels',
    title: '四、鼻韵母（9个：前鼻5 + 后鼻4）',
    titleJa: '4. 鼻母音（前鼻5＋後鼻4）',
    desc: '日语孩子最容易混的板块！记住：前鼻 -n 舌尖顶前牙，后鼻 -ng 舌根靠喉响！',
    descJa: '前鼻音(-n)は舌先が前、後鼻音(-ng)は喉の奥に響かせるよ！',
    color: '#A855F7',
    items: [
      { id: 'py_an', symbol: 'an', readText: '安', emoji: '🏛️', mnemonic: '天安门 an an an', mnemonicJa: '前鼻音：舌先を上の歯茎へ', tip: '发完 a 立刻用舌尖顶住上牙龈收尾。', tones: [{ label: 'tān', text: '滩' }, { label: 'tán', text: '谈' }, { label: 'tǎn', text: '毯' }, { label: 'tàn', text: '炭' }], jpHard: true },
      { id: 'py_en', symbol: 'en', readText: '恩', emoji: '🔔', mnemonic: '按门铃 en en en', mnemonicJa: '前鼻音：e から舌先を前へ', tip: '发 e 后舌尖顶住上牙龈，声音短而轻。', tones: [{ label: 'fēn', text: '分' }, { label: 'fén', text: '坟' }, { label: 'fěn', text: '粉' }, { label: 'fèn', text: '份' }], jpHard: true },
      { id: 'py_in', symbol: 'in', readText: '因', emoji: '🌲', mnemonic: '树荫下 in in in', mnemonicJa: '前鼻音：i から舌先を前へ', tip: '发 i 后舌尖立刻往前顶上牙龈！', tones: [{ label: 'yīn', text: '音' }, { label: 'yín', text: '银' }, { label: 'yǐn', text: '饮' }, { label: 'yìn', text: '印' }], jpHard: true },
      { id: 'py_un', symbol: 'un', readText: '温', emoji: '☁️', mnemonic: '小白云 un un un', mnemonicJa: 'u → e → n（前鼻音）', tip: '嘴唇先圆发 u，再迅速顶舌尖收 -n 尾。', tones: [{ label: 'wēn', text: '温' }, { label: 'wén', text: '文' }, { label: 'wěn', text: '稳' }, { label: 'wèn', text: '问' }], jpHard: true },
      { id: 'py_vn', symbol: 'ün', readText: '晕', emoji: '🌥️', mnemonic: '白云飘 ün ün ün', mnemonicJa: '丸い ü ＋ 前鼻音 -n', tip: '撮圆嘴发 ü，最后舌尖顶住上牙龈！', tones: [{ label: 'yūn', text: '晕' }, { label: 'yún', text: '云' }, { label: 'yǔn', text: '允' }, { label: 'yùn', text: '运' }], jpHard: true },
      { id: 'py_ang', symbol: 'ang', readText: '昂', emoji: '🐑', mnemonic: '小白羊 ang ang ang', mnemonicJa: '後鼻音：口を開けて奥へ響かす', tip: '嘴巴保持打开，舌尖不碰牙，舌根往后抬共鸣！', tones: [{ label: 'fāng', text: '方' }, { label: 'fáng', text: '房' }, { label: 'fǎng', text: '访' }, { label: 'fàng', text: '放' }], jpHard: true },
      { id: 'py_eng', symbol: 'eng', readText: 'eng_pure', emoji: '🏮', mnemonic: '小台灯 eng eng eng', mnemonicJa: '後鼻音：e から喉の奥へ', tip: '舌头往后缩，让声音在喉咙和鼻腔里嗡嗡响。', tones: [{ label: 'fēng', text: '风' }, { label: 'féng', text: '逢' }, { label: 'fěng', text: '讽' }, { label: 'fèng', text: '凤' }], jpHard: true },
      { id: 'py_ing', symbol: 'ing', readText: '英', emoji: '⭐', mnemonic: '亮星星 ing ing ing', mnemonicJa: '後鼻音：i から喉の奥へ響かす', tip: '发完 i 舌尖绝不顶前牙，舌根后抬发出响亮后鼻音！', tones: [{ label: 'xīng', text: '星' }, { label: 'xíng', text: '形' }, { label: 'xǐng', text: '醒' }, { label: 'xìng', text: '姓' }], jpHard: true },
      { id: 'py_ong', symbol: 'ong', readText: '东', emoji: '⏰', mnemonic: '小闹钟 ong ong ong', mnemonicJa: '丸い口＋後鼻音 -ng', tip: '双唇拢圆，声音洪亮地从后鼻腔震动出来。', tones: [{ label: 'tōng', text: '通' }, { label: 'tóng', text: '同' }, { label: 'tǒng', text: '桶' }, { label: 'tòng', text: '痛' }], jpHard: true }
    ]
  },
  {
    groupId: 'g_whole_syllables',
    title: '五、整体认读音节（16个）',
    titleJa: '5. そのまま読む音節（16個）',
    desc: '不用拆开拼，一眼直接读出来！很多都是卷舌音或 ü 的好朋友。',
    descJa: '分解せずにそのまま一息で読む16個！そり舌と ü が多いよ。',
    color: '#10B981',
    items: [
      { id: 'py_zhi', symbol: 'zhi', readText: '知', emoji: '🕷️', mnemonic: '卷舌直接读 zhi', mnemonicJa: 'そり舌のまま zhi', tip: '把声母 zh 读得响亮拉长就是 zhi，千万别读成 zh+i！', tones: [{ label: 'zhī', text: '知' }, { label: 'zhí', text: '直' }, { label: 'zhǐ', text: '纸' }, { label: 'zhì', text: '志' }], jpHard: true },
      { id: 'py_chi', symbol: 'chi', readText: '吃', emoji: '📏', mnemonic: '卷舌送气 chi', mnemonicJa: 'そり舌＋強い息 chi', tip: '卷舌 + 强气流直接读出来！', tones: [{ label: 'chī', text: '吃' }, { label: 'chí', text: '池' }, { label: 'chǐ', text: '尺' }, { label: 'chì', text: '翅' }], jpHard: true },
      { id: 'py_shi', symbol: 'shi', readText: '狮', emoji: '🦁', mnemonic: '卷舌狮子 shi', mnemonicJa: 'そり舌の shi', tip: '舌尖卷起直接拉长，不是日语的「し」！', tones: [{ label: 'shī', text: '狮' }, { label: 'shí', text: '十' }, { label: 'shǐ', text: '始' }, { label: 'shì', text: '是' }], jpHard: true },
      { id: 'py_ri', symbol: 'ri', readText: '日', emoji: '☀️', mnemonic: '卷舌震动 ri', mnemonicJa: 'そり舌震えの ri', tip: '保持卷舌震动声带直接读出：日（rì）！', tones: [{ label: 'rì', text: '日' }], jpHard: true },
      { id: 'py_zi', symbol: 'zi', readText: '资', emoji: '🟣', mnemonic: '平舌直接读 zi', mnemonicJa: '平舌のまま zi', tip: '舌头放平不卷舌，直接拉长。', tones: [{ label: 'zī', text: '资' }, { label: 'zǐ', text: '子' }, { label: 'zì', text: '字' }], jpHard: true },
      { id: 'py_ci', symbol: 'ci', readText: '雌', emoji: '🦔', mnemonic: '平舌送气 ci', mnemonicJa: '平舌＋強い息 ci', tip: '舌头放平并送出强气流。', tones: [{ label: 'cī', text: '疵' }, { label: 'cí', text: '词' }, { label: 'cǐ', text: '此' }, { label: 'cì', text: '次' }], jpHard: true },
      { id: 'py_si', symbol: 'si', readText: '思', emoji: '4️⃣', mnemonic: '平舌吐丝 si', mnemonicJa: '平舌の si', tip: '舌尖平抵下牙背，直接读出。', tones: [{ label: 'sī', text: '丝' }, { label: 'sǐ', text: '死' }, { label: 'sì', text: '四' }], jpHard: true },
      { id: 'py_yi', symbol: 'yi', readText: '衣', emoji: '1️⃣', mnemonic: '大 y 带小 i', mnemonicJa: 'そのまま「i」', tip: '直接读作单韵母 i。', tones: [{ label: 'yī', text: '一' }, { label: 'yí', text: '姨' }, { label: 'yǐ', text: '椅' }, { label: 'yì', text: '意' }], jpHard: false },
      { id: 'py_wu', symbol: 'wu', readText: '乌', emoji: '5️⃣', mnemonic: '大 w 带小 u', mnemonicJa: '丸い口で「u」', tip: '嘴唇收圆直接读作 u。', tones: [{ label: 'wū', text: '乌' }, { label: 'wú', text: '无' }, { label: 'wǔ', text: '五' }, { label: 'wù', text: '雾' }], jpHard: false },
      { id: 'py_yu', symbol: 'yu', readText: '迂', emoji: '🐟', mnemonic: '小 ü 见 y 脱帽', mnemonicJa: '点が消えても音は「ü」', tip: '看到 yu 读音依然是圆嘴的 ü！', tones: [{ label: 'yū', text: '迂' }, { label: 'yú', text: '鱼' }, { label: 'yǔ', text: '雨' }, { label: 'yù', text: '玉' }], jpHard: true },
      { id: 'py_ye', symbol: 'ye', readText: '耶', emoji: '🍃', mnemonic: '椰树叶子 ye', mnemonicJa: 'そのまま ye', tip: '直接读作 ie 的音。', tones: [{ label: 'yē', text: '耶' }, { label: 'yé', text: '爷' }, { label: 'yě', text: '也' }, { label: 'yè', text: '叶' }], jpHard: false },
      { id: 'py_yue', symbol: 'yue', readText: '约', emoji: '🌙', mnemonic: '圆圆月亮 yue', mnemonicJa: '丸い口から滑らせる yue', tip: '小 ü 见到 y 脱帽，依然从圆嘴 ü 滑向 ê！', tones: [{ label: 'yuē', text: '约' }, { label: 'yuè', text: '月' }], jpHard: true },
      { id: 'py_yuan', symbol: 'yuan', readText: '冤', emoji: '⭕', mnemonic: '圆圆的球 yuan', mnemonicJa: '丸い口＋前鼻音 yuan', tip: '圆嘴 ü 开头，最后舌尖顶前牙收 -n 尾！', tones: [{ label: 'yuān', text: '冤' }, { label: 'yuán', text: '圆' }, { label: 'yuǎn', text: '远' }, { label: 'yuàn', text: '院' }], jpHard: true },
      { id: 'py_yin', symbol: 'yin', readText: '因', emoji: '🎵', mnemonic: '音乐声音 yin', mnemonicJa: '前鼻音の yin', tip: '舌尖顶住上牙龈收前鼻音 -n。', tones: [{ label: 'yīn', text: '音' }, { label: 'yín', text: '银' }, { label: 'yǐn', text: '饮' }, { label: 'yìn', text: '印' }], jpHard: true },
      { id: 'py_yun', symbol: 'yun', readText: '晕', emoji: '☁️', mnemonic: '小白云朵 yun', mnemonicJa: '丸い ü ＋ 前鼻音 yun', tip: '小 ü 脱帽变 u，实际读圆嘴 ü + 前鼻音 n！', tones: [{ label: 'yūn', text: '晕' }, { label: 'yún', text: '云' }, { label: 'yǔn', text: '允' }, { label: 'yùn', text: '运' }], jpHard: true },
      { id: 'py_ying', symbol: 'ying', readText: '英', emoji: '🦅', mnemonic: '老鹰飞翔 ying', mnemonicJa: '後鼻音の ying', tip: '后鼻音 -ng！舌尖别顶前牙，舌根往后抬共鸣！', tones: [{ label: 'yīng', text: '鹰' }, { label: 'yíng', text: '迎' }, { label: 'yǐng', text: '影' }, { label: 'yìng', text: '硬' }], jpHard: true }
    ]
  }
];
