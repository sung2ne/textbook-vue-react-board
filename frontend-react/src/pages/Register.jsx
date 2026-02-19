import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: '',
    password: '',
    passwordConfirm: ''
  });

  const [errors, setErrors] = useState({
    username: '',
    password: '',
    passwordConfirm: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));

    // 입력 시 에러 초기화
    setErrors(prev => ({ ...prev, [name]: '' }));
  }

  function validateUsername() {
    if (form.username.length < 3) {
      setErrors(prev => ({
        ...prev,
        username: '아이디는 3자 이상이어야 합니다.'
      }));
      return false;
    }
    return true;
  }

  function validatePassword() {
    if (form.password.length < 4) {
      setErrors(prev => ({
        ...prev,
        password: '비밀번호는 4자 이상이어야 합니다.'
      }));
      return false;
    }
    return true;
  }

  function validatePasswordConfirm() {
    if (form.password !== form.passwordConfirm) {
      setErrors(prev => ({
        ...prev,
        passwordConfirm: '비밀번호가 일치하지 않습니다.'
      }));
      return false;
    }
    return true;
  }

  function isValid() {
    return (
      form.username.length >= 3 &&
      form.password.length >= 4 &&
      form.password === form.passwordConfirm
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // 모든 필드 검증
    const validUsername = validateUsername();
    const validPassword = validatePassword();
    const validConfirm = validatePasswordConfirm();

    if (!validUsername || !validPassword || !validConfirm) return;

    setSubmitting(true);
    setError(null);

    try {
      await api.post('/auth/register', {
        username: form.username,
        password: form.password
      });

      alert('회원가입이 완료되었습니다. 로그인해주세요.');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || '회원가입에 실패했습니다.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="container py-4" style={{ maxWidth: '400px' }}>
      <h1>회원가입</h1>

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
            onBlur={validateUsername}
            required
            placeholder="3자 이상 입력하세요"
          />
          {errors.username && (
            <div className="text-danger small mt-1">{errors.username}</div>
          )}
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
            onBlur={validatePassword}
            required
            placeholder="4자 이상 입력하세요"
          />
          {errors.password && (
            <div className="text-danger small mt-1">{errors.password}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="passwordConfirm" className="form-label">비밀번호 확인</label>
          <input
            id="passwordConfirm"
            name="passwordConfirm"
            type="password"
            className="form-control"
            value={form.passwordConfirm}
            onChange={handleChange}
            onBlur={validatePasswordConfirm}
            required
            placeholder="비밀번호를 다시 입력하세요"
          />
          {errors.passwordConfirm && (
            <div className="text-danger small mt-1">{errors.passwordConfirm}</div>
          )}
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <button type="submit" className="btn btn-success w-100" disabled={submitting || !isValid()}>
          {submitting ? '가입 중...' : '회원가입'}
        </button>

        <p className="text-center mt-3">
          이미 계정이 있으신가요? <Link to="/login">로그인</Link>
        </p>
      </form>
    </div>
  );
}

export default Register;
