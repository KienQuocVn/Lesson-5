const { getCollection } = require('../config/database');

// Tìm theo category
exports.findByCategory = async (req, res) => {
  const courses = getCollection();
  const { category } = req.params;
  const data = await courses.find({ category }).toArray();
  
  res.json({ 
    success: true,
    count: data.length, 
    courses: data 
  });
};

// Tìm theo credits >= minCredits
exports.findByMinCredits = async (req, res) => {
  const courses = getCollection();
  const minCredits = Number(req.params.minCredits);
  const data = await courses.find({ credits: { $gte: minCredits } }).toArray();
  
  res.json({ 
    success: true,
    count: data.length, 
    courses: data 
  });
};

// Tìm khóa học đang hoạt động
exports.findActiveCourses = async (req, res) => {
  const courses = getCollection();
  const data = await courses.find({ isActive: true }).toArray();
  
  res.json({ 
    success: true,
    count: data.length, 
    courses: data 
  });
};

// Tìm khóa học có sinh viên điểm cao
exports.findByHighScore = async (req, res) => {
  const courses = getCollection();
  const minScore = Number(req.params.minScore);
  const data = await courses.find({
    "students.score": { $gte: minScore }
  }).toArray();
  
  res.json({ 
    success: true,
    count: data.length, 
    courses: data 
  });
};

// Tìm khóa học có sinh viên tên X
exports.findByStudentName = async (req, res) => {
  const courses = getCollection();
  const { studentName } = req.params;
  const data = await courses.find({
    "students.name": studentName
  }).toArray();
  
  res.json({ 
    success: true,
    count: data.length, 
    courses: data 
  });
};

module.exports = exports;