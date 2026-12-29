export const pageStyle = {
  minHeight: '100vh',
  background: '#ffffff',
  color: '#1e293b',
  colorScheme: 'light',
  fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
};

export const containerStyle = {
  maxWidth: '1280px',
  margin: '0 auto',
  padding: '16px 20px 40px',
};

export const toolbarStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: '14px',
  marginBottom: '20px',
  paddingBottom: '16px',
  borderBottom: '1px solid #e2e8f0',
};

export const boxStyle = {
  display: 'flex',
  flexDirection: 'column',
  border: '1px solid #cbd5e1',
  borderRadius: '8px',
  padding: '6px 12px',
  background: '#ffffff',
  minWidth: '150px',
};

export const labelStyle = {
  fontSize: '11px',
  color: '#64748b',
  marginBottom: '2px',
};

export const selectStyle = {
  border: 'none',
  background: '#ffffff',
  fontSize: '14px',
  fontWeight: 500,
  color: '#0f172a',
  colorScheme: 'light',
  outline: 'none',
  width: '100%',
  cursor: 'pointer',
};

export const optionStyle = {
  background: '#ffffff',
  color: '#0f172a',
};

export const seedBoxStyle = {
  ...boxStyle,
  minWidth: '185px',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
};

export const seedInputStyle = {
  border: 'none',
  background: 'transparent',
  fontSize: '14px',
  fontWeight: 500,
  color: '#0f172a',
  outline: 'none',
  width: '120px',
};

export const randomBtnStyle = {
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  fontSize: '18px',
  color: '#334155',
  padding: '4px',
};

export const reviewInputStyle = {
  border: 'none',
  background: 'transparent',
  fontSize: '14px',
  fontWeight: 500,
  color: '#0f172a',
  outline: 'none',
  width: '100%',
};

export const viewSwitcherStyle = {
  marginLeft: 'auto',
  display: 'flex',
  border: '1px solid #cbd5e1',
  borderRadius: '8px',
  overflow: 'hidden',
  background: '#f8fafc',
};

export const viewBtnStyle = (active) => ({
  padding: '8px 12px',
  border: 'none',
  cursor: 'pointer',
  background: active ? '#2563eb' : 'transparent',
  color: active ? '#ffffff' : '#64748b',
  fontSize: '15px',
});

export const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
};

export const tableHeaderRowStyle = {
  borderBottom: '2px solid #cbd5e1',
  textAlign: 'left',
  fontSize: '13px',
  color: '#0f172a',
};

export const tableRowStyle = (isExpanded) => ({
  borderBottom: '1px solid #e2e8f0',
  background: isExpanded ? '#eef4ff' : '#ffffff',
  cursor: 'pointer',
  fontSize: '14px',
});

export const expandedRowStyle = {
  borderBottom: '1px solid #e2e8f0',
  background: '#ffffff',
};

export const trailerBoxStyle = (isPlaying) => ({
  width: '270px',
  height: '165px',
  borderRadius: '4px',
  background: isPlaying
    ? 'linear-gradient(135deg, #0f172a, #1e293b)'
    : 'linear-gradient(180deg, #64748b 0%, #94a3b8 55%, #1e293b 100%)',
  boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#ffffff',
  padding: '12px',
  textAlign: 'center',
  cursor: 'pointer',
});

export const likesBadgeStyle = {
  marginTop: '12px',
  background: '#2563eb',
  color: '#ffffff',
  fontSize: '12px',
  fontWeight: 700,
  padding: '4px 12px',
  borderRadius: '999px',
};

export const pageBtnStyle = (active, disabled) => ({
  minWidth: '34px',
  height: '34px',
  border: '1px solid ' + (active ? '#2563eb' : '#e2e8f0'),
  borderRadius: '4px',
  background: active ? '#2563eb' : '#ffffff',
  color: active ? '#ffffff' : disabled ? '#cbd5e1' : '#334155',
  fontWeight: active ? 600 : 400,
  cursor: disabled ? 'not-allowed' : 'pointer',
});

export const galleryGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
  gap: '20px',
  alignItems: 'start',
};

export const galleryCardStyle = (isExpanded) => ({
  border: isExpanded ? '1px solid #2563eb' : '1px solid #e2e8f0',
  borderRadius: '12px',
  overflow: 'hidden',
  background: '#ffffff',
  boxShadow: isExpanded
    ? '0 10px 25px rgba(37, 99, 235, 0.12)'
    : '0 2px 8px rgba(15, 23, 42, 0.05)',
  transition: 'all 0.2s ease',
  display: 'flex',
  flexDirection: 'column',
});

export const galleryTrailerStyle = (isPlaying, accent) => ({
  position: 'relative',
  height: '165px',
  background: isPlaying
    ? `linear-gradient(135deg, #020617, ${accent}cc)`
    : 'linear-gradient(180deg, #334155 0%, #1e293b 65%, #0f172a 100%)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '16px',
  textAlign: 'center',
  color: '#ffffff',
  cursor: 'pointer',
});

export const galleryExpandBtnStyle = (isExpanded) => ({
  width: '100%',
  padding: '10px 12px',
  borderRadius: '8px',
  border: isExpanded ? '1px solid #2563eb' : '1px solid #cbd5e1',
  background: isExpanded ? '#eef4ff' : '#f8fafc',
  color: isExpanded ? '#2563eb' : '#334155',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
});

export const reviewCardStyle = {
  background: '#f8fafc',
  border: '1px solid #e2e8f0',
  borderRadius: '8px',
  padding: '8px 10px',
  marginBottom: '8px',
  fontSize: '12px',
  lineHeight: 1.45,
};