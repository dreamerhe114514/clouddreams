// ===========================================
// Games Script
// 游戏脚本
// 包含贪吃蛇、打砖块和记忆配对游戏
// ===========================================

// 全局变量，暴露到window对象以便内联onclick访问
window.currentModal = null;
window.currentGameName = null;
window.gameEventListeners = {}; // 存储游戏事件监听器

// 本地变量别名
let currentModal = window.currentModal;
let currentGameName = window.currentGameName;
let gameEventListeners = window.gameEventListeners;

// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
  // 为游戏按钮添加点击事件
  const gameButtons = document.querySelectorAll('.game-button');
  gameButtons.forEach((button, index) => {
    button.addEventListener('click', function() {
      const gameName = ['snake', 'breakout', 'memory'][index];
      openGameModal(gameName);
    });
  });
});

// 打开游戏模态框
function openGameModal(gameName) {
  // 如果已经有模态框打开，先关闭它
  if (currentModal) {
    closeGameModal(currentModal, currentGameName);
  }
  
  // 初始化事件监听器存储
  gameEventListeners[gameName] = [];
  
  // 获取游戏说明
  const gameInstructions = getGameInstructions(gameName);
  
  // 创建模态框容器
  const modal = document.createElement('div');
  modal.className = 'game-modal';
  
  // 更新当前模态框和游戏名称，同时更新window对象
  currentModal = window.currentModal = modal;
  currentGameName = window.currentGameName = gameName;
  
  // 构建模态框内容，为关闭按钮添加内联onclick事件
  let modalContent = `
    <div class="game-modal-content">
      <div class="game-modal-header">
        <h2>${getGameTitle(gameName)}</h2>
        <button class="game-modal-close" onclick="(function() {
          // 直接关闭模态窗口的内联函数
          const modals = document.querySelectorAll('.game-modal');
          modals.forEach(modal => {
            if (modal.parentNode) {
              modal.parentNode.removeChild(modal);
            }
          });
          document.body.style.overflow = '';
          // 重置全局变量
          if (window.currentModal) {
            window.currentModal = null;
            window.currentGameName = null;
          }
          console.log('Modal closed via inline onclick');
        })()">×</button>
      </div>
      <div class="game-modal-body">
        <div class="game-container" id="${gameName}-game"></div>
        <div class="game-instructions">
          <h3>游戏说明</h3>
          <p>${gameInstructions}</p>
        </div>
        <div class="game-controls">
          <button class="game-start-btn">开始游戏</button>
          <button class="game-restart-btn" style="display: none;">重新开始</button>
        </div>
      </div>
    </div>
  `;
  
  modal.innerHTML = modalContent;
  
  // 添加到文档
  document.body.appendChild(modal);
  document.body.style.overflow = 'hidden';
  
  // 显示模态框
  setTimeout(() => {
    modal.style.opacity = '1';
  }, 10);
  
  // 关闭按钮事件 - 确保在任何情况下都能工作
  const closeButton = modal.querySelector('.game-modal-close');
  if (closeButton) {
    // 确保关闭按钮样式正确，不受其他样式影响
    Object.assign(closeButton.style, {
      cursor: 'pointer',
      zIndex: '99999', // 极高的层级，确保在最顶层
      position: 'relative',
      userSelect: 'none',
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      borderRadius: '50%',
      width: '40px',
      height: '40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: 'none',
      fontSize: '24px',
      color: 'white',
      padding: '0',
      margin: '0',
      outline: 'none'
    });
    
    // 创建一个独立的关闭处理函数，不依赖任何外部状态
    const closeHandler = function(e) {
      e.stopPropagation();
      e.preventDefault();
      console.log('Close button clicked - forcing close');
      
      // 直接移除模态窗口，不依赖closeGameModal函数
      try {
        if (modal.parentNode) {
          modal.parentNode.removeChild(modal);
          document.body.style.overflow = '';
          console.log('Modal removed directly');
        }
      } catch (error) {
        console.error('Error removing modal:', error);
      }
      
      // 重置全局变量
      currentModal = null;
      currentGameName = null;
      
      // 清理事件监听器
      if (gameEventListeners[gameName]) {
        gameEventListeners[gameName].forEach(({ element, event, handler }) => {
          if (element && element.removeEventListener) {
            try {
              element.removeEventListener(event, handler);
            } catch (error) {
              console.error('Error removing event listener:', error);
            }
          }
        });
        delete gameEventListeners[gameName];
      }
    };
    
    // 移除可能存在的旧事件监听器
    try {
      closeButton.removeEventListener('click', closeHandler);
    } catch (error) {
      console.error('Error removing old close handler:', error);
    }
    
    // 添加新的事件监听器
    try {
      closeButton.addEventListener('click', closeHandler);
      gameEventListeners[gameName].push({ element: closeButton, event: 'click', handler: closeHandler });
      console.log('Close button event listener added');
    } catch (error) {
      console.error('Error adding close handler:', error);
      // 即使添加失败，也要确保模态窗口可以关闭
      setTimeout(() => {
        if (modal.parentNode) {
          modal.parentNode.removeChild(modal);
          document.body.style.overflow = '';
        }
        currentModal = null;
        currentGameName = null;
      }, 1000);
    }
    
    // 添加额外的安全保障：双击也能关闭
    const doubleClickHandler = function(e) {
      e.stopPropagation();
      e.preventDefault();
      console.log('Close button double-clicked');
      closeHandler(e);
    };
    closeButton.addEventListener('dblclick', doubleClickHandler);
    gameEventListeners[gameName].push({ element: closeButton, event: 'dblclick', handler: doubleClickHandler });
  }
  
  // 添加ESC键关闭功能，确保在任何情况下都能工作
  const escHandler = function(e) {
    if (e.key === 'Escape') {
      console.log('ESC key pressed - forcing close');
      // 直接移除模态窗口
      try {
        if (modal.parentNode) {
          modal.parentNode.removeChild(modal);
          document.body.style.overflow = '';
        }
      } catch (error) {
        console.error('Error removing modal via ESC:', error);
      }
      // 重置全局变量
      currentModal = null;
      currentGameName = null;
      // 清理事件监听器
      if (gameEventListeners[gameName]) {
        gameEventListeners[gameName].forEach(({ element, event, handler }) => {
          if (element && element.removeEventListener) {
            try {
              element.removeEventListener(event, handler);
            } catch (error) {
              console.error('Error removing event listener via ESC:', error);
            }
          }
        });
        delete gameEventListeners[gameName];
      }
    }
  };
  document.addEventListener('keydown', escHandler);
  gameEventListeners[gameName].push({ element: document, event: 'keydown', handler: escHandler });
  
  // 开始游戏按钮事件
  const startButton = modal.querySelector('.game-start-btn');
  const startHandler = function() {
    startButton.style.display = 'none';
    const restartButton = modal.querySelector('.game-restart-btn');
    if (restartButton) {
      restartButton.style.display = 'inline-block';
    }
    // 初始化游戏
    initGame(gameName);
  };
  startButton.addEventListener('click', startHandler);
  gameEventListeners[gameName].push({ element: startButton, event: 'click', handler: startHandler });
  
  // 重新开始按钮事件
  const restartButton = modal.querySelector('.game-restart-btn');
  if (restartButton) {
    const restartHandler = function() {
      restartGame(gameName);
    };
    restartButton.addEventListener('click', restartHandler);
    gameEventListeners[gameName].push({ element: restartButton, event: 'click', handler: restartHandler });
  }
  
  // 点击模态框外部关闭
  const modalClickHandler = function(e) {
    if (e.target === modal) {
      closeGameModal(modal, gameName);
    }
  };
  modal.addEventListener('click', modalClickHandler);
  gameEventListeners[gameName].push({ element: modal, event: 'click', handler: modalClickHandler });
  
  // 初始状态：不自动开始游戏，等待用户点击开始按钮
}

