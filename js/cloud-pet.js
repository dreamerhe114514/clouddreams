// ===========================================
// Cloud Pet "小梦"
// 云朵小宠物功能
// 实现公告、问候和喂食物等休闲功能
// ===========================================

// DOM Ready
// 当DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  // 创建云朵小宠物
  createCloudPet();
});

// ===========================================
// Create Cloud Pet
// 创建云朵小宠物
// ===========================================
function createCloudPet() {
  // 创建宠物容器
  const petContainer = document.createElement('div');
  petContainer.className = 'cloud-pet-container';
  petContainer.id = 'cloud-pet';
  
  // 创建云朵主体
  const cloudBody = document.createElement('div');
  cloudBody.className = 'cloud-body';
  
  // 创建梦字
  const dreamText = document.createElement('div');
  dreamText.className = 'dream-text';
  dreamText.textContent = '梦';
  
  // 创建对话气泡
  const speechBubble = document.createElement('div');
  speechBubble.className = 'speech-bubble';
  speechBubble.id = 'pet-speech';
  
  // 创建互动按钮容器
  const buttonsContainer = document.createElement('div');
  buttonsContainer.className = 'pet-buttons';
  
  // 创建喂食物按钮
  const feedButton = document.createElement('button');
  feedButton.className = 'pet-button feed-button';
  feedButton.textContent = '喂食物';
  feedButton.addEventListener('click', feedPet);
  
  // 创建问候按钮
  const greetButton = document.createElement('button');
  greetButton.className = 'pet-button greet-button';
  greetButton.textContent = '问候';
  greetButton.addEventListener('click', greetPet);
  
  // 创建换装按钮
  const costumeButton = document.createElement('button');
  costumeButton.className = 'pet-button costume-button';
  costumeButton.textContent = '换装';
  costumeButton.addEventListener('click', changeCostume);
  
  // 组装按钮容器
  buttonsContainer.appendChild(feedButton);
  buttonsContainer.appendChild(greetButton);
  buttonsContainer.appendChild(costumeButton);
  
  // 组装云朵小宠物
  cloudBody.appendChild(dreamText);
  petContainer.appendChild(cloudBody);
  petContainer.appendChild(speechBubble);
  petContainer.appendChild(buttonsContainer);
  
  // 添加到页面
  document.body.appendChild(petContainer);
  
  // 初始化宠物状态
  initializePetState();
  
  // 显示欢迎消息
  setTimeout(() => {
    showMessage('你好！我是小梦，很高兴认识你！');
  }, 1000);
  
  // 显示公告消息
  setTimeout(() => {
    showAnnouncement();
  }, 3000);
  
  // 随机显示消息（增加间隔时间以提高性能）
  setInterval(showRandomMessage, 60000);
  
  // 节流函数
  function throttle(func, wait) {
    let timeout;
    return function() {
      const context = this;
      const args = arguments;
      if (!timeout) {
        timeout = setTimeout(function() {
          timeout = null;
          func.apply(context, args);
        }, wait);
      }
    };
  }
  
  // 监听窗口大小变化，调整宠物大小（使用节流函数以提高性能）
  window.addEventListener('resize', throttle(adjustPetSize, 200));
  
  // 初始调整宠物大小
  adjustPetSize();
}

// ===========================================
// Pet State
// 宠物状态
// ===========================================
let petState = {
  hunger: 50, // 饥饿度，0-100
  happiness: 70, // 幸福度，0-100
  level: 1, // 等级
  experience: 0, // 经验值
  fedCount: 0, // 喂食次数
  greetCount: 0, // 问候次数
  costumeIndex: 0, // 当前换装索引
  lastFed: null, // 最后喂食时间
  lastGreeted: null // 最后问候时间
};

// 换装选项
const costumes = [
  { name: '默认', class: 'costume-default' },
  { name: '彩虹云', class: 'costume-rainbow' },
  { name: '星星云', class: 'costume-stars' },
  { name: '雪花云', class: 'costume-snow' },
  { name: '樱花云', class: 'costume-sakura' }
];

