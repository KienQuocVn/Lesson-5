const express = require('express');
const router = express.Router();
const { asyncHandler } = require('../middlewares/errorHandler');
const courseController = require('../controllers/courseController');

// Reset data
router.post('/reset', asyncHandler(courseController.resetCourses));

// Get all courses
router.get('/', asyncHandler(courseController.getAllCourses));

// Get course by ID
router.get('/:id', asyncHandler(courseController.getCourseById));

module.exports = router;