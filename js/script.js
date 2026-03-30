// ===========================================
// Clouddream Theme Script
// 主题脚本文件
// 包含基础交互功能
// ===========================================

// DOM Ready
// 当DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  // ===========================================
  // Settings Panel
  // 设置面板
  // ===========================================
  function initSettingsPanel() {
    // 创建设置按钮
    const settingsButton = document.createElement('button');
    settingsButton.className = 'settings-button';
    settingsButton.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"></path><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>';
    settingsButton.title = '设置';
    
    // 创建设置面板
    const settingsPanel = document.createElement('div');
    settingsPanel.className = 'settings-panel';
    
    // 创建设置面板内容
    settingsPanel.innerHTML = `
      <div class="settings-header">
        <h3>主题设置</h3>
        <button class="settings-close">&times;</button>
      </div>
      <div class="settings-content">
        <!-- 主题模式 -->
        <div class="settings-section">
          <h4>主题模式</h4>
          <div class="theme-mode-options">
            <button class="theme-option light">🌞 日间模式</button>
            <button class="theme-option dark">🌙 夜间模式</button>
          </div>
        </div>
        <!-- 字体大小 -->
        <div class="settings-section">
          <h4>字体大小</h4>
          <div class="font-size-options">
            <button class="font-option small">小</button>
            <button class="font-option medium">中</button>
            <button class="font-option large">大</button>
            <button class="font-option xlarge">超大</button>
          </div>
        </div>
        <!-- 字体设置 -->
        <div class="settings-section">
          <h4>字体设置</h4>
          <div class="font-family-options">
            <select class="font-family-select">
              <option value="system-ui">系统默认</option>
              <option value="'Noto Sans SC', sans-serif">Noto Sans SC</option>
              <option value="'Microsoft YaHei', sans-serif">微软雅黑</option>
              <option value="'SimSun', serif">宋体</option>
              <option value="'SimHei', sans-serif">黑体</option>
            </select>
          </div>
        </div>
      </div>
    `;
    
    // 创建遮罩
    const overlay = document.createElement('div');
    overlay.className = 'settings-overlay';
    
    // 添加到页面
    document.body.appendChild(settingsButton);
    document.body.appendChild(overlay);
    document.body.appendChild(settingsPanel);
    
    // 切换设置面板显示
    function toggleSettings() {
      settingsPanel.classList.toggle('show');
      overlay.classList.toggle('show');
      document.body.style.overflow = settingsPanel.classList.contains('show') ? 'hidden' : '';
    }
    
    // 关闭设置面板
    function closeSettings() {
      settingsPanel.classList.remove('show');
      overlay.classList.remove('show');
      document.body.style.overflow = '';
    }
    
    // 事件监听
    settingsButton.addEventListener('click', toggleSettings);
    overlay.addEventListener('click', closeSettings);
    
    const closeButton = settingsPanel.querySelector('.settings-close');
    if (closeButton) {
      closeButton.addEventListener('click', closeSettings);
    }
    
    // 主题模式切换
    const themeOptions = settingsPanel.querySelectorAll('.theme-option');
    themeOptions.forEach(option => {
      option.addEventListener('click', function() {
        themeOptions.forEach(opt => opt.classList.remove('active'));
        this.classList.add('active');
        
        if (this.classList.contains('light')) {
          // 从夜间模式切换到日间模式，显示月亮到太阳的动画
          showThemeTransitionAnimation('moon-to-sun');
          setTimeout(() => {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
          }, 2000);
        } else if (this.classList.contains('dark')) {
          // 从日间模式切换到夜间模式，显示太阳到月亮的动画
          showThemeTransitionAnimation('sun-to-moon');
          setTimeout(() => {
            document.body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
          }, 2000);
        }
      });
    });
    
    // 字体大小切换
    const fontOptions = settingsPanel.querySelectorAll('.font-option');
    fontOptions.forEach(option => {
      option.addEventListener('click', function() {
        fontOptions.forEach(opt => opt.classList.remove('active'));
        this.classList.add('active');
        
        // 移除现有字体类
        document.body.classList.remove('font-small', 'font-medium', 'font-large', 'font-xlarge');
        
        // 添加新字体类
        if (this.classList.contains('small')) {
          document.body.classList.add('font-small');
          localStorage.setItem('fontSize', 'small');
        } else if (this.classList.contains('medium')) {
          document.body.classList.add('font-medium');
          localStorage.setItem('fontSize', 'medium');
        } else if (this.classList.contains('large')) {
          document.body.classList.add('font-large');
          localStorage.setItem('fontSize', 'large');
        } else if (this.classList.contains('xlarge')) {
          document.body.classList.add('font-xlarge');
          localStorage.setItem('fontSize', 'xlarge');
        }
      });
    });
    
    // 字体设置切换
    const fontFamilySelect = settingsPanel.querySelector('.font-family-select');
    if (fontFamilySelect) {
      fontFamilySelect.addEventListener('change', function() {
        const fontFamily = this.value;
        document.body.style.fontFamily = fontFamily;
        localStorage.setItem('fontFamily', fontFamily);
      });
    }
    
    // 背景设置切换
    const backgroundOptions = settingsPanel.querySelectorAll('.background-option');
    backgroundOptions.forEach(option => {
      option.addEventListener('click', function() {
        backgroundOptions.forEach(opt => opt.classList.remove('active'));
        this.classList.add('active');
        
        // 移除现有背景类
        document.body.classList.remove('bg-default', 'bg-gradient', 'bg-pattern');
        
        // 始终使用固定的渐变背景，忽略用户选择
        localStorage.setItem('background', 'default');
      });
    });
    
    // 背景模糊效果切换
    const backgroundBlurToggle = settingsPanel.querySelector('.background-blur-toggle');
    if (backgroundBlurToggle) {
      backgroundBlurToggle.addEventListener('change', function() {
        if (this.checked) {
          document.body.classList.add('bg-blur');
          localStorage.setItem('backgroundBlur', 'true');
        } else {
          document.body.classList.remove('bg-blur');
          localStorage.setItem('backgroundBlur', 'false');
        }
      });
    }
    
    // 加载保存的设置
    function loadSettings() {
      // 主题模式
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) {
        themeOptions.forEach(option => {
          if (option.classList.contains(savedTheme)) {
            option.classList.add('active');
            if (savedTheme === 'dark') {
              document.body.classList.add('dark-mode');
            } else {
              document.body.classList.remove('dark-mode');
            }
          }
        });
      }
      
      // 字体大小
      const savedFontSize = localStorage.getItem('fontSize');
      if (savedFontSize) {
        fontOptions.forEach(option => {
          if (option.classList.contains(savedFontSize)) {
            option.classList.add('active');
            document.body.classList.add(`font-${savedFontSize}`);
          }
        });
      }
      
      // 字体设置
      const savedFontFamily = localStorage.getItem('fontFamily');
      if (savedFontFamily && fontFamilySelect) {
        fontFamilySelect.value = savedFontFamily;
        document.body.style.fontFamily = savedFontFamily;
      }
    }
    
    // 加载设置
    loadSettings();
  }

  // 初始化设置面板
  initSettingsPanel();
  
  // 初始化导航栏日夜切换按钮
  function initThemeToggleButton() {
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', function() {
        if (document.body.classList.contains('dark-mode')) {
          // 从夜间模式切换到日间模式，显示月亮到太阳的动画
          showThemeTransitionAnimation('moon-to-sun');
          setTimeout(() => {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
          }, 2000);
        } else {
          // 从日间模式切换到夜间模式，显示太阳到月亮的动画
          showThemeTransitionAnimation('sun-to-moon');
          setTimeout(() => {
            document.body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
          }, 2000);
        }
      });
    }
  }
  
  // 调用初始化函数
  initThemeToggleButton();
  
  // 初始化搜索功能
  function initSearch() {
    const searchToggle = document.querySelector('.search-toggle');
    const searchContainer = document.querySelector('.search-container');
    const searchClose = document.querySelector('.search-close');
    const searchInput = document.querySelector('.search-input');
    const searchButton = document.querySelector('.search-button');
    
    // 创建搜索结果容器
    let searchResultsContainer = document.createElement('div');
    searchResultsContainer.className = 'search-results';
    searchResultsContainer.style.display = 'none';
    searchResultsContainer.style.position = 'absolute';
    searchResultsContainer.style.top = '100%';
    searchResultsContainer.style.left = '0';
    searchResultsContainer.style.width = '100%';
    searchResultsContainer.style.backgroundColor = 'var(--card-background)';
    searchResultsContainer.style.borderRadius = '8px';
    searchResultsContainer.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.15)';
    searchResultsContainer.style.zIndex = '10000';
    searchResultsContainer.style.maxHeight = '400px';
    searchResultsContainer.style.overflowY = 'auto';
    searchResultsContainer.style.padding = '10px';
    
    if (searchContainer) {
      searchContainer.appendChild(searchResultsContainer);
    }
    
    // 搜索数据
    let searchData = [];
    
    // 加载搜索数据
    function loadSearchData() {
      fetch('/search.xml')
        .then(response => response.text())
        .then(data => {
          // 解析XML数据
          const parser = new DOMParser();
          const xmlDoc = parser.parseFromString(data, 'text/xml');
          const items = xmlDoc.getElementsByTagName('entry');
          
          searchData = Array.from(items).map(item => {
            return {
              title: item.getElementsByTagName('title')[0]?.textContent || '',
              link: item.getElementsByTagName('link')[0]?.getAttribute('href') || '',
              content: item.getElementsByTagName('content')[0]?.textContent || ''
            };
          });
        })
        .catch(error => {
          console.error('加载搜索数据失败:', error);
        });
    }
    
    // 执行搜索
    function performSearch(searchTerm) {
      if (!searchTerm) {
        searchResultsContainer.style.display = 'none';
        return;
      }
      
      const results = searchData.filter(item => {
        return (
          item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.content.toLowerCase().includes(searchTerm.toLowerCase())
        );
      });
      
      // 显示搜索结果
      if (results.length > 0) {
        searchResultsContainer.innerHTML = results.map(item => {
          return `
            <div class="search-result-item">
              <a href="${item.link}" class="search-result-title">${item.title}</a>
              <p class="search-result-content">${item.content.substring(0, 100)}...</p>
            </div>
          `;
        }).join('');
        searchResultsContainer.style.display = 'block';
      } else {
        searchResultsContainer.innerHTML = '<div class="search-result-empty">没有找到相关内容</div>';
        searchResultsContainer.style.display = 'block';
      }
    }
    
    if (searchToggle && searchContainer) {
      // 切换搜索框显示
      searchToggle.addEventListener('click', function() {
        searchContainer.style.display = searchContainer.style.display === 'block' ? 'none' : 'block';
        if (searchContainer.style.display === 'block' && searchInput) {
          searchInput.focus();
          // 加载搜索数据
          loadSearchData();
        }
      });
      
      // 关闭搜索框
      if (searchClose) {
        searchClose.addEventListener('click', function() {
          searchContainer.style.display = 'none';
          searchResultsContainer.style.display = 'none';
        });
      }
      
      // 执行搜索
      if (searchButton) {
        searchButton.addEventListener('click', function() {
          const searchTerm = searchInput.value.trim();
          if (searchTerm) {
            performSearch(searchTerm);
          }
        });
      }
      
      // 输入时实时搜索
      if (searchInput) {
        searchInput.addEventListener('input', function() {
          const searchTerm = searchInput.value.trim();
          performSearch(searchTerm);
        });
        
        // 回车键搜索
        searchInput.addEventListener('keypress', function(e) {
          if (e.key === 'Enter') {
            const searchTerm = searchInput.value.trim();
            if (searchTerm) {
              performSearch(searchTerm);
            }
          }
        });
      }
    }
  }
  
  // 调用搜索初始化函数
  initSearch();
  
  // 初始化代码块增强功能
  function initCodeBlocks() {
    const codeBlocks = document.querySelectorAll('.post-content pre');
    
    codeBlocks.forEach((codeBlock, index) => {
      // 创建代码块工具栏
      const toolbar = document.createElement('div');
      toolbar.className = 'code-toolbar';
      
      // 创建复制按钮
      const copyBtn = document.createElement('button');
      copyBtn.className = 'code-btn copy-btn';
      copyBtn.textContent = '复制';
      copyBtn.title = '复制代码';
      
      // 创建展开/收起按钮
      const toggleBtn = document.createElement('button');
      toggleBtn.className = 'code-btn toggle-btn';
      toggleBtn.textContent = '收起';
      toggleBtn.title = '收起代码';
      
      // 将按钮添加到工具栏
      toolbar.appendChild(copyBtn);
      toolbar.appendChild(toggleBtn);
      
      // 将工具栏添加到代码块
      codeBlock.appendChild(toolbar);
      
      // 为代码块内容添加容器
      const codeContent = codeBlock.querySelector('code');
      if (codeContent) {
        const contentWrapper = document.createElement('div');
        contentWrapper.className = 'code-content';
        contentWrapper.appendChild(codeContent.cloneNode(true));
        codeBlock.appendChild(contentWrapper);
        codeContent.remove();
      }
      
      // 复制按钮点击事件
      copyBtn.addEventListener('click', function() {
        const codeContent = codeBlock.querySelector('.code-content code');
        if (codeContent) {
          const codeText = codeContent.textContent;
          navigator.clipboard.writeText(codeText).then(() => {
            copyBtn.textContent = '已复制';
            setTimeout(() => {
              copyBtn.textContent = '复制';
            }, 2000);
          }).catch(err => {
            console.error('复制失败:', err);
            copyBtn.textContent = '复制失败';
            setTimeout(() => {
              copyBtn.textContent = '复制';
            }, 2000);
          });
        }
      });
      
      // 展开/收起按钮点击事件
      toggleBtn.addEventListener('click', function() {
        const contentWrapper = codeBlock.querySelector('.code-content');
        if (contentWrapper) {
          contentWrapper.classList.toggle('collapsed');
          if (contentWrapper.classList.contains('collapsed')) {
            toggleBtn.textContent = '展开';
            toggleBtn.title = '展开代码';
          } else {
            toggleBtn.textContent = '收起';
            toggleBtn.title = '收起代码';
          }
        }
      });
    });
  }
  
  // 调用代码块增强初始化函数
  initCodeBlocks();
  
  // 初始化图片灯箱功能
  function initImageLightbox() {
    // 创建灯箱HTML结构
    const lightboxHTML = `
      <div id="image-lightbox" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.9); display: none; align-items: center; justify-content: center; z-index: 10000;">
        <div style="position: relative; max-width: 90%; max-height: 90%;">
          <span onclick="document.getElementById('image-lightbox').style.display='none'" style="position: absolute; top: -30px; right: -30px; color: white; font-size: 30px; cursor: pointer; background: rgba(0,0,0,0.5); width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center;">&times;</span>
          <img id="lightbox-img" src="" style="max-width: 100%; max-height: 80vh; object-fit: contain;" />
        </div>
      </div>
    `;
    
    // 添加灯箱到页面
    document.body.insertAdjacentHTML('beforeend', lightboxHTML);
    
    // 显示图片的函数
    window.showImage = function(src) {
      document.getElementById('lightbox-img').src = src;
      document.getElementById('image-lightbox').style.display = 'flex';
    };
    
    // 点击空白处关闭灯箱
    document.getElementById('image-lightbox').addEventListener('click', function(e) {
      if (e.target === this) {
        this.style.display = 'none';
      }
    });
    
    // 为所有图片添加点击事件
    function addImageClickEvents() {
      const images = document.querySelectorAll('img');
      images.forEach(img => {
        // 跳过已经有点击事件的图片（如gallery中的图片）
        if (!img.hasAttribute('onclick')) {
          img.style.cursor = 'pointer';
          img.addEventListener('click', function() {
            showImage(this.src);
          });
        }
      });
    }
    
    // 初始添加点击事件
    addImageClickEvents();
    
    // 监听页面变化，为新添加的图片也添加点击事件
    const observer = new MutationObserver(function(mutations) {
      mutations.forEach(function(mutation) {
        if (mutation.type === 'childList') {
          addImageClickEvents();
        }
      });
    });
    
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }
  
  // 调用图片灯箱初始化函数
  initImageLightbox();
});

