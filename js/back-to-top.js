// 回到顶部按钮功能
class BackToTop {
  constructor() {
    this.button = this.createButton();
    this.init();
  }

  createButton() {
    const button = document.createElement('div');
    button.className = 'back-to-top';
    button.title = '回到顶部';
    document.body.appendChild(button);
    return button;
  }

  init() {
    this.bindEvents();
    this.checkScroll();
  }

  bindEvents() {
    // 滚动事件
    window.addEventListener('scroll', () => {
      this.checkScroll();
    });

    // 点击事件
    this.button.addEventListener('click', () => {
      this.scrollToTop();
    });
  }

  checkScroll() {
    if (window.pageYOffset > 300) {
      this.button.classList.add('visible');
    } else {
      this.button.classList.remove('visible');
    }
  }

  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
}

// 初始化回到顶部按钮
window.addEventListener('DOMContentLoaded', () => {
  new BackToTop();
});