const { getCollection } = require('../config/database');

// Cập nhật credits
exports.updateCredits = async (req, res) => {
  const courses = getCollection();
  const id = Number(req.params.id);
  const { credits } = req.body;

  const result = await courses.updateOne(
    { courseId: id },
    { $set: { credits } }
  );

  if (result.matchedCount === 0) {
    return res.status(404).json({ 
      success: false,
      message: 'Course not found' 
    });
  }

  res.json({ 
    success: true,
    message: `✅ Credits updated to ${credits}`, 
    modifiedCount: result.modifiedCount 
  });
};

// Deactivate khóa học cũ
exports.deactivateOldCourses = async (req, res) => {
  const courses = getCollection();
  
  const result = await courses.updateMany(
    { startDate: { $lt: new Date("2024-01-01") } },
    { $set: { isActive: false } }
  );

  res.json({ 
    success: true,
    message: '✅ Deactivated old courses', 
    modifiedCount: result.modifiedCount 
  });
};

// Thêm timestamp
exports.addTimestamp = async (req, res) => {
  const courses = getCollection();
  
  const result = await courses.updateMany(
    {},
    { $set: { updatedAt: new Date() } }
  );

  res.json({ 
    success: true,
    message: '✅ Added updatedAt field', 
    modifiedCount: result.modifiedCount 
  });
};

// Cập nhật điểm sinh viên
exports.updateStudentScore = async (req, res) => {
  const courses = getCollection();
  const courseId = Number(req.params.courseId);
  const studentId = Number(req.params.studentId);
  const { score } = req.body;

  const result = await courses.updateOne(
    { 
      courseId: courseId,
      "students.studentId": studentId 
    },
    { 
      $set: { "students.$.score": score }
    }
  );

  if (result.matchedCount === 0) {
    return res.status(404).json({ 
      success: false,
      message: 'Course or student not found' 
    });
  }

  res.json({ 
    success: true,
    message: `✅ Updated score to ${score}`, 
    modifiedCount: result.modifiedCount 
  });
};

module.exports = exports;