// 初始化宠物状态
function initializePetState() {
  // 从localStorage加载宠物状态
  const savedState = localStorage.getItem('cloudPetState');
  if (savedState) {
    petState = JSON.parse(savedState);
  }
  
  // 保存宠物状态
  savePetState();
  
  // 应用当前换装
  applyCurrentCostume();
}

// ===========================================
// Apply Current Costume
// 应用当前换装
// ===========================================
function applyCurrentCostume() {
  // 获取当前换装
  const currentCostume = costumes[petState.costumeIndex];
  
  // 更新云朵主体的类
  const cloudBody = document.querySelector('.cloud-body');
  if (cloudBody) {
    // 先添加当前换装类，再移除其他类，避免出现白色原始云朵
    cloudBody.classList.add(currentCostume.class);
    
    // 移除所有其他换装类
    costumes.forEach(costume => {
      if (costume.class !== currentCostume.class) {
        cloudBody.classList.remove(costume.class);
      }
    });
  }
}

// 保存宠物状态
function savePetState() {
  localStorage.setItem('cloudPetState', JSON.stringify(petState));
}

// ===========================================
// Show Message
// 显示消息
// ===========================================
function showMessage(message) {
  const speechBubble = document.getElementById('pet-speech');
  if (speechBubble) {
    // 显示消息
    speechBubble.textContent = message;
    speechBubble.style.opacity = '1';
    speechBubble.style.transform = 'translateY(0)';
    
    // 3秒后隐藏消息
    setTimeout(() => {
      speechBubble.style.opacity = '0';
      speechBubble.style.transform = 'translateY(20px)';
    }, 3000);
  }
}

// ===========================================
// Show Random Message
// 显示随机消息
// ===========================================
function showRandomMessage() {
  const messages = [
    '你好呀！今天过得怎么样？',
    '要不要喂我点好吃的？',
    '记得每天都要开心哦！',
    '欢迎来到我的小天地！',
    '天气真好，适合出去走走！',
    '学习编程真的很有趣呢！',
    '要不要听我讲个笑话？',
    '今天也要加油哦！',
    '你是我见过最棒的主人！',
    '记得常回来看我哦！'
  ];
  
  const randomMessage = messages[Math.floor(Math.random() * messages.length)];
  showMessage(randomMessage);
}

// ===========================================
// Feed Pet
// 喂食物
// ===========================================
function feedPet() {
  // 增加喂食次数
  petState.fedCount++;
  
  // 减少饥饿度
  petState.hunger = Math.max(0, petState.hunger - 20);
  
  // 增加幸福度
  petState.happiness = Math.min(100, petState.happiness + 10);
  
  // 增加经验值
  petState.experience += 5;
  
  // 检查是否升级
  checkLevelUp();
  
  // 更新最后喂食时间
  petState.lastFed = new Date().toISOString();
  
  // 保存状态
  savePetState();
  
  // 显示喂食消息
  const feedMessages = [
    '谢谢你的食物！真好吃！',
    '嗯~ 这个味道真棒！',
    '我现在感觉好饱呀！',
    '太感谢你了，主人！',
    '这是我吃过最美味的食物！'
  ];
  
  const randomFeedMessage = feedMessages[Math.floor(Math.random() * feedMessages.length)];
  showMessage(randomFeedMessage);
  
  // 显示喂食动画
  showFeedAnimation();
}

// ===========================================
// Greet Pet
// 问候宠物
// ===========================================
function greetPet() {
  // 增加问候次数
  petState.greetCount++;
  
  // 增加幸福度
  petState.happiness = Math.min(100, petState.happiness + 5);
  
  // 增加经验值
  petState.experience += 2;
  
  // 检查是否升级
  checkLevelUp();
  
  // 更新最后问候时间
  petState.lastGreeted = new Date().toISOString();
  
  // 保存状态
  savePetState();
  
  // 显示问候消息
  const greetMessages = [
    '你好呀！见到你真开心！',
    '主人，你来了！',
    '今天过得怎么样？',
    '我一直在等你呢！',
    '很高兴见到你！'
  ];
  
  const randomGreetMessage = greetMessages[Math.floor(Math.random() * greetMessages.length)];
  showMessage(randomGreetMessage);
  
  // 显示问候动画
  showGreetAnimation();
}

