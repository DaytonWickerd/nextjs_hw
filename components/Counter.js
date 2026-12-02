'use client';

import { useState } from 'react';

export default function Counter({ step = 1, color = '#2563eb' }) {
  const [count, setCount] = useState(0);

  function handleClick() {
    const next = count + step;
    setCount(next > 10 ? 0 : next);
  }

  return (
    <div className="card">
      <p className="count">Count: {count}</p>
      <button
        type="button"
        onClick={handleClick}
        style={{ backgroundColor: color, color: 'white' }}
        className="btn"
      >
        Add {step}
      </button>
    </div>
  );
}
