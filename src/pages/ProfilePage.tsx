import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Profile } from '../types';

export default function ProfilePage() {
  const { id } = useParams();
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    fetch('http://localhost:5000/profiles')
      .then((res) => res.json())
      .then((data: Profile[]) => {
        const found = data.find((p) => p.id === Number(id));
        setProfile(found || null);
      });
  }, [id]);

  if (!profile) return <p className='text-center mt-12 text-gray-500'>Profile not found</p>;

  return (
    <div className='max-w-2xl mx-auto py-12 px-4 sm:px-6'>
      <div className='flex flex-col items-center text-center'>
        <div className='w-24 h-24 sm:w-32 sm:h-32 bg-gray-200 rounded-lg mb-4'></div>
        <h2 className='text-2xl sm:text-3xl font-bold'>{profile.name}</h2>
        <p className='text-gray-600'>
          {profile.age}, {profile.city}
        </p>
        <div className='flex flex-wrap gap-2 mt-4 justify-center'>
          {profile.skills.map((s) => (
            <span
              key={s}
              className='px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm sm:text-base'
            >
              {s}
            </span>
          ))}
        </div>
        <div className='mt-6 text-left w-full'>
          <h3 className='font-semibold text-lg mb-2'>About</h3>
          <p className='text-gray-700'>{profile.about}</p>
        </div>
        <div className='mt-6 flex justify-start w-full'>
          {Array.from({ length: 5 }, (_, i) => (
            <span
              key={i}
              className={`text-xl sm:text-2xl ${
                i < Math.round(profile.rating) ? 'text-yellow-400' : 'text-gray-300'
              }`}
            >
              ★
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
