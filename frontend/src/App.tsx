import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Register from './components/Register';
import SurveyList from './components/SurveyList';
import SurveyBuilder from './components/SurveyBuilder';
import SurveyResponse from './components/SurveyResponse';
import SurveyResults from './components/SurveyResults';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <div id="root">
        <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={
            <ProtectedRoute>
              <SurveyList />
            </ProtectedRoute>
          } />
          <Route path="/survey/builder/:slug" element={
            <ProtectedRoute>
              <SurveyBuilder />
            </ProtectedRoute>
          } />
          <Route path="/survey/response/:slug/anonim" element={<SurveyResponse mode="anonymous" />} />
          <Route path="/survey/response/:slug/:name" element={
            <ProtectedRoute>
              <SurveyResponse mode="logged-in" />
            </ProtectedRoute>
          } />
          <Route path="/survey/responses/view/:slug" element={
            <ProtectedRoute>
              <SurveyResults />
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
