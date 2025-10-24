// 万圣节身份卡生成器 - 修复版本

// 万圣节角色数据 - 4角色阵营版本
const halloweenCharacters = [
    {
        id: 1,
        name: "巫师",
        title: "神秘魔法守护者",
        description: "你是古老魔法的传承者，拥有强大的法术和深邃的智慧。在万圣节的夜晚，你守护着知识的大门，用魔法保护着图书馆的秘密。你的法杖闪烁着神秘的光芒，能够驱散邪恶的力量。",
        skills: [
            { name: "魔法护盾", description: "你能为队友提供强大的魔法保护，抵御幽灵的侵扰。你的护盾在月光下会变得更加坚固。" },
            { name: "智慧之光", description: "你的魔法知识能够照亮黑暗，帮助团队找到正确的方向。但面对幽灵的虚无形态时，需要更强的法力。" }
        ],
        emoji: "🧙‍♂️",
        color: "#8b5cf6",
        imageUrl: "巫师.png",
        iconUrl: "巫师图标.png",
        personality: ["智慧", "神秘", "博学", "沉稳"],
        campusRole: "图书馆守护者",
        faction: "守卫者",
        interactions: {
            2: "狼人战士，你的野性力量需要我的魔法来平衡。",
            3: "幽灵，你的虚无存在让我感到不安，让我们和平相处吧。",
            4: "图书馆守卫，我们共同守护着这里的知识宝藏。"
        }
    },
    {
        id: 2,
        name: "狼人战士",
        title: "野性力量守护者",
        description: "你是野性与力量的化身，拥有敏锐的感官和强大的战斗能力。在月圆之夜，你的力量达到顶峰，成为守护校园的勇猛战士。你的忠诚和勇气是团队最可靠的保障。",
        skills: [
            { name: "野性咆哮", description: "你的咆哮能够震慑邪恶势力，为队友提供战斗加成。在夜晚，你的感官变得更加敏锐。" },
            { name: "月光治愈", description: "月光能够治愈你的伤口，让你重新获得战斗力量。但幽灵的黑暗魔法会削弱你的治愈能力。" }
        ],
        emoji: "🐺",
        color: "#fbbf24",
        imageUrl: "狼人.png",
        iconUrl: "狼人图标.png",
        personality: ["勇敢", "忠诚", "野性", "直觉"],
        campusRole: "校园巡逻员",
        faction: "守卫者",
        interactions: {
            1: "巫师，你的魔法为我的战斗提供了强大的支援。",
            3: "幽灵，你的存在威胁着校园的安全，我必须阻止你。",
            4: "图书馆守卫，我们一起保护知识的圣地。"
        }
    },
    {
        id: 3,
        name: "幽灵",
        title: "虚无缥缈的存在",
        description: "你是来自另一个世界的神秘存在，拥有穿越实体的能力和超凡的感知力。你不属于任何阵营，独自徘徊在图书馆的走廊中，寻找着失落的记忆。你的存在既神秘又令人敬畏。",
        skills: [
            { name: "虚无穿越", description: "你能够穿越实体物质，自由出入任何地方。但巫师设置的魔法结界会阻挡你的去路。" },
            { name: "灵魂低语", description: "你能够听到他人内心的声音，了解他们的真实想法。但图书馆守卫的沉默让你无法窥探他们的秘密。" }
        ],
        emoji: "👻",
        color: "#4ade80",
        imageUrl: "幽灵.png",
        iconUrl: "幽灵图标.png",
        personality: ["神秘", "孤独", "洞察", "超脱"],
        campusRole: "图书馆游魂",
        faction: "独立阵营",
        interactions: {
            1: "巫师，你的魔法让我感到好奇，但也让我感到威胁。",
            2: "狼人战士，你的野性让我想起了生者的世界。",
            4: "图书馆守卫，我们都是图书馆的常住者，但目的不同。"
        }
    },
    {
        id: 4,
        name: "图书馆守卫",
        title: "知识圣殿的守门人",
        description: "你是图书馆的忠实守护者，拥有丰富的知识和严谨的态度。你不参与任何争斗，只是默默地守护着书籍和知识的宝藏。你的职责是确保图书馆的秩序和安宁。",
        skills: [
            { name: "知识守护", description: "你拥有广博的知识，能够为寻求帮助的学者提供指导。但你保持中立，不参与任何阵营的争斗。" },
            { name: "沉默领域", description: "你能够创造一片安静的区域，让所有人都保持肃静。在这个区域内，连幽灵的声音都会被压制。" }
        ],
        emoji: "📚",
        color: "#6b7280",
        imageUrl: "图书馆守卫.png",
        iconUrl: "图书馆守卫图标.png",
        personality: ["严谨", "中立", "博学", "冷静"],
        campusRole: "图书馆管理员",
        faction: "中立",
        interactions: {
            1: "巫师，我尊重你的魔法知识，但请不要在图书馆内施法。",
            2: "狼人战士，图书馆内请保持安静，不要打扰其他读者。",
            3: "幽灵，图书馆欢迎所有寻求知识的灵魂，但请遵守规矩。"
        }
    }
];

