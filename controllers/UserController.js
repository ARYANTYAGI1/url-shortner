const User = require('../models/User');
const bcrypt = require('bcryptjs');
const { uuid } = require('uuidv4');
const { setUserInSessionMap } = require('../utils/auth');
const { generateToken } = require('../utils/auth2');

module.exports = {
  register: async function(req, res) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Missing Required Fields', data: null });
      }
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await User.create({
        email: email,
        password: hashedPassword
      })
      return res.status(201).json({ success: true, message: 'Signup Success', data: user });
    } catch (error) {
      return res.status(500).json({ success: false, message: 'Internal Server Error', data: null })
    }
  },
  login: async function(req, res) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Missing Required Fields', data: null });
      }
      const user = await User.findOne({ email: email }).lean();
      if (!user) return res.status(404).json({ success: false, message: 'User Not Registered with Us.', data: null });
      const isMatch = await bcrypt.compare(password, user.password)
      if (user && !isMatch) return res.status(401).json({ success: false, message: 'Invalid Email or Password.', data: null });
      // Session Based
      // const sessionId = uuid();
      // setUserInSessionMap(sessionId, user);

      // JWT Based
      const token = generateToken(user);
      console.log(token);
      return res.status(201).json({ success: true, message: 'Login Success', data: user, token: token });
    } catch (error) {
      return res.status(500).json({ success: false, message: 'Internal Server Error', data: null })
    }
  },
  uploadProfiePicture: async function(req, res) {
    try {
      console.log('Req.files', req.file)
      await User.updateOne({ _id: req.user.id }, { $set: { avtaar: req.file.path }})
      return res.status(201).json({ success: true, message: 'Success', data: null });
    } catch (error) {
      return res.status(500).json({ success: false, message: 'Internal Server Error', data: null })
    }
  }
}