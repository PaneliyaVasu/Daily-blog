const { validateTokenForUser } = require("../services/authentication");

function checkForAuthenticationCookie(cookieName) {
  return (req, res, next) => {
    const tokenCookieValue = req.cookies[cookieName];
    if (!tokenCookieValue) {
      return next();
    }
    try {
      const userPayload = validateTokenForUser(tokenCookieValue);
      req.user = userPayload;
    } catch (error) {
      // Token is invalid, continue without user
    }
    return next();
  };
}

module.exports = { checkForAuthenticationCookie };
