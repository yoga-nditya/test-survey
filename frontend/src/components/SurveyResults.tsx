import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';

const SurveyResults = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [responses, setResponses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResponses = async () => {
      try {
        const res = await api.get(`/surveys/${slug}/responses`);
        setResponses(res.data);
      } catch (err) {
        console.error("Failed to fetch results", err);
      } finally {
        setLoading(false);
      }
    };
    fetchResponses();
  }, [slug]);

  if (loading) return (
    <div className="container" style={{ textAlign: 'center', marginTop: '10%' }}>
      <span className="spinner" style={{ width: '3rem', height: '3rem', borderLeftColor: 'var(--primary-color)' }}></span>
      <p style={{ marginTop: '1rem', color: '#6b7280' }}>Analyzing Survey Data...</p>
    </div>
  );

  return (
    <div className="container">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '3rem' }}>
        <button 
          onClick={() => navigate('/')} 
          style={{ 
            width: '40px', 
            height: '40px', 
            borderRadius: '50%', 
            border: '1px solid #e1e4e8', 
            background: 'white', 
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
            fontSize: '1.2rem'
          }}>
          ←
        </button>
        <div>
          <h2 style={{ fontSize: '2.25rem', fontWeight: '800', color: '#111827', letterSpacing: '-0.025em' }}>Response Insights</h2>
          <p style={{ color: '#6b7280', fontSize: '1rem' }}>
            <span style={{ fontWeight: '600', color: 'var(--primary-color)' }}>{responses.length}</span> Total Submissions for <strong>{slug}</strong>
          </p>
        </div>
      </div>

      {responses.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '6rem', background: 'white', borderRadius: '1.5rem', border: '1px dashed #d1d5db', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)' }}>
          <p style={{ color: '#9ca3af', fontSize: '1.2rem' }}>No data collected yet. Share your survey to get started!</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100%, 1fr))', gap: '2rem' }}>
          {responses.map((resp: any, index: number) => (
            <div key={resp.id} className="survey-card" style={{ 
              display: 'block', 
              padding: '0', 
              borderRadius: '1rem', 
              overflow: 'hidden', 
              border: '1px solid #edf2f7',
              boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
            }}>
              <div style={{ 
                padding: '1.25rem 2rem', 
                background: '#f8fafc', 
                borderBottom: '1px solid #edf2f7',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ 
                    width: '32px', 
                    height: '32px', 
                    borderRadius: '50%', 
                    background: resp.is_anonymous ? '#e2e8f0' : 'var(--primary-color)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: '0.8rem'
                  }}>
                    {resp.is_anonymous ? '?' : (resp.user?.username || resp.respondent_name || 'U')[0].toUpperCase()}
                  </div>
                  <div>
                    <span style={{ 
                      fontSize: '0.9rem', 
                      fontWeight: '700', 
                      color: '#334155'
                    }}>
                      {resp.is_anonymous ? `Participant #${index + 1}` : (resp.user?.username || resp.respondent_name)}
                    </span>
                    <span style={{ margin: '0 0.5rem', color: '#cbd5e1' }}>•</span>
                    <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                      {new Date(resp.created_at).toLocaleString()}
                    </span>
                  </div>
                </div>
                <div style={{ 
                  fontSize: '0.7rem', 
                  textTransform: 'uppercase', 
                  fontWeight: '800', 
                  letterSpacing: '0.05em',
                  color: resp.is_anonymous ? '#94a3b8' : 'var(--primary-color)'
                }}>
                  {resp.is_anonymous ? 'Anonymous' : 'Verified'}
                </div>
              </div>

              <div style={{ padding: '2rem' }}>
                <div style={{ background: '#ffffff', borderRadius: '0.75rem', border: '1px solid #f1f5f9', padding: '1.5rem' }}>
                  <h4 style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase', marginBottom: '1rem', letterSpacing: '0.1em' }}>Data Payload</h4>
                  <pre style={{ margin: 0, fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace', fontSize: '0.9rem', color: '#1e293b', whiteSpace: 'pre-wrap', wordBreak: 'break-all', lineHeight: '1.6' }}>
                    {JSON.stringify(JSON.parse(resp.json_answers), null, 2)}
                  </pre>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SurveyResults;