// ===========================================
// Theme Transition Animation
// 主题切换动画
// ===========================================
function showThemeTransitionAnimation(type) {
  // 创建动画容器
  const animationContainer = document.createElement('div');
  animationContainer.style.position = 'fixed';
  animationContainer.style.top = '0';
  animationContainer.style.left = '0';
  animationContainer.style.width = '100vw';
  animationContainer.style.height = '100vh';
  animationContainer.style.zIndex = '999999';
  animationContainer.style.pointerEvents = 'none';
  animationContainer.style.overflow = 'hidden';
  
  // 创建天空背景
  const skyBackground = document.createElement('div');
  skyBackground.style.position = 'absolute';
  skyBackground.style.top = '0';
  skyBackground.style.left = '0';
  skyBackground.style.width = '100%';
  skyBackground.style.height = '100%';
  
  // 创建太阳/月亮元素
  const celestialBody = document.createElement('div');
  celestialBody.style.position = 'absolute';
  celestialBody.style.width = '120px';
  celestialBody.style.height = '120px';
  celestialBody.style.borderRadius = '50%';
  
  // 创建星星元素
  const stars = document.createElement('div');
  stars.style.position = 'absolute';
  stars.style.top = '0';
  stars.style.left = '0';
  stars.style.width = '100%';
  stars.style.height = '100%';
  stars.style.pointerEvents = 'none';
  
  // 创建星星
  for (let i = 0; i < 50; i++) {
    const star = document.createElement('div');
    star.style.position = 'absolute';
    star.style.width = `${Math.random() * 3 + 1}px`;
    star.style.height = star.style.width;
    star.style.backgroundColor = 'white';
    star.style.borderRadius = '50%';
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.opacity = '0';
    star.style.animation = `twinkle ${Math.random() * 2 + 1}s ease-in-out infinite`;
    stars.appendChild(star);
  }
  
  // 组装动画容器
  animationContainer.appendChild(skyBackground);
  animationContainer.appendChild(stars);
  animationContainer.appendChild(celestialBody);
  document.body.appendChild(animationContainer);
  
  // 添加动画关键帧
  const style = document.createElement('style');
  
  if (type === 'sun-to-moon') {
    // 太阳到月亮的动画
    skyBackground.style.background = 'linear-gradient(to bottom, #87CEEB, #4169E1)';
    skyBackground.style.animation = 'skyToNight 2s ease-in forwards';
    
    celestialBody.style.background = 'linear-gradient(135deg, #ff9800, #ffb74d)';
    celestialBody.style.boxShadow = '0 0 60px rgba(255, 152, 0, 0.8)';
    celestialBody.style.left = '20%';
    celestialBody.style.top = '20%';
    celestialBody.style.animation = 'sunSet 2s ease-in forwards';
    
    // 星星渐显
    setTimeout(() => {
      const starElements = stars.querySelectorAll('div');
      starElements.forEach((star, index) => {
        setTimeout(() => {
          star.style.transition = 'opacity 0.5s ease-in';
          star.style.opacity = `${Math.random() * 0.8 + 0.2}`;
        }, index * 50);
      });
    }, 1000);
    
    style.textContent = `
      @keyframes skyToNight {
        0% {
          background: linear-gradient(to bottom, #87CEEB, #4169E1);
        }
        100% {
          background: linear-gradient(to bottom, #0F2027, #203A43, #2C5364);
        }
      }
      @keyframes sunSet {
        0% {
          transform: translateY(0) rotate(0deg);
          background: linear-gradient(135deg, #ff9800, #ffb74d);
          box-shadow: 0 0 60px rgba(255, 152, 0, 0.8);
        }
        50% {
          transform: translateY(100px) rotate(90deg);
          background: linear-gradient(135deg, #ff9800, #ff5722);
          box-shadow: 0 0 40px rgba(255, 87, 34, 0.6);
        }
        100% {
          transform: translateY(200px) rotate(180deg);
          background: linear-gradient(135deg, #e0e0e0, #bdbdbd);
          box-shadow: 0 0 40px rgba(224, 224, 224, 0.6);
          opacity: 0;
        }
      }
      @keyframes twinkle {
        0%, 100% {
          opacity: 0.3;
        }
        50% {
          opacity: 1;
        }
      }
    `;
  } else if (type === 'moon-to-sun') {
    // 月亮到太阳的动画
    skyBackground.style.background = 'linear-gradient(to bottom, #0F2027, #203A43, #2C5364)';
    skyBackground.style.animation = 'nightToSky 2s ease-out forwards';
    
    celestialBody.style.background = 'linear-gradient(135deg, #e0e0e0, #bdbdbd)';
    celestialBody.style.boxShadow = '0 0 40px rgba(224, 224, 224, 0.6)';
    celestialBody.style.left = '20%';
    celestialBody.style.top = '80%';
    celestialBody.style.animation = 'moonRise 2s ease-out forwards';
    
    // 星星渐隐
    const starElements = stars.querySelectorAll('div');
    starElements.forEach((star) => {
      star.style.opacity = `${Math.random() * 0.8 + 0.2}`;
    });
    
    setTimeout(() => {
      starElements.forEach((star, index) => {
        setTimeout(() => {
          star.style.transition = 'opacity 0.5s ease-out';
          star.style.opacity = '0';
        }, index * 50);
      });
    }, 1000);
    
    style.textContent = `
      @keyframes nightToSky {
        0% {
          background: linear-gradient(to bottom, #0F2027, #203A43, #2C5364);
        }
        100% {
          background: linear-gradient(to bottom, #87CEEB, #4169E1);
        }
      }
      @keyframes moonRise {
        0% {
          transform: translateY(0) rotate(180deg);
          background: linear-gradient(135deg, #e0e0e0, #bdbdbd);
          box-shadow: 0 0 40px rgba(224, 224, 224, 0.6);
          opacity: 1;
        }
        50% {
          transform: translateY(-100px) rotate(90deg);
          background: linear-gradient(135deg, #ff5722, #ff9800);
          box-shadow: 0 0 40px rgba(255, 152, 0, 0.6);
        }
        100% {
          transform: translateY(-200px) rotate(0deg);
          background: linear-gradient(135deg, #ff9800, #ffb74d);
          box-shadow: 0 0 60px rgba(255, 152, 0, 0.8);
          opacity: 1;
        }
      }
      @keyframes twinkle {
        0%, 100% {
          opacity: 0.3;
        }
        50% {
          opacity: 1;
        }
      }
    `;
  }
  
  document.head.appendChild(style);
  
  // 动画结束后移除容器
  setTimeout(() => {
    animationContainer.remove();
    style.remove();
  }, 2000);
}