// ===========================================
// Show Announcement
// 显示公告
// ===========================================
function showAnnouncement() {
  const announcement = '🎉 公告：欢迎来到我的博客！这里会定期更新技术文章和生活感悟，希望你能喜欢！';
  showMessage(announcement);
}

// ===========================================
// Change Costume
// 换装功能（重写）
// ===========================================
function changeCostume() {
  // 切换到下一个换装
  petState.costumeIndex = (petState.costumeIndex + 1) % costumes.length;
  
  // 获取当前换装
  const currentCostume = costumes[petState.costumeIndex];
  
  // 更新云朵主体的类
  const cloudBody = document.querySelector('.cloud-body');
  if (cloudBody) {
    // 添加换装动画效果
    cloudBody.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    
    // 先添加缩放动画
    cloudBody.style.transform = 'scale(0.8)';
    cloudBody.style.opacity = '0.7';
    
    // 短暂延迟后应用新的换装
    setTimeout(() => {
      // 先添加当前换装类，再移除其他类，避免出现白色原始云朵
      cloudBody.classList.add(currentCostume.class);
      
      // 移除所有其他换装类
      costumes.forEach(costume => {
        if (costume.class !== currentCostume.class) {
          cloudBody.classList.remove(costume.class);
        }
      });
      
      // 恢复缩放和透明度
      cloudBody.style.transform = 'scale(1)';
      cloudBody.style.opacity = '1';
      
      // 创建粒子效果
      createCostumeParticles(cloudBody, currentCostume);
      
      // 保存状态
      savePetState();
      
      // 显示换装消息
      showMessage(`我换了${currentCostume.name}造型！好看吗？`);
      
      // 显示换装动画
      showCostumeAnimation();
    }, 250);
  }
}

// ===========================================
// Create Costume Particles
// 创建换装粒子效果（优化）
// ===========================================
function createCostumeParticles(element, costume) {
  // 粒子颜色根据换装类型变化
  const particleColors = {
    'costume-default': ['#007bff', '#00a8ff', '#00d4ff'],
    'costume-rainbow': ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#ffeead'],
    'costume-stars': ['#ffd700', '#ffed4e', '#fff338'],
    'costume-snow': ['#e0f7fa', '#b2ebf2', '#80deea'],
    'costume-sakura': ['#ff8a80', '#ff5252', '#ff1744']
  };
  
  const colors = particleColors[costume.class] || particleColors['costume-default'];
  
  // 创建30个粒子，增加视觉效果
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.className = 'costume-particle';
    
    // 随机位置
    const rect = element.getBoundingClientRect();
    const petContainer = element.parentElement;
    const containerRect = petContainer.getBoundingClientRect();
    
    // 从云朵中心发散
    const centerX = rect.left - containerRect.left + rect.width / 2;
    const centerY = rect.top - containerRect.top + rect.height / 2;
    particle.style.left = centerX + 'px';
    particle.style.top = centerY + 'px';
    
    // 随机大小
    const size = Math.random() * 6 + 4;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    
    // 随机颜色
    particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    
    // 随机方向和距离
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 120 + 80;
    const translateX = Math.cos(angle) * distance;
    const translateY = Math.sin(angle) * distance;
    
    // 动画效果
    particle.style.transition = 'all 1s cubic-bezier(0.2, 0.8, 0.2, 1)';
    
    // 触发重排
    void particle.offsetWidth;
    
    // 应用动画
    particle.style.transform = `translate(${translateX}px, ${translateY}px) scale(0)`;
    particle.style.opacity = '0';
    
    // 添加到宠物容器
    petContainer.appendChild(particle);
    
    // 1.2秒后移除粒子
    setTimeout(() => {
      particle.remove();
    }, 1200);
  }
}