// 问卷题目数据 - 4角色阵营版本
const quizQuestions = [
    {
        id: 1,
        question: "校园在万圣节夜晚突然停电，你第一反应是？",
        options: [
            { text: "冷静评估情况，先找备用方案", personality: ["谨慎", "智慧"], characterId: 1 },
            { text: "抓起手电冲向黑暗检查安全", personality: ["勇猛", "强大"], characterId: 2 },
            { text: "悄悄在走廊里游走，感受神秘氛围", personality: ["奇诡", "非主流"], characterId: 3 },
            { text: "站在门口维持秩序，观察后再行动", personality: ["中正", "观望"], characterId: 4 }
        ]
    },
    {
        id: 2,
        question: "图书馆里忽然刮起一阵冷风，书页自动翻动，你会？",
        options: [
            { text: "查资料记录现象，寻找背后原理", personality: ["谨慎", "智慧"], characterId: 1 },
            { text: "去巡查窗户与走廊，保护同学安全", personality: ["勇猛", "强大"], characterId: 2 },
            { text: "顺着风走，看看会发生什么怪事", personality: ["奇诡", "非主流"], characterId: 3 },
            { text: "轻声提醒大家安静，先恢复秩序", personality: ["中正", "观望"], characterId: 4 }
        ]
    },
    {
        id: 3,
        question: "食堂推出万圣节限定套餐，你会选择？",
        options: [
            { text: "黑森林研究套餐：慢慢品味边吃边思考", personality: ["谨慎", "智慧"], characterId: 1 },
            { text: "月光力量套餐：大份肉类补充能量", personality: ["勇猛", "强大"], characterId: 2 },
            { text: "紫雾漂浮甜点：看起来怪但很酷", personality: ["奇诡", "非主流"], characterId: 3 },
            { text: "经典朴素套餐：吃完去图书馆值班", personality: ["中正", "观望"], characterId: 4 }
        ]
    },
    {
        id: 4,
        question: "社团夜游招募，你更愿意承担哪种职责？",
        options: [
            { text: "制定路线与预案，作为理性策划者", personality: ["谨慎", "智慧"], characterId: 1 },
            { text: "走在最前面当护卫，遇事果断出手", personality: ["勇猛", "强大"], characterId: 2 },
            { text: "记录怪谈传说，探索偏门地点", personality: ["奇诡", "非主流"], characterId: 3 },
            { text: "在集合点守候，统计人数并观察情况", personality: ["中正", "观望"], characterId: 4 }
        ]
    }
];

// 全局变量
let currentCharacter = null;
let currentUserName = '';
let qrcode = null;
let currentMode = 'quiz';
let quizAnswers = [];
let currentQuestionIndex = 0;
let ritualStarted = false;

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// 初始化应用
function initializeApp() {
    try {
        // 获取DOM元素
        const elements = {
            userNameInput: document.getElementById('userName'),
            generateBtn: document.getElementById('generateBtn'),
            cardDisplay: document.getElementById('cardDisplay'),
            identityCard: document.getElementById('identityCard'),
            downloadBtn: document.getElementById('downloadBtn'),
            shareBtn: document.getElementById('shareBtn'),
            regenerateBtn: document.getElementById('regenerateBtn'),
            spookySound: document.getElementById('spookySound'),
            quizSection: document.getElementById('quizSection'),
            quizQuestions: document.getElementById('quizQuestions'),
            quizProgress: document.getElementById('quizProgress'),
            prevBtn: document.getElementById('prevBtn'),
            nextBtn: document.getElementById('nextBtn'),
            getResultBtn: document.getElementById('getResultBtn'),
            quizModeBtn: document.getElementById('quizModeBtn'),
            randomModeBtn: document.getElementById('randomModeBtn'),
            randomInputArea: document.getElementById('randomInputArea'),
            characterImage: document.getElementById('characterImage'),
            imagePlaceholder: document.getElementById('imagePlaceholder'),
            characterIcon: document.getElementById('characterIcon'),
            iconPlaceholder: document.getElementById('iconBadgePlaceholder'),
            cardBackground: document.getElementById('cardBackground'),
            userNameCoverInput: document.getElementById('userNameCover')
        };

        // 检查必要的元素是否存在
        const requiredElements = ['cardDisplay', 'identityCard', 'quizSection', 'quizQuestions'];
        const missingElements = requiredElements.filter(id => !elements[id]);
        
        if (missingElements.length > 0) {
            console.warn('缺少DOM元素:', missingElements);
            return;
        }

        // 测试图片加载功能
        testImageLoading();

        // 设置事件监听器
        if (elements.generateBtn) {
            elements.generateBtn.addEventListener('click', generateIdentityCard);
        }
        if (elements.downloadBtn) {
            elements.downloadBtn.addEventListener('click', () => downloadCard(elements));
        }
        if (elements.shareBtn) {
            elements.shareBtn.addEventListener('click', () => shareCard(elements));
        }
        // 移除重新生成功能
        // if (elements.regenerateBtn) {
        //     elements.regenerateBtn.addEventListener('click', () => regenerateCard(elements));
        // }
        
        // 封面界面事件
        const startRitualBtn = document.getElementById('startRitualBtn');
        if (startRitualBtn) {
            startRitualBtn.addEventListener('click', startRitual);
        }
        
        // 模式切换
        if (elements.quizModeBtn) {
            elements.quizModeBtn.addEventListener('click', () => switchMode('quiz', elements));
        }
        if (elements.randomModeBtn) {
            elements.randomModeBtn.addEventListener('click', () => switchMode('random', elements));
        }
        
        // 问卷导航
        if (elements.prevBtn) {
            elements.prevBtn.addEventListener('click', () => previousQuestion(elements));
        }
        if (elements.nextBtn) {
            elements.nextBtn.addEventListener('click', () => nextQuestion(elements));
        }
        if (elements.getResultBtn) {
            elements.getResultBtn.addEventListener('click', () => generateFromQuiz(elements));
        }
        
        // 回车键生成
        if (elements.userNameInput) {
            elements.userNameInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    generateIdentityCard();
                }
            });
        }

        // 保存元素引用到全局变量
        window.appElements = elements;

        // 初始化其他功能
        setCurrentDate();
        initializeQuiz(elements);
        checkUrlParams(elements);

        console.log('应用初始化成功');
    } catch (error) {
        console.error('应用初始化失败:', error);
    }
}

