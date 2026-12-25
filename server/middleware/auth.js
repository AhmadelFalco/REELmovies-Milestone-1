function requireAuth(req, res, next) {    // protects the routes from unauthenicated users ( unlogged )
  if (req.session && req.session.userId) {
    next();
  } else {
    return res.status(401).json({ error: 'Authentication required. Please log in.' });
  }
}

module.exports = requireAuth;
