import { useEffect, useState } from 'react';

const ComfortToggle = () => {
  const [on, setOn] = useState(false);

  useEffect(() => {
    try {
      setOn(localStorage.getItem('elara-comfort') === '1');
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('comfort', on);
    try {
      if (on) localStorage.setItem('elara-comfort', '1');
      else localStorage.removeItem('elara-comfort');
    } catch {
      /* ignore */
    }
  }, [on]);

  return (
    <button
      className="comfort-toggle"
      aria-pressed={on}
      title="Larger text and more spacing"
      onClick={() => setOn((v) => !v)}
    >
      Aa Easier reading
    </button>
  );
};

export default ComfortToggle;
