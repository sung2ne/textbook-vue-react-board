function requireAdmin(req, res, next) {
  // auth 미들웨어가 먼저 실행되어 req.user가 설정되어 있어야 함
  if (!req.user) {
    return res.status(401).json({ error: '로그인이 필요합니다.' });
  }

  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: '관리자 권한이 필요합니다.' });
  }

  next();
}

module.exports = requireAdmin;
