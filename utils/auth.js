const sessionMap = new Map();

function setUserInSessionMap(sessionId, user) {
  sessionMap.set(sessionId, user);
}

function getUserFromSessionMap(sessionId) {
  return sessionMap.get(sessionId);
}

module.exports = {
  setUserInSessionMap,
  getUserFromSessionMap
}