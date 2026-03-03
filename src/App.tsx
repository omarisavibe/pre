import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AudienceView from './views/Audience';
import PresenterView from './views/Presenter';
import SlideView from './views/Slide';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AudienceView />} />
        <Route path="/presenter" element={<PresenterView />} />
        <Route path="/slide" element={<SlideView />} />
      </Routes>
    </BrowserRouter>
  );
}
