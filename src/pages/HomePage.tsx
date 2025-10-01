import { useNavigate } from 'react-router-dom';
import TagCloudChaotic from '../components/home/TagCloudChaotic';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className='flex flex-col md:flex-row items-center justify-center h-[80vh] px-6 max-w-6xl mx-auto gap-12'>
      <div className='flex-shrink-0 text-center md:text-left'>
        <h1 className='text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-8'>
          Welcome to <br /> the Platform
        </h1>
        <div className='flex flex-col md:flex-row gap-8 items-center'>
          <button
            onClick={() => navigate('/search')}
            className='px-6 py-3 bg-blue-600 text-white font-medium rounded-xl lg:hover:bg-blue-700 transition'
          >
            Go to Search
          </button>
          <div className='w-[300px] h-[180px] md:w-[400px] md:h-[200px] mt-6 md:mt-0'>
            <TagCloudChaotic />
          </div>
        </div>
      </div>
    </div>
  );
}
