import { useEffect, useState } from 'react';

export interface SubNavItem {
  id: string;
  label: string;
}

const SubNav = ({ items }: { items: SubNavItem[] }) => {
  const [active, setActive] = useState<string>('');

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(en.target.id);
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [items]);

  return (
    <div className="subnav">
      <div className="wrap">
        {items.map((i) => (
          <a
            key={i.id}
            href={`#${i.id}`}
            aria-current={active === i.id}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(i.id)?.scrollIntoView({
                behavior: 'smooth',
              });
              history.replaceState(null, '', `#${i.id}`);
            }}
          >
            {i.label}
          </a>
        ))}
      </div>
    </div>
  );
};

export default SubNav;
