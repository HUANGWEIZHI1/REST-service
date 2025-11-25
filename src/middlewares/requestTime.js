// src/middlewares/requestTime.js
// 格式化时间为：YYYY-MM-DD HH:mm:ss（例如：2025-11-18 14:30:25）
const formatTime = (date) => {
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false // 24小时制
  });
};

// 中间件核心逻辑：给响应头添加请求到达时间
const requestTimeMiddleware = (req, res, next) => {
  const arriveTime = formatTime(new Date());
  res.setHeader('X-Request-Arrived-Time', arriveTime); // 响应头字段名固定
  next(); // 继续执行后续路由/控制器（必须写，否则请求会卡住）
};

module.exports = requestTimeMiddleware;