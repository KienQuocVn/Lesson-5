const express = require('express');
const router = express.Router();
const { asyncHandler } = require('../middlewares/errorHandler');
const findController = require('../controllers/findController');

// Tìm theo category
router.get('/category/:category', asyncHandler(findController.findByCategory));

// Tìm theo credits
router.get('/credits/:minCredits', asyncHandler(findController.findByMinCredits));

// Tìm khóa học active
router.get('/active', asyncHandler(findController.findActiveCourses));

// Tìm theo điểm cao
router.get('/high-score/:minScore', asyncHandler(findController.findByHighScore));

// Tìm theo tên sinh viên
router.get('/student/:studentName', asyncHandler(findController.findByStudentName));

module.exports = router;