import Header from '../components/Header';
import Routes from "../components/RoutesCreate";

export default function MainLayout() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className='max-w-6xl mx-auto my-5'>
        <Routes />
      </main>
    </div>
  );
}
