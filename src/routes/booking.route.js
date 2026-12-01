const { Router } = require('express');
const {booking} = require('../controllers/booking.controller');
const authenticate = require('../middlewares/auth.middleware')

const { route } = require('../app');

const router = Router();

router.post('/', authenticate,booking);

module.exports = router;
