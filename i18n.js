// 多语言配置
const translations = {
    zh: {
        // 导航
        'nav.about': '关于我',
        'nav.timeline': '动态',
        'nav.gallery': '相册',
        'nav.works': '作品',
        'nav.guestbook': '留言板',

        // 头部
        'hero.title': '顺德编程猫 · 热爱编程与生活',

        // 关于我
        'about.title': '关于我',
        'about.intro': '大家好，我是 Jacky！我是一名热爱编程和生活的程序员，目前在顺德从事编程教育工作。我相信技术可以改变世界，也热爱分享知识和帮助他人成长。',
        'about.location': '中国·顺德',
        'about.work': '编程教育',
        'about.interests': '编程、阅读、摄影',
        'about.skills': '技能',

        // 时间线
        'timeline.title': '我的动态',
        'timeline.days.2': '2天前',
        'timeline.days.7': '7天前',
        'timeline.days.12': '12天前',
        'timeline.post1.content': '今天完成了一个有趣的编程项目，学生们用 Scratch 制作了自己的小游戏，看到他们兴奋的样子，我觉得一切都值得了！',
        'timeline.post2.content': '周末去了顺德的一个小镇采风，品尝了当地的双皮奶，真是太美味了！生活不止有代码，还有美食和远方。',
        'timeline.post3.content': '开始学习一门新技术——React Native，计划开发一个移动端应用。学习新东西总能给我带来成就感！',

        // 相册
        'gallery.title': '我的相册',
        'gallery.photo1': '顺德风景',
        'gallery.photo2': '工作日常',
        'gallery.photo3': '教学时光',
        'gallery.photo4': '咖啡与代码',
        'gallery.photo5': '阅读角落',
        'gallery.photo6': '游戏时光',

        // 作品
        'works.title': '我的作品',
        'works.project1.title': '智能聊天机器人',
        'works.project1.desc': '基于 Python 的智能对话系统，支持自然语言处理',
        'works.project2.title': 'Scratch 游戏合集',
        'works.project2.desc': '为学生设计的教学游戏项目，寓教于乐',
        'works.project3.title': '数据可视化平台',
        'works.project3.desc': '交互式数据展示平台，支持多种图表类型',

        // 留言板
        'guestbook.title': '留言板',
        'guestbook.form.name': '你的名字',
        'guestbook.form.message': '写下你想说的话...',
        'guestbook.form.submit': '发送留言',
        'guestbook.messages.msg1': 'Jacky 老师真的很棒！跟着他学到了很多编程知识。',
        'guestbook.messages.msg2': 'Great website! Love your projects and teaching style.',
        'guestbook.messages.msg3': '网站做得很有创意，期待更多作品分享！',
        'guestbook.success': '留言发送成功！',
        'guestbook.error': '请填写完整信息',

        // 页脚
        'footer.tagline': '热爱编程，热爱生活',
        'footer.rights': '保留所有权利。'
    },

    en: {
        // Navigation
        'nav.about': 'About',
        'nav.timeline': 'Timeline',
        'nav.gallery': 'Gallery',
        'nav.works': 'Works',
        'nav.guestbook': 'Guestbook',

        // Hero
        'hero.title': 'Shunde Coder · Passionate about Programming & Life',

        // About
        'about.title': 'About Me',
        'about.intro': "Hello, I'm Jacky! I'm a programmer who loves coding and life. Currently, I work in programming education in Shunde. I believe technology can change the world, and I'm passionate about sharing knowledge and helping others grow.",
        'about.location': 'Shunde, China',
        'about.work': 'Programming Education',
        'about.interests': 'Coding, Reading, Photography',
        'about.skills': 'Skills',

        // Timeline
        'timeline.title': 'My Timeline',
        'timeline.days.2': '2 days ago',
        'timeline.days.7': '7 days ago',
        'timeline.days.12': '12 days ago',
        'timeline.post1.content': "Completed an interesting programming project today. My students created their own mini-games using Scratch. Seeing their excitement makes everything worthwhile!",
        'timeline.post2.content': "Visited a small town in Shunde this weekend and tasted the local double-skin milk. It was absolutely delicious! Life is more than just code - there's also food and adventure.",
        'timeline.post3.content': "Started learning a new technology - React Native. Planning to develop a mobile application. Learning new things always gives me a sense of accomplishment!",

        // Gallery
        'gallery.title': 'My Gallery',
        'gallery.photo1': 'Shunde Scenery',
        'gallery.photo2': 'Daily Work',
        'gallery.photo3': 'Teaching Moments',
        'gallery.photo4': 'Coffee & Code',
        'gallery.photo5': 'Reading Corner',
        'gallery.photo6': 'Gaming Time',

        // Works
        'works.title': 'My Works',
        'works.project1.title': 'Smart Chatbot',
        'works.project1.desc': 'Intelligent conversation system based on Python with NLP support',
        'works.project2.title': 'Scratch Game Collection',
        'works.project2.desc': 'Educational game projects designed for students to make learning fun',
        'works.project3.title': 'Data Visualization Platform',
        'works.project3.desc': 'Interactive data presentation platform supporting various chart types',

        // Guestbook
        'guestbook.title': 'Guestbook',
        'guestbook.form.name': 'Your Name',
        'guestbook.form.message': 'Write something...',
        'guestbook.form.submit': 'Send Message',
        'guestbook.messages.msg1': 'Teacher Jacky is amazing! I learned so much about programming from him.',
        'guestbook.messages.msg2': 'Great website! Love your projects and teaching style.',
        'guestbook.messages.msg3': 'Very creative website design! Looking forward to more project sharing!',
        'guestbook.success': 'Message sent successfully!',
        'guestbook.error': 'Please fill in all fields',

        // Footer
        'footer.tagline': 'Love Coding, Love Life',
        'footer.rights': 'All Rights Reserved.'
    }
};

// 获取当前语言
function getCurrentLanguage() {
    return localStorage.getItem('language') || 'zh';
}

// 设置语言
function setLanguage(lang) {
    localStorage.setItem('language', lang);
    applyTranslations(lang);
    updateLanguageButtons(lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
}

// 应用翻译
function applyTranslations(lang) {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    // 更新表单 placeholder
    const nameInput = document.getElementById('guestName');
    const messageInput = document.getElementById('guestMessage');

    if (nameInput && translations[lang]['guestbook.form.name']) {
        nameInput.placeholder = ' ';
    }
    if (messageInput && translations[lang]['guestbook.form.message']) {
        messageInput.placeholder = ' ';
    }
}

// 更新语言按钮状态
function updateLanguageButtons(lang) {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
}

// 初始化语言
function initLanguage() {
    const lang = getCurrentLanguage();
    setLanguage(lang);

    // 绑定语言切换事件
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            setLanguage(btn.dataset.lang);
        });
    });
}

// 导出翻译函数
function t(key) {
    const lang = getCurrentLanguage();
    return translations[lang]?.[key] || key;
}