// 关闭游戏模态框
function closeGameModal(modal, gameName) {
  console.log('closeGameModal called');
  
  // 直接移除模态窗口，不使用动画，确保快速关闭
  try {
    if (modal && modal.parentNode) {
      modal.parentNode.removeChild(modal);
      document.body.style.overflow = '';
      console.log('Modal removed via closeGameModal');
    }
  } catch (error) {
    console.error('Error in closeGameModal:', error);
  }
  
  // 清理游戏
  try {
    cleanupGame(gameName);
  } catch (error) {
    console.error('Error cleaning up game:', error);
  }
  
  // 清理事件监听器
  try {
    if (gameEventListeners[gameName]) {
      gameEventListeners[gameName].forEach(({ element, event, handler }) => {
        if (element && element.removeEventListener) {
          try {
            element.removeEventListener(event, handler);
          } catch (error) {
            console.error('Error removing event listener:', error);
          }
        }
      });
      delete gameEventListeners[gameName];
    }
  } catch (error) {
    console.error('Error cleaning up event listeners:', error);
  }
  
  // 重置全局变量，同时更新window对象
  currentModal = window.currentModal = null;
  currentGameName = window.currentGameName = null;
  console.log('Global variables reset');
  
  // 清理gameEventListeners
  gameEventListeners = window.gameEventListeners = {};
}

// 获取游戏标题
function getGameTitle(gameName) {
  const titles = {
    snake: '贪吃蛇',
    breakout: '打砖块',
    memory: '记忆配对'
  };
  return titles[gameName] || '游戏';
}

// 获取游戏说明
function getGameInstructions(gameName) {
  const instructions = {
    snake: '使用方向键控制蛇的移动，吃掉食物并长大。不要撞到墙壁或自己的身体。',
    breakout: '使用鼠标移动 paddle，反弹球来打破所有砖块。',
    memory: '点击卡片来翻转它们，找到配对的图片。'
  };
  return instructions[gameName] || '游戏说明';
}

// 初始化游戏
function initGame(gameName) {
  const gameContainer = document.getElementById(`${gameName}-game`);
  if (!gameContainer) return;
  
  switch (gameName) {
    case 'snake':
      initSnakeGame(gameContainer);
      break;
    case 'breakout':
      initBreakoutGame(gameContainer);
      break;
    case 'memory':
      initMemoryGame(gameContainer);
      break;
  }
}

