const { getUser } = require("../service/auth");

function checkForAuthentication(req, res, next) {
  // const authHeadersValue = req.headers["authorization"];
  const tokenCookie = req.cookies?.token;
  req.user = null;
  if (!tokenCookie) {
    return next();
  }

  // const token = tokenCookie.split("Bearer ")[1];
  const token = tokenCookie;
  const user = getUser(token);

  req.user = user;
  return next();
}

// role = "ADMIN" OR "NORMAL"
function restricTo(roles = []) {
  return function (req, res, next) {
    if (!req.user) {
      return res.redirect("/login");
    }

    if (!roles.includes(req.user.role)) {
      return res.end("Unauthorised");
    }
    return next();
  };
}

module.exports = {
  checkForAuthentication,
  restricTo,
};
