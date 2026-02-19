import { Router } from 'express';
import { db } from '../database.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

// 게시글 목록 조회 (누구나)
router.get('/', (req, res) => {
  try {
    const posts = db.prepare(`
      SELECT
        posts.id,
        posts.title,
        posts.content,
        posts.created_at,
        posts.updated_at,
        users.username as author
      FROM posts
      JOIN users ON posts.author_id = users.id
      ORDER BY posts.created_at DESC
    `).all();

    res.json(posts);
  } catch (error) {
    console.error('게시글 목록 조회 오류:', error);
    res.status(500).json({ error: '서버 오류가 발생했습니다' });
  }
});

// 게시글 상세 조회 (누구나)
router.get('/:id', (req, res) => {
  try {
    const post = db.prepare(`
      SELECT
        posts.id,
        posts.title,
        posts.content,
        posts.created_at,
        posts.updated_at,
        posts.author_id,
        users.username as author
      FROM posts
      JOIN users ON posts.author_id = users.id
      WHERE posts.id = ?
    `).get(req.params.id);

    if (!post) {
      return res.status(404).json({ error: '게시글을 찾을 수 없습니다' });
    }

    res.json(post);
  } catch (error) {
    console.error('게시글 상세 조회 오류:', error);
    res.status(500).json({ error: '서버 오류가 발생했습니다' });
  }
});

// 게시글 작성 (로그인 필요)
router.post('/', authMiddleware, (req, res) => {
  try {
    const { title, content } = req.body;
    const authorId = req.user.userId;

    if (!title || !content) {
      return res.status(400).json({ error: '제목과 내용을 입력해주세요' });
    }

    const result = db.prepare(`
      INSERT INTO posts (title, content, author_id) VALUES (?, ?, ?)
    `).run(title, content, authorId);

    res.status(201).json({
      message: '게시글이 작성되었습니다',
      postId: result.lastInsertRowid
    });
  } catch (error) {
    console.error('게시글 작성 오류:', error);
    res.status(500).json({ error: '서버 오류가 발생했습니다' });
  }
});

// 게시글 수정 (작성자만)
router.put('/:id', authMiddleware, (req, res) => {
  try {
    const { title, content } = req.body;
    const postId = req.params.id;
    const userId = req.user.userId;

    // 게시글 존재 여부 및 작성자 확인
    const post = db.prepare('SELECT author_id FROM posts WHERE id = ?').get(postId);
    if (!post) {
      return res.status(404).json({ error: '게시글을 찾을 수 없습니다' });
    }
    if (post.author_id !== userId) {
      return res.status(403).json({ error: '수정 권한이 없습니다' });
    }

    db.prepare(`
      UPDATE posts SET title = ?, content = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?
    `).run(title, content, postId);

    res.json({ message: '게시글이 수정되었습니다' });
  } catch (error) {
    console.error('게시글 수정 오류:', error);
    res.status(500).json({ error: '서버 오류가 발생했습니다' });
  }
});

// 게시글 삭제 (작성자만)
router.delete('/:id', authMiddleware, (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user.userId;

    // 게시글 존재 여부 및 작성자 확인
    const post = db.prepare('SELECT author_id FROM posts WHERE id = ?').get(postId);
    if (!post) {
      return res.status(404).json({ error: '게시글을 찾을 수 없습니다' });
    }
    if (post.author_id !== userId) {
      return res.status(403).json({ error: '삭제 권한이 없습니다' });
    }

    db.prepare('DELETE FROM posts WHERE id = ?').run(postId);

    res.json({ message: '게시글이 삭제되었습니다' });
  } catch (error) {
    console.error('게시글 삭제 오류:', error);
    res.status(500).json({ error: '서버 오류가 발생했습니다' });
  }
});

export default router;
