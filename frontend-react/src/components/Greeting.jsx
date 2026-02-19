import { useState } from 'react';

function Greeting() {
  const [name, setName] = useState('홍길동');

  function changeName() {
    setName('김철수');
  }

  return (
    <div className="card p-4">
      <h1>안녕하세요, {name}님!</h1>
      <p className="text-muted">오늘의 방문을 환영합니다.</p>
      <button className="btn btn-primary" onClick={changeName}>이름 변경</button>
    </div>
  );
}

export default Greeting;
