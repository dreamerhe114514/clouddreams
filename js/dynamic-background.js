// ===========================================
// Dynamic Background Effect
// 动态背景效果
// 白天：白云飘动、太阳闪烁
// 夜间：星星飘动
// ===========================================

class DynamicBackground {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.elements = [];
    this.isDarkMode = false;
    this.animationId = null;
  }

  init() {
    // 创建canvas元素
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'dynamic-background';
    this.canvas.style.position = 'fixed';
    this.canvas.style.top = '0';
    this.canvas.style.left = '0';
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.canvas.style.zIndex = '-9999';
    this.canvas.style.pointerEvents = 'none';
    document.body.appendChild(this.canvas);

    this.ctx = this.canvas.getContext('2d');
    this.resizeCanvas();

    // 检测当前主题模式
    this.checkThemeMode();

    // 初始化元素
    this.initElements();

    // 开始动画
    this.animate();

    // 监听窗口大小变化
    window.addEventListener('resize', () => this.resizeCanvas());

    // 监听主题模式变化
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          this.checkThemeMode();
        }
      });
    });

    observer.observe(document.body, { attributes: true });
  }

  checkThemeMode() {
    const newIsDarkMode = document.body.classList.contains('dark-mode');
    if (newIsDarkMode !== this.isDarkMode) {
      this.isDarkMode = newIsDarkMode;
      this.initElements();
    }
  }

  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  initElements() {
    this.elements = [];

    if (this.isDarkMode) {
      // 夜间模式：月亮和星星
      this.createMoon();
      this.createStars();
    } else {
      // 白天模式：太阳和静态云朵
      this.createSun();
      this.createClouds();
    }
  }

  createMoon() {
    this.elements.push({
      type: 'moon',
      x: this.canvas.width * 0.8,
      y: this.canvas.height * 0.2,
      radius: 50,
      brightness: 1,
      brightnessSpeed: 0.005
    });
  }

  createSun() {
    this.elements.push({
      type: 'sun',
      x: this.canvas.width * 0.8,
      y: this.canvas.height * 0.2,
      radius: 60,
      brightness: 1,
      brightnessSpeed: 0.005
    });
  }

  createClouds() {
    // 创建多个飘动的云朵
    const cloudCount = 3;
    for (let i = 0; i < cloudCount; i++) {
      this.elements.push({
        type: 'cloud',
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height * 0.4 + 20,
        baseY: Math.random() * this.canvas.height * 0.4 + 20,
        speed: Math.random() * 0.5 + 0.2,
        verticalSpeed: Math.random() * 0.1 + 0.05,
        verticalDirection: 1
      });
    }
  }

  createStars() {
    const starCount = Math.floor((this.canvas.width * this.canvas.height) / 10000);
    
    for (let i = 0; i < starCount; i++) {
      this.elements.push({
        type: 'star',
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        radius: Math.random() * 2 + 0.5,
        brightness: Math.random() * 0.8 + 0.2,
        brightnessSpeed: Math.random() * 0.01 + 0.005,
        speed: Math.random() * 0.2 + 0.1
      });
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.elements.forEach((element) => {
      if (element.type === 'sun') {
        this.drawSun(element);
      } else if (element.type === 'cloud') {
        this.drawCloud(element);
      } else if (element.type === 'star') {
        this.drawStar(element);
      } else if (element.type === 'moon') {
        this.drawMoon(element);
      }
    });

    this.animationId = requestAnimationFrame(() => this.animate());
  }

  drawMoon(moon) {
    // 绘制月亮光芒
    this.ctx.save();
    this.ctx.globalAlpha = 0.4 * moon.brightness;
    this.ctx.beginPath();
    this.ctx.arc(moon.x, moon.y, moon.radius + 20, 0, Math.PI * 2);
    const gradient = this.ctx.createRadialGradient(
      moon.x, moon.y, 0,
      moon.x, moon.y, moon.radius + 20
    );
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.6)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    this.ctx.fillStyle = gradient;
    this.ctx.fill();
    this.ctx.restore();

    // 绘制月亮本体
    this.ctx.save();
    this.ctx.beginPath();
    this.ctx.arc(moon.x, moon.y, moon.radius, 0, Math.PI * 2);
    this.ctx.fillStyle = '#F0F0F0';
    this.ctx.fill();
    
    // 绘制月亮表面的阴影
    this.ctx.beginPath();
    this.ctx.arc(moon.x - 10, moon.y - 10, moon.radius * 0.8, 0, Math.PI * 2);
    this.ctx.fillStyle = '#E0E0E0';
    this.ctx.fill();
    this.ctx.restore();

    // 月亮闪烁效果
    moon.brightness += moon.brightnessSpeed;
    if (moon.brightness > 1.1 || moon.brightness < 0.9) {
      moon.brightnessSpeed *= -1;
    }
  }

  drawSun(sun) {
    // 绘制太阳光芒
    this.ctx.save();
    this.ctx.globalAlpha = 0.6 * sun.brightness;
    this.ctx.beginPath();
    this.ctx.arc(sun.x, sun.y, sun.radius + 20, 0, Math.PI * 2);
    const gradient = this.ctx.createRadialGradient(
      sun.x, sun.y, 0,
      sun.x, sun.y, sun.radius + 20
    );
    gradient.addColorStop(0, 'rgba(255, 255, 0, 0.8)');
    gradient.addColorStop(1, 'rgba(255, 255, 0, 0)');
    this.ctx.fillStyle = gradient;
    this.ctx.fill();
    this.ctx.restore();

    // 绘制太阳本体
    this.ctx.save();
    this.ctx.beginPath();
    this.ctx.arc(sun.x, sun.y, sun.radius, 0, Math.PI * 2);
    this.ctx.fillStyle = '#FFD700';
    this.ctx.fill();
    this.ctx.restore();

    // 太阳闪烁效果
    sun.brightness += sun.brightnessSpeed;
    if (sun.brightness > 1.2 || sun.brightness < 0.8) {
      sun.brightnessSpeed *= -1;
    }
  }