// 清理游戏
function cleanupGame(gameName) {
  // 清理游戏资源
  switch (gameName) {
    case 'snake':
      cleanupSnakeGame();
      break;
    case 'breakout':
      cleanupBreakoutGame();
      break;
    case 'memory':
      cleanupMemoryGame();
      break;
  }
  
  // 清理游戏容器
  const gameContainer = document.getElementById(`${gameName}-game`);
  if (gameContainer) {
    gameContainer.innerHTML = '';
  }
  
  // 清理事件监听器
  if (gameEventListeners[gameName]) {
    gameEventListeners[gameName].forEach(({ element, event, handler }) => {
      if (element && element.removeEventListener) {
        element.removeEventListener(event, handler);
      }
    });
    delete gameEventListeners[gameName];
  }
}

// 重新开始游戏
function restartGame(gameName) {
  console.log('Restarting game:', gameName);
  
  // 确保gameEventListeners对象存在
  if (!window.gameEventListeners) {
    window.gameEventListeners = {};
  }
  gameEventListeners = window.gameEventListeners;
  
  // 初始化当前游戏的事件监听器数组
  if (!gameEventListeners[gameName]) {
    gameEventListeners[gameName] = [];
    console.log('Initialized gameEventListeners for:', gameName);
  }
  
  // 清理现有游戏
  cleanupGame(gameName);
  
  // 重新初始化游戏
  const gameContainer = document.getElementById(`${gameName}-game`);
  if (gameContainer) {
    // 清空容器
    gameContainer.innerHTML = '';
    console.log('Game container cleared');
    
    // 重新初始化游戏
    try {
      switch (gameName) {
        case 'snake':
          initSnakeGame(gameContainer);
          break;
        case 'breakout':
          initBreakoutGame(gameContainer);
          break;
        case 'memory':
          initMemoryGame(gameContainer);
          break;
      }
      console.log('Game reinitialized successfully');
    } catch (error) {
      console.error('Error restarting game:', error);
      // 显示错误信息
      gameContainer.innerHTML = `<div style="padding: 20px; text-align: center; color: #f44336;">游戏重启失败，请关闭窗口重试</div>`;
    }
  } else {
    console.error('Game container not found:', `${gameName}-game`);
  }
}

// ===========================================
// 贪吃蛇游戏
// ===========================================
let snakeGameInterval;
let snakeKeydownListener = null;
let snakeResizeListener = null;

