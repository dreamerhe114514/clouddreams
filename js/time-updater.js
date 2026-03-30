// ===========================================
// Time Updater Script
// 时间更新脚本
// 包含倒计时和博客运行时间更新功能
// ===========================================

// DOM Ready
// 当DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  // 初始化新年倒计时
  initNewYearCountdown();
  
  // 初始化博客运行时间
  initBlogAge();
});

// ===========================================
// New Year Countdown
// 新年倒计时
// ===========================================
function initNewYearCountdown() {
  // 目标日期：下一年的1月1日
  const now = new Date();
  const nextYear = now.getFullYear() + 1;
  const targetDate = new Date(nextYear, 0, 1, 0, 0, 0);
  
  // 更新倒计时
  function updateCountdown() {
    const now = new Date();
    const timeLeft = targetDate - now;
    
    if (timeLeft > 0) {
      const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
      const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
      
      // 更新DOM，添加元素存在性检查
      const daysElement = document.getElementById('days');
      const hoursElement = document.getElementById('hours');
      const minutesElement = document.getElementById('minutes');
      const secondsElement = document.getElementById('seconds');
      
      if (daysElement) daysElement.textContent = String(days).padStart(2, '0');
      if (hoursElement) hoursElement.textContent = String(hours).padStart(2, '0');
      if (minutesElement) minutesElement.textContent = String(minutes).padStart(2, '0');
      if (secondsElement) secondsElement.textContent = String(seconds).padStart(2, '0');
    } else {
      // 倒计时结束，重置为下一年
      targetDate.setFullYear(targetDate.getFullYear() + 1);
      updateCountdown();
    }
  }
  
  // 立即更新一次
  updateCountdown();
  
  // 每秒更新一次
  setInterval(updateCountdown, 1000);
}

// ===========================================
// Blog Age
// 博客运行时间
// ===========================================
function initBlogAge() {
  // 博客创建日期：2024年1月1日
  const blogCreationDate = new Date(2024, 0, 1, 0, 0, 0);
  
  // 更新博客运行时间
  function updateBlogAge() {
    const now = new Date();
    const timeElapsed = now - blogCreationDate;
    
    const days = Math.floor(timeElapsed / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeElapsed % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeElapsed % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeElapsed % (1000 * 60)) / 1000);
    
    // 更新DOM，添加元素存在性检查
    const blogDaysElement = document.getElementById('blog-days');
    const blogHoursElement = document.getElementById('blog-hours');
    const blogMinutesElement = document.getElementById('blog-minutes');
    const blogSecondsElement = document.getElementById('blog-seconds');
    
    if (blogDaysElement) blogDaysElement.textContent = String(days).padStart(3, '0');
    if (blogHoursElement) blogHoursElement.textContent = String(hours).padStart(2, '0');
    if (blogMinutesElement) blogMinutesElement.textContent = String(minutes).padStart(2, '0');
    if (blogSecondsElement) blogSecondsElement.textContent = String(seconds).padStart(2, '0');
  }
  
  // 立即更新一次
  updateBlogAge();
  
  // 每秒更新一次
  setInterval(updateBlogAge, 1000);
}
