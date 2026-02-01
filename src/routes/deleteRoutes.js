const express = require('express');
const router = express.Router();
const { asyncHandler } = require('../middlewares/errorHandler');
const deleteController = require('../controllers/deleteController');

// Delete by ID
router.delete('/:id', asyncHandler(deleteController.deleteCourseById));

// Delete inactive
router.delete('/inactive/all', asyncHandler(deleteController.deleteInactiveCourses));

// Delete empty
router.delete('/empty/all', asyncHandler(deleteController.deleteEmptyCourses));

// Drop collection
router.delete('/all/drop', asyncHandler(deleteController.dropCollection));

module.exports = router;