// 开始封印抽取仪式
function startRitual() {
    try {
        console.log('开始封印抽取仪式...');
        // 从封面输入框读取姓名（若填写则覆盖默认）
        const coverInput = document.getElementById('userNameCover');
        const coverName = coverInput ? coverInput.value.trim() : '';
        if (coverName) {
            currentUserName = coverName;
        }
        
        const coverSection = document.getElementById('coverSection');
        const mainInterface = document.getElementById('mainInterface');
        
        if (!coverSection || !mainInterface) {
            console.error('界面元素缺失');
            return;
        }
        
        // 添加仪式开始效果
        coverSection.style.transition = 'opacity 1.5s ease-out, transform 1.5s ease-out';
        coverSection.style.opacity = '0';
        coverSection.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
            coverSection.style.display = 'none';
            mainInterface.style.display = 'block';
            mainInterface.style.opacity = '0';
            mainInterface.style.transform = 'translateY(50px)';
            
            setTimeout(() => {
                mainInterface.style.transition = 'opacity 1s ease-in, transform 1s ease-in';
                mainInterface.style.opacity = '1';
                mainInterface.style.transform = 'translateY(0)';
                
                console.log('仪式完成，进入主界面');
                ritualStarted = true;
            }, 100);
        }, 1500);
        
    } catch (error) {
        console.error('仪式开始失败:', error);
    }
}

// 测试图片加载功能
function testImageLoading() {
    console.log('开始测试图片加载...');
    
    // 测试背景图片
    const testImages = ['巫师.png', '狼人.png', '幽灵.png', '图书馆守卫.png'];
    const testIcons = ['巫师图标.png', '狼人图标.png', '幽灵图标.png', '图书馆守卫图标.png'];
    
    testImages.forEach(image => {
        const img = new Image();
        img.onload = function() {
            console.log(`✅ 背景图片加载成功: ${image}`);
        };
        img.onerror = function() {
            console.error(`❌ 背景图片加载失败: ${image}`);
        };
        img.src = image;
    });
    
    testIcons.forEach(icon => {
        const img = new Image();
        img.onload = function() {
            console.log(`✅ 图标加载成功: ${icon}`);
        };
        img.onerror = function() {
            console.error(`❌ 图标加载失败: ${icon}`);
        };
        img.src = icon;
    });
}

