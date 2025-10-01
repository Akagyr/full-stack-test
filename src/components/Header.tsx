import { NavLink } from 'react-router-dom';

export default function Header() {
  const navClass =
    'px-3 py-2 rounded-lg lg:hover:bg-blue-100 transition lg:focus:outline-none lg:focus:ring-2 lg:focus:ring-blue-500';

  return (
    <header className='bg-white shadow-md'>
      <nav className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <NavLink to='/' className='text-xl font-bold text-blue-600'>DevProfiles</NavLink>
        <div className='flex gap-4'>
          <NavLink
            to='/'
            className={({ isActive }) => (isActive ? `${navClass} bg-blue-200` : navClass)}
          >
            Home
          </NavLink>
          <NavLink
            to='/search'
            className={({ isActive }) => (isActive ? `${navClass} bg-blue-200` : navClass)}
          >
            Search
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
