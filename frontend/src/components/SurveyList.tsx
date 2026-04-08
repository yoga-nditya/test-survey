import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

const SurveyList = () => {
  const [surveys, setSurveys] = useState<any[]>([]);

  useEffect(() => {
    const fetchSurveys = async () => {
      try {
        const response = await api.get('/surveys');
        setSurveys(response.data);
      } catch (err) {
        console.error("Failed to fetch surveys", err);
      }
    };
    fetchSurveys();
  }, []);

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Your Surveys</h2>
        <Link to={`/survey/builder/${Date.now().toString()}`} className="primary-btn" style={{ textDecoration: 'none', padding: '0.5rem 1rem', borderRadius: '0.375rem', backgroundColor: 'var(--primary-color)', color: 'white' }}>
          + Create New Survey
        </Link>
      </div>
      
      {surveys.length === 0 ? (
        <p>No surveys found. Create one!</p>
      ) : (
        surveys.map((survey: any) => (
          <div key={survey.id} className="survey-card">
            <div>
              <h3>{survey.title}</h3>
              <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>Slug: {survey.slug}</p>
            </div>
            <div className="survey-actions">
              <Link to={`/survey/response/${survey.slug}/anonim`} target="_blank">View (Anon)</Link>
              <Link to={`/survey/response/${survey.slug}/nama-surveyor`} target="_blank">View (Logged In)</Link>
              <Link to={`/survey/builder/${survey.slug}`} className="builder-link">Edit Build</Link>
              <Link to={`/survey/responses/view/${survey.slug}`}>Results</Link>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default SurveyList;
