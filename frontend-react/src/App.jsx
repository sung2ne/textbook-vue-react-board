import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PostList from './pages/PostList';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/posts" replace />} />
        <Route path="/posts" element={<PostList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
