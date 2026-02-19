import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';

function PostEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({ title: '', content: '' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPost() {
      try {
        const response = await api.get(`/posts/${id}`);
        setForm({
          title: response.data.title,
          content: response.data.content
        });
      } catch (err) {
        setError('게시글을 찾을 수 없습니다.');
      } finally {
        setLoading(false);
      }
    }
    fetchPost();
  }, [id]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const token = localStorage.getItem('token');
      await api.put(`/posts/${id}`, form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      navigate(`/posts/${id}`);
    } catch (err) {
      setError(err.response?.data?.error || '수정에 실패했습니다.');
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <div className="text-center py-5 text-muted">불러오는 중...</div>;

  return (
    <div className="container py-4" style={{ maxWidth: '800px' }}>
      <h1 className="mb-4">게시글 수정</h1>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">제목</label>
          <input
            id="title"
            name="title"
            type="text"
            className="form-control"
            value={form.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="content" className="form-label">내용</label>
          <textarea
            id="content"
            name="content"
            className="form-control"
            value={form.content}
            onChange={handleChange}
            required
            rows={10}
          />
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <div className="d-flex gap-2 justify-content-end">
          <button type="button" className="btn btn-outline-secondary" onClick={() => navigate(-1)}>취소</button>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? '수정 중...' : '수정'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default PostEdit;
