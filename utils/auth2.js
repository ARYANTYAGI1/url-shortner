const jwt = require('jsonwebtoken');
const secretKey = 'Aryan@123!'

function generateToken(user) {
  const payload = {
    id: user._id,
    email: user.email
  }
  return jwt.sign(payload,secretKey, { expiresIn: '24h'});
}

function verifyToken(token) {
  try {
    return jwt.verify(token, secretKey);
  } catch (error) {
    console.log(error, 'Error in Verify Token');
    return null;
  }
}

module.exports = {
  generateToken,
  verifyToken,
}
