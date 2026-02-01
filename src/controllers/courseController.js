const { getCollection } = require('../config/database');
const courseData = require('../models/courseData');

// Reset và thêm 10 courses
exports.resetCourses = async (req, res) => {
  const courses = getCollection();
  
  await courses.deleteMany({});
  await courses.insertMany(courseData);
  
  res.json({ 
    success: true,
    message: '✅ Inserted 10 courses successfully',
    count: courseData.length 
  });
};

// Lấy tất cả khóa học
exports.getAllCourses = async (req, res) => {
  const courses = getCollection();
  const data = await courses.find({}).toArray();
  
  res.json({ 
    success: true,
    count: data.length, 
    courses: data 
  });
};

// Tìm khóa học theo ID
exports.getCourseById = async (req, res) => {
  const courses = getCollection();
  const id = Number(req.params.id);
  const course = await courses.findOne({ courseId: id });

  if (!course) {
    return res.status(404).json({ 
      success: false,
      message: 'Course not found' 
    });
  }
  
  res.json({ 
    success: true,
    course 
  });
};

module.exports = exports;