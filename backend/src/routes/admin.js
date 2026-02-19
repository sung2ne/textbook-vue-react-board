const express = require('express');
const router = express.Router();
const db = require('../database');
const requireAuth = require('../middleware/auth');
const requireAdmin = require('../middleware/admin');

// 모든 관리자 API는 인증 + 관리자 권한 필요
router.use(requireAuth);
router.use(requireAdmin);

// 전체 회원 목록 조회
router.get('/users', (req, res) => {
  db.all(
    'SELECT id, username, role, created_at FROM users ORDER BY created_at DESC',
    [],
    (err, users) => {
      if (err) {
        return res.status(500).json({ error: '회원 목록을 가져올 수 없습니다.' });
      }
      res.json(users);
    }
  );
});

// 회원 삭제 (강제 탈퇴)
router.delete('/users/:id', (req, res) => {
  const userId = req.params.id;

  // 자기 자신은 삭제 불가
  if (parseInt(userId) === req.user.id) {
    return res.status(400).json({ error: '자신의 계정은 삭제할 수 없습니다.' });
  }

  db.run('DELETE FROM users WHERE id = ?', [userId], function(err) {
    if (err) {
      return res.status(500).json({ error: '회원 삭제에 실패했습니다.' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: '회원을 찾을 수 없습니다.' });
    }

    // 해당 회원의 게시글도 삭제 (선택 사항)
    db.run('DELETE FROM posts WHERE author_id = ?', [userId]);

    res.json({ message: '회원이 삭제되었습니다.' });
  });
});

// 전체 게시글 목록 (관리자용)
router.get('/posts', (req, res) => {
  db.all(
    `SELECT p.*, u.username as author
     FROM posts p
     LEFT JOIN users u ON p.author_id = u.id
     ORDER BY p.created_at DESC`,
    [],
    (err, posts) => {
      if (err) {
        return res.status(500).json({ error: '게시글 목록을 가져올 수 없습니다.' });
      }
      res.json(posts);
    }
  );
});

// 게시글 강제 삭제 (작성자 무관)
router.delete('/posts/:id', (req, res) => {
  const postId = req.params.id;

  db.run('DELETE FROM posts WHERE id = ?', [postId], function(err) {
    if (err) {
      return res.status(500).json({ error: '게시글 삭제에 실패했습니다.' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: '게시글을 찾을 수 없습니다.' });
    }
    res.json({ message: '게시글이 삭제되었습니다.' });
  });
});

module.exports = router;
