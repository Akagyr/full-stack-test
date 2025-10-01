import { useState } from 'react';

interface Props {
  skills: string[];
  setSkills: (skills: string[]) => void;
  onSearch: (skillsArg?: string[]) => void;
}

export default function SearchBar({ skills, setSkills, onSearch }: Props) {
  const [input, setInput] = useState('');

  const handleSearch = () => {
    const trimmed = input.trim();
    let newSkills = skills;

    if (trimmed && !skills.includes(trimmed)) {
      newSkills = [...skills, trimmed];
      setSkills(newSkills);
      setInput('');
    }

    onSearch(newSkills);
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  return (
    <div className='flex flex-col gap-3 lg:max-w-[700px] mx-auto'>
      <div className='flex gap-2'>
        <input
          type='text'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          placeholder='Skills'
          className='flex-1 min-w-[120px] border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500'
        />
        <button
          onClick={handleSearch}
          className='px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition'
        >
          Search
        </button>
      </div>
      <div className='flex flex-wrap gap-2'>
        {skills.map((s) => (
          <span
            key={s}
            className='px-3 py-1 bg-blue-100 text-blue-600 rounded-lg cursor-pointer'
            onClick={() => removeSkill(s)}
          >
            {s} ✕
          </span>
        ))}
      </div>
    </div>
  );
}