// ===========================================
// Show Costume Animation
// 显示换装动画（优化）
// ===========================================
function showCostumeAnimation() {
  const pet = document.getElementById('cloud-pet');
  if (pet) {
    // 添加换装动画类
    pet.classList.add('costume-animation');
    
    // 1.5秒后移除动画类
    setTimeout(() => {
      pet.classList.remove('costume-animation');
    }, 1500);
  }
}

// ===========================================
// Adjust Pet Size
// 调整宠物大小
// ===========================================
function adjustPetSize() {
  const petContainer = document.getElementById('cloud-pet');
  if (petContainer) {
    // 根据屏幕宽度调整宠物大小
    const screenWidth = window.innerWidth;
    const cloudBody = petContainer.querySelector('.cloud-body');
    const dreamText = petContainer.querySelector('.dream-text');
    
    if (cloudBody && dreamText) {
      if (screenWidth < 768) {
        // 手机端：缩小宠物
        cloudBody.style.width = '100px';
        cloudBody.style.height = '60px';
        dreamText.style.fontSize = '1.2rem';
      } else if (screenWidth < 1024) {
        // 平板端：中等大小
        cloudBody.style.width = '120px';
        cloudBody.style.height = '80px';
        dreamText.style.fontSize = '1.5rem';
      } else {
        // 桌面端：默认大小
        cloudBody.style.width = '150px';
        cloudBody.style.height = '100px';
        dreamText.style.fontSize = '2rem';
      }
    }
  }
}

// ===========================================
// Check Level Up
// 检查是否升级
// ===========================================
function checkLevelUp() {
  const requiredExp = petState.level * 50;
  if (petState.experience >= requiredExp) {
    // 升级
    petState.level++;
    petState.experience -= requiredExp;
    
    // 显示升级消息
    showMessage(`🎉 恭喜！我升级到${petState.level}级了！`);
    
    // 保存状态
    savePetState();
  }
}

// ===========================================
// Show Feed Animation
// 显示喂食动画
// ===========================================
function showFeedAnimation() {
  const pet = document.getElementById('cloud-pet');
  if (pet) {
    // 添加喂食动画类
    pet.classList.add('feed-animation');
    
    // 1秒后移除动画类
    setTimeout(() => {
      pet.classList.remove('feed-animation');
    }, 1000);
  }
}

// ===========================================
// Show Greet Animation
// 显示问候动画
// ===========================================
function showGreetAnimation() {
  const pet = document.getElementById('cloud-pet');
  if (pet) {
    // 添加问候动画类
    pet.classList.add('greet-animation');
    
    // 1秒后移除动画类
    setTimeout(() => {
      pet.classList.remove('greet-animation');
    }, 1000);
  }
}

