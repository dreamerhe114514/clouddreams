// ===========================================
// Decorations Script
// 装饰效果脚本
// 包含云朵、星星、鼠标轨迹等效果
// ===========================================

// DOM Ready
// 当DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  // ===========================================
  // Create Loading Animation
  // 创建加载动画
  // ===========================================
  createLoadingAnimation();

  // ===========================================
  // Create Page Load Progress
  // 页面加载进度条
  // ===========================================
  createPageLoadProgress();
  
  // 仅在非移动设备上创建动画效果
  if (!/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
    // 延迟创建其他动画效果，避免影响页面加载性能
    setTimeout(function() {
      // 简化鼠标轨迹效果，减少性能消耗
      createSimplifiedMouseTrail();
    }, 1500);
  }
});



// ===========================================
// Loading Animation
// 加载动画
// ===========================================
function createLoadingAnimation() {
  // 检查当前主题模式
  const savedTheme = localStorage.getItem('theme');
  // 默认使用日间模式，只有当明确保存为深色时才使用夜间模式
  const isDarkMode = savedTheme === 'dark';
  
  // 创建加载容器
  const loadingContainer = document.createElement('div');
  loadingContainer.className = 'loading-container';
  loadingContainer.style.position = 'fixed';
  loadingContainer.style.top = '0';
  loadingContainer.style.left = '0';
  loadingContainer.style.width = '100vw';
  loadingContainer.style.height = '100vh';
  loadingContainer.style.display = 'flex';
  loadingContainer.style.alignItems = 'center';
  loadingContainer.style.justifyContent = 'center';
  loadingContainer.style.zIndex = '999999';
  loadingContainer.style.transition = 'opacity 1s ease-in-out';
  
  // 根据主题模式设置不同的背景和动画
  if (isDarkMode) {
    // 夜间模式：星空背景
    loadingContainer.style.background = 'linear-gradient(135deg, #1a1a2e, #16213e)';
  } else {
    // 日间模式：蓝天白云背景
    loadingContainer.style.background = 'linear-gradient(135deg, #87ceeb, #b0e0e6)';
  }
  
  // 创建加载动画元素
  const loadingAnimation = document.createElement('div');
  loadingAnimation.className = 'loading-animation';
  loadingAnimation.style.display = 'flex';
  loadingAnimation.style.flexDirection = 'column';
  loadingAnimation.style.alignItems = 'center';
  loadingAnimation.style.justifyContent = 'center';
  loadingAnimation.style.gap = '2rem';
  
  // 创建主题相关的加载动画
  let themeAnimation;
  if (isDarkMode) {
    // 夜间模式：月亮和星星
    themeAnimation = createNightLoadingAnimation();
  } else {
    // 日间模式：太阳和云朵
    themeAnimation = createDayLoadingAnimation();
  }
  
  // 创建加载文本
  const loadingText = document.createElement('div');
  loadingText.className = 'loading-text';
  loadingText.style.fontSize = '1.5rem';
  loadingText.style.fontWeight = '600';
  loadingText.style.color = isDarkMode ? '#ffffff' : '#333333';
  loadingText.style.textShadow = isDarkMode ? '0 2px 10px rgba(255, 255, 255, 0.2)' : '0 2px 10px rgba(0, 0, 0, 0.1)';
  loadingText.style.animation = 'pulse 2s ease-in-out infinite';
  loadingText.textContent = '云梦';
  
  // 创建加载进度条
  const progressBarContainer = document.createElement('div');
  progressBarContainer.style.width = '200px';
  progressBarContainer.style.height = '8px';
  progressBarContainer.style.background = isDarkMode ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.1)';
  progressBarContainer.style.borderRadius = '4px';
  progressBarContainer.style.overflow = 'hidden';
  
  const progressBar = document.createElement('div');
  progressBar.className = 'loading-progress';
  progressBar.style.width = '0%';
  progressBar.style.height = '100%';
  progressBar.style.background = isDarkMode ? 'linear-gradient(90deg, #90caf9, #64b5f6)' : 'linear-gradient(90deg, #ff9800, #ffb74d)';
  progressBar.style.borderRadius = '4px';
  progressBar.style.transition = 'width 0.3s ease';
  
  // 组装加载动画
  progressBarContainer.appendChild(progressBar);
  loadingAnimation.appendChild(themeAnimation);
  loadingAnimation.appendChild(loadingText);
  loadingAnimation.appendChild(progressBarContainer);
  loadingContainer.appendChild(loadingAnimation);
  
  // 添加到页面
  document.body.appendChild(loadingContainer);
  
  // 添加动画关键帧
  const style = document.createElement('style');
  style.textContent = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.7; }
    }
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
    }
    @keyframes twinkle {
      0%, 100% { opacity: 0.5; }
      50% { opacity: 1; }
    }
    @keyframes cloud-move {
      0% { transform: translateX(-10px); }
      50% { transform: translateX(10px); }
      100% { transform: translateX(-10px); }
    }
  `;
  document.head.appendChild(style);
  
  // 模拟加载进度
  let progress = 0;
  const progressInterval = setInterval(() => {
    progress += Math.random() * 10;
    if (progress >= 100) {
      progress = 100;
      clearInterval(progressInterval);
    }
    progressBar.style.width = `${progress}%`;
  }, 300);
  
  // 页面加载完成后隐藏加载动画
  window.addEventListener('load', function() {
    setTimeout(function() {
      loadingContainer.style.opacity = '0';
      setTimeout(function() {
        loadingContainer.remove();
      }, 1000);
    }, 500);
  });
}

// ===========================================
// Create Day Loading Animation
// 创建日间加载动画
// ===========================================
function createDayLoadingAnimation() {
  const container = document.createElement('div');
  container.style.position = 'relative';
  container.style.width = '140px';
  container.style.height = '140px';
  
  // 创建太阳
  const sun = document.createElement('div');
  sun.className = 'loading-sun-center';
  // 调整太阳大小和位置
  sun.style.width = '80px';
  sun.style.height = '80px';
  sun.style.position = 'absolute';
  sun.style.top = '50%';
  sun.style.left = '50%';
  sun.style.transform = 'translate(-50%, -50%)';
  sun.style.zIndex = '1';
  
  // 创建云朵
  const cloud1 = createCloud(10, 10, 1, 'rgba(255, 255, 255, 1)');
  cloud1.style.zIndex = '2';
  const cloud2 = createCloud(80, 30, 1.5, 'rgba(255, 255, 255, 1)');
  cloud2.style.zIndex = '2';
  const cloud3 = createCloud(20, 90, 0.8, 'rgba(255, 255, 255, 1)');
  cloud3.style.zIndex = '2';
  
  container.appendChild(sun);
  container.appendChild(cloud1);
  container.appendChild(cloud2);
  container.appendChild(cloud3);
  
  return container;
}

// ===========================================
// Create Night Loading Animation
// 创建夜间加载动画
// ===========================================
function createNightLoadingAnimation() {
  const container = document.createElement('div');
  container.style.position = 'relative';
  container.style.width = '120px';
  container.style.height = '120px';
  
  // 创建月亮
  const moon = document.createElement('div');
  moon.style.position = 'absolute';
  moon.style.top = '50%';
  moon.style.left = '50%';
  moon.style.transform = 'translate(-50%, -50%)';
  moon.style.width = '60px';
  moon.style.height = '60px';
  moon.style.borderRadius = '50%';
  moon.style.background = 'linear-gradient(135deg, #e0e0e0, #bdbdbd)';
  moon.style.boxShadow = '0 0 20px rgba(224, 224, 224, 0.6)';
  moon.style.animation = 'spin 15s linear infinite, float 4s ease-in-out infinite';
  
  // 创建星星
  for (let i = 0; i < 8; i++) {
    const star = createStar();
    star.style.position = 'absolute';
    star.style.top = `${Math.random() * 100}%`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 2}s`;
    container.appendChild(star);
  }
  
  container.appendChild(moon);
  
  return container;
}

