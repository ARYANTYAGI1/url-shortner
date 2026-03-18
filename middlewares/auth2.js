const { verifyToken } = require('../utils/auth2');

function validateUser(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(400).json({ success: false, message: 'Missing Auth Headers', data: null });
    const token = authHeader.split(" ")[1];
    if (!token) return res.status(400).json({ success: false, message: 'Token is Missing', data: null });
    const decoded = verifyToken(token);
    if (!decoded) {
      console.log('Error in Decoded')
      return false
    }
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Internal Sever', data: null });
  }
}

module.exports = {
  validateUser
}