function initSnakeGame(container) {
  console.log('Initializing snake game');
  
  // 创建游戏画布
  const canvas = document.createElement('canvas');
  
  // 计算响应式画布大小
  const getCanvasSize = () => {
    const containerWidth = container.clientWidth || window.innerWidth;
    const maxSize = Math.min(400, containerWidth - 40); // 最大400px，减去边距
    return maxSize;
  };
  
  const canvasSize = getCanvasSize();
  canvas.width = canvasSize;
  canvas.height = canvasSize;
  canvas.style.border = '2px solid #4a6cf7';
  canvas.style.borderRadius = '8px';
  canvas.style.maxWidth = '100%';
  canvas.style.height = 'auto';
  container.appendChild(canvas);
  
  // 监听窗口大小变化，调整画布大小
  const resizeHandler = () => {
    const newSize = getCanvasSize();
    canvas.width = newSize;
    canvas.height = newSize;
  };
  window.addEventListener('resize', resizeHandler);
  gameEventListeners['snake'].push({ element: window, event: 'resize', handler: resizeHandler });
  
  // 创建虚拟方向按钮容器
  const controlsContainer = document.createElement('div');
  controlsContainer.className = 'snake-controls';
  controlsContainer.innerHTML = `
    <div class="snake-controls-wrapper">
      <div class="snake-controls-top">
        <button class="snake-control-btn up" data-direction="up">↑</button>
      </div>
      <div class="snake-controls-middle">
        <button class="snake-control-btn left" data-direction="left">←</button>
        <button class="snake-control-btn down" data-direction="down">↓</button>
        <button class="snake-control-btn right" data-direction="right">→</button>
      </div>
    </div>
  `;
  container.appendChild(controlsContainer);
  
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    console.error('Failed to get canvas context');
    container.innerHTML = '<div style="padding: 20px; text-align: center; color: #f44336;">无法创建游戏画布，请关闭窗口重试</div>';
    return;
  }
  
  // 游戏变量
  const gridSize = 20; // 网格大小
  const initialSize = canvasSize / 2; // 初始位置
  
  let snake = [{x: initialSize, y: initialSize}];
  let food = {x: gridSize * 5, y: gridSize * 5};
  let dx = gridSize;
  let dy = 0;
  let score = 0;
  let gameOver = false;
  let snakeGameInterval;
  
  // 计算网格数量
  const getGridCount = () => {
    return Math.floor(canvas.width / gridSize);
  };
  
  // 绘制游戏
  function drawGame() {
    if (gameOver) {
      clearInterval(snakeGameInterval);
      drawGameOver();
      return;
    }
    
    clearCanvas();
    drawFood();
    drawSnake();
    moveSnake();
    checkCollision();
    drawScore();
  }
  
  // 清除画布
  function clearCanvas() {
    ctx.fillStyle = '#f0f8ff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  
  // 绘制蛇
  function drawSnake() {
    ctx.fillStyle = '#4a6cf7';
    snake.forEach(segment => {
      ctx.fillRect(segment.x, segment.y, gridSize, gridSize);
      ctx.strokeStyle = '#fff';
      ctx.strokeRect(segment.x, segment.y, gridSize, gridSize);
    });
  }
  
  // 绘制食物
  function drawFood() {
    ctx.fillStyle = '#f44336';
    ctx.beginPath();
    ctx.arc(food.x + gridSize / 2, food.y + gridSize / 2, gridSize / 2, 0, 2 * Math.PI);
    ctx.fill();
  }
  
  // 移动蛇
  function moveSnake() {
    // 计算新的蛇头位置
    const newHeadX = snake[0].x + dx;
    const newHeadY = snake[0].y + dy;
    const head = {x: newHeadX, y: newHeadY};
    snake.unshift(head);
    
    // 检查是否吃到食物（使用范围检测，更准确）
    const headRadius = gridSize / 2;
    const foodRadius = gridSize / 2;
    const distance = Math.sqrt(Math.pow(head.x - food.x, 2) + Math.pow(head.y - food.y, 2));
    const ateFood = (distance < headRadius + foodRadius);
    
    console.log('蛇头位置:', head.x, head.y, '食物位置:', food.x, food.y);
    console.log('距离:', distance, '阈值:', headRadius + foodRadius, '吃到食物:', ateFood);
    
    if (ateFood) {
      score += 10;
      console.log('吃到食物！分数:', score);
      generateFood();
    } else {
      snake.pop();
      console.log('没吃到食物，蛇身长度:', snake.length);
    }
  }
  
  // 生成食物
  function generateFood() {
    const gridCount = getGridCount();
    console.log('生成食物，网格数量:', gridCount, '网格大小:', gridSize);
    
    // 确保食物位置是网格的整数倍
    food.x = Math.floor(Math.random() * gridCount) * gridSize;
    food.y = Math.floor(Math.random() * gridCount) * gridSize;
    
    console.log('新食物位置:', food.x, food.y);
    
    // 确保食物不在蛇身上
    for (let segment of snake) {
      if (segment.x === food.x && segment.y === food.y) {
        console.log('食物在蛇身上，重新生成');
        generateFood();
        return;
      }
    }
    
    console.log('食物生成成功:', food.x, food.y);
  }
  
  // 检查碰撞
  function checkCollision() {
    const head = snake[0];
    
    // 检查墙壁碰撞
    if (head.x < 0 || head.x >= canvas.width || head.y < 0 || head.y >= canvas.height) {
      gameOver = true;
    }
    
    // 检查自身碰撞
    for (let i = 1; i < snake.length; i++) {
      if (head.x === snake[i].x && head.y === snake[i].y) {
        gameOver = true;
      }
    }
  }
  
  // 绘制得分
  function drawScore() {
    ctx.fillStyle = '#333';
    ctx.font = '16px Arial';
    ctx.fillText(`得分: ${score}`, 10, 20);
  }
  
  // 绘制游戏结束
  function drawGameOver() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#fff';
    
    // 根据画布大小调整字体大小
    const baseFontSize = Math.min(30, canvas.width / 15);
    const secondaryFontSize = Math.min(20, canvas.width / 20);
    const tertiaryFontSize = Math.min(16, canvas.width / 25);
    
    ctx.font = `${baseFontSize}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText('游戏结束', canvas.width / 2, canvas.height / 2 - 20);
    ctx.font = `${secondaryFontSize}px Arial`;
    ctx.fillText(`最终得分: ${score}`, canvas.width / 2, canvas.height / 2 + 20);
    ctx.font = `${tertiaryFontSize}px Arial`;
    ctx.fillText('点击重新开始按钮', canvas.width / 2, canvas.height / 2 + 60);
  }
  
  // 处理键盘输入
  function handleKeyDown(e) {
    if (gameOver) {
      if (e.code === 'Space') {
        restartSnakeGame();
      }
      return;
    }
    
    switch (e.code) {
      case 'ArrowUp':
        if (dy === 0) { dx = 0; dy = -20; }
        break;
      case 'ArrowDown':
        if (dy === 0) { dx = 0; dy = 20; }
        break;
      case 'ArrowLeft':
        if (dx === 0) { dx = -20; dy = 0; }
        break;
      case 'ArrowRight':
        if (dx === 0) { dx = 20; dy = 0; }
        break;
    }
  }
  
  // 处理虚拟按钮输入
  function handleControlButtonClick(direction) {
    if (gameOver) {
      return;
    }
    
    switch (direction) {
      case 'up':
        if (dy === 0) { dx = 0; dy = -20; }
        break;
      case 'down':
        if (dy === 0) { dx = 0; dy = 20; }
        break;
      case 'left':
        if (dx === 0) { dx = -20; dy = 0; }
        break;
      case 'right':
        if (dx === 0) { dx = 20; dy = 0; }
        break;
    }
  }
  
  // 重新开始游戏
  function restartSnakeGame() {
    console.log('Restarting snake game');
    snake = [{x: initialSize, y: initialSize}];
    food = {x: gridSize * 5, y: gridSize * 5};
    dx = gridSize;
    dy = 0;
    score = 0;
    gameOver = false;
    console.log('Snake reset, length:', snake.length, 'initial position:', initialSize, initialSize);
    snakeGameInterval = setInterval(drawGame, 100);
  }
  
  // 添加键盘事件监听
  document.addEventListener('keydown', handleKeyDown);
  gameEventListeners['snake'].push({ element: document, event: 'keydown', handler: handleKeyDown });
  
  // 添加虚拟按钮事件监听
  const controlButtons = controlsContainer.querySelectorAll('.snake-control-btn');
  controlButtons.forEach(button => {
    const clickHandler = function() {
      const direction = this.dataset.direction;
      handleControlButtonClick(direction);
    };
    button.addEventListener('click', clickHandler);
    gameEventListeners['snake'].push({ element: button, event: 'click', handler: clickHandler });
  });
  
  // 开始游戏
  snakeGameInterval = setInterval(drawGame, 100);
  console.log('Snake game initialized successfully');
}

function cleanupSnakeGame() {
  if (snakeGameInterval) {
    clearInterval(snakeGameInterval);
  }
}

// ===========================================
// 打砖块游戏
// ===========================================
let breakoutGameInterval;

function initBreakoutGame(container) {
  // 创建游戏画布
  const canvas = document.createElement('canvas');
  canvas.width = 400;
  canvas.height = 500;
  canvas.style.border = '2px solid #4a6cf7';
  canvas.style.borderRadius = '8px';
  container.appendChild(canvas);
  
  const ctx = canvas.getContext('2d');
  
  // 游戏变量
  let paddle = {x: 150, y: 450, width: 100, height: 10};
  let ball = {x: 200, y: 430, radius: 8, dx: 4, dy: -4};
  let bricks = [];
  let score = 0;
  let lives = 3;
  let gameOver = false;
  let gameWon = false;
  
  // 初始化砖块
  function initBricks() {
    const brickRowCount = 5;
    const brickColumnCount = 8;
    const brickWidth = 45;
    const brickHeight = 20;
    const brickPadding = 5;
    const brickOffsetTop = 60;
    const brickOffsetLeft = 30;
    
    for (let c = 0; c < brickColumnCount; c++) {
      bricks[c] = [];
      for (let r = 0; r < brickRowCount; r++) {
        bricks[c][r] = {x: 0, y: 0, status: 1};
      }
    }
  }
  
  // 绘制游戏
  function drawGame() {
    if (gameOver || gameWon) {
      clearInterval(breakoutGameInterval);
      drawGameOver();
      return;
    }
    
    clearCanvas();
    drawBricks();
    drawPaddle();
    drawBall();
    moveBall();
    checkCollisions();
    drawScore();
    drawLives();
  }
  
  // 清除画布
  function clearCanvas() {
    ctx.fillStyle = '#f0f8ff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  
  // 绘制砖块
  function drawBricks() {
    const brickWidth = 45;
    const brickHeight = 20;
    const brickPadding = 5;
    const brickOffsetTop = 60;
    const brickOffsetLeft = 30;
    
    for (let c = 0; c < bricks.length; c++) {
      for (let r = 0; r < bricks[c].length; r++) {
        if (bricks[c][r].status === 1) {
          const brickX = c * (brickWidth + brickPadding) + brickOffsetLeft;
          const brickY = r * (brickHeight + brickPadding) + brickOffsetTop;
          bricks[c][r].x = brickX;
          bricks[c][r].y = brickY;
          ctx.fillStyle = '#4a6cf7';
          ctx.fillRect(brickX, brickY, brickWidth, brickHeight);
          ctx.strokeStyle = '#fff';
          ctx.strokeRect(brickX, brickY, brickWidth, brickHeight);
        }
      }
    }
  }
  
  // 绘制 paddle
  function drawPaddle() {
    ctx.fillStyle = '#4a6cf7';
    ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);
    ctx.strokeStyle = '#fff';
    ctx.strokeRect(paddle.x, paddle.y, paddle.width, paddle.height);
  }
  
  // 绘制球
  function drawBall() {
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, 2 * Math.PI);
    ctx.fillStyle = '#f44336';
    ctx.fill();
    ctx.closePath();
  }
  
  // 移动球
  function moveBall() {
    ball.x += ball.dx;
    ball.y += ball.dy;
    
    // 边界碰撞
    if (ball.x + ball.radius > canvas.width || ball.x - ball.radius < 0) {
      ball.dx = -ball.dx;
    }
    if (ball.y - ball.radius < 0) {
      ball.dy = -ball.dy;
    }
    
    // 底部碰撞
    if (ball.y + ball.radius > canvas.height) {
      lives--;
      if (lives === 0) {
        gameOver = true;
      } else {
        resetBall();
      }
    }
  }
  
  // 重置球
  function resetBall() {
    ball.x = 200;
    ball.y = 430;
    ball.dx = 4;
    ball.dy = -4;
  }
  
  // 检查碰撞
  function checkCollisions() {
    //  paddle 碰撞
    if (ball.y + ball.radius > paddle.y && ball.y - ball.radius < paddle.y + paddle.height &&
        ball.x > paddle.x && ball.x < paddle.x + paddle.width) {
      ball.dy = -ball.dy;
      // 调整球的角度
      const hitPoint = (ball.x - (paddle.x + paddle.width / 2)) / (paddle.width / 2);
      ball.dx = hitPoint * 6;
    }
    
    // 砖块碰撞
    for (let c = 0; c < bricks.length; c++) {
      for (let r = 0; r < bricks[c].length; r++) {
        const brick = bricks[c][r];
        if (brick.status === 1) {
          if (ball.x + ball.radius > brick.x && ball.x - ball.radius < brick.x + 45 &&
              ball.y + ball.radius > brick.y && ball.y - ball.radius < brick.y + 20) {
            ball.dy = -ball.dy;
            brick.status = 0;
            score += 10;
            
            // 检查是否所有砖块都被打破
            if (checkWin()) {
              gameWon = true;
            }
          }
        }
      }
    }
  }
  
  // 检查是否获胜
  function checkWin() {
    for (let c = 0; c < bricks.length; c++) {
      for (let r = 0; r < bricks[c].length; r++) {
        if (bricks[c][r].status === 1) {
          return false;
        }
      }
    }
    return true;
  }
  
  // 绘制得分
  function drawScore() {
    ctx.fillStyle = '#333';
    ctx.font = '16px Arial';
    ctx.fillText(`得分: ${score}`, 10, 20);
  }
  
  // 绘制生命值
  function drawLives() {
    ctx.fillStyle = '#333';
    ctx.font = '16px Arial';
    ctx.fillText(`生命: ${lives}`, canvas.width - 80, 20);
  }
  
  // 绘制游戏结束
  function drawGameOver() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#fff';
    ctx.font = '30px Arial';
    ctx.textAlign = 'center';
    if (gameWon) {
      ctx.fillText('恭喜获胜!', canvas.width / 2, canvas.height / 2 - 20);
    } else {
      ctx.fillText('游戏结束', canvas.width / 2, canvas.height / 2 - 20);
    }
    ctx.font = '20px Arial';
    ctx.fillText(`最终得分: ${score}`, canvas.width / 2, canvas.height / 2 + 20);
    ctx.font = '16px Arial';
    ctx.fillText('按空格键重新开始', canvas.width / 2, canvas.height / 2 + 60);
  }
  
  // 处理鼠标移动
  function handleMouseMove(e) {
    const relativeX = e.clientX - canvas.offsetLeft;
    if (relativeX > 0 && relativeX < canvas.width) {
      paddle.x = relativeX - paddle.width / 2;
      // 确保 paddle 不会超出画布
      if (paddle.x < 0) paddle.x = 0;
      if (paddle.x + paddle.width > canvas.width) paddle.x = canvas.width - paddle.width;
    }
  }
  
  // 处理键盘输入
  function handleKeyDown(e) {
    if (gameOver || gameWon) {
      if (e.code === 'Space') {
        restartBreakoutGame();
      }
      return;
    }
  }
  
  // 重新开始游戏
  function restartBreakoutGame() {
    paddle = {x: 150, y: 450, width: 100, height: 10};
    resetBall();
    bricks = [];
    initBricks();
    score = 0;
    lives = 3;
    gameOver = false;
    gameWon = false;
    breakoutGameInterval = setInterval(drawGame, 16);
  }
  
  // 添加事件监听
  canvas.addEventListener('mousemove', handleMouseMove);
  gameEventListeners['breakout'].push({ element: canvas, event: 'mousemove', handler: handleMouseMove });
  
  document.addEventListener('keydown', handleKeyDown);
  gameEventListeners['breakout'].push({ element: document, event: 'keydown', handler: handleKeyDown });
  
  // 初始化游戏
  initBricks();
  breakoutGameInterval = setInterval(drawGame, 16);
}

function cleanupBreakoutGame() {
  if (breakoutGameInterval) {
    clearInterval(breakoutGameInterval);
  }
}

// ===========================================
// 记忆配对游戏
// ===========================================
let memoryGameInterval;

function initMemoryGame(container) {
  // 创建游戏画布
  const canvas = document.createElement('canvas');
  canvas.width = 400;
  canvas.height = 400;
  canvas.style.border = '2px solid #4a6cf7';
  canvas.style.borderRadius = '8px';
  container.appendChild(canvas);
  
  const ctx = canvas.getContext('2d');
  
  // 游戏变量
  let cards = [];
  let flippedCards = [];
  let matchedPairs = 0;
  let score = 0;
  let attempts = 0;
  let gameOver = false;
  
  // 卡片图片（使用颜色代替）
  const cardColors = [
    '#f44336', '#e91e63', '#9c27b0', '#673ab7',
    '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4',
    '#009688', '#4caf50', '#8bc34a', '#cddc39',
    '#ffeb3b', '#ffc107', '#ff9800', '#ff5722'
  ];
  
  // 初始化卡片
  function initCards() {
    // 创建配对卡片
    for (let i = 0; i < 8; i++) {
      cards.push({id: i, color: cardColors[i], flipped: false, matched: false});
      cards.push({id: i, color: cardColors[i], flipped: false, matched: false});
    }
    // 洗牌
    shuffleCards();
  }
  
  // 洗牌算法
  function shuffleCards() {
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
  }
  
  // 绘制游戏
  function drawGame() {
    clearCanvas();
    drawCards();
    drawScore();
    if (gameOver) {
      drawGameOver();
    }
  }
  
  // 清除画布
  function clearCanvas() {
    ctx.fillStyle = '#f0f8ff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  
  // 绘制卡片
  function drawCards() {
    const cardWidth = 80;
    const cardHeight = 80;
    const cardPadding = 10;
    
    for (let i = 0; i < cards.length; i++) {
      const row = Math.floor(i / 4);
      const col = i % 4;
      const x = col * (cardWidth + cardPadding) + 30;
      const y = row * (cardHeight + cardPadding) + 30;
      
      // 绘制卡片
      ctx.fillStyle = cards[i].flipped || cards[i].matched ? cards[i].color : '#4a6cf7';
      ctx.fillRect(x, y, cardWidth, cardHeight);
      ctx.strokeStyle = '#fff';
      ctx.strokeRect(x, y, cardWidth, cardHeight);
      
      // 如果卡片匹配，绘制对勾
      if (cards[i].matched) {
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(x + 20, y + 40);
        ctx.lineTo(x + 35, y + 55);
        ctx.lineTo(x + 60, y + 30);
        ctx.stroke();
      }
    }
  }
  
  // 绘制得分
  function drawScore() {
    ctx.fillStyle = '#333';
    ctx.font = '16px Arial';
    ctx.fillText(`得分: ${score}`, 10, 20);
    ctx.fillText(`尝试: ${attempts}`, canvas.width - 100, 20);
  }
  
  // 绘制游戏结束
  function drawGameOver() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#fff';
    ctx.font = '30px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('游戏结束', canvas.width / 2, canvas.height / 2 - 20);
    ctx.font = '20px Arial';
    ctx.fillText(`最终得分: ${score}`, canvas.width / 2, canvas.height / 2 + 20);
    ctx.fillText(`尝试次数: ${attempts}`, canvas.width / 2, canvas.height / 2 + 50);
    ctx.font = '16px Arial';
    ctx.fillText('按空格键重新开始', canvas.width / 2, canvas.height / 2 + 90);
  }
  
  // 处理卡片点击
  function handleCanvasClick(e) {
    if (gameOver || flippedCards.length === 2) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const cardWidth = 80;
    const cardHeight = 80;
    const cardPadding = 10;
    
    for (let i = 0; i < cards.length; i++) {
      const row = Math.floor(i / 4);
      const col = i % 4;
      const cardX = col * (cardWidth + cardPadding) + 30;
      const cardY = row * (cardHeight + cardPadding) + 30;
      
      if (x >= cardX && x <= cardX + cardWidth && y >= cardY && y <= cardY + cardHeight) {
        if (!cards[i].flipped && !cards[i].matched) {
          flipCard(i);
        }
        break;
      }
    }
  }
  
  // 翻转卡片
  function flipCard(index) {
    cards[index].flipped = true;
    flippedCards.push(index);
    
    if (flippedCards.length === 2) {
      attempts++;
      checkMatch();
    }
  }
  
  // 检查匹配
  function checkMatch() {
    const [first, second] = flippedCards;
    
    if (cards[first].id === cards[second].id) {
      // 匹配
      cards[first].matched = true;
      cards[second].matched = true;
      matchedPairs++;
      score += 10;
      
      if (matchedPairs === 8) {
        gameOver = true;
      }
    } else {
      // 不匹配，翻回
      setTimeout(() => {
        cards[first].flipped = false;
        cards[second].flipped = false;
      }, 1000);
    }
    
    flippedCards = [];
  }
  
  // 处理键盘输入
  function handleKeyDown(e) {
    if (gameOver) {
      if (e.code === 'Space') {
        restartMemoryGame();
      }
    }
  }
  
  // 重新开始游戏
  function restartMemoryGame() {
    cards = [];
    flippedCards = [];
    matchedPairs = 0;
    score = 0;
    attempts = 0;
    gameOver = false;
    initCards();
  }
  
  // 添加事件监听
  canvas.addEventListener('click', handleCanvasClick);
  gameEventListeners['memory'].push({ element: canvas, event: 'click', handler: handleCanvasClick });
  
  document.addEventListener('keydown', handleKeyDown);
  gameEventListeners['memory'].push({ element: document, event: 'keydown', handler: handleKeyDown });
  
  // 初始化游戏
  initCards();
  memoryGameInterval = setInterval(drawGame, 16);
}

function cleanupMemoryGame() {
  if (memoryGameInterval) {
    clearInterval(memoryGameInterval);
  }
}

// ===========================================
// 添加游戏模态框样式
// ===========================================
(function() {
  const style = document.createElement('style');
  style.textContent = `
    .game-modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      opacity: 0;
      transition: opacity 0.3s ease;
    }
    
    .game-modal-content {
      background: white;
      border-radius: 12px;
      width: 90%;
      max-width: 600px;
      max-height: 90vh;
      overflow-y: auto;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    }
    
    .game-modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.5rem;
      border-bottom: 1px solid #e9ecef;
      background: linear-gradient(135deg, #4a6cf7, #36cbcb);
      color: white;
      border-radius: 12px 12px 0 0;
    }
    
    .game-modal-header h2 {
      margin: 0;
    }
    
    .game-modal-close {
    background: none;
    border: none;
    font-size: 30px;
    color: white;
    cursor: pointer;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    z-index: 10001;
    position: relative;
  }
  
  .game-modal-close:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: scale(1.1);
  }
  
  .game-modal-close:active {
    transform: scale(0.9);
  }
    
    .game-modal-body {
      padding: 1.5rem;
    }
    
    .game-container {
      margin-bottom: 1rem;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      max-width: 450px;
      margin-left: auto;
      margin-right: auto;
      overflow: hidden;
    }
    
    .game-container canvas {
      max-width: 100%;
      height: auto;
      display: block;
    }
    
    .game-instructions {
      background: #f8f9fa;
      padding: 1.5rem;
      border-radius: 8px;
      border: 1px solid #e9ecef;
    }
    
    .game-instructions h3 {
      margin-top: 0;
      color: #4a6cf7;
    }
    
    /* 响应式样式 */
    @media (max-width: 768px) {
      .game-modal-content {
        width: 95%;
        margin: 1rem;
      }
      
      .game-modal-body {
        padding: 1rem;
      }
    }
    
    /* 夜间模式 */
    body.dark-mode .game-modal-content {
      background: #343a40;
      color: #e9ecef;
    }
    
    body.dark-mode .game-modal-header {
      background: linear-gradient(135deg, #8bb7f7, #5ccfd6);
    }
    
    body.dark-mode .game-instructions {
      background: #495057;
      border-color: #6c757d;
    }
    
    /* 贪吃蛇虚拟方向按钮样式 */
    .snake-controls {
      margin-top: 1.5rem;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
    }
    
    .snake-controls-wrapper {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      width: 100%;
      max-width: 300px;
    }
    
    .snake-controls-top {
      display: flex;
      justify-content: center;
    }
    
    .snake-controls-middle {
      display: flex;
      justify-content: center;
      gap: 8px;
    }
    
    .snake-control-btn {
      width: 70px;
      height: 70px;
      font-size: 28px;
      font-weight: bold;
      border: 2px solid #4a6cf7;
      border-radius: 12px;
      background: white;
      color: #4a6cf7;
      cursor: pointer;
      transition: all 0.2s ease;
      flex-shrink: 0;
    }
    
    .snake-control-btn:hover {
      background: #4a6cf7;
      color: white;
      transform: scale(1.05);
    }
    
    .snake-control-btn:active {
      transform: scale(0.95);
    }
    
    /* 响应式样式 */
    @media (max-width: 768px) {
      .snake-controls {
        margin-top: 1rem;
      }
      
      .snake-controls-wrapper {
        max-width: 250px;
        gap: 6px;
      }
      
      .snake-control-btn {
        width: 60px;
        height: 60px;
        font-size: 24px;
      }
      
      .snake-controls-middle {
        gap: 6px;
      }
    }
    
    @media (max-width: 480px) {
      .snake-controls-wrapper {
        max-width: 200px;
      }
      
      .snake-control-btn {
        width: 50px;
        height: 50px;
        font-size: 20px;
        border-radius: 8px;
      }
    }
    
    /* 夜间模式 */
    body.dark-mode .snake-control-btn {
      background: #343a40;
      border-color: #8bb7f7;
      color: #8bb7f7;
    }
    
    body.dark-mode .snake-control-btn:hover {
      background: #8bb7f7;
      color: #343a40;
    }
    
    /* 游戏控制按钮样式 */
    .game-controls {
      margin-top: 1rem;
      display: flex;
      justify-content: center;
      gap: 10px;
      flex-wrap: wrap;
    }
    
    .game-start-btn,
    .game-restart-btn {
      padding: 10px 24px;
      font-size: 16px;
      font-weight: bold;
      border: 2px solid #4a6cf7;
      border-radius: 8px;
      background: white;
      color: #4a6cf7;
      cursor: pointer;
      transition: all 0.2s ease;
      flex-shrink: 0;
    }
    
    .game-start-btn:hover,
    .game-restart-btn:hover {
      background: #4a6cf7;
      color: white;
      transform: scale(1.05);
    }
    
    .game-start-btn:active,
    .game-restart-btn:active {
      transform: scale(0.95);
    }
    
    /* 夜间模式 */
    body.dark-mode .game-start-btn,
    body.dark-mode .game-restart-btn {
      background: #343a40;
      border-color: #8bb7f7;
      color: #8bb7f7;
    }
    
    body.dark-mode .game-start-btn:hover,
    body.dark-mode .game-restart-btn:hover {
      background: #8bb7f7;
      color: #343a40;
    }
    
    /* 调整贪吃蛇游戏布局 */
    #snake-game {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    
    #snake-game canvas {
      order: 1;
    }
    
    #snake-game .snake-controls {
      order: 2;
      margin-top: 1rem;
    }
  `;
  
  document.head.appendChild(style);
})();
