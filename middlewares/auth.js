const { getUserFromSessionMap } = require('../utils/auth');

function validateUser(req, res, next) {
  const sessionId = req.body.sessionId;
  if (!sessionId) return res.status(403).json({ success: false, message: 'Login Required'});
  const user = getUserFromSessionMap(sessionId);
  if (!user) return res.status(403).json({ success: false, message: 'Session Expired or Invalid'});
  req.user = user;
  next();
}

module.exports = {
  validateUser
}