// 设置当前日期
function setCurrentDate() {
    try {
        const cardDate = document.getElementById('cardDate');
        if (cardDate) {
            const now = new Date();
            const dateString = now.toLocaleDateString('zh-CN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            cardDate.textContent = dateString;
        }
    } catch (error) {
        console.error('设置日期失败:', error);
    }
}

// 生成身份卡
function generateIdentityCard() {
    try {
        const elements = window.appElements;
        if (!elements || !elements.userNameInput) return;

        const userName = elements.userNameInput.value.trim();
        
        if (!userName) {
            showMessage('请输入你的名字！', 'warning');
            elements.userNameInput.focus();
            return;
        }
        
        if (userName.length > 20) {
            showMessage('名字长度不能超过20个字符！', 'warning');
            return;
        }
        
        currentUserName = userName;
        currentCharacter = getRandomCharacter();
        
        // 播放音效
        playSpookySound();
        
        // 显示身份卡
        displayIdentityCard(elements);
        
        // 显示卡片区域
        if (elements.cardDisplay) {
            elements.cardDisplay.style.display = 'block';
            elements.cardDisplay.scrollIntoView({ behavior: 'smooth' });
        }
    } catch (error) {
        console.error('生成身份卡失败:', error);
        showMessage('生成失败，请重试！', 'error');
    }
}

// 获取随机角色
function getRandomCharacter() {
    const randomIndex = Math.floor(Math.random() * halloweenCharacters.length);
    return halloweenCharacters[randomIndex];
}

// 显示身份卡（简化版本 - 只显示名字、阵营和图标）
async function displayIdentityCard(elements) {
    try {
        console.log('开始显示简化角色卡:', currentCharacter.name, 'ID:', currentCharacter.id);
        console.log('背景图片:', currentCharacter.imageUrl);
        console.log('图标文件:', currentCharacter.iconUrl);
        
        if (!elements || !elements.characterIcon || !elements.iconPlaceholder) {
            console.error('图标显示元素缺失:', {
                hasElements: !!elements,
                hasCharacterIcon: !!elements?.characterIcon,
                hasIconPlaceholder: !!elements?.iconPlaceholder
            });
            return;
        }
        
        // 设置背景图片 - 主体图片
        const cardBackground = document.getElementById('cardBackground');
        if (cardBackground && currentCharacter.imageUrl) {
            console.log('正在设置背景图片:', currentCharacter.imageUrl);
            // 确保使用正确的路径格式
            const imagePath = currentCharacter.imageUrl;
            console.log('完整图片路径:', imagePath);
            cardBackground.style.backgroundImage = `url('${imagePath}')`;
            cardBackground.style.backgroundSize = 'cover';
            cardBackground.style.backgroundPosition = 'center';
            cardBackground.style.backgroundRepeat = 'no-repeat';
            // 不同角色可定制背景透明度：巫师略更不透明
            const roleBgOpacity = {
                1: '0.75', // 巫师
                2: '0.6',  // 狼人
                3: '0.6',  // 幽灵
                4: '0.88', // 图书馆守卫（再提高一点）
            };
            cardBackground.style.opacity = roleBgOpacity[currentCharacter?.id] || '0.7';
            cardBackground.style.filter = 'brightness(0.85) contrast(1.2) saturate(1.1)';
            console.log('背景图片设置完成:', imagePath);
            
            // 测试背景是否生效
            setTimeout(() => {
                console.log('背景图片实际样式:', cardBackground.style.backgroundImage);
                console.log('背景透明度:', cardBackground.style.opacity);
            }, 100);
        } else {
            console.error('背景图片设置失败:', {
                hasCardBackground: !!cardBackground,
                hasImageUrl: !!currentCharacter.imageUrl,
                imageUrl: currentCharacter.imageUrl
            });
        }

        // 根据角色配对身份展示背景图
        const identityCard = document.getElementById('identityCard');
        if (identityCard) {
            const roleCardBackgrounds = {
                1: "巫师身份展示背景图.png",
                2: "狼人身份展示背景图.png",
                3: "幽灵身份展示背景图.png",
                4: "图书馆守卫身份展示背景图.png",
            };
            const cardBg = roleCardBackgrounds[currentCharacter?.id];
            if (cardBg) {
                identityCard.style.background = `url('${cardBg}') center/cover no-repeat`;
            } else {
                identityCard.style.background = '';
            }
        }

        // 根据角色切换页面整体（body）背景为对应身份展示背景图
        const rolePageBackgrounds = {
            1: "巫师身份展示背景图.png",
            2: "狼人身份展示背景图.png",
            3: "幽灵身份展示背景图.png",
            4: "图书馆守卫身份展示背景图.png",
        };
        const pageBg = rolePageBackgrounds[currentCharacter?.id];
        if (pageBg) {
            document.body.style.background = `url('${pageBg}') center/cover no-repeat fixed`;
            document.body.style.backgroundAttachment = 'fixed';
            // 隐藏紫色背景的装饰层，以突出角色专属背景
            const bgEffects = document.querySelector('.background-effects');
            if (bgEffects) bgEffects.style.display = 'none';
        } else {
            // 恢复默认紫色背景（由CSS控制）
            document.body.style.background = '';
            document.body.style.backgroundAttachment = '';
            const bgEffects = document.querySelector('.background-effects');
            if (bgEffects) bgEffects.style.display = '';
        }
        
        // 更新文本内容 - 只保留名字和阵营
        const characterName = document.getElementById('characterName');
        const characterTitle = document.getElementById('characterTitle');
        const characterFaction = document.getElementById('characterFaction');
        const characterDescription = document.getElementById('characterDescription');
        
        // 突出显示用户名（玩家名字）
        if (characterName) {
            characterName.textContent = currentUserName;
            characterName.style.fontSize = '1.8rem';
            characterName.style.fontWeight = 'bold';
            characterName.style.color = '#d4af37';
            characterName.style.textShadow = '1px 1px 2px rgba(0, 0, 0, 0.9)';
            characterName.style.letterSpacing = '1px';
            characterName.style.fontFamily = 'Cinzel, serif';
            characterName.style.marginBottom = '0.5rem';
        }
        
        // 突出显示角色身份
        if (characterTitle) {
            characterTitle.textContent = currentCharacter.name;
            characterTitle.style.color = currentCharacter.color;
            characterTitle.style.fontSize = '3rem';
            characterTitle.style.fontWeight = '900';
            characterTitle.style.textShadow = '3px 3px 6px rgba(0, 0, 0, 0.9), 0 0 20px rgba(212, 175, 55, 0.3)';
            characterTitle.style.letterSpacing = '3px';
            characterTitle.style.fontFamily = 'Cinzel, serif';
            characterTitle.style.textTransform = 'uppercase';
            characterTitle.style.marginBottom = '1rem';
        }
        
        // 显示阵营（无图标）
        if (characterFaction && currentCharacter.faction) {
            const factionColors = {
                "守卫者": "#d4af37",
                "独立阵营": "#00b4d8", 
                "中立": "#8b0000"
            };
            characterFaction.textContent = currentCharacter.faction;
            characterFaction.style.color = factionColors[currentCharacter.faction] || currentCharacter.color;
            characterFaction.style.fontWeight = "bold";
            characterFaction.style.fontSize = "1.4rem";
            characterFaction.style.marginTop = "0.5rem";
            characterFaction.style.textShadow = '1px 1px 2px rgba(0, 0, 0, 0.9)';
            characterFaction.style.letterSpacing = '1px';
            characterFaction.style.fontFamily = 'Cinzel, serif';
        }
        
        // 隐藏描述和其他详细信息
        if (characterDescription) {
            characterDescription.style.display = 'none';
        }
        
        // 显示角色图标徽章（左上角明显位置）
        const characterIconBadge = document.getElementById('characterIconBadge');
        const characterIcon = document.getElementById('characterIcon');
        const iconBadgePlaceholder = document.getElementById('iconBadgePlaceholder');
        
        console.log('开始设置角色图标:', {
            hasBadge: !!characterIconBadge,
            hasIcon: !!characterIcon,
            hasPlaceholder: !!iconBadgePlaceholder,
            iconUrl: currentCharacter.iconUrl
        });
        
        if (characterIconBadge && characterIcon && iconBadgePlaceholder) {
            console.log('图标元素存在，开始显示');
            characterIconBadge.style.display = 'block';
            characterIcon.style.display = 'none';
            iconBadgePlaceholder.style.display = 'flex';
            
            // 设置图标源
            console.log('设置图标源:', currentCharacter.iconUrl);
            characterIcon.src = currentCharacter.iconUrl;
            
            characterIcon.onload = function() {
                console.log('图标加载成功');
                iconBadgePlaceholder.style.display = 'none';
                characterIcon.style.display = 'block';
                console.log(`图标加载成功: ${currentCharacter.name} - ${currentCharacter.iconUrl}`);
            };
            
            characterIcon.onerror = function() {
                console.error(`图标加载失败: ${currentCharacter.iconUrl}`);
                iconBadgePlaceholder.innerHTML = '<div class="badge-loading">⚡</div>';
            };
        } else {
            console.error('图标元素缺失:', {
                hasBadge: !!characterIconBadge,
                hasIcon: !!characterIcon,
                hasPlaceholder: !!iconBadgePlaceholder
            });
        }
        
        // 隐藏技能部分
        const skillList = document.getElementById('skillList');
        const skillDescriptions = document.getElementById('skillDescriptions');
        const campusRole = document.getElementById('campusRole');
        const characterInteractions = document.getElementById('characterInteractions');
        
        if (skillList) skillList.style.display = 'none';
        if (skillDescriptions) skillDescriptions.style.display = 'none';
        if (campusRole) campusRole.style.display = 'none';
        if (characterInteractions) characterInteractions.style.display = 'none';
        
        // 不再生成二维码（移除分享功能）
        // generateQRCode(elements); // 注释掉二维码功能
        
    } catch (error) {
        console.error('显示身份卡失败:', error);
    }
}

// 创建占位符图片（base64编码，微信友好）
function createPlaceholderImage(emoji, color, name) {
    // 创建canvas绘制简单的占位符图片
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 400;
    const ctx = canvas.getContext('2d');
    
    // 背景渐变
    const gradient = ctx.createRadialGradient(200, 200, 0, 200, 200, 200);
    gradient.addColorStop(0, color + '40'); // 添加透明度
    gradient.addColorStop(1, color + '20');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 400, 400);
    
    // 绘制圆形边框
    ctx.beginPath();
    ctx.arc(200, 200, 180, 0, 2 * Math.PI);
    ctx.strokeStyle = color;
    ctx.lineWidth = 8;
    ctx.stroke();
    
    // 绘制emoji
    ctx.font = '120px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(emoji, 200, 180);
    
    // 绘制名称
    ctx.font = 'bold 24px Arial';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(name, 200, 320);
    
    return canvas.toDataURL('image/png');
}

