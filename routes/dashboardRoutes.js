const router = require('express').Router();
const auth = require('../middleware/auth');
const { getSummary, categorySummary } = require('../controllers/dashboardController');

router.get('/summary', auth, getSummary);
router.get('/category', auth, categorySummary);

module.exports = router;