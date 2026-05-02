const requireAdmin = (req, res, next) => {
  const ADMIN_ID = process.env.ADMIN_ID || 'admin';
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admi';

  const adminId = req.header('x-admin-id');
  const adminPassword = req.header('x-admin-password');

  if (adminId === ADMIN_ID && adminPassword === ADMIN_PASSWORD) {
    next();
    return;
  }

  res.status(401).json({ success: false, message: 'Invalid admin credentials.' });
};

module.exports = { requireAdmin };
