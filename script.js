// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', () => {
    initLanguage();
    initNavbar();
    initScrollAnimations();
    initLikeButtons();
    initGuestbook();
    initSmoothScroll();
});

// ===== 导航栏功能 =====
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    // 滚动效果
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 移动端菜单切换
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // 点击链接后关闭菜单
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// ===== 平滑滚动 =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 72; // 导航栏高度
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== 滚动动画 =====
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // 为需要动画的元素添加类
    const animatedElements = document.querySelectorAll(
        '.about-card, .timeline-item, .gallery-card, .work-card, .message-card'
    );

    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// ===== 点赞功能 =====
function initLikeButtons() {
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const isLiked = this.classList.contains('liked');
            const icon = this.querySelector('i');
            const countSpan = this.querySelector('span');
            let count = parseInt(countSpan.textContent);

            if (isLiked) {
                this.classList.remove('liked');
                icon.classList.remove('fas');
                icon.classList.add('far');
                count--;
            } else {
                this.classList.add('liked');
                icon.classList.remove('far');
                icon.classList.add('fas');
                count++;
            }

            countSpan.textContent = count;
        });
    });
}

// ===== 留言板功能 =====
function initGuestbook() {
    const form = document.getElementById('messageForm');
    const messagesList = document.getElementById('messagesList');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('guestName');
        const messageInput = document.getElementById('guestMessage');

        const name = nameInput.value.trim();
        const message = messageInput.value.trim();

        if (!name || !message) {
            showNotification(t('guestbook.error'), 'error');
            return;
        }

        // 创建新留言
        const newMessage = createMessageElement(name, message);

        // 插入到列表最前面
        messagesList.insertBefore(newMessage, messagesList.firstChild);

        // 清空表单
        nameInput.value = '';
        messageInput.value = '';

        // 显示成功提示
        showNotification(t('guestbook.success'), 'success');

        // 滚动到新留言
        newMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
}

// 创建留言元素
function createMessageElement(name, message) {
    const card = document.createElement('div');
    card.className = 'message-card';

    const today = new Date();
    const dateStr = today.toISOString().split('T')[0];

    card.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-user"></i>
        </div>
        <div class="message-content">
            <div class="message-header">
                <span class="message-author">${escapeHtml(name)}</span>
                <span class="message-date">${dateStr}</span>
            </div>
            <p class="message-text">${escapeHtml(message)}</p>
        </div>
    `;

    return card;
}

// HTML 转义
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 显示通知
function showNotification(message, type = 'success') {
    // 移除已有通知
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
    `;

    // 添加样式
    notification.style.cssText = `
        position: fixed;
        bottom: 80px;
        left: 50%;
        transform: translateX(-50%) translateY(100px);
        background: ${type === 'success' ? '#00c9a7' : '#ff4757'};
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        gap: 12px;
        font-weight: 500;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        transition: transform 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    // 动画显示
    requestAnimationFrame(() => {
        notification.style.transform = 'translateX(-50%) translateY(0)';
    });

    // 3秒后移除
    setTimeout(() => {
        notification.style.transform = 'translateX(-50%) translateY(100px)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== 打字机效果（可选） =====
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

// ===== 图片懒加载（如果需要真实图片） =====
function initLazyLoad() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// ===== 主题色切换（可扩展） =====
function setThemeColor(color) {
    document.documentElement.style.setProperty('--primary-color', color);
}
