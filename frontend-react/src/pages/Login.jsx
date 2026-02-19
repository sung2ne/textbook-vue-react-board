import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ username: '', password: '' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const result = await login(form.username, form.password);

    if (result.success) {
      navigate('/posts');
    } else {
      setError(result.error);
    }

    setSubmitting(false);
  }

  return (
    <div className="container py-4" style={{ maxWidth: '400px' }}>
      <h1>로그인</h1>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="username" className="form-label">아이디</label>
          <input
            id="username"
            name="username"
            type="text"
            className="form-control"
            value={form.username}
            onChange={handleChange}
            required
            placeholder="아이디를 입력하세요"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label">비밀번호</label>
          <input
            id="password"
            name="password"
            type="password"
            className="form-control"
            value={form.password}
            onChange={handleChange}
            required
            placeholder="비밀번호를 입력하세요"
          />
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <button type="submit" className="btn btn-primary w-100" disabled={submitting}>
          {submitting ? '로그인 중...' : '로그인'}
        </button>

        <p className="text-center mt-3">
          계정이 없으신가요? <Link to="/register">회원가입</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
