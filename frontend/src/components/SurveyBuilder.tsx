import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { SurveyCreatorComponent, SurveyCreator } from 'survey-creator-react';
import Swal from 'sweetalert2';
import 'survey-core/survey-core.min.css';
import 'survey-creator-core/survey-creator-core.min.css';
import api from '../api';

import { setupSurveyTheme } from '../surveyTheme';

const SurveyBuilder = () => {
  const { slug } = useParams();
  const [creator, setCreator] = useState<SurveyCreator | null>(null);

  useEffect(() => {
    setupSurveyTheme();

    const newCreator = new SurveyCreator({ showLogicTab: true });

    const loadSurvey = async () => {
      try {
        const response = await api.get(`/surveys/${slug}`);
        if (response.data && response.data.json_definition) {
          newCreator.text = response.data.json_definition;
        }
      } catch (err) {
        console.log("Creating new survey...", err);
      }
    };

    if (slug) {
      loadSurvey();
    }

    newCreator.saveSurveyFunc = async (saveNo: number, callback: Function) => {
      try {
        const payload = {
          slug: slug,
          title: newCreator.survey.title || "Untitled Survey",
          json_definition: newCreator.text
        };
        await api.post('/surveys', payload);
        callback(saveNo, true);
        
        Swal.fire({
          icon: 'success',
          title: 'Saved!',
          text: 'Survey saved successfully!',
          timer: 1500,
          showConfirmButton: false
        });
      } catch (err) {
        callback(saveNo, false);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to save survey.'
        });
      }
    };

    setCreator(newCreator);
  }, [slug]);

  if (!creator) return <p>Loading Builder...</p>;

  return (
    <div style={{ height: 'calc(100vh - 70px)' }}>
      <SurveyCreatorComponent creator={creator} />
    </div>
  );
};

export default SurveyBuilder;