drawCloud(cloud) {
  this.ctx.save();
  
  // 基础参数
  const cloudColor = '#fff';
  const x = cloud.x;
  const y = cloud.y;

  // 柔和阴影（更立体）
  this.ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
  this.ctx.shadowBlur = 10;
  this.ctx.shadowOffsetX = 1;
  this.ctx.shadowOffsetY = 2;

  this.ctx.fillStyle = cloudColor;
  this.ctx.beginPath();

  // ✅ 终极自然云朵：圆润蓬松，比例完美
  this.ctx.arc(x - 40, y,      30, 0, Math.PI * 2);  // 左圆
  this.ctx.arc(x,      y - 8, 38, 0, Math.PI * 2);  // 中上圆
  this.ctx.arc(x + 40, y,      30, 0, Math.PI * 2);  // 右圆
  this.ctx.arc(x - 20, y + 15, 25, 0, Math.PI * 2);  // 左下
  this.ctx.arc(x + 20, y + 15, 25, 0, Math.PI * 2);  // 右下

  this.ctx.fill();
  this.ctx.restore();
  
  // 云朵飘动逻辑
  cloud.x += cloud.speed;
  
  // 上下飘动逻辑
  cloud.y += cloud.verticalSpeed * cloud.verticalDirection;
  if (Math.abs(cloud.y - cloud.baseY) > 10) {
    cloud.verticalDirection *= -1;
  }
  
  if (cloud.x > this.canvas.width + 100) {
    cloud.x = -100;
    cloud.baseY = Math.random() * this.canvas.height * 0.4 + 20;
    cloud.y = cloud.baseY;
  }
}
  drawStar(star) {
    this.ctx.save();
    this.ctx.globalAlpha = star.brightness;
    this.ctx.beginPath();
    this.ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    this.ctx.fillStyle = '#FFFFFF';
    this.ctx.fill();
    this.ctx.restore();

    // 星星闪烁效果
    star.brightness += star.brightnessSpeed;
    if (star.brightness > 1 || star.brightness < 0.2) {
      star.brightnessSpeed *= -1;
    }

    // 星星飘动
    star.x += star.speed;
    if (star.x > this.canvas.width) {
      star.x = 0;
      star.y = Math.random() * this.canvas.height;
    }
  }

  destroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    if (this.canvas && this.canvas.parentNode) {
      this.canvas.parentNode.removeChild(this.canvas);
    }
  }
}

// 初始化动态背景
function initDynamicBackground() {
  const dynamicBackground = new DynamicBackground();
  dynamicBackground.init();
  return dynamicBackground;
}

// 当DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  window.dynamicBackground = initDynamicBackground();
});

// 为了确保主题模式切换时能够正确更新
window.initDynamicBackground = initDynamicBackground;