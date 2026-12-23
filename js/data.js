/**
 * 拼音冒险岛 (Pinyin Island) - 在日华人儿童专属拼音难点数据
 * 设计原则：
 * 1. 严禁用日语片假名注音，避免固化日语口音
 * 2. 按语音学难易顺序编排（先单韵母声调 -> 送气对比 -> 唇齿与ü -> 前后鼻音 -> 卷舌 -> 易混综合）
 * 3. 每个难点包含明确的“先练什么 -> 怎么过渡 -> 发出目标音”三步阶梯法
 */

window.PINYIN_DATA = {
  // 6 大日华专属难点岛屿
  islands: [
    {
      id: 'island_tones',
      order: 1,
      icon: '🎢',
      title: '第1岛 · 口型声调岛',
      titleJa: '第1島・口の形と四声',
      themeColor: '#FF7B54',
      themeBg: '#FFF3EE',
      whyFirst: '先建立“高低升降”的声调感，再攻克日语没有的 e 和 ü 口型，打好最稳地基！',
      whyFirstJa: '日本語にない声調の上下と e・ü の口の形からスタート！',
      lessons: [
        {
          id: 'l_tones_ma',
          pinyin: 'ā · á · ǎ · à',
          title: '四声过山车',
          titleJa: '四声ジェットコースター',
          badge: '声调根基',
          demoWord: 'demo_a_tones',
          demoPinyin: 'ā · á · ǎ · à',
          jpTrap: '日语词调比较平直，容易把 1 声读太低、3 声拐弯不够深、4 声不够干脆。',
          jpTrapJa: '日本語は平坦になりがち。1声は高く、3声は深く下げて、4声はスパッと落とそう。',
          warmupSteps: [
            { step: '1. 先练高平音（1声）', desc: '像学救护车“呜——”或唱歌拉长高音，保持笔直不掉下来。', descJa: '救急車のサイレンのように高くまっすぐ伸ばす', sampleText: '妈', sampleLabel: 'mā (1声)' },
            { step: '2. 再练拐弯与斩断', desc: '2声像惊讶地问“啊？⤴”；3声先沉到谷底再微微勾起；4声像空手道“哈！”干脆劈下去。', descJa: '2声は「えっ？」、3声は谷底へ、4声は空手チョップ！', sampleText: '马', sampleLabel: 'mǎ (3声)' },
            { step: '3. 完整四声连读', desc: '伸出手指在空中跟着画线：平 → 升 → 拐 → 降！', descJa: '指で空中に線を描きながら4つ続けて発音！', sampleText: '妈麻马骂', sampleLabel: 'mā má mǎ mà' }
          ],
          visualType: 'tones',
          quiz: [
            { prompt: '听一听，哪个是第 1 声（高高平平）？', promptJa: '高くまっすぐな第1声はどれ？', targetText: '妈', options: [{ label: 'mā', sub: '妈', text: '妈' }, { label: 'má', sub: '麻', text: '麻' }, { label: 'mǎ', sub: '马', text: '马' }] },
            { prompt: '听一听，哪个是第 3 声（先降再升）？', promptJa: '深く沈む第3声はどれ？', targetText: '马', options: [{ label: 'mā', sub: '妈', text: '妈' }, { label: 'mǎ', sub: '马', text: '马' }, { label: 'mà', sub: '骂', text: '骂' }] },
            { prompt: '听一听，哪个是第 4 声（干脆下降）？', promptJa: 'スパッと下がる第4声はどれ？', targetText: '骂', options: [{ label: 'má', sub: '麻', text: '麻' }, { label: 'mǎ', sub: '马', text: '马' }, { label: 'mà', sub: '骂', text: '骂' }] }
          ],
          blend: { initial: 'm', final: 'ǎ', result: 'mǎ', word: '小马', wordPinyin: 'xiǎo mǎ', emoji: '🐴' }
        },
        {
          id: 'l_vowel_e',
          pinyin: 'e',
          title: '白鹅的 e',
          titleJa: '「え」じゃない「e」',
          badge: '口型必纠',
          demoWord: 'e_pure',
          demoPinyin: 'e',
          jpTrap: '千万不要读成日语的「え」！汉语的 e 舌头要往后缩，嘴角微微向两边咧开。',
          jpTrapJa: '日本語の「え」とは別物！舌を後ろに引いて口角を横に軽く引くよ。',
          warmupSteps: [
            { step: '1. 先做微笑咧嘴口型', desc: '上下牙微微分开，嘴角向两边轻轻拉平（像轻轻微笑）。', descJa: '口角を横に軽く引いて、歯を少し開ける', sampleText: '呃', sampleLabel: 'è (体验口型)' },
            { step: '2. 舌头往后缩发喉音', desc: '保持嘴型不动，舌根往后抬起，从喉咙深处发出“呃——”。', descJa: '唇を動かさず舌の奥を後ろに引いて発音', sampleText: '鹅', sampleLabel: 'é (白鹅)' },
            { step: '3. 拼读实战', desc: '把 e 和声母拼在一起：喝水（hē）、哥哥（gēge）！', descJa: '声母と合わせて発音してみよう！', sampleText: '哥哥', sampleLabel: 'gē ge' }
          ],
          visualType: 'mouth_e',
          quiz: [
            { prompt: '听声音，选出含有正确 e 音的卡片！', promptJa: '正しい「e」の音を選ぼう！', targetText: '鹅', options: [{ label: 'é', sub: '鹅', text: '鹅' }, { label: 'ā', sub: '啊', text: '啊' }, { label: 'ō', sub: '喔', text: '喔' }] },
            { prompt: '听一听，晓晓老师读的是哪个词？', promptJa: '先生が読んだのはどれ？', targetText: '哥哥', options: [{ label: 'gē ge', sub: '哥哥', text: '哥哥' }, { label: 'bà ba', sub: '爸爸', text: '爸爸' }, { label: 'mā ma', sub: '妈妈', text: '妈妈' }] },
            { prompt: '再来一题：听出“喝水”的“喝”！', promptJa: '「飲む（hē）」はどれかな？', targetText: '喝', options: [{ label: 'hē', sub: '喝', text: '喝' }, { label: 'hā', sub: '哈', text: '哈' }, { label: 'hū', sub: '呼', text: '呼' }] }
          ],
          blend: { initial: 'g', final: 'ē', result: 'gē', word: '哥哥', wordPinyin: 'gē ge', emoji: '👦' }
        },
        {
          id: 'l_vowel_v',
          pinyin: 'ü',
          title: '小鱼吹泡泡 ü',
          titleJa: '口笛の口「ü」',
          badge: '超核心难点',
          demoWord: '迂',
          demoPinyin: 'ü',
          jpTrap: '日语的「う」嘴唇是扁的，容易把“鱼 yú / 绿 lǜ”读成扁口的 u。',
          jpTrapJa: '日本語の「う」は唇が平ら。ü は口笛のように丸く突き出すよ！',
          warmupSteps: [
            { step: '1. 先发扁扁的 i', desc: '先稳稳发一个拉长的“衣——（i）”，记住现在舌尖顶在下牙后面！', descJa: 'まず「いー（i）」と伸ばして舌の位置をキープ！', sampleText: '衣', sampleLabel: 'yī (先练 i)' },
            { step: '2. 舌头不动，嘴唇撮圆', desc: '舌头绝对不能动！把嘴唇突然向前嘟成一个小圆孔（像吹蜡烛/吹口哨）。', descJa: '舌を動かさず、唇だけ口笛の形に丸く突き出す！', sampleText: '迂', sampleLabel: 'yū (变圆 ü)' },
            { step: '3. 区分 u 和 ü', desc: '轮流听一听“乌（ū）”和“鱼（yú）”，感受舌头一前一后的变化！', descJa: '「u」と「ü」の違いを聞き比べよう！', sampleText: '鱼', sampleLabel: 'yú (小鱼)' }
          ],
          visualType: 'mouth_v',
          quiz: [
            { prompt: '听一听，哪个是圆嘴小泡泡 ü（鱼）？', promptJa: '丸い口の「ü（魚）」はどれ？', targetText: '鱼', options: [{ label: 'yú', sub: '鱼', text: '鱼' }, { label: 'wū', sub: '乌', text: '乌' }, { label: 'yī', sub: '衣', text: '衣' }] },
            { prompt: '仔细分辨：老师读的是“绿”还是“路”？', promptJa: '「lǜ（緑）」と「lù（道）」どっち？', targetText: '绿', options: [{ label: 'lǜ', sub: '绿', text: '绿' }, { label: 'lù', sub: '路', text: '路' }] },
            { prompt: '听一听，选出“下雨”的“雨”！', promptJa: '「雨（yǔ）」はどれ？', targetText: '雨', options: [{ label: 'yǔ', sub: '雨', text: '雨' }, { label: 'wǔ', sub: '五', text: '五' }, { label: 'yǐ', sub: '椅', text: '椅' }] }
          ],
          blend: { initial: 'l', final: 'ǜ', result: 'lǜ', word: '绿色', wordPinyin: 'lǜ sè', emoji: '🍀' }
        }
      ]
    },
    {
      id: 'island_aspiration',
      order: 2,
      icon: '🎐',
      title: '第2岛 · 吹纸巾风车岛',
      titleJa: '第2島・ティッシュ飛ばし（有気音）',
      themeColor: '#38BDF8',
      themeBg: '#F0F9FF',
      whyFirst: '日语里没有汉语这么强烈的“送气 vs 不送气”区分，用薄纸巾一吹就能立刻学会！',
      whyFirstJa: '日本語にはない「息を出す・出さない」の区別をティッシュで体感！',
      lessons: [
        {
          id: 'l_bp',
          pinyin: 'b vs p',
          title: '纸巾不动 b · 吹飞 p',
          titleJa: '紙が動かない b・吹っ飛ぶ p',
          badge: '必练对比',
          demoWord: 'demo_bp',
          demoPinyin: 'b · p',
          jpTrap: '在日孩子常把 b 读得像日语浊音，或者 p 的气流太弱，听起来像 b。',
          jpTrapJa: 'p は息が弱いと b に聞こえちゃう！思い切り息を吹き出そう。',
          warmupSteps: [
            { step: '1. 先练不送气 b（纸不动）', desc: '拿一张薄纸巾放在嘴前 5 厘米，双唇抿紧轻轻弹开发 bā——纸巾要稳稳不动！', descJa: 'ティッシュを口の前に持ち、揺らさないように軽く bā！', sampleText: '八', sampleLabel: 'bā (纸不动)' },
            { step: '2. 再练强送气 p（吹飞纸巾）', desc: '同样抿紧双唇，肚子里攒足一口气猛地喷出来发 pā——把纸巾吹得飘起来！', descJa: 'お腹から強い息をプッ！と出してティッシュを吹き飛ばす！', sampleText: '趴', sampleLabel: 'pā (纸吹飞)' },
            { step: '3. 交替切换练习', desc: '连读“爸爸（bàba）”和“爬坡（pápō）”，感受嘴前气流的巨大差别。', descJa: '「爸爸」と「爬坡」を交互に言ってみよう！', sampleText: '爸爸', sampleLabel: 'bà ba' }
          ],
          visualType: 'airflow_bp',
          quiz: [
            { prompt: '听气流！哪个是把纸巾吹飞的强气流音？', promptJa: '強い息が出る音はどれ？', targetText: '趴', options: [{ label: 'bā', sub: '八', text: '八' }, { label: 'pā', sub: '趴', text: '趴' }] },
            { prompt: '听一听，老师读的是“爸爸”还是“怕怕”？', promptJa: '「bàba」と「pàpa」どっち？', targetText: '爸爸', options: [{ label: 'bà ba', sub: '爸爸', text: '爸爸' }, { label: 'pà pa', sub: '怕怕', text: '怕怕' }] },
            { prompt: '听一听，选出“苹果”的“苹”！', promptJa: 'りんごの「píng」はどれ？', targetText: '苹果', options: [{ label: 'píng guǒ', sub: '苹果', text: '苹果' }, { label: 'bīng guǒ', sub: '冰果', text: '冰果' }] }
          ],
          blend: { initial: 'p', final: 'á', result: 'pá', word: '爬山', wordPinyin: 'pá shān', emoji: '⛰️' }
        },
        {
          id: 'l_dt',
          pinyin: 'd vs t',
          title: '小鼓敲响 d · 吹气 t',
          titleJa: '息を止める d・弾く t',
          badge: '送气进阶',
          demoWord: 'demo_dt',
          demoPinyin: 'd · t',
          jpTrap: '日语「た・て・と」气流介于 d 和 t 之间，读 t 时需要更猛的气流。',
          jpTrapJa: '日本語のタ行より、t はもっと強い息を弾き出すのがコツ！',
          warmupSteps: [
            { step: '1. 先练舌尖轻弹 d', desc: '舌尖抵住上牙后面的硬地方，轻轻放开发 dā，手放嘴前几乎没风。', descJa: '舌先を上の歯茎につけて軽く dā（風は出ない）', sampleText: '大', sampleLabel: 'dà (无强风)' },
            { step: '2. 再练强风喷气 t', desc: '舌尖位置完全一样！蓄满气猛地弹开，吹出一股强风发 tā！', descJa: '同じ舌の位置から強い息を一気に吹き出す！', sampleText: '他', sampleLabel: 'tā (有强风)' },
            { step: '3. 词组实战', desc: '对比“大象（dàxiàng）”和“兔子（tùzi）”。', descJa: '「大象」と「兔子」を比べてみよう！', sampleText: '兔子', sampleLabel: 'tù zi' }
          ],
          visualType: 'airflow_dt',
          quiz: [
            { prompt: '听一听，哪个是强送气音 t？', promptJa: '強い息の「t」はどれ？', targetText: '他', options: [{ label: 'dā', sub: '搭', text: '搭' }, { label: 'tā', sub: '他', text: '他' }] },
            { prompt: '老师读的是“肚子”还是“兔子”？', promptJa: '「dùzi」と「tùzi」どっち？', targetText: '兔子', options: [{ label: 'dù zi', sub: '肚子', text: '肚子' }, { label: 'tù zi', sub: '兔子', text: '兔子' }] },
            { prompt: '选出你听到的词！', promptJa: '聞こえた言葉はどれ？', targetText: '大', options: [{ label: 'dà', sub: '大', text: '大' }, { label: 'tà', sub: '踏', text: '踏' }] }
          ],
          blend: { initial: 't', final: 'ù', result: 'tù', word: '兔子', wordPinyin: 'tù zi', emoji: '🐰' }
        },
        {
          id: 'l_gk',
          pinyin: 'g vs k',
          title: '喉咙小门 g · 咳嗽风 k',
          titleJa: '喉の奥の g・強い息 k',
          badge: '喉根送气',
          demoWord: 'demo_gk',
          demoPinyin: 'g · k',
          jpTrap: 'k 容易送气不足变成 g，发 k 时要像轻轻咳嗽那样冲出一股大气流。',
          jpTrapJa: 'k は軽く咳をするように喉の奥から勢いよく息を出そう！',
          warmupSteps: [
            { step: '1. 先练喉根轻开 g', desc: '舌头后半部分抬起顶住上颚后部，轻轻放开发 gē，纸巾不动。', descJa: '舌の奥を上げて軽く gē（ティッシュは動かない）', sampleText: '哥', sampleLabel: 'gē (不送气)' },
            { step: '2. 再练喉根猛吹 k', desc: '同样堵住喉咙后部，用力冲出强气流发 kē，纸巾被吹歪！', descJa: '同じ場所から勢いよく息を噴き出して kē！', sampleText: '科', sampleLabel: 'kē (强送气)' },
            { step: '3. 词组对比', desc: '大声读出“小狗（xiǎogǒu）”和“开口（kāikǒu）”。', descJa: '「小狗」と「开口」を声に出そう！', sampleText: '开口', sampleLabel: 'kāi kǒu' }
          ],
          visualType: 'airflow_gk',
          quiz: [
            { prompt: '听一听，哪个是带强风的 k？', promptJa: '強い息の「k」はどれ？', targetText: '科', options: [{ label: 'gē', sub: '哥', text: '哥' }, { label: 'kē', sub: '科', text: '科' }] },
            { prompt: '老师读的是“小狗”还是“小口”？', promptJa: '「小狗」と「小口」どっち？', targetText: '小狗', options: [{ label: 'xiǎo gǒu', sub: '小狗', text: '小狗' }, { label: 'xiǎo kǒu', sub: '小口', text: '小口' }] },
            { prompt: '听一听，选出“看书”的“看”！', promptJa: '「見る（kàn）」はどれ？', targetText: '看', options: [{ label: 'gàn', sub: '干', text: '干' }, { label: 'kàn', sub: '看', text: '看' }] }
          ],
          blend: { initial: 'k', final: 'àn', result: 'kàn', word: '看书', wordPinyin: 'kàn shū', emoji: '📖' }
        }
      ]
    },
    {
      id: 'island_lips',
      order: 3,
      icon: '🦋',
      title: '第3岛 · 嘴唇变身岛',
      titleJa: '第3島・くちびる変身（f と üルール）',
      themeColor: '#F472B6',
      themeBg: '#FDF2F8',
      whyFirst: '攻克日语「ふ」带来的 f/h 混淆，以及拼读最容易写错读错的 j/q/x 碰 ü 脱帽魔法！',
      whyFirstJa: '日本語の「ふ」で混ざりやすい f/h と、j/q/x の魔法ルールを攻略！',
      lessons: [
        {
          id: 'l_fh',
          pinyin: 'f vs h',
          title: '上牙轻咬 f · 张口哈气 h',
          titleJa: '前歯チョン f・大きく息 h',
          badge: '唇齿专训',
          demoWord: 'demo_fh',
          demoPinyin: 'f · h',
          jpTrap: '日语「ふ」不咬唇，孩子容易把“飞机 fēijī”发成带 h 的“灰机”。',
          jpTrapJa: '日本語の「ふ」は歯を使わないけど、中国語の f は上の前歯を下唇に軽く当てるよ！',
          warmupSteps: [
            { step: '1. 先做“小兔子咬唇”动作', desc: '先不出声！把上面两颗大门牙轻轻搭在下嘴唇内侧。', descJa: '声を出さず、上の前歯を下唇に軽くタッチ！', sampleText: '风', sampleLabel: 'fēng (上牙碰下唇)' },
            { step: '2. 对比大口哈气 h', desc: '发 h 时牙齿完全不碰嘴唇，像冬天哈气暖手一样发出“哈——”。', descJa: 'h は歯を使わず、手を温めるように「ハー」と息を出す', sampleText: '花', sampleLabel: 'huā (不咬唇)' },
            { step: '3. 绕口对比', desc: '连着念“飞机（fēijī）”和“黑猫（hēimāo）”，照镜子看牙齿有没有动！', descJa: '鏡を見ながら「飞机」と「黑猫」を比べよう！', sampleText: '飞机', sampleLabel: 'fēi jī' }
          ],
          visualType: 'mouth_fh',
          quiz: [
            { prompt: '听一听，哪个是上牙碰下唇发出的 f？', promptJa: '前歯を当てる「f」はどれ？', targetText: '风', options: [{ label: 'fēng', sub: '风', text: '风' }, { label: 'hēng', sub: '哼', text: '哼' }] },
            { prompt: '老师读的是“飞机”还是“灰机”？', promptJa: '「飞机」と「灰机」どっち？', targetText: '飞机', options: [{ label: 'fēi jī', sub: '飞机', text: '飞机' }, { label: 'huī jī', sub: '灰机', text: '灰机' }] },
            { prompt: '选出“花朵”的“花”！', promptJa: 'お花の「huā」はどれ？', targetText: '花', options: [{ label: 'fā', sub: '发', text: '发' }, { label: 'huā', sub: '花', text: '花' }] }
          ],
          blend: { initial: 'f', final: 'ēi', result: 'fēi', word: '飞机', wordPinyin: 'fēi jī', emoji: '✈️' }
        },
        {
          id: 'l_jqx_v',
          pinyin: 'ju · qu · xu',
          title: '小 ü 见了 j q x 脱帽！',
          titleJa: 'j・q・x に会うと点が消える魔法！',
          badge: '拼读铁律',
          demoWord: 'demo_jqx_v',
          demoPinyin: 'jū · qū · xū',
          jpTrap: '看到 ju/qu/xu 上面没有两点，孩子就会当成 u 来读！其实读音依然是圆嘴的 ü！',
          jpTrapJa: '点がなくても「u」じゃない！読み方はずっと丸い口の「ü」だよ！',
          warmupSteps: [
            { step: '1. 先复习圆嘴 ü', desc: '先把嘴唇撮圆发一个标准的 ü，记住这个圆圆小口型。', descJa: 'まずは丸い口の「ü」を思い出そう！', sampleText: '鱼', sampleLabel: 'yú (复习 ü)' },
            { step: '2. 记住“礼貌脱帽”口诀', desc: '小 ü 最有礼貌，见到 j、q、x 三位大哥哥，擦掉眼泪（两点）再握手，但声音不变！', descJa: 'j・q・x に会ったら帽子（点々）を脱ぐけど、音は ü のまま！', sampleText: '去', sampleLabel: 'qù (实读 q+ü)' },
            { step: '3. 三个一起练', desc: '依次读出：橘子（júzi）、去玩（qù）、雪花（xuě）！', descJa: '「橘子」「去」「雪」を丸い口で発音しよう！', sampleText: '橘子', sampleLabel: 'jú zi' }
          ],
          visualType: 'mouth_v',
          quiz: [
            { prompt: '听一听，选出“去公园”的“去（qù）”！', promptJa: '「行く（qù）」はどれ？', targetText: '去', options: [{ label: 'qù', sub: '去 (q+ü)', text: '去' }, { label: 'kù', sub: '裤 (k+u)', text: '裤' }] },
            { prompt: '听声音，哪个是“橘子”的“橘（jú）”？', promptJa: 'みかんの「jú」はどれ？', targetText: '橘子', options: [{ label: 'jú zi', sub: '橘子', text: '橘子' }, { label: 'zhú zi', sub: '竹子', text: '竹子' }] },
            { prompt: '听一听，选出“雪花”的“雪（xuě）”！', promptJa: '雪の「xuě」はどれ？', targetText: '雪', options: [{ label: 'xuě', sub: '雪', text: '雪' }, { label: 'shuǐ', sub: '水', text: '水' }] }
          ],
          blend: { initial: 'q', final: 'ǜ', result: 'qù', word: '去玩', wordPinyin: 'qù wán', emoji: '🎒' }
        }
      ]
    },
    {
      id: 'island_nasal',
      order: 4,
      icon: '👃',
      title: '第4岛 · 鼻音雷达岛',
      titleJa: '第4島・前鼻音(-n)と後鼻音(-ng)',
      themeColor: '#A855F7',
      themeBg: '#FAF5FF',
      whyFirst: '日语只有一个模糊的「ん」，这里专门用“舌尖点前牙 vs 舌根靠喉咙”把前鼻音和后鼻音彻底分开！',
      whyFirstJa: '日本語の「ん」を2つに分解！舌先を前に当てる -n と奥で響かす -ng！',
      lessons: [
        {
          id: 'l_an_ang',
          pinyin: 'an vs ang',
          title: '舌尖顶前 an · 张口响亮 ang',
          titleJa: '舌先を前に an・口を開けて ang',
          badge: '前后鼻音',
          demoWord: 'demo_an_ang',
          demoPinyin: 'ān · āng',
          jpTrap: '日语拨音不分前后，孩子容易把“蓝（lán）”和“狼（láng）”、“山（shān）”和“商（shāng）”念成同一个音。',
          jpTrapJa: '「an」と「ang」が同じ「ん」になりがち。最後は舌の位置で決めよう！',
          warmupSteps: [
            { step: '1. 先练前鼻音 -n（舌尖顶前）', desc: '先发 a，最后立刻把舌尖顶到上牙内侧，嘴巴微微合拢：ān（声音扁而短）。', descJa: '最後に舌先を上の前歯の裏にピタッとつける！', sampleText: '山', sampleLabel: 'shān (前鼻音)' },
            { step: '2. 再练后鼻音 -ng（喉根共鸣）', desc: '嘴巴保持打开，舌尖垂下去不碰上牙，舌根往后抬，让声音在鼻腔和喉咙里嗡嗡响：āng！', descJa: '口を開けたまま、喉の奥と鼻に「ーん」と響かせる！', sampleText: '羊', sampleLabel: 'yáng (后鼻音)' },
            { step: '3. 对比听辨', desc: '手摸鼻梁感受震动：连读“蓝天（lán）”和“大狼（láng）”！', descJa: '鼻を触りながら「蓝」と「狼」を比べよう！', sampleText: '狼', sampleLabel: 'láng (后鼻音)' }
          ],
          visualType: 'nasal',
          quiz: [
            { prompt: '听结尾！哪个是张口响亮的后鼻音 -ng？', promptJa: '奥に響く後鼻音「-ng」はどれ？', targetText: '羊', options: [{ label: 'yán', sub: '盐 (-n)', text: '盐' }, { label: 'yáng', sub: '羊 (-ng)', text: '羊' }] },
            { prompt: '老师读的是“蓝（lán）”还是“狼（láng）”？', promptJa: '「蓝(lán)」と「狼(láng)」どっち？', targetText: '蓝', options: [{ label: 'lán', sub: '蓝', text: '蓝' }, { label: 'láng', sub: '狼', text: '狼' }] },
            { prompt: '听一听，选出“大山”的“山”！', promptJa: '山の「shān」はどれ？', targetText: '山', options: [{ label: 'shān', sub: '山 (-n)', text: '山' }, { label: 'shāng', sub: '商 (-ng)', text: '商' }] }
          ],
          blend: { initial: 'y', final: 'áng', result: 'yáng', word: '小羊', wordPinyin: 'xiǎo yáng', emoji: '🐑' }
        },
        {
          id: 'l_in_ing',
          pinyin: 'in vs ing',
          title: '爱心 xīn · 星星 xīng',
          titleJa: 'ハート xīn・お星さま xīng',
          badge: '高难辨音',
          demoWord: 'demo_in_ing',
          demoPinyin: 'īn · īng',
          jpTrap: 'in 和 ing 在儿童耳朵里最容易混！记住：in 结尾舌尖往前顶，ing 结尾舌头往后缩。',
          jpTrapJa: 'in と ing は超そっくり！in は舌先が前、ing は喉の奥へ！',
          warmupSteps: [
            { step: '1. 先练前鼻音 in', desc: '嘴角微笑发 i，然后舌尖迅速顶住上牙龈收尾：xīn（心）。', descJa: '「i」から舌先を上の歯茎につけて止める：xīn', sampleText: '心', sampleLabel: 'xīn (爱心)' },
            { step: '2. 再练后鼻音 ing', desc: '发完 i 后，舌头不要往前顶！把舌根往后抬起，让鼻腔发出响亮的共鸣：xīng（星）。', descJa: '舌先は前に付けず、奥に引いて鼻に響かせる：xīng', sampleText: '星', sampleLabel: 'xīng (星星)' },
            { step: '3. 词组大挑战', desc: '试试说出：“金鱼（jīnyú）”和“眼睛（yǎnjing）”！', descJa: '「心」と「星」を続けて言ってみよう！', sampleText: '星星', sampleLabel: 'xīng xing' }
          ],
          visualType: 'nasal',
          quiz: [
            { prompt: '听一听，老师读的是“爱心”的“心”还是“星星”的“星”？', promptJa: '「心(xīn)」と「星(xīng)」どっち？', targetText: '星', options: [{ label: 'xīn', sub: '心 (-n)', text: '心' }, { label: 'xīng', sub: '星 (-ng)', text: '星' }] },
            { prompt: '再仔细听一遍：这是哪个字？', promptJa: 'よく聞いて！どっちかな？', targetText: '心', options: [{ label: 'xīn', sub: '心 (-n)', text: '心' }, { label: 'xīng', sub: '星 (-ng)', text: '星' }] },
            { prompt: '听一听，选出“大门”的“门（mén）”！', promptJa: 'ドアの「mén」はどれ？', targetText: '门', options: [{ label: 'mén', sub: '门 (-n)', text: '门' }, { label: 'méng', sub: '萌 (-ng)', text: '萌' }] }
          ],
          blend: { initial: 'x', final: 'īng', result: 'xīng', word: '星星', wordPinyin: 'xīng xing', emoji: '⭐' }
        }
      ]
    },
    {
      id: 'island_retroflex',
      order: 5,
      icon: '🦁',
      title: '第5岛 · 卷舌功夫岛',
      titleJa: '第5島・そり舌カンフー (zh/ch/sh/r)',
      themeColor: '#10B981',
      themeBg: '#ECFDF5',
      whyFirst: '先练稳平舌 z/c/s，再用手势把舌尖轻轻向上卷变成 zh/ch/sh/r，循序渐进不挫败！',
      whyFirstJa: 'まず平舌音(z/c/s)を安定させてから、舌先をくるっと丸めてステップアップ！',
      lessons: [
        {
          id: 'l_s_sh',
          pinyin: 's vs sh',
          title: '平舌四 sì · 卷舌十 shí',
          titleJa: '平らな四(sì)・丸める十(shí)',
          badge: '平翘舌入门',
          demoWord: 'demo_s_sh',
          demoPinyin: 's · sh',
          jpTrap: '日语的「し」既不像 s 也不像 sh。发 sh 时舌尖必须向上翘起靠近上颚！',
          jpTrapJa: '日本語の「し」とは違う！sh は舌先を上あごに向かってグッと持ち上げるよ。',
          warmupSteps: [
            { step: '1. 先练平舌音 s（舌头平躺）', desc: '先把舌头放平，舌尖轻轻抵在下牙背后，牙齿合拢吹出细细的气流：sì（四）。', descJa: 'まずは舌を平らにして下の歯の裏へ：sì（四）', sampleText: '四', sampleLabel: 'sì (平舌)' },
            { step: '2. 手势辅助：舌尖向上卷！', desc: '伸出手掌向上翻卷，舌尖跟着手势翘起来靠近上颚，发出浑厚的气流：shí（十）！', descJa: '手のひらと一緒に舌先を上に丸めて：shí（十）', sampleText: '十', sampleLabel: 'shí (卷舌)' },
            { step: '3. 经典对比练习', desc: '连续切换：“四（sì）— 十（shí）— 狮子（shīzi）”！', descJa: '「四」と「十」をリズミカルに切り替えよう！', sampleText: '狮子', sampleLabel: 'shī zi' }
          ],
          visualType: 'retroflex',
          quiz: [
            { prompt: '听一听，哪个是舌尖向上卷的“十（shí）”？', promptJa: '舌を丸める「十(shí)」はどれ？', targetText: '十', options: [{ label: 'sì', sub: '四 (平舌)', text: '四' }, { label: 'shí', sub: '十 (卷舌)', text: '十' }] },
            { prompt: '听一听，老师读的是“四”还是“十”？', promptJa: '「四(sì)」と「十(shí)」どっち？', targetText: '四', options: [{ label: 'sì', sub: '四 (平舌)', text: '四' }, { label: 'shí', sub: '十 (卷舌)', text: '十' }] },
            { prompt: '选出“大狮子”的“狮（shī）”！', promptJa: 'ライオンの「shī」はどれ？', targetText: '狮子', options: [{ label: 'shī zi', sub: '狮子', text: '狮子' }, { label: 'sī guā', sub: '丝瓜', text: '丝瓜' }] }
          ],
          blend: { initial: 'sh', final: 'ī', result: 'shī', word: '狮子', wordPinyin: 'shī zi', emoji: '🦁' }
        },
        {
          id: 'l_zh_ch',
          pinyin: 'zh vs ch',
          title: '小猪 zhū · 吃饭 chī',
          titleJa: '息を止める zh・吹き出す ch',
          badge: '卷舌+送气',
          demoWord: 'demo_zh_ch',
          demoPinyin: 'zh · ch',
          jpTrap: '把第 2 岛的“吹纸巾”和卷舌结合起来！zh 不送气，ch 要强送气！',
          jpTrapJa: '第2島の「ティッシュ飛ばし」＋「そり舌」の合体ワザ！ch は強く息を出すよ！',
          warmupSteps: [
            { step: '1. 先练平舌 z / c 找感觉', desc: '先轻念平舌“紫（zǐ）”和送气平舌“次（cì）”，找到不送气 vs 送气的开关。', descJa: 'まず平舌の z（息なし）と c（息あり）で感覚をつかむ', sampleText: '子', sampleLabel: 'zǐ (先平舌)' },
            { step: '2. 舌尖上卷变 zh（不送气）', desc: '把舌尖卷起顶住上颚前部，轻轻放开发出 zhū（猪），嘴前纸巾不动。', descJa: '舌先を上あごに丸めて軽く zhū（紙は動かない）', sampleText: '猪', sampleLabel: 'zhū (卷舌不送气)' },
            { step: '3. 猛吹气升级 ch（强送气）', desc: '舌头卷在同样位置，猛地吹出一股气流：chī（吃）、chá（茶）！', descJa: '同じそり舌の位置から強い息を吹き出して chī！', sampleText: '吃', sampleLabel: 'chī (卷舌送气)' }
          ],
          visualType: 'retroflex',
          quiz: [
            { prompt: '听一听，哪个是卷舌+强送气的“吃（chī）”？', promptJa: 'そり舌＋強い息の「吃(chī)」はどれ？', targetText: '吃', options: [{ label: 'zhī', sub: '知', text: '知' }, { label: 'chī', sub: '吃', text: '吃' }] },
            { prompt: '老师读的是“小猪（zhū）”还是“出来（chū）”？', promptJa: '「猪(zhū)」と「出(chū)」どっち？', targetText: '猪', options: [{ label: 'zhū', sub: '猪', text: '猪' }, { label: 'chū', sub: '出', text: '出' }] },
            { prompt: '选出“喝茶”的“茶（chá）”！', promptJa: 'お茶の「chá」はどれ？', targetText: '茶', options: [{ label: 'zhá', sub: '炸', text: '炸' }, { label: 'chá', sub: '茶', text: '茶' }] }
          ],
          blend: { initial: 'ch', final: 'ī', result: 'chī', word: '吃饭', wordPinyin: 'chī fàn', emoji: '🍚' }
        },
        {
          id: 'l_r_sound',
          pinyin: 'r',
          title: '超级火球 r（热 · 日）',
          titleJa: 'ラスボス級「r」（热・日）',
          badge: '日语头号天敌',
          demoWord: 'ri_initial',
          demoPinyin: 'r',
          jpTrap: '日语ラ行舌尖会弹一下上颚，千万别弹！发 r 时舌尖要卷起来悬空靠近上颚，声带震动！',
          jpTrapJa: '日本語のラ行のように舌を弾かないで！舌先を丸めて上あごに近づけ、喉を震わせるよ！',
          warmupSteps: [
            { step: '1. 先发卷舌音 sh 找位置', desc: '先拉长发一个卷舌的“sh——”，记住此刻舌尖悬在上颚前方的姿势！', descJa: 'まず「sh——」と伸ばして舌の丸め方をキープ！', sampleText: '十', sampleLabel: 'shí (找舌位)' },
            { step: '2. 舌头不动，打开喉咙震动', desc: '手摸脖子感受声带嗡嗡震动，保持 sh 的卷舌位置发出浊音：rì（日）、rè（热）！', descJa: '舌はそのまま、喉をブルブル震わせると「r」になる！', sampleText: '热', sampleLabel: 'rè (声带震动)' },
            { step: '3. 骄傲读出“日本”', desc: '大声读出“日本（Rìběn）”和“太阳好热（rè）”！', descJa: '「日本（Rìběn）」をかっこよく言ってみよう！', sampleText: '日本', sampleLabel: 'Rì běn' }
          ],
          visualType: 'retroflex',
          quiz: [
            { prompt: '听一听，哪个是卷舌震动的“热（rè）”？', promptJa: '喉を震わせる「热(rè)」はどれ？', targetText: '热', options: [{ label: 'rè', sub: '热', text: '热' }, { label: 'lè', sub: '乐', text: '乐' }] },
            { prompt: '老师读的是“日（rì）”还是“力（lì）”？', promptJa: '「日(rì)」と「力(lì)」どっち？', targetText: '日', options: [{ label: 'rì', sub: '日', text: '日' }, { label: 'lì', sub: '力', text: '力' }] },
            { prompt: '听一听，选出“日本”！', promptJa: '「日本（Rìběn）」はどれ？', targetText: '日本', options: [{ label: 'Rì běn', sub: '日本', text: '日本' }, { label: 'Lì běn', sub: '利本', text: '利本' }] }
          ],
          blend: { initial: 'r', final: 'è', result: 'rè', word: '好热', wordPinyin: 'hǎo rè', emoji: '🔥' }
        }
      ]
    },
    {
      id: 'island_boss',
      order: 6,
      icon: '🏰',
      title: '第6岛 · 魔王易混城堡',
      titleJa: '第6島・まぎらわしい音ボス城',
      themeColor: '#F59E0B',
      themeBg: '#FFFBEB',
      whyFirst: '把前面 5 座岛练好的本领合体，彻底消灭在日华裔孩子最后 2 个终极易混死角！',
      whyFirstJa: 'これまでの技を合体！最後につまずきやすい難関コンビを完全撃破！',
      lessons: [
        {
          id: 'l_jqx_zhchsh',
          pinyin: 'q vs ch · x vs sh',
          title: '微笑舌面 vs 卷舌大乱斗',
          titleJa: 'スマイル(q/x) vs そり舌(ch/sh)',
          badge: '终极混战',
          demoWord: 'demo_qch_xsh',
          demoPinyin: 'q · ch · x · sh',
          jpTrap: '“七（qī）”和“吃（chī）”、“西瓜（xī）”和“狮子（shī）”在日语耳朵里极像！一个微笑嘴，一个卷舌头！',
          jpTrapJa: 'q/x はニコッと笑顔、ch/sh は舌を丸める！口の形が全然違うよ！',
          warmupSteps: [
            { step: '1. 先做“大微笑”发 q / x', desc: '嘴角向两边拉开笑起来，舌尖抵住下牙：七（qī）、西（xī）。', descJa: 'ニコッと笑顔で舌先を下の歯につける：qī / xī', sampleText: '七', sampleLabel: 'qī (微笑)' },
            { step: '2. 瞬间切换“卷舌”发 ch / sh', desc: '收起微笑，舌尖翘起来往里卷：吃（chī）、狮（shī）。', descJa: '舌先をクルッと上に巻いて：chī / shī', sampleText: '吃', sampleLabel: 'chī (卷舌)' },
            { step: '3. 终极速读', desc: '连着念：“吃西瓜（chī xīguā）”——先卷舌再微笑！', descJa: '「吃西瓜」＝巻いて→笑顔！チャレンジしよう！', sampleText: '吃西瓜', sampleLabel: 'chī xī guā' }
          ],
          visualType: 'retroflex',
          quiz: [
            { prompt: '听一听，老师读的是数字“七（qī）”还是“吃（chī）”？', promptJa: '数字の「七(qī)」と「吃(chī)」どっち？', targetText: '七', options: [{ label: 'qī', sub: '七 (微笑)', text: '七' }, { label: 'chī', sub: '吃 (卷舌)', text: '吃' }] },
            { prompt: '老师读的是“西瓜”的“西”还是“狮子”的“狮”？', promptJa: 'スイカの「西(xī)」と「狮(shī)」どっち？', targetText: '西瓜', options: [{ label: 'xī guā', sub: '西瓜', text: '西瓜' }, { label: 'shī zi', sub: '狮子', text: '狮子' }] },
            { prompt: '终极挑战：听出“吃西瓜”！', promptJa: '「スイカを食べる（吃西瓜）」はどれ？', targetText: '吃西瓜', options: [{ label: 'chī xī guā', sub: '吃西瓜', text: '吃西瓜' }, { label: 'qī xī guā', sub: '七西瓜', text: '七西瓜' }] }
          ],
          blend: { initial: 'x', final: 'ī', result: 'xī', word: '西瓜', wordPinyin: 'xī guā', emoji: '🍉' }
        },
        {
          id: 'l_er',
          pinyin: 'er',
          title: '神奇卷舌小尾巴 er',
          titleJa: 'くるっと巻く「er」（耳朵・二）',
          badge: '特殊韵母',
          demoWord: '儿',
          demoPinyin: 'er',
          jpTrap: 'er 不和任何声母相拼，发 e 的同时立刻把舌尖向上卷起，不要念成日语「あーる」。',
          jpTrapJa: '「e」を言いながら同時に舌先をクルッと上へ巻く特別な音！',
          warmupSteps: [
            { step: '1. 先发一个短促的 e', desc: '先用第 1 岛学过的口型发出清晰的 e。', descJa: 'まず第1島で習った「e」を出すよ', sampleText: '鹅', sampleLabel: 'é (先发 e)' },
            { step: '2. 发声同时把舌尖卷起来', desc: '就在发出 e 的那一瞬间，把舌尖往硬腭方向卷上去：èr（二）、ěr（耳）！', descJa: '声を出した瞬間に舌先を上へクルッと巻く！', sampleText: '二', sampleLabel: 'èr (同时卷舌)' },
            { step: '3. 摸摸小耳朵', desc: '一边指着耳朵一边大声读：“耳朵（ěrduo）”！', descJa: '耳をさわりながら「耳朵（ěrduo）」と言おう！', sampleText: '耳朵', sampleLabel: 'ěr duo' }
          ],
          visualType: 'retroflex',
          quiz: [
            { prompt: '听一听，选出数字“二（èr）”！', promptJa: '数字の「二(èr)」はどれ？', targetText: '二', options: [{ label: 'èr', sub: '二', text: '二' }, { label: 'è', sub: '饿', text: '饿' }] },
            { prompt: '听一听，哪个是“耳朵（ěrduo）”？', promptJa: 'お耳の「耳朵」はどれ？', targetText: '耳朵', options: [{ label: 'ěr duo', sub: '耳朵', text: '耳朵' }, { label: 'ér zi', sub: '儿子', text: '儿子' }] },
            { prompt: '再来听一次：“儿子（érzi）”是哪张？', promptJa: '「儿子(érzi)」はどれ？', targetText: '儿子', options: [{ label: 'ér zi', sub: '儿子', text: '儿子' }, { label: 'ěr duo', sub: '耳朵', text: '耳朵' }] }
          ],
          blend: { initial: '∅', final: 'ěr', result: 'ěr', word: '耳朵', wordPinyin: 'ěr duo', emoji: '👂' }
        }
      ]
    }
  ],

  // 易混实验室（一键左右对比 PK + 盲听抽考）
  contrastPairs: [
    { id: 'cp_bp', title: 'b vs p', tag: '吹纸巾对比', tagJa: 'ティッシュ対決', left: { pinyin: 'bā', char: '八', hint: '不送气·纸不动' }, right: { pinyin: 'pā', char: '趴', hint: '强送气·纸吹飞' } },
    { id: 'cp_dt', title: 'd vs t', tag: '舌尖送气', tagJa: '舌先の息対決', left: { pinyin: 'dù zi', char: '肚子', hint: '轻弹无风' }, right: { pinyin: 'tù zi', char: '兔子', hint: '猛吹强风' } },
    { id: 'cp_gk', title: 'g vs k', tag: '喉根送气', tagJa: '喉の奥対決', left: { pinyin: 'gē', char: '哥', hint: '喉根轻开' }, right: { pinyin: 'kē', char: '科', hint: '喉根猛吹' } },
    { id: 'cp_fh', title: 'f vs h', tag: '唇齿 vs 哈气', tagJa: '前歯 vs 息', left: { pinyin: 'fēi jī', char: '飞机', hint: '上牙轻碰下唇' }, right: { pinyin: 'huī jī', char: '灰机', hint: '张口不碰唇' } },
    { id: 'cp_uv', title: 'u vs ü', tag: '圆嘴泡泡', tagJa: '丸い口対決', left: { pinyin: 'lù', char: '路', hint: '嘴唇自然圆' }, right: { pinyin: 'lǜ', char: '绿', hint: '先i后撮圆' } },
    { id: 'cp_an', title: 'an vs ang', tag: '前后鼻音', tagJa: '前鼻音 vs 後鼻音', left: { pinyin: 'lán', char: '蓝', hint: '舌尖顶上牙' }, right: { pinyin: 'láng', char: '狼', hint: '舌根喉腔响' } },
    { id: 'cp_in', title: 'in vs ing', tag: '高难鼻音', tagJa: '超難関鼻音', left: { pinyin: 'xīn', char: '心', hint: '舌尖往前顶' }, right: { pinyin: 'xīng', char: '星', hint: '舌根往后响' } },
    { id: 'cp_ssh', title: 's vs sh', tag: '平舌 vs 卷舌', tagJa: '平舌 vs そり舌', left: { pinyin: 'sì', char: '四', hint: '舌头平躺' }, right: { pinyin: 'shí', char: '十', hint: '舌尖上卷' } },
    { id: 'cp_qch', title: 'q vs ch', tag: '微笑 vs 卷舌', tagJa: '笑顔 vs そり舌', left: { pinyin: 'qī', char: '七', hint: '微笑咧嘴' }, right: { pinyin: 'chī', char: '吃', hint: '卷舌送气' } },
    { id: 'cp_rl', title: 'r vs l', tag: '卷舌震动', tagJa: 'そり舌震え', left: { pinyin: 'rè', char: '热', hint: '悬空卷舌震动' }, right: { pinyin: 'lè', char: '乐', hint: '舌尖轻弹上颚' } }
  ],

  // 萌宠进化阶段（4 阶养成）
  petStages: [
    { level: 1, minXp: 0, name: '神秘拼音蛋', nameJa: 'ふしぎなタマゴ', emoji: '🥚', desc: '每天喂我吃零食、陪我闯关，我就会破壳哦！', speech: '咕噜咕噜…快去闯关赚宝石孵出我吧！' },
    { level: 2, minXp: 60, name: '元气小奶龙', nameJa: 'げんきなチビ龍', emoji: '🐣', desc: '刚刚破壳的小萌宠，最喜欢听标准普通话啦！', speech: '破壳啦！你的拼音越来越标准咯！' },
    { level: 3, minXp: 160, name: '拼音小法师', nameJa: 'ピンイン魔法使い', emoji: '🐉', desc: '掌握了吹纸巾和圆嘴魔法，能喷出拼音小星星！', speech: '哇！连前后鼻音和卷舌都难不倒你！' },
    { level: 4, minXp: 300, name: '黄金拼音大王', nameJa: '黄金ピンイン大王', emoji: '🐲', desc: '称霸拼音冒险岛的终极伙伴，日语中文双语自由切换！', speech: '你就是最厉害的双语拼音小天才！' }
  ],

  // 零食商店（喂养涨经验）
  petFoods: [
    { id: 'food_berry', name: '声调草莓', nameJa: '四声イチゴ', emoji: '🍓', cost: 10, xp: 20, msg: '酸酸甜甜，声调更稳啦！+20 XP' },
    { id: 'food_bamboo', name: '卷舌嫩笋', nameJa: 'そり舌タケノコ', emoji: '🎍', cost: 20, xp: 45, msg: '咔嚓咔嚓，舌头更有力量啦！+45 XP' },
    { id: 'food_baozi', name: '魔法小笼包', nameJa: '魔法の小籠包', emoji: '🥟', cost: 35, xp: 85, msg: '太香啦！能量瞬间爆棚！+85 XP' }
  ],

  // 萌宠装扮衣橱
  petAccessories: [
    { id: 'hat_none', slot: 'hat', name: '不戴帽子', emoji: '🚫', cost: 0 },
    { id: 'hat_wizard', slot: 'hat', name: '星空魔法帽', emoji: '🧙‍♂️', cost: 25 },
    { id: 'hat_crown', slot: 'hat', name: '黄金小皇冠', emoji: '👑', cost: 40 },
    { id: 'hat_ribbon', slot: 'hat', name: '元气蝴蝶结', emoji: '🎀', cost: 20 },
    { id: 'hat_grad', slot: 'hat', name: '拼音博士帽', emoji: '🎓', cost: 35 },
    { id: 'bg_meadow', slot: 'bg', name: '阳光草地', emoji: '🌿', cost: 0, cssClass: 'pet-bg-meadow' },
    { id: 'bg_sakura', slot: 'bg', name: '东京樱花', emoji: '🌸', cost: 25, cssClass: 'pet-bg-sakura' },
    { id: 'bg_space', slot: 'bg', name: '梦幻星空', emoji: '🌌', cost: 35, cssClass: 'pet-bg-space' },
    { id: 'bg_beach', slot: 'bg', name: '热带海岛', emoji: '🏝️', cost: 30, cssClass: 'pet-bg-beach' }
  ]
};