// 显示角色图标（新版本）
async function displayCharacterIcon(elements) {
    try {
        console.log('开始显示角色图标:', currentCharacter.name, 'ID:', currentCharacter.id);
        console.log('图标文件路径:', currentCharacter.iconUrl);
        
        if (!elements || !elements.characterIcon || !elements.iconPlaceholder) {
            console.error('图标显示元素缺失:', {
                hasElements: !!elements,
                hasCharacterIcon: !!elements?.characterIcon,
                hasIconPlaceholder: !!elements?.iconPlaceholder
            });
            return;
        }
        
        // 显示加载状态
        elements.characterIcon.style.display = 'none';
        elements.iconPlaceholder.style.display = 'flex';
        
        // 使用角色图标文件路径
        const characterIcons = {
            primary: {
                1: currentCharacter.iconUrl || "巫师图标.png",
                2: currentCharacter.iconUrl || "狼人图标.png",
                3: currentCharacter.iconUrl || "幽灵图标.png",
                4: currentCharacter.iconUrl || "图书馆守卫图标.png"
            },
            // 备用图标（使用emoji）
            fallback: {
                1: createPlaceholderImage('🧙‍♂️', currentCharacter.color, '巫师'),
                2: createPlaceholderImage('🐺', currentCharacter.color, '狼人战士'),
                3: createPlaceholderImage('👻', currentCharacter.color, '幽灵'),
                4: createPlaceholderImage('📚', currentCharacter.color, '图书馆守卫')
            }
        };
        
        // 验证图标URL的唯一性
        const urls = Object.values(characterIcons.primary);
        const uniqueUrls = [...new Set(urls)];
        console.log(`图标URL检查: 总共${urls.length}个，唯一${uniqueUrls.length}个`);
        
        if (urls.length !== uniqueUrls.length) {
            console.warn('警告: 检测到重复的图标URL');
        }
        
        // 微信环境检测
        const isWeChat = isWeChatBrowser();
        const useFallback = isWeChat; // 在微信环境中优先使用base64图片
        
        // 选择图标源策略
        let iconUrl;
        if (useFallback) {
            // 微信环境：使用base64编码的占位符图标
            iconUrl = characterIcons.fallback[currentCharacter.id];
            console.log(`微信环境：使用base64占位符图标 for ${currentCharacter.name}`);
        } else {
            // 普通环境：使用本地图标文件
            iconUrl = characterIcons.primary[currentCharacter.id];
            console.log(`普通环境：使用本地图标文件 for ${currentCharacter.name}: ${iconUrl}`);
        }
        
        // 设置图标源
        elements.characterIcon.src = iconUrl;
        
        // 图标加载完成后显示
        elements.characterIcon.onload = function() {
            console.log(`图标加载成功: ${currentCharacter.name} (${useFallback ? 'base64' : '本地文件'})`);
            elements.iconPlaceholder.style.display = 'none';
            elements.characterIcon.style.display = 'block';
            
            // 在微信环境中添加特殊效果
            if (isWeChat) {
                elements.characterIcon.style.boxShadow = `0 0 30px ${currentCharacter.color}`;
            }
        };
        
        elements.characterIcon.onerror = function() {
            console.error(`图标加载失败，切换到备用方案: ${currentCharacter.name}`);
            
            if (!useFallback) {
                // 如果本地图标失败，且当前不是微信环境，切换到base64图标
                console.log(`切换到base64备用图标 for ${currentCharacter.name}`);
                elements.characterIcon.src = characterIcons.fallback[currentCharacter.id];
            } else {
                // 已经是base64图标，显示emoji备用
                elements.iconPlaceholder.innerHTML = `
                    <div style="font-size: 4rem; color: white;">${currentCharacter.emoji}</div>
                `;
            }
        };
        
    } catch (error) {
        console.error('显示角色图标失败:', error);
        // 错误处理：显示emoji
        if (elements && elements.iconPlaceholder && currentCharacter) {
            elements.iconPlaceholder.innerHTML = `
                <div style="font-size: 4rem; color: white;">${currentCharacter.emoji}</div>
            `;
            if (elements.characterIcon) {
                elements.characterIcon.style.display = 'none';
            }
        }
    }
}

