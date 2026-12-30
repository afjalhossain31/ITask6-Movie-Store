import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import TrailerPlayer from './components/TrailerPlayer';
import {
  pageStyle,
  containerStyle,
  toolbarStyle,
  boxStyle,
  labelStyle,
  selectStyle,
  optionStyle,
  seedBoxStyle,
  seedInputStyle,
  randomBtnStyle,
  reviewInputStyle,
  viewSwitcherStyle,
  viewBtnStyle,
  tableStyle,
  tableHeaderRowStyle,
  tableRowStyle,
  expandedRowStyle,
  trailerBoxStyle,
  likesBadgeStyle,
  pageBtnStyle,
  galleryGridStyle,
  galleryCardStyle,
  galleryTrailerStyle,
  galleryExpandBtnStyle,
  reviewCardStyle,
} from './styles/appStyles';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function generateRandomSeed() {
  const arr = new Uint32Array(2);
  window.crypto.getRandomValues(arr);
  return String((BigInt(arr[0]) << 16n) | BigInt(arr[1] & 0xffff));
}

export default function App() {
  const [locale, setLocale] = useState('en-US');
  const [seed, setSeed] = useState('58933423');
  const [likes, setLikes] = useState(2.3);
  const [reviews, setReviews] = useState(2.3);
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'gallery'
  const [page, setPage] = useState(1);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [playingIndex, setPlayingIndex] = useState(null);

  const fetchMovies = useCallback(
    async (targetPage = page, append = false) => {
      setLoading(true);
      try {
        const res = await axios.get(`${API_URL}/movies`, {
          params: { locale, seed, likes, reviews, page: targetPage, pageSize: 10 },
        });
        setMovies((prev) => (append ? [...prev, ...res.data.movies] : res.data.movies));
      } catch (err) {
        console.error('Failed to fetch movies:', err);
      } finally {
        setLoading(false);
      }
    },
    [locale, seed, likes, reviews, page]
  );

  // 1. Seed বা Language বদলালে: নতুন মুভি আসে বলে পেজ ১-এ রিসেট ও খোলা কার্ড বন্ধ হবে
  useEffect(() => {
    setPage(1);
    setExpandedIndex(null);
    setPlayingIndex(null);
    window.scrollTo(0, 0);
    fetchMovies(1, false);
  }, [locale, seed]);

  // 2. Likes বা Reviews বদলালে: খোলা কার্ডটি (expandedIndex) খোলাই থাকবে, শুধু লাইক/রিভিউ আপডেট হবে
  useEffect(() => {
    setPage(1);
    fetchMovies(1, false);
  }, [likes, reviews]);

  // Pagination change (Table view) or Load More (Gallery view)
  useEffect(() => {
    if (page === 1) return;
    fetchMovies(page, viewMode === 'gallery');
  }, [page, viewMode]);

  // Infinite scroll for Gallery view
  useEffect(() => {
    if (viewMode !== 'gallery') return;
    const handleScroll = () => {
      if (
        !loading &&
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 200
      ) {
        setPage((p) => p + 1);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [viewMode, loading]);

  const pageNumbers = page <= 2 ? [1, 2, 3] : [page - 1, page, page + 1];

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        {/* Top Toolbar */}
        <div style={toolbarStyle}>
          {/* Language */}
          <div style={boxStyle}>
            <span style={labelStyle}>Language</span>
            <select
              value={locale}
              onChange={(e) => setLocale(e.target.value)}
              style={selectStyle}
            >
              <option value="en-US" style={optionStyle}>English (US)</option>
              <option value="de-DE" style={optionStyle}>German (DE)</option>
              <option value="fr-FR" style={optionStyle}>French (FR)</option>
              <option value="uk-UA" style={optionStyle}>Ukrainian (UA)</option>
            </select>
          </div>

          {/* Seed */}
          <div style={seedBoxStyle}>
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
              <span style={labelStyle}>Seed</span>
              <input
                type="text"
                value={seed}
                onChange={(e) => setSeed(e.target.value)}
                style={seedInputStyle}
              />
            </div>
            <button
              title="Generate random seed"
              onClick={() => setSeed(generateRandomSeed())}
              style={randomBtnStyle}
            >
              ⇄
            </button>
          </div>

          {/* Likes Slider */}
          <div style={{ ...boxStyle, minWidth: '190px' }}>
            <span style={labelStyle}>Likes</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '2px' }}>
              <input
                type="range"
                min="0"
                max="10"
                step="0.1"
                value={likes}
                onChange={(e) => setLikes(parseFloat(e.target.value))}
                style={{ flex: 1, accentColor: '#2563eb', cursor: 'pointer' }}
              />
              <span style={{ fontSize: '12px', fontWeight: 600, color: '#475569', minWidth: '24px', textAlign: 'right' }}>
                {likes}
              </span>
            </div>
          </div>

          {/* Review Number */}
          <div style={{ ...boxStyle, minWidth: '130px' }}>
            <span style={labelStyle}>Review</span>
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={reviews}
              onChange={(e) => setReviews(Math.min(10, Math.max(0, parseFloat(e.target.value) || 0)))}
              style={reviewInputStyle}
            />
          </div>

          {/* View Switcher */}
          <div style={viewSwitcherStyle}>
            <button
              title="Table View"
              onClick={() => { setViewMode('table'); setPage(1); fetchMovies(1, false); }}
              style={viewBtnStyle(viewMode === 'table')}
            >
              ▤
            </button>
            <button
              title="Gallery View"
              onClick={() => { setViewMode('gallery'); setPage(1); fetchMovies(1, false); }}
              style={viewBtnStyle(viewMode === 'gallery')}
            >
              ⊞
            </button>
          </div>
        </div>

        {/* TABLE VIEW */}
        {viewMode === 'table' ? (
          <>
            <table style={tableStyle}>
              <thead>
                <tr style={tableHeaderRowStyle}>
                  <th style={{ padding: '12px 8px', width: '75px' }}>#</th>
                  <th style={{ padding: '12px 8px', width: '130px' }}>Genre</th>
                  <th style={{ padding: '12px 8px', width: '250px' }}>Title</th>
                  <th style={{ padding: '12px 8px' }}>Cast</th>
                  <th style={{ padding: '12px 8px', textAlign: 'right', width: '90px' }}>Year</th>
                </tr>
              </thead>
              <tbody>
                {movies.map((m) => {
                  const isExpanded = expandedIndex === m.index;
                  const isPlaying = playingIndex === m.index;
                  return (
                    <>
                      <tr
                        key={m.index}
                        onClick={() => setExpandedIndex(isExpanded ? null : m.index)}
                        style={tableRowStyle(isExpanded)}
                      >
                        <td style={{ padding: '14px 8px', fontWeight: 500 }}>
                          <span style={{ display: 'inline-block', width: '22px', color: isExpanded ? '#2563eb' : '#94a3b8' }}>
                            {isExpanded ? '⌃' : '⌄'}
                          </span>
                          {m.index}
                        </td>
                        <td style={{ padding: '14px 8px' }}>{m.genre}</td>
                        <td style={{ padding: '14px 8px', fontWeight: 500, color: '#0f172a' }}>{m.title}</td>
                        <td style={{ padding: '14px 8px', color: '#334155' }}>{m.actors.join(', ')}</td>
                        <td style={{ padding: '14px 8px', textAlign: 'right' }}>{m.year}</td>
                      </tr>

                      {isExpanded && (
                        <tr key={`exp-${m.index}`} style={expandedRowStyle}>
                          <td colSpan="5" style={{ padding: '24px 32px' }}>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px', alignItems: 'flex-start' }}>
                              {/* Left: Trailer Preview + Likes Badge */}
                              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '270px' }}>
                                {isPlaying ? (
                                  <div style={{ width: '270px', height: '155px' }}>
                                    <TrailerPlayer movie={m} onClose={() => setPlayingIndex(null)} />
                                  </div>
                                ) : (
                                  <div
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setPlayingIndex(m.index);
                                    }}
                                    style={trailerBoxStyle(false)}
                                  >
                                    <span style={{ fontSize: '10px', letterSpacing: '2px', opacity: 0.9, marginBottom: '6px' }}>
                                      {m.trailer?.tagline || 'COMING SOON'}
                                    </span>
                                    <span style={{ fontSize: '18px', fontWeight: 700, textShadow: '0 2px 6px rgba(0,0,0,0.5)' }}>
                                      {m.title}
                                    </span>
                                    <span style={{ marginTop: '10px', fontSize: '11px', background: 'rgba(0,0,0,0.45)', padding: '3px 10px', borderRadius: '12px' }}>
                                      ▶ Play Trailer
                                    </span>
                                  </div>
                                )}
                                <span style={likesBadgeStyle}>{m.likes} 👍</span>
                              </div>

                              {/* Right: Details & Reviews */}
                              <div style={{ flex: 1, minWidth: '280px' }}>
                                <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginBottom: '10px' }}>
                                  <h2 style={{ margin: 0, fontSize: '26px', fontWeight: 700, color: '#0f172a' }}>{m.title}</h2>
                                  <span style={{ fontSize: '16px', color: '#64748b', fontWeight: 500 }}>
                                    {m.year}, {m.genre}
                                  </span>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px', fontSize: '13px' }}>
                                  <span style={{ background: '#64748b', color: '#fff', fontWeight: 700, padding: '2px 8px', borderRadius: '999px', fontSize: '11px' }}>
                                    Top 10
                                  </span>
                                  <span style={{ color: '#475569' }}>{110 + (m.index % 45)} min</span>
                                  <span style={{ fontStyle: 'italic', fontWeight: 600, color: '#0f172a' }}>13+</span>
                                </div>

                                <div style={{ fontSize: '13px', fontStyle: 'italic', color: '#334155', lineHeight: '1.6', marginBottom: '12px' }}>
                                  <strong>Cast:</strong> {m.actors.join(', ')}
                                </div>

                                <div style={{ marginTop: '14px' }}>
                                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#64748b', marginBottom: '8px' }}>
                                    Review ({m.reviews.length})
                                  </div>
                                  {m.reviews.length === 0 ? (
                                    <p style={{ fontSize: '13px', color: '#94a3b8', margin: 0 }}>No reviews for this movie.</p>
                                  ) : (
                                    m.reviews.map((r, i) => (
                                      <div key={i} style={{ marginBottom: '10px', fontSize: '13px', lineHeight: '1.5' }}>
                                        <div style={{ color: '#0f172a' }}>{r.text}</div>
                                        <div style={{ color: '#64748b', fontStyle: 'italic', fontSize: '12px' }}>
                                          — {r.author} ({r.rating}★)
                                        </div>
                                      </div>
                                    ))
                                  )}
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  );
                })}
              </tbody>
            </table>

            {/* Centered Pagination */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '4px', marginTop: '24px' }}>
              <button
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                style={pageBtnStyle(false, page <= 1)}
              >
                «
              </button>
              {pageNumbers.map((num) => (
                <button
                  key={num}
                  onClick={() => setPage(num)}
                  style={pageBtnStyle(num === page, false)}
                >
                  {num}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => p + 1)}
                style={pageBtnStyle(false, false)}
              >
                »
              </button>
            </div>
          </>
        ) : (
          /* GALLERY VIEW */
          <div style={galleryGridStyle}>
            {movies.map((m) => {
              const isExpanded = expandedIndex === m.index;
              const isPlaying = playingIndex === m.index;
              const accent = m.trailer?.accentColor || '#2563eb';
              return (
                <div key={m.index} style={galleryCardStyle(isExpanded)}>
                  {/* Card Top: Trailer Freeze Frame / Animated Player */}
                  {isPlaying ? (
                    <div style={{ height: '165px', width: '100%' }}>
                      <TrailerPlayer movie={m} onClose={() => setPlayingIndex(null)} />
                    </div>
                  ) : (
                    <div
                      onClick={() => setPlayingIndex(m.index)}
                      style={galleryTrailerStyle(false, accent)}
                    >
                      <span style={{ position: 'absolute', top: '10px', left: '10px', background: 'rgba(15, 23, 42, 0.75)', fontSize: '11px', fontWeight: 700, padding: '3px 8px', borderRadius: '6px' }}>
                        #{m.index}
                      </span>
                      <span style={{ position: 'absolute', top: '10px', right: '10px', background: accent, color: '#ffffff', fontSize: '11px', fontWeight: 600, padding: '3px 8px', borderRadius: '6px' }}>
                        {m.genre}
                      </span>

                      <div style={{ fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', opacity: 0.85, marginBottom: '6px' }}>
                        {m.trailer?.tagline || 'COMING SOON'}
                      </div>
                      <div style={{ fontSize: '18px', fontWeight: 700, lineHeight: 1.25, textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
                        {m.title}
                      </div>
                      <div style={{ marginTop: '12px', fontSize: '11px', fontWeight: 600, background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.3)', padding: '4px 12px', borderRadius: '999px' }}>
                        ▶ Play Trailer
                      </div>
                    </div>
                  )}

                  {/* Card Body: Info */}
                  <div style={{ padding: '16px 18px 18px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span style={{ fontSize: '12px', fontWeight: 600, color: '#64748b' }}>{m.year}</span>
                      <span style={{ fontSize: '12px', color: '#64748b' }}>{110 + (m.index % 45)} min</span>
                    </div>

                    <p style={{ fontSize: '13px', color: '#334155', margin: '0 0 14px 0', lineHeight: 1.5, minHeight: '40px' }}>
                      {m.actors.join(', ')}
                    </p>

                    <button
                      onClick={() => setExpandedIndex(isExpanded ? null : m.index)}
                      style={galleryExpandBtnStyle(isExpanded)}
                    >
                      <span>{isExpanded ? 'Hide Likes & Reviews' : 'Show Likes & Reviews'}</span>
                      <span>{isExpanded ? '▲' : '▼'}</span>
                    </button>

                    {isExpanded && (
                      <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #e2e8f0', fontSize: '13px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                          <span style={{ fontSize: '12px', fontWeight: 600, color: '#475569' }}>
                            Reviews ({m.reviews.length})
                          </span>
                          <span style={{ ...likesBadgeStyle, marginTop: 0, fontSize: '11px', padding: '3px 10px' }}>
                            {m.likes} 👍
                          </span>
                        </div>

                        {m.reviews.length === 0 ? (
                          <p style={{ margin: 0, fontSize: '12px', color: '#94a3b8' }}>No reviews for this movie.</p>
                        ) : (
                          m.reviews.map((r, i) => (
                            <div key={i} style={reviewCardStyle}>
                              <div style={{ color: '#0f172a' }}>{r.text}</div>
                              <div style={{ color: '#64748b', fontStyle: 'italic', marginTop: '4px', fontSize: '11px' }}>
                                — {r.author} ({r.rating}★)
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {loading && <p style={{ textAlign: 'center', marginTop: '16px', color: '#64748b', fontSize: '13px' }}>Loading...</p>}
      </div>
    </div>
  );
}