const express = require('express');
const router = express.Router();
const { validateUser }= require('../middlewares/auth2');
const multer  = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './uploads');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    
    const ext = path.extname(file.originalname); // ✅ keep extension
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  }
});

const upload = multer({ storage: storage })
const UserController = require('../controllers/UserController');

router.post('/', UserController.register)
router.post('/login', UserController.login)
router.put('/upload-profile', validateUser, upload.single('avatar'), UserController.uploadProfiePicture)

module.exports = router;