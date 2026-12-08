import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { REPORT_SETS, ReportDef } from '../data';

const SYM = (
  <span className="sym">
    <img src="/assets/elara-symbol.png" alt="" />
  </span>
);

const LABELS: Record<string, string> = {
  talk: 'View the Ready to Talk guide',
  staff: 'View the Staff Support Guide',
  insights: 'View the School Insights report',
  teacher: 'View the teacher report',
  whole: 'View the whole school report',
};

interface Props {
  setKey: 'ms' | 'tos';
  only?: string;
}

const ReportViewer = ({ setKey, only }: Props) => {
  const list = only
    ? REPORT_SETS[setKey].filter((r) => r.id === only)
    : REPORT_SETS[setKey];
  const compact = Boolean(only);

  const [cur, setCur] = useState(0);
  const [pg, setPg] = useState(0);
  const [lb, setLb] = useState<number | null>(null); // lightbox page index
  const thumbsRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const report: ReportDef = list[Math.min(cur, list.length - 1)];
  const isOpen = lb !== null && Boolean(report);

  const go = useCallback(
    (i: number) => {
      if (!report) return;
      const next = (i + report.pages.length) % report.pages.length;
      setPg(next);
      const thumbs = thumbsRef.current?.querySelectorAll('button');
      thumbs?.[next]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    },
    [report]
  );

  // Reset page when switching tabs
  useEffect(() => {
    setPg(0);
  }, [cur]);

  // Isolate lightbox: hide background page/navbar, lock scroll, and manage focus
  useEffect(() => {
    if (!isOpen) return;
    const prevFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const html = document.documentElement;
    const root = document.getElementById('root');

    html.classList.add('lb-open');
    root?.setAttribute('inert', '');
    root?.setAttribute('aria-hidden', 'true');

    const raf = requestAnimationFrame(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    });

    return () => {
      cancelAnimationFrame(raf);
      html.classList.remove('lb-open');
      root?.removeAttribute('inert');
      root?.removeAttribute('aria-hidden');
      prevFocus?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  // Lightbox keyboard controls
  useEffect(() => {
    if (!isOpen || !report) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLb(null);
      if (e.key === 'ArrowRight')
        setLb((v) => (v === null ? v : (v + 1) % report.pages.length));
      if (e.key === 'ArrowLeft')
        setLb((v) =>
          v === null ? v : (v - 1 + report.pages.length) % report.pages.length
        );
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen, report]);

  if (!report) return null;

  const openLb = (i: number) => setLb(i);

  const infoBlock = (
    <div className="rinfo">
      <h3>{report.title}</h3>
      <p className="lead">{report.lead}</p>
      <ul className="ticks">
        {report.points.map((p) => (
          <li key={p}>
            {SYM}
            {p}
          </li>
        ))}
      </ul>
      {report.foot && <p className="small">{report.foot}</p>}
    </div>
  );

  const lightbox =
    lb !== null && typeof document !== 'undefined'
      ? createPortal(
          <div
            className="lb open"
            role="dialog"
            aria-modal="true"
            aria-label={`${report.tab} viewer`}
            onClick={(e) => {
              if (e.target === e.currentTarget) setLb(null);
            }}
          >
            <button
              ref={closeBtnRef}
              type="button"
              className="nav-btn x"
              aria-label="Close"
              onClick={() => setLb(null)}
            >
              ✕
            </button>
            <button
              type="button"
              className="nav-btn p"
              aria-label="Previous page"
              onClick={() =>
                setLb((v) =>
                  v === null
                    ? v
                    : (v - 1 + report.pages.length) % report.pages.length
                )
              }
            >
              ‹
            </button>
            <figure>
              <img src={report.pages[lb]} alt={report.caps[lb]} />
              <figcaption className="lb-cap">
                {report.tab}: page {lb + 1} of {report.pages.length},{' '}
                {report.caps[lb]}
              </figcaption>
            </figure>
            <button
              type="button"
              className="nav-btn n"
              aria-label="Next page"
              onClick={() =>
                setLb((v) =>
                  v === null ? v : (v + 1) % report.pages.length
                )
              }
            >
              ›
            </button>
          </div>,
          document.body
        )
      : null;

  return (
    <div className="reports">
      {!compact && list.length > 1 && (
        <div className="rtabs" role="tablist">
          {list.map((r, i) => (
            <button
              key={r.id}
              type="button"
              role="tab"
              aria-selected={i === cur}
              onClick={() => setCur(i)}
            >
              {r.tab}
            </button>
          ))}
        </div>
      )}
      <div className="rview">
        {infoBlock}
        {compact ? (
          <div className="mini">
            <button
              type="button"
              className="mini-cover"
              aria-label={LABELS[report.id] || 'View the report'}
              onClick={() => openLb(0)}
            >
              <span className="mini-stack">
                <img src={report.pages[0]} alt="" />
              </span>
            </button>
            <button
              type="button"
              className="btn mini-btn"
              onClick={() => openLb(0)}
            >
              {LABELS[report.id] || 'View the report'}
            </button>
            <p className="illus">
              {report.pages.length} pages. Illustrative example with fictional
              data.
            </p>
          </div>
        ) : (
          <div>
            <div className="stage">
              <div
                className="page"
                tabIndex={0}
                role="button"
                aria-label="Open page full size"
                onClick={() => openLb(pg)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLb(pg);
                  }
                  if (e.key === 'ArrowRight') go(pg + 1);
                  if (e.key === 'ArrowLeft') go(pg - 1);
                }}
              >
                <img src={report.pages[pg]} alt={report.caps[pg]} />
              </div>
              <div className="stage-bar">
                <button
                  type="button"
                  className="nav-btn prev"
                  aria-label="Previous page"
                  onClick={() => go(pg - 1)}
                >
                  ‹
                </button>
                <span className="cap">
                  Page {pg + 1} of {report.pages.length}: {report.caps[pg]}
                </span>
                <button
                  type="button"
                  className="nav-btn next"
                  aria-label="Next page"
                  onClick={() => go(pg + 1)}
                >
                  ›
                </button>
              </div>
              <div className="thumbs" ref={thumbsRef}>
                {report.pages.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    aria-label={`Page ${i + 1}: ${report.caps[i]}`}
                    aria-current={i === pg}
                    onClick={() => go(i)}
                  >
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
            </div>
            <p className="illus">
              Illustrative example with fictional data.
            </p>
          </div>
        )}
      </div>
      {lightbox}
    </div>
  );
};

export default ReportViewer;
