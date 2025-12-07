const express = require('express');
const router = express.Router();
const supplyController = require('../../controllers/supplyController');
const { protect, authorize } = require('../../middleware/authMiddleware');

// All routes require authentication
router.use(protect);

// Statistics route
router.get('/stats', supplyController.getSupplyStats);

// CRUD routes
router
  .route('/')
  .get(supplyController.getAllSupplies)
  .post(authorize('admin'), supplyController.createSupply);

router
  .route('/:id')
  .get(supplyController.getSupplyById)
  .put(authorize('admin'), supplyController.updateSupply)
  .delete(authorize('admin'), supplyController.deleteSupply);

module.exports = router;
