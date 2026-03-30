// 控制台启动效果
(function() {
  // 检查是否在浏览器环境中
  if (typeof window !== 'undefined' && window.console) {
    // 清除控制台
    console.clear();
    
    // 启动时间
    const startTime = new Date().toLocaleString('zh-CN');
    
    // 启动信息
    const startupMessages = [
      `%c✦ 云梦主题启动中 ✦`,
      `%c启动时间: ${startTime}`,
      `%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `%c主题名称: 云梦 (CloudDream)`,
      `%c主题版本: 1.0.0`,
      `%c主题作者: DreamerHe`,
      `%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `%c欢迎使用云梦主题！`,
      `%c祝您的博客之旅愉快～`,
      `%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `%c访问地址: http://localhost:4001/`,
      `%c停止服务: Ctrl+C`,
      `%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`
    ];
    
    // 样式
    const styles = [
      'color: #4a9eff; font-size: 16px; font-weight: bold; text-align: center;',
      'color: #666; font-size: 12px;',
      'color: #ccc;',
      'color: #4a9eff;',
      'color: #4a9eff;',
      'color: #4a9eff;',
      'color: #ccc;',
      'color: #4caf50; font-weight: bold;',
      'color: #4caf50;',
      'color: #ccc;',
      'color: #ff9800; font-weight: bold;',
      'color: #ff9800;',
      'color: #ccc;'
    ];
    
    // 输出启动信息
    startupMessages.forEach((message, index) => {
      console.log(message, styles[index]);
    });
    
    // F12 开发者工具标识
    console.log('%c云梦主题 %cF12 开发者工具', 'color: #4a9eff; font-size: 14px; font-weight: bold;', 'color: #666; font-size: 12px;');
    
    // 额外的装饰信息
    console.log('%c☁️  云朵装饰已加载', 'color: #90caf9;');
    console.log('%c✨  星星效果已加载', 'color: #ffeb3b;');
    console.log('%c🌈  鼠标轨迹已加载', 'color: #ba68c8;');
    console.log('%c🌙  日夜模式已加载', 'color: #7986cb;');
  }
})();

// Hexo 命令启动提示
if (typeof process !== 'undefined' && process.env.HEXO_VERSION) {
  // 在 Node.js 环境中运行（Hexo 命令行）
  console.log('');
  console.log('===========================================');
  console.log('✦ 云梦主题 (CloudDream) 启动提示 ✦');
  console.log('===========================================');
  console.log('🚀  服务器启动中...');
  console.log('🌐  访问地址: http://localhost:4001/');
  console.log('🛑  停止服务: Ctrl+C');
  console.log('===========================================');
  console.log('');
}