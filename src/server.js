const app = require('./app');
const mongoose = require('mongoose');
require('dotenv').config();

const port = process.env.PORT || 8080;
// 本地 MongoDB 连接地址（数据库会自动创建，无需手动建库）
const DB_URL = process.env.DB_URL || 'mongodb://localhost:27017/express-api-db';

// 连接 MongoDB
mongoose.connect(DB_URL)
  .then(() => console.log('Mongoose 数据库连接成功'))
  .catch(err => console.log('Mongoose 数据库连接失败：', err));

// 启动服务
app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});