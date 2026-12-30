import { useMemo, useState } from 'react';

const SAMPLE_VIDEOS = [
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4',
  'https://media.w3.org/2010/05/sintel/trailer_hd.mp4',
  'https://media.w3.org/2010/05/bunny/trailer.mp4',
  'https://media.w3.org/2010/05/video/movie_300.mp4',
];

export default function TrailerPlayer({ movie, onClose }) {
  const initialIndex = useMemo(() => {
    return Math.abs(Number(movie.index) || 0) % SAMPLE_VIDEOS.length;
  }, [movie.index]);

  const [videoIdx, setVideoIdx] = useState(initialIndex);
  const [attempts, setAttempts] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const videoUrl = movie.trailer?.videoUrl || SAMPLE_VIDEOS[videoIdx];

  const posterUrl = useMemo(() => {
    const seedId = encodeURIComponent(`${movie.index}-${movie.title}`);
    return `https://picsum.photos/seed/${seedId}/640/360?grayscale`;
  }, [movie.index, movie.title]);

  const handleVideoError = () => {
    if (!movie.trailer?.videoUrl && attempts < SAMPLE_VIDEOS.length - 1) {
      setAttempts((a) => a + 1);
      setVideoIdx((prev) => (prev + 1) % SAMPLE_VIDEOS.length);
      setLoading(true);
    } else {
      setLoading(false);
      setError(true);
    }
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        borderRadius: '6px',
        overflow: 'hidden',
        backgroundColor: '#000000',
      }}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        style={{
          position: 'absolute',
          top: '8px',
          right: '8px',
          zIndex: 4,
          background: 'rgba(0,0,0,0.75)',
          color: '#fff',
          border: '1px solid rgba(255,255,255,0.25)',
          fontSize: '10px',
          fontWeight: 600,
          padding: '3px 9px',
          borderRadius: '999px',
          cursor: 'pointer',
        }}
      >
        ✕ Close
      </button>

      {/* Loading State */}
      {loading && !error && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(0,0,0,0.55)',
            color: '#fff',
            fontSize: '12px',
            fontWeight: 600,
            pointerEvents: 'none',
          }}
        >
          Loading trailer...
        </div>
      )}

      {/* Explicit Error State (if all video sources fail) */}
      {error ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 3,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '12px',
            textAlign: 'center',
            background: '#0f172a',
            color: '#f87171',
            fontSize: '12px',
            fontWeight: 600,
          }}
        >
          <span>Failed to load trailer video.</span>
          <button
            type="button"
            onClick={() => {
              setError(false);
              setAttempts(0);
              setVideoIdx(initialIndex);
              setLoading(true);
            }}
            style={{
              marginTop: '8px',
              background: '#2563eb',
              color: '#fff',
              border: 'none',
              padding: '4px 10px',
              borderRadius: '6px',
              fontSize: '11px',
              cursor: 'pointer',
            }}
          >
            Retry
          </button>
        </div>
      ) : (
        <video
          key={videoUrl}
          src={videoUrl}
          poster={posterUrl}
          controls
          autoPlay
          muted
          playsInline
          preload="metadata"
          onLoadedData={() => setLoading(false)}
          onError={handleVideoError}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            backgroundColor: '#000',
          }}
        >
          Your browser does not support the video tag.
        </video>
      )}
    </div>
  );
}