// ===========================================
// Add Custom CSS for Cloud Pet
// 为云朵小宠物添加自定义CSS
// ===========================================
(function() {
  // 检查是否已经添加了样式
  if (document.getElementById('cloud-pet-style')) {
    return;
  }
  
  // 创建样式元素
  const style = document.createElement('style');
  style.id = 'cloud-pet-style';
  style.textContent = `
    /* Cloud Pet Container */
    .cloud-pet-container {
      position: fixed;
      bottom: 130px;
      right: 10px;
      z-index: 9999;
      cursor: pointer;
      transition: all 0.3s ease;
      max-width: 200px;
      box-sizing: border-box;
    }
    
    /* Cloud Body */
    .cloud-body {
      position: relative;
      width: 120px;
      height: 80px;
      background-color: rgba(255, 255, 255, 0.9);
      border-radius: 40px;
      box-shadow: 
        -20px 12px 0 rgba(255, 255, 255, 0.9),
        20px 12px 0 rgba(255, 255, 255, 0.9),
        0 0 15px rgba(0, 0, 0, 0.1);
      display: flex;
      justify-content: center;
      align-items: center;
      transition: all 0.3s ease;
      border: 1px solid #e9ecef;
    }
    
    /* Dream Text */
    .dream-text {
      font-size: 2rem;
      font-weight: 700;
      color: #333;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
    }
    
    /* Speech Bubble */
    .speech-bubble {
      position: absolute;
      bottom: 100px;
      left: 50%;
      transform: translateX(-50%) translateY(20px);
      background-color: rgba(255, 255, 255, 0.95);
      padding: 12px 16px;
      border-radius: 16px;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
      max-width: 180px;
      text-align: center;
      opacity: 0;
      transition: all 0.3s ease;
      border: 1px solid #e9ecef;
      z-index: 10000;
    }
    
    /* Speech Bubble Arrow */
    .speech-bubble::after {
      content: '';
      position: absolute;
      bottom: -8px;
      left: 50%;
      transform: translateX(-50%);
      width: 0;
      height: 0;
      border-left: 8px solid transparent;
      border-right: 8px solid transparent;
      border-top: 8px solid rgba(255, 255, 255, 0.95);
    }
    
    /* Pet Buttons */
    .pet-buttons {
      position: absolute;
      bottom: -50px;
      left: 50%;
      transform: translateX(-50%) !important;
      display: flex;
      gap: 6px;
      opacity: 1;
      visibility: visible;
      transition: all 0.3s ease;
      z-index: 10000;
      max-width: 200px;
      width: 100%;
      justify-content: center;
      box-sizing: border-box;
    }
    
    /* Show buttons on hover */
    .cloud-pet-container:hover .pet-buttons {
      opacity: 1;
      visibility: visible;
      transform: translateX(-50%) !important;
    }
    
    /* Pet Button */
    .pet-button {
      padding: 6px 10px;
      border: none;
      border-radius: 16px;
      background-color: #007bff;
      color: white;
      font-size: 12px;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 2px 6px rgba(0, 123, 255, 0.3);
      z-index: 10000;
      position: relative;
      flex: 1;
      max-width: 60px;
      text-align: center;
      box-sizing: border-box;
    }
    
    /* Pet Button Hover */
    .pet-button:hover {
      background-color: #0056b3;
      transform: translateY(0) !important;
      box-shadow: 0 3px 10px rgba(0, 86, 179, 0.4);
    }
    
    /* Feed Button */
    .feed-button {
      background-color: #28a745;
    }
    
    .feed-button:hover {
      background-color: #218838;
      transform: translateY(0) !important;
    }
    
    /* Greet Button */
    .greet-button {
      background-color: #ffc107;
    }
    
    .greet-button:hover {
      background-color: #e0a800;
      transform: translateY(0) !important;
    }
    
    /* Costume Button */
    .costume-button {
      background-color: #17a2b8;
    }
    
    .costume-button:hover {
      background-color: #138496;
      transform: translateY(0) !important;
    }
    
    /* Feed Animation */
    .cloud-pet-container.feed-animation .cloud-body {
      transform: scale(1);
      box-shadow: 
        -30px 20px 0 rgba(255, 255, 255, 0.9),
        30px 20px 0 rgba(255, 255, 255, 0.9),
        0 0 30px rgba(0, 0, 0, 0.15);
    }
    
    /* Greet Animation */
    .cloud-pet-container.greet-animation .cloud-body {
      animation: none;
    }
    
    /* Costume Animation */
    .cloud-pet-container.costume-animation .cloud-body {
      animation: none;
    }
    
    /* Particle Effect for Costume Change */
    .costume-particle {
      position: absolute;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      pointer-events: none;
      animation: none;
      opacity: 0;
    }
    
    /* Costume Styles */
    /* 彩虹云 */
    .cloud-body.costume-rainbow {
      background: linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4, #ffeead);
      background-size: 400% 400%;
      box-shadow: 
        -20px 12px 0 rgba(255, 255, 255, 0.3),
        20px 12px 0 rgba(255, 255, 255, 0.3),
        0 0 25px rgba(255, 215, 0, 0.5);
    }
    
    .cloud-body.costume-rainbow::before {
      content: '';
      position: absolute;
      top: -15px;
      left: -15px;
      right: -15px;
      bottom: -15px;
      background: linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4, #ffeead);
      background-size: 400% 400%;
      border-radius: 60px;
      z-index: -1;
      opacity: 0.7;
    }
    
    /* 星星云 */
    .cloud-body.costume-stars {
      background-color: rgba(10, 10, 60, 0.95);
      position: relative;
      box-shadow: 
        -20px 12px 0 rgba(40, 40, 120, 0.9),
        20px 12px 0 rgba(40, 40, 120, 0.9),
        0 0 30px rgba(255, 215, 0, 0.6);
    }
    
    .cloud-body.costume-stars::after {
      content: '⭐✨⭐';
      position: absolute;
      font-size: 1.8rem;
    }
    
    /* 雪花云 */
    .cloud-body.costume-snow {
      background-color: rgba(240, 248, 255, 0.95);
      position: relative;
      box-shadow: 
        -20px 12px 0 rgba(220, 240, 255, 0.9),
        20px 12px 0 rgba(220, 240, 255, 0.9),
        0 0 25px rgba(173, 216, 230, 0.6);
    }
    
    .cloud-body.costume-snow::after {
      content: '❄️❄️❄️';
      position: absolute;
      font-size: 1.8rem;
    }
    
    /* 樱花云 */
    .cloud-body.costume-sakura {
      background-color: rgba(255, 182, 193, 0.95);
      position: relative;
      box-shadow: 
        -20px 12px 0 rgba(255, 190, 200, 0.9),
        20px 12px 0 rgba(255, 190, 200, 0.9),
        0 0 25px rgba(255, 105, 180, 0.5);
    }
    
    .cloud-body.costume-sakura::after {
      content: '🌸🌸🌸';
      position: absolute;
      font-size: 1.8rem;
    }
    
    /* Night Mode Styles */
    body.dark-mode .cloud-body {
      background-color: rgba(40, 40, 60, 0.8);
      box-shadow: 
        -30px 20px 0 rgba(40, 40, 60, 0.8),
        30px 20px 0 rgba(40, 40, 60, 0.8),
        0 0 20px rgba(0, 0, 0, 0.2);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    body.dark-mode .dream-text {
      color: #e0e0e0;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    }
    
    body.dark-mode .speech-bubble {
      background-color: rgba(40, 40, 60, 0.95);
      color: #e0e0e0;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    body.dark-mode .speech-bubble::after {
      border-top-color: rgba(40, 40, 60, 0.95);
    }
    
    /* Responsive Adjustments */
    @media (max-width: 768px) {
      .cloud-pet-container {
        bottom: 40px;
        right: 20px;
      }
      
      .cloud-body {
        width: 100px;
        height: 60px;
      }
      
      .dream-text {
        font-size: 1.2rem;
      }
      
      .speech-bubble {
        max-width: 150px;
        font-size: 0.9rem;
        padding: 10px 15px;
        bottom: 80px;
      }
      
      .pet-buttons {
        bottom: -50px;
        gap: 8px;
      }
      
      .pet-button {
        padding: 6px 10px;
        font-size: 12px;
      }
    }
    
    /* Tablet Adjustments */
    @media (min-width: 769px) and (max-width: 1024px) {
      .cloud-pet-container {
        bottom: 40px;
        right: 25px;
      }
      
      .cloud-body {
        width: 120px;
        height: 80px;
      }
      
      .dream-text {
        font-size: 1.5rem;
      }
      
      .speech-bubble {
        max-width: 180px;
        font-size: 1rem;
        padding: 12px 18px;
        bottom: 100px;
      }
      
      .pet-buttons {
        bottom: -60px;
      }
      
      .pet-button {
        padding: 7px 11px;
        font-size: 13px;
      }
    }
  `;
  
  // 将样式元素添加到文档头部
  document.head.appendChild(style);
})();
