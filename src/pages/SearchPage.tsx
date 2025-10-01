import { useState } from 'react';
import SearchBar from '../components/search/SearchBar';
import Card from '../components/search/Card';
import { Profile } from '../types';

export default function SearchPage() {
  const [skills, setSkills] = useState<string[]>([]);
  const [results, setResults] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (skillsToSearch?: string[]) => {
    const querySkills = skillsToSearch ?? skills;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('http://localhost:5000/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ skills: querySkills }),
      });
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setResults(data);
    } catch {
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='container mx-auto py-8 px-4 sm:px-6'>
      <SearchBar skills={skills} setSkills={setSkills} onSearch={handleSearch} />
      {loading && <p className='text-gray-500 mt-6'>Loading...</p>}
      {error && <p className='text-red-500 mt-6'>{error}</p>}
      {!loading && results.length === 0 && (
        <p className='text-gray-400 mt-6'>No results found. Try different skills.</p>
      )}
      <div className='grid gap-6 mt-6 sm:grid-cols-2 lg:grid-cols-3'>
        {results.map((p) => (
          <Card key={p.id} profile={p} />
        ))}
      </div>
    </div>
  );
}
