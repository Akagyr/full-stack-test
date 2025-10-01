import { Link } from 'react-router-dom';
import { Profile } from '../../types';

export default function Card({ profile }: { profile: Profile }) {
  return (
    <Link
      to={`/profile/${profile.id}`}
      className='block bg-white rounded-xl border border-gray-200 transition p-4 lg:focus:outline-none lg:focus:ring-2 lg:focus:ring-blue-500 lg:hover:shadow-md'
    >
      <div className='flex items-center gap-3'>
        <div className='w-10 h-10 sm:w-12 sm:h-12 bg-gray-200 rounded-full' />
        <div>
          <h3 className='font-semibold text-base sm:text-lg'>{profile.name}</h3>
          <p className='text-sm text-gray-500'>
            {profile.age}, {profile.city}
          </p>
        </div>
      </div>
      <div className='mt-2 flex flex-wrap gap-1'>
        {profile.skills.slice(0, 3).map((s) => (
          <span
            key={s}
            className='px-2 py-1 bg-blue-100 text-blue-600 text-xs sm:text-sm font-semibold rounded-lg'
          >
            {s}
          </span>
        ))}
      </div>
      <p className='mt-2 text-gray-700 line-clamp-2'>{profile.about}</p>
      <p className='text-[#fdb016] mt-2 text-sm sm:text-base'>★ {profile.rating}</p>
    </Link>
  );
}
