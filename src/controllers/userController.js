const User = require('../models/User');

// 获取所有用户
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// 按 username 获取用户
exports.getUserByUsername = async (req, res) => {
  try {
    const { username } = req.params;
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(404).json({ success: false, error: '用户不存在' });
    }
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// 按 _id 获取用户
exports.getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ success: false, error: '用户不存在' });
    }
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// 获取所有职位类型
exports.getAllJobs = async (req, res) => {
  try {
    const jobs = await User.distinct('job');
    res.status(200).json({ success: true, data: jobs });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// 按 userId 范围获取用户
exports.getUsersByUserIdRange = async (req, res) => {
  try {
    const { minId, maxId } = req.query;
    if (!minId || !maxId || isNaN(Number(minId)) || isNaN(Number(maxId))) {
      return res.status(400).json({ success: false, error: '请传入有效的 minId 和 maxId' });
    }
    const users = await User.find({
      userId: { $gte: Number(minId), $lte: Number(maxId) }
    });
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
// 新增：创建用户（处理 POST 请求）
exports.createUser = async (req, res) => {
  try {
    // 基于请求体数据创建新用户
    const newUser = new User(req.body);
    // 保存到 MongoDB
    await newUser.save();
    // 返回 201 状态码（创建成功）和用户数据
    res.status(201).json({ success: true, data: newUser });
  } catch (error) {
    // 若参数错误（如 username 重复），返回 400 错误
    res.status(400).json({ success: false, error: error.message });
  }
};