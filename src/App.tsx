import './App.css';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import PlatformStats from './sections/PlatformStats';
import Features from './sections/Features';
import GlobalAssets from './sections/GlobalAssets';
import Transactions from './sections/Transactions';
import Newsletter from './sections/Newsletter';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-foo-dark overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <PlatformStats />
        <Features />
        <GlobalAssets />
        <Transactions />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

export default App;
