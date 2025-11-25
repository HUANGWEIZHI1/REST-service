const express = require('express');
require('dotenv').config({ path: `.env.${process.env.NODE_ENV}` });

const morgan = require('morgan');
const helmet = require('helmet');
const bodyParser = require('body-parser');
const { notFound, errorHandler } = require('./middlewares');
// 1. 已引入的请求时间中间件
const requestTimeMiddleware = require('./middlewares/requestTime');

// 2. 引入 User 路由（新增这行）
const users = require('./routes/users');
// 保留原有 Employees 路由
//const employees = require('./routes/employees');

const app = express();

// 注册全局中间件（请求时间中间件 + 其他中间件）
app.use(requestTimeMiddleware); // 你的请求时间中间件
app.use(helmet());
app.use(morgan('dev'));
app.use(bodyParser.json());

// 3. 注册路由（先 Employees 路由，再 User 路由，顺序不影响功能）
//app.use('/api/employees', employees); // 原有路由
app.use('/api/users', users); // 新增 User 路由（就在这行！）

// 4. 错误处理中间件（必须在所有路由之后）
app.use(notFound);
app.use(errorHandler);

module.exports = app;