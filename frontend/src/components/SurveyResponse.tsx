import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Model } from 'survey-core';
import { Survey } from 'survey-react-ui';
import 'survey-core/survey-core.min.css';
import api from '../api';
import { setupSurveyTheme } from '../surveyTheme';

type ResponseProps = {
  mode: 'anonymous' | 'logged-in';
};

const SurveyResponse = ({ mode }: ResponseProps) => {
  const { slug } = useParams();
  const [surveyModel, setSurveyModel] = useState<Model | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    setupSurveyTheme();
    
    if (mode === 'logged-in') {
      const userObj = localStorage.getItem('user');
      if (userObj) {
        setUserName(JSON.parse(userObj).username);
      }
    }

    const fetchSurvey = async () => {
      try {
        const response = await api.get(`/surveys/${slug}`);
        if (response.data && response.data.json_definition) {
          const model = new Model(response.data.json_definition);

          model.onComplete.add(async (sender: Model) => {
            const results = JSON.stringify(sender.data);
            try {
              const payload: any = {
                json_answers: results
              };
              
              if (mode === 'logged-in') {
                payload.respondent_name = userName;
              }

              await api.post(`/surveys/${slug}/responses`, payload);
              setIsCompleted(true);
            } catch (err) {
              console.error("Failed to submit", err);
              alert("Failed to submit response");
            }
          });

          setSurveyModel(model);
        }
      } catch (err) {
        console.error("Failed to load survey", err);
      }
    };

    fetchSurvey();
  }, [slug, mode, userName]);

  if (isCompleted) {
    return (
      <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>
        <div style={{ padding: '3rem', background: 'white', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
          <h2 style={{ fontSize: '2rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>Success!</h2>
          <p style={{ color: '#4b5563', fontSize: '1.1rem' }}>Thank you for your response. It has been recorded successfully.</p>
        </div>
      </div>
    );
  }

  if (!surveyModel) return <div className="container"><p>Loading Survey...</p></div>;

  return (
    <div className="container">
      {mode === 'logged-in' && userName && (
        <p style={{ marginBottom: '1rem', color: '#6b7280', fontSize: '0.9rem' }}>
          Responding as: <strong>{userName}</strong>
        </p>
      )}
      <div style={{ background: 'white', borderRadius: '1rem', overflow: 'hidden', boxShadow: '0 1px 3px 0 rgba(0,0,0,0.1)' }}>
        <Survey model={surveyModel} />
      </div>
    </div>
  );
};

export default SurveyResponse;
