const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return next({ status: 401, message: 'Authorization token missing' });
  }

  const token = authHeader.split(' ')[1];
  if (!token) {
    return next({ status: 401, message: 'Authorization token missing' });
  }

  try {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error('JWT_SECRET is not defined');
    }

    const decoded = jwt.verify(token, secret);
    req.user = {
      id: decoded.userId,
      companyId: decoded.companyId,
      roleId: decoded.roleId
    };
    next();
  } catch (err) {
    next({ status: 401, message: 'Invalid or expired token' });
  }
};