// 生成二维码（微信优化版本）
function generateQRCode(elements) {
    try {
        if (!elements || !currentUserName || !currentCharacter) return;
        
        const qrCodeDiv = document.getElementById('qrCode');
        if (!qrCodeDiv) return;
        
        qrCodeDiv.innerHTML = ''; // 清空之前的二维码
        
        // 微信优化的URL生成策略
        let baseUrl = window.location.href.split('?')[0];
        
        // 确保URL格式正确，移除可能的文件协议（本地测试用）
        if (baseUrl.startsWith('file:///')) {
            baseUrl = baseUrl.replace('file:///', 'http://localhost/');
        }
        
        // 确保URL以.html结尾（微信兼容性）
        if (!baseUrl.endsWith('.html') && !baseUrl.endsWith('/')) {
            baseUrl += 'index.html';
        }
        
        // 构建微信友好的参数
        const params = new URLSearchParams();
        params.set('name', currentUserName);
        params.set('character', currentCharacter.id);
        params.set('t', Date.now()); // 添加时间戳防止缓存
        
        const qrData = `${baseUrl}?${params.toString()}`;
        
        console.log('生成的二维码数据:', qrData);
        console.log('微信UA:', navigator.userAgent);
        
        // 创建新的二维码（微信优化配置）
        if (typeof QRCode !== 'undefined') {
            // 清除之前的二维码实例
            if (qrcode) {
                qrcode.clear();
            }
            
            qrcode = new QRCode(qrCodeDiv, {
                text: qrData,
                width: 150,  // 增大尺寸提高扫描成功率
                height: 150,
                colorDark: "#000000",
                colorLight: "#ffffff",
                correctLevel: QRCode.CorrectLevel.M  // 降低纠错级别，提高扫描成功率
            });
            
            // 添加点击复制功能（微信优化）
            setTimeout(() => {
                const qrCanvas = qrCodeDiv.querySelector('canvas');
                if (qrCanvas) {
                    qrCanvas.style.cursor = 'pointer';
                    qrCanvas.title = '点击复制链接';
                    qrCanvas.addEventListener('click', () => {
                        copyToClipboard(qrData);
                        showMessage('链接已复制到剪贴板！', 'success');
                    });
                }
            }, 100);
            
        } else {
            console.warn('QRCode库未加载，显示备用方案');
            qrCodeDiv.innerHTML = `
                <div style="background: white; padding: 15px; border-radius: 10px; text-align: center;">
                    <div style="color: #333; font-size: 14px; margin-bottom: 10px;">扫码访问身份卡</div>
                    <div style="color: #666; font-size: 12px; word-break: break-all; font-family: monospace;">${qrData}</div>
                    <button onclick="copyToClipboard('${qrData}')" style="margin-top: 10px; padding: 8px 16px; background: #ff6b35; color: white; border: none; border-radius: 5px; cursor: pointer;">复制链接</button>
                </div>
            `;
        }
        
        // 添加微信特定的提示
        if (isWeChatBrowser()) {
            addWeChatTips(qrData);
        }
        
    } catch (error) {
        console.error('生成二维码失败:', error);
        showMessage('二维码生成失败，请重试', 'error');
    }
}

// 问卷功能实现
function initializeQuiz(elements) {
    try {
        if (!elements || !elements.quizQuestions) return;
        currentQuestionIndex = 0;
        quizAnswers = [];
        showQuestion(0, elements);
        updateQuizProgress(elements);
    } catch (error) {
        console.error('初始化问卷失败:', error);
    }
}

function showQuestion(index, elements) {
    try {
        if (index < 0 || index >= quizQuestions.length || !elements || !elements.quizQuestions) return;
        
        const question = quizQuestions[index];
        let html = `
            <div class="quiz-question">
                <div class="question-text">${question.question}</div>
                <div class="quiz-options">
        `;
        
        question.options.forEach((option, optionIndex) => {
            html += `
                <div class="quiz-option" data-option-index="${optionIndex}" data-character-id="${option.characterId}">
                    ${option.text}
                </div>
            `;
        });
        
        html += `
                </div>
            </div>
        `;
        
        elements.quizQuestions.innerHTML = html;
        
        // 添加选项点击事件
        setTimeout(() => {
            const options = document.querySelectorAll('.quiz-option');
            options.forEach(option => {
                option.addEventListener('click', function() {
                    selectOption(this, elements);
                });
            });
        }, 100);
        
        updateQuizNavigation(elements);
        
    } catch (error) {
        console.error('显示问题失败:', error);
    }
}

function selectOption(optionElement, elements) {
    try {
        // 清除同一问题的其他选择
        const options = document.querySelectorAll('.quiz-option');
        options.forEach(option => option.classList.remove('selected'));
        
        // 选择当前选项
        optionElement.classList.add('selected');
        
        // 保存答案
        const optionIndex = parseInt(optionElement.dataset.optionIndex);
        const characterId = parseInt(optionElement.dataset.characterId);
        
        quizAnswers[currentQuestionIndex] = {
            optionIndex: optionIndex,
            characterId: characterId,
            personality: quizQuestions[currentQuestionIndex].options[optionIndex].personality
        };
        
    } catch (error) {
        console.error('选择选项失败:', error);
    }
}

function previousQuestion(elements) {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion(currentQuestionIndex, elements);
        updateQuizProgress(elements);
    }
}

function nextQuestion(elements) {
    if (!quizAnswers[currentQuestionIndex]) {
        showMessage('请选择一个答案！', 'warning');
        return;
    }
    
    if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex++;
        showQuestion(currentQuestionIndex, elements);
        updateQuizProgress(elements);
    }
}

function generateFromQuiz(elements) {
    if (quizAnswers.length < quizQuestions.length) {
        showMessage('请完成所有问题！', 'warning');
        return;
    }
    
    // 统计角色选择次数
    const characterCounts = {};
    
    quizAnswers.forEach(answer => {
        characterCounts[answer.characterId] = (characterCounts[answer.characterId] || 0) + 1;
    });
    
    // 找出选择最多的角色
    let maxCount = 0;
    let selectedCharacterId = 1;
    
    for (const [characterId, count] of Object.entries(characterCounts)) {
        if (count > maxCount) {
            maxCount = count;
            selectedCharacterId = parseInt(characterId);
        }
    }
    
    // 获取对应角色
    currentCharacter = halloweenCharacters.find(c => c.id === selectedCharacterId);
    
    if (!currentCharacter) {
        currentCharacter = halloweenCharacters[0];
    }
    
    // 生成用户名
    const coverInput = document.getElementById('userNameCover');
    const coverName = coverInput ? coverInput.value.trim() : '';
    currentUserName = coverName || currentUserName || '神秘的旅行者';
    
    // 播放音效
    playSpookySound();
    
    // 显示身份卡
    displayIdentityCard(elements);
    
    // 隐藏问卷，显示卡片
    if (elements.quizSection) elements.quizSection.style.display = 'none';
    if (elements.cardDisplay) {
        elements.cardDisplay.style.display = 'block';
        elements.cardDisplay.scrollIntoView({ behavior: 'smooth' });
    }
}

