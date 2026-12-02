import { useEffect, useState } from 'react';
import { getCourse } from './openings/courses';
import { CoursePage } from './pages/CoursePage';
import { Home } from './pages/Home';

function useHash() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const onChange = () => {
      setHash(window.location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return hash;
}

export function App() {
  const hash = useHash();
  const match = hash.match(/^#\/course\/([\w-]+)/);
  const course = match ? getCourse(match[1]) : undefined;

  return (
    <div className="app">
      <nav className="nav">
        <a href="#/" className="nav__brand">
          <span className="nav__logo">♞</span> Opening Trainer
        </a>
      </nav>
      <main className="content">{course?.tree ? <CoursePage key={course.id} course={course} /> : <Home />}</main>
    </div>
  );
}
