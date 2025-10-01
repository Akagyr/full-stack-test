import { Routes, Route } from 'react-router';
import HomePage from '../pages/HomePage';
import SearchPage from '../pages/SearchPage';
import ProfilePage from '../pages/ProfilePage';

const RoutesCreate = () => {
  return (
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/search' element={<SearchPage />} />
      <Route path='/profile/:id' element={<ProfilePage />} />
    </Routes>
  );
};

export default RoutesCreate;
