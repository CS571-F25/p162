import './App.css'
import { HashRouter, Routes, Route } from 'react-router-dom';
import AppNavbar from './components/AppNavbar';
import Footer from './components/Footer';
import Dashboard from './pages/Dashboard';
import Log from './pages/Log';
import Goals from './pages/Goals';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import SkipLink from './components/SkipLink';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return <HashRouter>
    <ScrollToTop />
    <SkipLink />
    <div className="app-shell">
      <AppNavbar />
      <main id="main-content" className="app-main container py-4" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/log" element={<Log />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  </HashRouter>
}

export default App
