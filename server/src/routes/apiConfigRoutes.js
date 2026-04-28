const express = require('express');
const router = express.Router();
const {
  getApis,
  getApiById,
  createApi,
  updateApi,
  deleteApi,
  toggleApiStatus,
  getDashboardStats
} = require('../controllers/apiConfigController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/stats', getDashboardStats);
router.route('/').get(getApis).post(createApi);
router.route('/:id').get(getApiById).put(updateApi).delete(deleteApi);
router.put('/:id/toggle', toggleApiStatus);

module.exports = router;
