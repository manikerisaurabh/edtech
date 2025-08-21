import Header from './components/Header';
import './App.css';
import HeroSection from './components/HeroSection';
import StatsSection from './components/StatsSection';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <StatsSection />
    </div>
  );
}

export default App;