function updateQuizNavigation(elements) {
    if (!elements) return;
    
    if (elements.prevBtn) {
        elements.prevBtn.style.display = currentQuestionIndex === 0 ? 'none' : 'block';
    }
    
    if (elements.nextBtn && elements.getResultBtn) {
        if (currentQuestionIndex === quizQuestions.length - 1) {
            elements.nextBtn.style.display = 'none';
            elements.getResultBtn.style.display = 'block';
        } else {
            elements.nextBtn.style.display = 'block';
            elements.getResultBtn.style.display = 'none';
        }
    }
}

function updateQuizProgress(elements) {
    if (elements && elements.quizProgress) {
        elements.quizProgress.textContent = `${currentQuestionIndex + 1} / ${quizQuestions.length}`;
    }
    updateQuizNavigation(elements);
}

function switchMode(mode, elements) {
    currentMode = mode;
    
    if (!elements) return;
    
    if (mode === 'quiz') {
        if (elements.quizModeBtn) elements.quizModeBtn.classList.add('mode-active');
        if (elements.randomModeBtn) elements.randomModeBtn.classList.remove('mode-active');
        if (elements.quizSection) elements.quizSection.style.display = 'block';
        if (elements.randomInputArea) elements.randomInputArea.style.display = 'none';
        if (elements.cardDisplay) elements.cardDisplay.style.display = 'none';
        // 问答模式：将页面背景切换为问题背景并隐藏紫色装饰层
        document.body.style.background = "url('问题部分展示背景.png') center/cover no-repeat fixed";
        document.body.style.backgroundAttachment = 'fixed';
        const bgEffects = document.querySelector('.background-effects');
        if (bgEffects) bgEffects.style.display = 'none';
    } else {
        if (elements.quizModeBtn) elements.quizModeBtn.classList.remove('mode-active');
        if (elements.randomModeBtn) elements.randomModeBtn.classList.add('mode-active');
        if (elements.quizSection) elements.quizSection.style.display = 'none';
        if (elements.randomInputArea) elements.randomInputArea.style.display = 'block';
        if (elements.cardDisplay) elements.cardDisplay.style.display = 'none';
        // 非问答模式：恢复默认紫色背景与装饰层，由CSS控制
        document.body.style.background = '';
        document.body.style.backgroundAttachment = '';
        const bgEffects = document.querySelector('.background-effects');
        if (bgEffects) bgEffects.style.display = '';
    }
}

// 下载功能
function downloadCard(elements) {
    if (!currentCharacter || !currentUserName || !elements || !elements.identityCard) {
        showMessage('请先生成身份卡！', 'warning');
        return;
    }
    
    if (typeof html2canvas === 'undefined') {
        showMessage('截图功能暂不可用', 'error');
        return;
    }
    
    html2canvas(elements.identityCard, {
        backgroundColor: null,
        scale: 2,
        useCORS: true
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = `${currentUserName}的万圣节身份卡.png`;
        link.href = canvas.toDataURL();
        link.click();
        showMessage('身份卡下载成功！', 'success');
    }).catch(error => {
        console.error('下载失败:', error);
        showMessage('下载失败，请重试！', 'error');
    });
}

// 分享功能
function shareCard(elements) {
    if (!currentCharacter || !currentUserName) {
        showMessage('请先生成身份卡！', 'warning');
        return;
    }
    
    const shareText = `🎃 我的万圣节身份是：${currentCharacter.name}！快来生成你的专属身份卡吧！`;
    
    if (navigator.share) {
        navigator.share({
            title: '我的万圣节身份卡',
            text: shareText,
            url: window.location.href
        }).then(() => {
            showMessage('分享成功！', 'success');
        }).catch(() => {
            // 用户取消分享
        });
    } else {
        copyToClipboard(shareText + ' ' + window.location.href);
    }
}

function regenerateCard(elements) {
    if (currentMode === 'random') {
        if (!currentUserName) {
            showMessage('请先输入你的名字！', 'warning');
            return;
        }
        currentCharacter = getRandomCharacter();
        displayIdentityCard(elements);
    } else {
        // 问卷模式 - 重新开始问卷
        currentQuestionIndex = 0;
        quizAnswers = [];
        if (elements.quizSection) elements.quizSection.style.display = 'block';
        if (elements.cardDisplay) elements.cardDisplay.style.display = 'none';
        initializeQuiz(elements);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    playSpookySound();
}

// 音效播放
function playSpookySound() {
    try {
        const spookySound = document.getElementById('spookySound');
        if (spookySound) {
            spookySound.currentTime = 0;
            spookySound.volume = 0.3;
            spookySound.play().catch(e => {
                console.log('音效播放失败:', e);
            });
        }
    } catch (error) {
        console.log('音效播放失败:', error);
    }
}

// 消息显示
function showMessage(message, type = 'info') {
    try {
        const colors = {
            success: '#22c55e',
            warning: '#f59e0b',
            error: '#ef4444',
            info: '#3b82f6'
        };
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message message-${type}`;
        messageDiv.textContent = message;
        messageDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            color: white;
            font-weight: bold;
            z-index: 1000;
            background: ${colors[type] || colors.info};
            animation: slideIn 0.3s ease-out;
            max-width: 300px;
            word-wrap: break-word;
        `;
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.parentNode.removeChild(messageDiv);
                }
            }, 300);
        }, 3000);
        
    } catch (error) {
        console.error('显示消息失败:', error);
        // 降级处理：使用alert
        alert(message);
    }
}

// 微信浏览器检测
function isWeChatBrowser() {
    const ua = navigator.userAgent.toLowerCase();
    return ua.includes('micromessenger') || ua.includes('wechat');
}

