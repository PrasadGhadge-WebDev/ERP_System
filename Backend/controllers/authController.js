const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Company, Role, User, ActivityLog } = require('../models');

const getClientIp = (req) => {
  const forwarded = req.headers['x-forwarded-for'];
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || 'unknown';
};

const signToken = (user) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not set');
  }

  const payload = {
    sub: user._id,
    company_id: user.company_id,
    role_id: user.role_id
  };

  return jwt.sign(payload, secret, {
    expiresIn: process.env.JWT_EXPIRE || '7d'
  });
};

const sanitizeUser = (userDoc) => {
  if (!userDoc) return null;
  const user = userDoc.toObject ? userDoc.toObject() : { ...userDoc };
  delete user.password;
  delete user.__v;
  return user;
};

const logActivity = async ({ userId, action, description, ip }) => {
  try {
    await ActivityLog.create({
      user_id: userId,
      module_name: 'Auth',
      action,
      description,
      ip_address: ip
    });
  } catch (err) {
    console.error('Activity log failed', err);
  }
};

const register = async (req, res, next) => {
  try {
    const { company = {}, user = {}, role = {} } = req.body;

    if (!company.company_name) {
      return res.status(400).json({ message: 'company.company_name is required' });
    }
    if (!user.name || !user.email || !user.password) {
      return res.status(400).json({ message: 'user.name, user.email, and user.password are required' });
    }

    const alreadyRegistered = await User.findOne({ email: user.email });
    if (alreadyRegistered) {
      return res.status(409).json({ message: 'Email already in use' });
    }

    const createdCompany = await Company.create({
      company_name: company.company_name,
      email: company.email,
      phone: company.phone,
      address: company.address,
      website: company.website,
      tax_number: company.tax_number,
      logo: company.logo,
      status: company.status || 'active'
    });

    const roleName = (role.role_name || 'Administrator').trim();
    let roleDoc = await Role.findOne({ role_name: roleName });
    if (!roleDoc) {
      roleDoc = await Role.create({
        role_name: roleName,
        description: role.description || 'Default administrator role'
      });
    }

    const passwordHash = await bcrypt.hash(user.password, 12);

    const createdUser = await User.create({
      company_id: createdCompany._id,
      role_id: roleDoc._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      password: passwordHash,
      profile_photo: user.profile_photo,
      status: user.status || 'active'
    });

    const token = signToken(createdUser);

    await logActivity({
      userId: createdUser._id,
      action: 'register',
      description: 'User completed first-time setup',
      ip: getClientIp(req)
    });

    res.status(201).json({
      message: 'Registration successful',
      token,
      company: createdCompany,
      user: sanitizeUser(createdUser)
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'email and password are required' });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    user.last_login = new Date();
    await user.save();

    const token = signToken(user);

    await logActivity({
      userId: user._id,
      action: 'login',
      description: 'User signed in',
      ip: getClientIp(req)
    });

    res.json({
      message: 'Login successful',
      token,
      user: sanitizeUser(user)
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login
};
