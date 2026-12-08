import { useEffect, useRef, useState } from 'react';

const HeroVideo = () => {
  const videosRef = useRef<HTMLVideoElement[]>([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const vids = videosRef.current.filter(Boolean);
    if (!vids.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let cur = 0;
    let switching = false;

    const play = (v: HTMLVideoElement) => {
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    };
    const next = () => {
      if (switching) return;
      switching = true;
      const a = vids[cur];
      cur = (cur + 1) % vids.length;
      const b = vids[cur];
      b.currentTime = 0;
      play(b);
      setCurrent(cur);
      setTimeout(() => {
        a.pause();
        switching = false;
      }, 1500);
    };
    const onTime = (e: Event) => {
      const v = e.target as HTMLVideoElement;
      if (v === vids[cur] && v.duration && v.currentTime > v.duration - 1.5)
        next();
    };
    const onEnded = (e: Event) => {
      const v = e.target as HTMLVideoElement;
      if (v === vids[cur]) next();
    };
    vids.forEach((v) => {
      v.addEventListener('timeupdate', onTime);
      v.addEventListener('ended', onEnded);
    });
    play(vids[0]);

    return () => {
      vids.forEach((v) => {
        v.removeEventListener('timeupdate', onTime);
        v.removeEventListener('ended', onEnded);
      });
    };
  }, []);

  return (
    <div className="hero-media" aria-hidden="true">
      <video
        ref={(el) => {
          if (el) videosRef.current[0] = el;
        }}
        className={current === 0 ? 'on' : undefined}
        muted
        playsInline
        preload="auto"
        poster="/assets/elara-hero-2.jpg"
      >
        <source src="/assets/elara-hero-2.mp4" type="video/mp4" />
      </video>
      <video
        ref={(el) => {
          if (el) videosRef.current[1] = el;
        }}
        className={current === 1 ? 'on' : undefined}
        muted
        playsInline
        preload="metadata"
      >
        <source src="/assets/elara-hero-3.mp4" type="video/mp4" />
      </video>
    </div>
  );
};

export default HeroVideo;
