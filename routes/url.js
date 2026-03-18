const express = require('express');
const router = express.Router();
const UrlController = require('../controllers/UrlController');
// const { validateUser }= require('../middlewares/auth');
const { validateUser }= require('../middlewares/auth2');

router.post('/', validateUser, UrlController.generateShortUrl);
router.get('/clicks/insights', validateUser, UrlController.getInsights);
router.get('/:id', UrlController.redirectToOriginalUrl);

module.exports = router;