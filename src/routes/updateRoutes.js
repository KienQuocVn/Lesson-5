const express = require('express');
const router = express.Router();
const { asyncHandler } = require('../middlewares/errorHandler');
const updateController = require('../controllers/updateController');

// Update credits
router.put('/:id/credits', asyncHandler(updateController.updateCredits));

// Deactivate old courses
router.put('/deactivate-old', asyncHandler(updateController.deactivateOldCourses));

// Add timestamp
router.put('/add-timestamp', asyncHandler(updateController.addTimestamp));

// Update student score
router.put(
  '/:courseId/students/:studentId/score', 
  asyncHandler(updateController.updateStudentScore)
);

module.exports = router;