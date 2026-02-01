const { getCollection } = require('../config/database');

// Xóa khóa học theo ID
exports.deleteCourseById = async (req, res) => {
  const courses = getCollection();
  const id = Number(req.params.id);
  const result = await courses.deleteOne({ courseId: id });

  if (result.deletedCount === 0) {
    return res.status(404).json({ 
      success: false,
      message: 'Course not found' 
    });
  }

  res.json({ 
    success: true,
    message: '✅ Course deleted', 
    deletedCount: result.deletedCount 
  });
};

// Xóa khóa học inactive
exports.deleteInactiveCourses = async (req, res) => {
  const courses = getCollection();
  const result = await courses.deleteMany({ isActive: false });
  
  res.json({ 
    success: true,
    message: '✅ Deleted inactive courses', 
    deletedCount: result.deletedCount 
  });
};

// Xóa khóa học không có sinh viên
exports.deleteEmptyCourses = async (req, res) => {
  const courses = getCollection();
  
  const result = await courses.deleteMany({ 
    $or: [
      { students: { $size: 0 } },
      { students: { $exists: false } }
    ]
  });
  
  res.json({ 
    success: true,
    message: '✅ Deleted courses without students', 
    deletedCount: result.deletedCount 
  });
};

// Xóa toàn bộ collection
exports.dropCollection = async (req, res) => {
  const courses = getCollection();
  const result = await courses.deleteMany({});
  
  res.json({ 
    success: true,
    message: '✅ Dropped entire collection', 
    deletedCount: result.deletedCount 
  });
};

module.exports = exports;