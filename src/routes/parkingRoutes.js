const express = require('express');
const router = express.Router();
const controller = require('../controllers/ParkingController');

router.post('/park', controller.park);
router.post('/exit', controller.exit);

module.exports = router;