// ===========================================
// Create Cloud
// 创建云朵
// ===========================================
function createCloud(top, left, scale, color) {
  const cloud = document.createElement('div');
  cloud.style.position = 'absolute';
  cloud.style.top = `${top}px`;
  cloud.style.left = `${left}px`;
  cloud.style.transform = `scale(${scale})`;
  cloud.style.width = '40px';
  cloud.style.height = '20px';
  cloud.style.background = color;
  cloud.style.borderRadius = '10px';
  cloud.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.1)';
  cloud.style.animation = `cloud-move ${3 + scale * 2}s ease-in-out infinite`;
  
  // 添加云朵的其他部分
  const cloudPart1 = document.createElement('div');
  cloudPart1.style.position = 'absolute';
  cloudPart1.style.top = '-10px';
  cloudPart1.style.left = '5px';
  cloudPart1.style.width = '20px';
  cloudPart1.style.height = '20px';
  cloudPart1.style.background = color;
  cloudPart1.style.borderRadius = '50%';
  
  const cloudPart2 = document.createElement('div');
  cloudPart2.style.position = 'absolute';
  cloudPart2.style.top = '-15px';
  cloudPart2.style.left = '15px';
  cloudPart2.style.width = '25px';
  cloudPart2.style.height = '25px';
  cloudPart2.style.background = color;
  cloudPart2.style.borderRadius = '50%';
  
  const cloudPart3 = document.createElement('div');
  cloudPart3.style.position = 'absolute';
  cloudPart3.style.top = '-10px';
  cloudPart3.style.left = '30px';
  cloudPart3.style.width = '15px';
  cloudPart3.style.height = '15px';
  cloudPart3.style.background = color;
  cloudPart3.style.borderRadius = '50%';
  
  cloud.appendChild(cloudPart1);
  cloud.appendChild(cloudPart2);
  cloud.appendChild(cloudPart3);
  
  return cloud;
}

