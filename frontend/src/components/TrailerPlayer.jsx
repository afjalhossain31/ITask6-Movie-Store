import { useEffect, useState, useMemo } from 'react';

export default function TrailerPlayer({ movie, onClose }) {
  const duration = 10000; // 10 seconds trailer preview
  const [elapsed, setElapsed] = useState(0);

  // প্রতিটি মুভির জন্য আলাদা deterministic ব্যাকগ্রাউন্ড ছবি (grayscale cinematic look)
  const bgImage = useMemo(() => {
    const seedId = encodeURIComponent(`${movie.index}-${movie.title}`);
    return `https://picsum.photos/seed/${seedId}/640/360?grayscale`;
  }, [movie.index, movie.title]);

  // ৪টি সিনেম্যাটিক স্লাইড: প্রথম স্লাইডে টাইটেলের অক্ষরগুলো স্ক্রিনশটের মতো ফেইড হবে
  const slides = useMemo(() => {
    const titleUpper = (movie.title || 'MOVIE').toUpperCase();
    return [
      { type: 'kinetic', text: titleUpper },
      { type: 'simple', label: movie.trailer?.tagline || 'COMING SOON', text: titleUpper },
      { type: 'simple', label: `${movie.year} • ${movie.genre?.toUpperCase()}`, text: (movie.actors?.[0] || 'STARRING CAST').toUpperCase() },
      { type: 'kinetic', text: titleUpper },
    ];
  }, [movie]);

  useEffect(() => {
    setElapsed(0);
    const start = Date.now();
    const timer = setInterval(() => {
      setElapsed((Date.now() - start) % duration);
    }, 50);
    return () => clearInterval(timer);
  }, [movie.index]);

  const progress = (elapsed / duration) * 100;
  const slideIndex = Math.min(slides.length - 1, Math.floor((elapsed / duration) * slides.length));
  const current = slides[slideIndex];

  // হালকা জুম-ইন অ্যানিমেশন (Ken Burns effect)
  const zoomScale = 1 + (progress / 100) * 0.14;

  // স্ক্রিনশটের মতো কিছু অক্ষরকে হালকা/ফেইড করার লজিক (সময় অনুযায়ী পরিবর্তিত হয়)
  const tick = Math.floor(elapsed / 260);

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        borderRadius: '4px',
        overflow: 'hidden',
        cursor: 'pointer',
        backgroundColor: '#0a0a0a',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        color: '#ffffff',
        boxSizing: 'border-box',
      }}
    >
      {/* Background Cinematic Grayscale Image with slow zoom */}
      <img
        src={bgImage}
        alt={movie.title}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'grayscale(100%) contrast(1.15) brightness(0.72)',
          transform: `scale(${zoomScale})`,
          transition: 'transform 0.1s linear',
        }}
      />

      {/* Subtle dark vignette overlay so text pops */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle, rgba(0,0,0,0.12) 25%, rgba(0,0,0,0.68) 100%)',
        }}
      />

      {/* Stop button */}
      <div
        style={{
          position: 'absolute',
          top: '8px',
          right: '8px',
          zIndex: 3,
          background: 'rgba(0,0,0,0.6)',
          color: '#fff',
          fontSize: '10px',
          fontWeight: 600,
          padding: '2px 8px',
          borderRadius: '999px',
        }}
      >
        ■ Stop
      </div>

      {/* Live Timer */}
      <div
        style={{
          position: 'absolute',
          top: '8px',
          left: '8px',
          zIndex: 3,
          background: 'rgba(0,0,0,0.6)',
          color: '#fff',
          fontSize: '10px',
          fontWeight: 600,
          padding: '2px 8px',
          borderRadius: '999px',
        }}
      >
        0:{String(Math.floor(elapsed / 1000)).padStart(2, '0')} / 0:10
      </div>

      {/* Cinematic Centered Title */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '0 14px',
          maxWidth: '94%',
        }}
      >
        {current.type === 'kinetic' ? (
          <div
            style={{
              fontSize: '20px',
              fontWeight: 700,
              letterSpacing: '0.18em',
              lineHeight: 1.25,
              textShadow: '0 2px 12px rgba(0,0,0,0.85)',
              display: 'inline-block',
            }}
          >
            {current.text.split('').map((ch, idx) => {
              // কিছু অক্ষর পর্যায়ক্রমে ফেইড হয়ে আবার স্পষ্ট হবে
              const phase = (idx * 7 + tick) % 11;
              let opacity = 1;
              if (ch !== ' ') {
                if (phase === 2 || phase === 6) opacity = 0.12;
                else if (phase === 3 || phase === 7) opacity = 0.45;
              }
              return (
                <span
                  key={idx}
                  style={{
                    opacity,
                    transition: 'opacity 0.25s ease',
                    whiteSpace: 'pre',
                  }}
                >
                  {ch}
                </span>
              );
            })}
          </div>
        ) : (
          <>
            <div
              style={{
                fontSize: '10px',
                letterSpacing: '0.24em',
                opacity: 0.85,
                marginBottom: '6px',
                textShadow: '0 1px 6px rgba(0,0,0,0.9)',
              }}
            >
              {current.label}
            </div>
            <div
              style={{
                fontSize: '18px',
                fontWeight: 700,
                letterSpacing: '0.12em',
                lineHeight: 1.25,
                textShadow: '0 2px 12px rgba(0,0,0,0.85)',
              }}
            >
              {current.text}
            </div>
          </>
        )}
      </div>

      {/* Bottom Progress Bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '3px',
          background: 'rgba(255,255,255,0.25)',
          zIndex: 3,
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: '100%',
            background: '#ffffff',
            transition: 'width 0.05s linear',
          }}
        />
      </div>
    </div>
  );
}