// 微信特定提示
function addWeChatTips(qrData) {
    const qrCodeDiv = document.getElementById('qrCode');
    if (!qrCodeDiv) return;
    
    const weChatTips = document.createElement('div');
    weChatTips.className = 'wechat-tips';
    weChatTips.innerHTML = `
        <div style="background: rgba(255, 215, 0, 0.1); border: 1px solid #ffd700; color: #ffd700; padding: 10px; border-radius: 8px; margin-top: 10px; font-size: 14px;">
            <strong>📱 微信用户提示：</strong><br>
            1. 长按二维码识别<br>
            2. 如扫描失败，点击二维码复制链接<br>
            3. 建议使用手机自带浏览器打开
        </div>
    `;
    qrCodeDiv.appendChild(weChatTips);
}

// 微信优化的分享功能
function shareCard(elements) {
    if (!currentCharacter || !currentUserName) {
        showMessage('请先生成身份卡！', 'warning');
        return;
    }
    
    const currentUrl = window.location.href.split('?')[0];
    const params = new URLSearchParams();
    params.set('name', currentUserName);
    params.set('character', currentCharacter.id);
    
    const shareUrl = `${currentUrl}?${params.toString()}`;
    const shareText = `🎃 我的万圣节身份是：${currentCharacter.name}！快来生成你的专属身份卡吧！`;
    
    // 微信内浏览器特殊处理
    if (isWeChatBrowser()) {
        // 微信内使用复制链接方式分享
        const fullText = shareText + '\n' + shareUrl;
        copyToClipboard(fullText);
        showMessage('分享内容已复制，请在微信中粘贴分享', 'success');
        
        // 显示微信分享指导
        showWeChatShareGuide();
        return;
    }
    
    // 普通浏览器使用原生分享API
    if (navigator.share) {
        navigator.share({
            title: '我的万圣节身份卡',
            text: shareText,
            url: shareUrl
        }).then(() => {
            showMessage('分享成功！', 'success');
        }).catch(() => {
            // 用户取消分享，使用复制备用方案
            copyToClipboard(shareText + '\n' + shareUrl);
        });
    } else {
        // 备用方案：复制到剪贴板
        copyToClipboard(shareText + '\n' + shareUrl);
    }
}

// 显示微信分享指导
function showWeChatShareGuide() {
    const guideDiv = document.createElement('div');
    guideDiv.className = 'wechat-share-guide';
    guideDiv.innerHTML = `
        <div style="position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); background: rgba(0,0,0,0.9); color: white; padding: 20px; border-radius: 15px; text-align: center; z-index: 2000; max-width: 300px;">
            <h3>📱 微信分享指南</h3>
            <p>分享内容已复制到剪贴板！</p>
            <div style="background: #333; padding: 10px; border-radius: 8px; margin: 10px 0; font-size: 14px;">
                1. 点击右上角"..."<br>
                2. 选择"发送给朋友"<br>
                3. 粘贴分享内容
            </div>
            <button onclick="this.parentElement.remove()" style="background: #ff6b35; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer;">知道了</button>
        </div>
    `;
    document.body.appendChild(guideDiv);
    
    // 3秒后自动关闭
    setTimeout(() => {
        if (guideDiv.parentNode) {
            guideDiv.remove();
        }
    }, 5000);
}

// 复制到剪贴板（微信优化版）
function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => {
            showMessage('分享链接已复制到剪贴板！', 'success');
        }).catch(() => {
            fallbackCopyToClipboard(text);
        });
    } else {
        fallbackCopyToClipboard(text);
    }
}

function fallbackCopyToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
        showMessage('分享链接已复制到剪贴板！', 'success');
    } catch (err) {
        showMessage('复制失败，请手动复制！', 'error');
    }
    
    document.body.removeChild(textArea);
}

// URL参数检查
function checkUrlParams(elements) {
    try {
        const urlParams = new URLSearchParams(window.location.search);
        const name = urlParams.get('name');
        const characterId = urlParams.get('character');
        
        if (name && characterId) {
            const character = halloweenCharacters.find(c => c.id === parseInt(characterId));
            if (character && elements) {
                currentUserName = decodeURIComponent(name);
                currentCharacter = character;
                
                const userNameInput = document.getElementById('userName');
                if (userNameInput) userNameInput.value = currentUserName;
                
                // 显示身份卡
                displayIdentityCard(elements);
                if (elements.cardDisplay) {
                    elements.cardDisplay.style.display = 'block';
                    setTimeout(() => {
                        elements.cardDisplay.scrollIntoView({ behavior: 'smooth' });
                    }, 500);
                }
            }
        }
    } catch (error) {
        console.error('URL参数检查失败:', error);
    }
}

// 添加CSS动画
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// 显示角色互动
function displayCharacterInteractions() {
    try {
        const interactionsDiv = document.getElementById('characterInteractions');
        const interactionList = document.getElementById('interactionList');
        
        if (!interactionsDiv || !interactionList || !currentCharacter || !currentCharacter.interactions) {
            if (interactionsDiv) {
                interactionsDiv.style.display = 'none';
            }
            return;
        }
        
        // 获取其他角色进行互动
        const otherCharacters = halloweenCharacters.filter(char => char.id !== currentCharacter.id);
        const randomOther = otherCharacters[Math.floor(Math.random() * otherCharacters.length)];
        
        if (currentCharacter.interactions[randomOther.id]) {
            const interaction = currentCharacter.interactions[randomOther.id];
            
            interactionList.innerHTML = `
                <div class="interaction-item">
                    <div class="interaction-character">
                        <span class="interaction-emoji">${randomOther.emoji}</span>
                        <span class="interaction-name">${randomOther.name}</span>
                        <span class="interaction-role">(${randomOther.campusRole})</span>
                    </div>
                    <div class="interaction-text">${interaction}</div>
                </div>
            `;
            
            interactionsDiv.style.display = 'block';
        } else {
            interactionsDiv.style.display = 'none';
        }
        
    } catch (error) {
        console.error('显示角色互动失败:', error);
        const interactionsDiv = document.getElementById('characterInteractions');
        if (interactionsDiv) {
            interactionsDiv.style.display = 'none';
        }
    }
}