// ===========================================
// Create Star
// 创建星星
// ===========================================
function createStar() {
  const star = document.createElement('div');
  star.style.width = `${Math.random() * 4 + 2}px`;
  star.style.height = `${Math.random() * 4 + 2}px`;
  star.style.background = 'white';
  star.style.borderRadius = '50%';
  star.style.boxShadow = '0 0 5px rgba(255, 255, 255, 0.8)';
  star.style.animation = `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite`;
  
  return star;
}

// ===========================================
// Create Dream Elements
// 创建梦想元素
// ===========================================
function createDreamElements() {
  // 创建梦想容器
  const dreamContainer = document.createElement('div');
  dreamContainer.className = 'dream-elements';
  document.body.appendChild(dreamContainer);
  
  // 创建漂浮的梦想文字（减少数量以提高性能）
  const dreamWords = ['梦想', '希望', '创意', '未来', '探索'];
  dreamWords.forEach((word, index) => {
    const dreamWord = document.createElement('div');
    dreamWord.className = 'dream-word';
    dreamWord.textContent = word;
    dreamWord.style.top = `${Math.random() * 80 + 10}%`;
    dreamWord.style.left = `${Math.random() * 80 + 10}%`;
    dreamWord.style.animationDelay = `${index * 2}s`;
    dreamWord.style.animationDuration = `${Math.random() * 20 + 20}s`; // 增加动画持续时间以减少动画频率
    dreamWord.style.fontSize = `${Math.random() * 8 + 14}px`; // 减小字体大小以提高性能
    dreamWord.style.color = `rgba(${Math.floor(Math.random() * 100) + 100}, ${Math.floor(Math.random() * 100) + 100}, ${Math.floor(Math.random() * 155) + 100}, 0.5)`; // 降低透明度以提高性能
    dreamContainer.appendChild(dreamWord);
  });
  
  // 创建漂浮的气球（减少数量以提高性能）
  for (let i = 0; i < 4; i++) {
    const balloon = document.createElement('div');
    balloon.className = 'dream-balloon';
    balloon.style.top = `${Math.random() * 100}%`;
    balloon.style.left = `${Math.random() * 100}%`;
    balloon.style.animationDelay = `${Math.random() * 8}s`;
    balloon.style.animationDuration = `${Math.random() * 30 + 30}s`; // 增加动画持续时间以减少动画频率
    balloon.style.width = `${Math.random() * 8 + 20}px`; // 减小气球大小以提高性能
    balloon.style.height = `${Math.random() * 12 + 25}px`; // 减小气球大小以提高性能
    
    // 随机颜色
    const colors = [
      'rgba(255, 182, 193, 0.6)',
      'rgba(173, 216, 230, 0.6)',
      'rgba(221, 160, 221, 0.6)'
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    balloon.style.background = `radial-gradient(circle, ${randomColor}, ${randomColor.replace('0.6', '0.4')})`;
    balloon.style.boxShadow = `0 0 10px ${randomColor}`; // 减小阴影大小以提高性能
    
    // 创建气球绳子
    const string = document.createElement('div');
    string.className = 'dream-balloon-string';
    string.style.position = 'absolute';
    string.style.bottom = '-20px'; // 减小绳子长度以提高性能
    string.style.left = '50%';
    string.style.transform = 'translateX(-50%)';
    string.style.width = '1px';
    string.style.height = '20px'; // 减小绳子长度以提高性能
    string.style.background = `linear-gradient(to bottom, ${randomColor.replace('0.6', '0.4')}, transparent)`;
    balloon.appendChild(string);
    
    dreamContainer.appendChild(balloon);
  }
  
  // 创建漂浮的星星（减少数量以提高性能）
  for (let i = 0; i < 8; i++) {
    const star = document.createElement('div');
    star.className = 'dream-star';
    star.style.top = `${Math.random() * 100}%`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 4}s`;
    star.style.animationDuration = `${Math.random() * 8 + 8}s`; // 增加动画持续时间以减少动画频率
    star.style.width = `${Math.random() * 2 + 2}px`; // 减小星星大小以提高性能
    star.style.height = `${Math.random() * 2 + 2}px`; // 减小星星大小以提高性能
    dreamContainer.appendChild(star);
  }
}

// ===========================================
// Clouds
// 云朵
// ===========================================
function createClouds() {
  // 创建云朵容器
  const cloudsContainer = document.createElement('div');
  cloudsContainer.className = 'clouds-container';
  document.body.appendChild(cloudsContainer);
  
  // 云朵配置
  const cloudConfigs = [
    { className: 'cloud cloud-1', top: '15%', left: '10%' },
    { className: 'cloud cloud-2', top: '40%', left: '30%' },
    { className: 'cloud cloud-3', top: '65%', left: '50%' },
    { className: 'cloud cloud-4', top: '25%', left: '70%' },
    { className: 'cloud cloud-5', top: '55%', left: '20%' }
  ];
  
  // 创建云朵
  cloudConfigs.forEach(config => {
    const cloud = document.createElement('div');
    cloud.className = config.className;
    cloud.style.top = config.top;
    cloud.style.left = config.left;
    
    // 添加到容器
    cloudsContainer.appendChild(cloud);
  });
  
  // 创建太阳
  const sun = document.createElement('div');
  sun.className = 'sun';
  cloudsContainer.appendChild(sun);
}

// ===========================================
// Stars
// 星星
// ===========================================
function createStars() {
  // 创建星星容器
  const starsContainer = document.createElement('div');
  starsContainer.className = 'stars-container';
  document.body.appendChild(starsContainer);
  
  // 生成随机位置的星星（进一步减少数量以提高性能）
  for (let i = 0; i < 10; i++) {
    const star = document.createElement('div');
    
    // 随机大小
    const sizeClass = ['star-small', 'star-medium'][Math.floor(Math.random() * 2)]; // 移除大型星星以提高性能
    
    // 随机动画延迟
    const animationClass = ['star-1', 'star-2', 'star-3'][Math.floor(Math.random() * 3)]; // 减少动画类型以提高性能
    
    // 随机位置
    const top = Math.random() * 100 + '%';
    const left = Math.random() * 100 + '%';
    
    // 设置星星样式
    star.className = `star ${sizeClass} ${animationClass}`;
    star.style.top = top;
    star.style.left = left;
    
    starsContainer.appendChild(star);
  }
  
  // 条件创建梦想元素，仅在高性能设备上创建
  const isHighPerformance = window.performance && window.performance.memory ? window.performance.memory.totalJSHeapSize > 150000000 : false;
  if (isHighPerformance) {
    createDreamElements();
  }
}

// ===========================================
// Simplified Mouse Trail
// 简化的鼠标轨迹
// ===========================================
function createSimplifiedMouseTrail() {
  // 检查是否启用了动画效果
  if (!document.body.classList.contains('enable-animations')) {
    return;
  }
  
  // 轨迹点数量（进一步减少以提高性能）
  const trailLength = 2;
  
  // 轨迹点数组
  const trailPoints = [];
  
  // 创建轨迹点
  for (let i = 0; i < trailLength; i++) {
    const point = document.createElement('div');
    point.className = 'trail-point';
    point.style.position = 'fixed';
    point.style.width = `${8 - i * 3}px`;
    point.style.height = `${8 - i * 3}px`;
    point.style.borderRadius = '50%';
    point.style.background = `rgba(74, 108, 247, ${0.6 - i * 0.2})`;
    point.style.pointerEvents = 'none';
    point.style.zIndex = '9999';
    point.style.opacity = 0;
    point.style.transition = 'opacity 0.3s ease, transform 0.1s ease';
    document.body.appendChild(point);
    trailPoints.push(point);
  }
  
  // 上次鼠标位置
  let lastMouseX = 0;
  let lastMouseY = 0;
  
  // 鼠标移动事件（使用节流函数）
  const handleMouseMove = function(e) {
    // 检查鼠标是否在轮播图、设置按钮或其他交互元素上，如果是则不创建轨迹
    const target = e.target;
    if (target.closest('.carousel') || target.closest('.settings-button') || target.closest('.settings-panel') || 
        target.closest('.post-content') || target.closest('.nav') || target.closest('.footer')) {
      return;
    }
    
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    
    // 计算鼠标移动距离，只有移动一定距离才更新轨迹
    const distance = Math.sqrt(Math.pow(mouseX - lastMouseX, 2) + Math.pow(mouseY - lastMouseY, 2));
    if (distance < 5) {
      return;
    }
    
    lastMouseX = mouseX;
    lastMouseY = mouseY;
    
    // 更新轨迹点位置
    trailPoints.forEach((point, index) => {
      // 简化轨迹点位置更新，直接设置位置
      point.style.left = mouseX - point.offsetWidth / 2 + 'px';
      point.style.top = mouseY - point.offsetHeight / 2 + 'px';
      point.style.opacity = 1;
      
      // 淡出轨迹点
      setTimeout(() => {
        point.style.opacity = 0;
      }, 200);
    });
  };
  
  // 检查throttle函数是否存在
  if (typeof throttle === 'function') {
    document.addEventListener('mousemove', throttle(handleMouseMove, 30));
  } else {
    // 如果没有throttle函数，使用setTimeout实现简单的节流
    let isProcessing = false;
    document.addEventListener('mousemove', function(e) {
      if (!isProcessing) {
        isProcessing = true;
        setTimeout(() => {
          handleMouseMove(e);
          isProcessing = false;
        }, 30);
      }
    });
  }
}

// ===========================================
// Mouse Trail (Deprecated)
// 鼠标轨迹（已弃用）
// ===========================================
function createMouseTrail() {
  // 调用简化版鼠标轨迹
  createSimplifiedMouseTrail();
}

// ===========================================
// Parallax Effect
// 视差效果
// ===========================================
// 已移除视差效果，避免元素移动

// ===========================================
// Page Load Progress
// 页面加载进度条
// ===========================================
function createPageLoadProgress() {
  // 创建进度条容器
  const progressBar = document.createElement('div');
  progressBar.className = 'page-progress';
  
  // 添加到页面
  document.body.appendChild(progressBar);
  
  // 监听页面加载事件
  window.addEventListener('load', function() {
    progressBar.style.width = '100%';
    setTimeout(function() {
      progressBar.style.opacity = '0';
      setTimeout(function() {
        progressBar.remove();
      }, 300);
    }, 300);
  });
  
  // 监听资源加载事件
  document.addEventListener('DOMContentLoaded', function() {
    let loaded = 0;
    const resources = document.querySelectorAll('img, script, link[rel="stylesheet"]');
    const total = resources.length;
    
    resources.forEach(function(resource) {
      resource.addEventListener('load', function() {
        loaded++;
        const progress = (loaded / total) * 100;
        progressBar.style.width = progress + '%';
      });
      
      resource.addEventListener('error', function() {
        loaded++;
        const progress = (loaded / total) * 100;
        progressBar.style.width = progress + '%';
      });
    });
  });
}

