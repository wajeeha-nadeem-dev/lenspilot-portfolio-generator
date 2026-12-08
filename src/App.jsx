import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import SplashScreen from './components/SplashScreen';
import WelcomeScreen from './components/WelcomeScreen';
import AuthNotice from './components/AuthNotice';
import Dashboard from './components/Dashboard';
import AdminPanel from './components/AdminPanel';
import Step1 from './components/Form/Step1';
import Step2 from './components/Form/Step2';
import Step3 from './components/Form/Step3';
import ThemeSelector from './components/ThemeSelector';
import Portfolio from './components/Portfolio/Portfolio';
import { useAuth } from './context/AuthContext';
import { savePortfolio } from './lib/portfolioService';

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isLoading: isAuthLoading, authError, isSupabaseConfigured, signInWithGoogle } = useAuth();
  const [showSplash, setShowSplash] = useState(true);
  const [showWelcome, setShowWelcome] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    title: '',
    about: '',
    skills: [],
    projects: [],
    experience: [],
    education: {},
    socialLinks: {},
    profileImage: '',
    phone: '',
  });
  const [theme, setTheme] = useState('sandstone');
  const [showTheme, setShowTheme] = useState(false);
  const [showPortfolio, setShowPortfolio] = useState(false);
  const [sharedData, setSharedData] = useState(null);
  const [isLinkLoading, setIsLinkLoading] = useState(true);
  const [portfolioId, setPortfolioId] = useState(null);
  const [saveError, setSaveError] = useState('');
  const isBuilderRoute = location.pathname === '/portfolio/new';
  const isAdminRoute = location.pathname === '/admin';

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const portfolioId = params.get('p');

    if (portfolioId) {
      try {
        const encoded = localStorage.getItem(`portfolio_${portfolioId}`);
        if (encoded) {
          const decoded = JSON.parse(decodeURIComponent(atob(encoded)));
          setSharedData(decoded);
          setShowSplash(false);
          setShowWelcome(false);
          setShowForm(false);
          setShowTheme(false);
          setShowPortfolio(true);
        } else {
          alert('Portfolio not found. Please generate a new link.');
          window.location.href = window.location.origin;
        }
      } catch (error) {
        console.error('Invalid link:', error);
        alert('Invalid link. Please generate a new link.');
        window.location.href = window.location.origin;
      }
    }
    setIsLinkLoading(false);
  }, []);

  const handleSplashComplete = () => {
    setShowSplash(false);
    setShowWelcome(true);
  };

  const handleStartBuilding = async () => {
    if (!user) {
      await signInWithGoogle();
      return;
    }
    setShowWelcome(false);
    setShowForm(true);
    navigate('/portfolio/new');
  };

  const handleCreatePortfolio = () => {
    setStep(1);
    setFormData({
      name: '', title: '', about: '', skills: [], projects: [], experience: [],
      education: {}, socialLinks: {}, profileImage: '', phone: '',
    });
    setShowForm(true);
    navigate('/portfolio/new');
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleGenerate = () => {
    setShowForm(false);
    setShowTheme(true);
  };

  const handleFinalGenerate = async () => {
    setSaveError('');
    if (user) {
      const { data, error } = await savePortfolio({
        userId: user.id,
        data: formData,
        theme,
        portfolioId,
      });
      if (error) {
        setSaveError(error.message);
      } else if (data?.id) {
        setPortfolioId(data.id);
      }
    }
    setShowTheme(false);
    setShowPortfolio(true);
  };

  if (sharedData) {
    return <Portfolio data={sharedData} theme={sharedData.theme || 'sandstone'} isSharedView={true} />;
  }

  if (isAuthLoading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#f4efe8]">
        <div className="text-center">
          <div className="w-12 h-12 border-[3px] border-[#b27d5a] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-[#2e2a26] mt-4 font-medium tracking-[0.2em] uppercase text-xs">Checking your session...</p>
        </div>
      </div>
    );
  }

  if (isLinkLoading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#f4efe8]">
        <div className="text-center">
          <div className="w-12 h-12 border-[3px] border-[#b27d5a] border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-[#2e2a26] mt-4 font-medium tracking-[0.2em] uppercase text-xs">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    if (showSplash) return <SplashScreen onComplete={handleSplashComplete} />;
    if (!isSupabaseConfigured) return <AuthNotice message={authError} onSignIn={signInWithGoogle} />;
    if (showWelcome) return <WelcomeScreen onStart={handleStartBuilding} />;
  }

  if (user && !isBuilderRoute && !showForm && !showTheme && !showPortfolio) {
    if (isAdminRoute) return <AdminPanel />;
    return <Dashboard onCreatePortfolio={handleCreatePortfolio} />;
  }

  if (showTheme) return <ThemeSelector theme={theme} setTheme={setTheme} onGenerate={handleFinalGenerate} />;
  if (showPortfolio) {
    return (
      <>
        {saveError && <div className="fixed left-1/2 top-4 z-[1000] -translate-x-1/2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 shadow-lg">{saveError}</div>}
        <Portfolio data={formData} theme={theme} isSharedView={false} />
      </>
    );
  }

  if (showForm) {
    return (
      <div className="min-h-screen w-full relative overflow-hidden bg-[#f5f1ea] px-4 py-8 md:px-6 lg:px-8">
        <div className="absolute inset-0 opacity-40" style={{
          backgroundImage: `
            linear-gradient(rgba(27, 26, 23, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(27, 26, 23, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: '42px 42px'
        }} />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(178,125,90,0.12),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(93,123,109,0.10),_transparent_32%)]" />

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)] items-start">
            <motion.aside
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="rounded-[28px] border border-[#cab9a8] bg-[rgba(255,255,255,0.7)] p-6 shadow-[0_20px_50px_rgba(72,62,53,0.08)] backdrop-blur-xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#2b2a28] text-lg font-bold text-[#fbf6ef] shadow-[0_16px_30px_rgba(43,42,40,0.18)]">
                  L
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#735f4d]">LensPilot</p>
                  <p className="text-sm text-[#574e49]">Portfolio brief</p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#d6c6b8] bg-[#f7f3ee] p-4">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#7c6a5d]">Current stage</p>
                <h3 className="mt-3 text-2xl font-semibold text-[#201d1a]">Step {step} of 3</h3>
                <p className="mt-2 text-sm text-[#5d5b57]">
                  {step === 1 && 'Build the foundation of your personal brand.'}
                  {step === 2 && 'Turn your work into a compelling story.'}
                  {step === 3 && 'Add the final touches that make you connectable.'}
                </p>
              </div>

              <div className="mt-6 space-y-3">
                {[
                  ['Profile', 'Your identity and positioning'],
                  ['Work', 'Skills, projects, experience'],
                  ['Connect', 'Links, contact, resume'],
                ].map(([label, description], index) => (
                  <div
                    key={label}
                    className={`flex items-start gap-3 rounded-2xl border p-3 transition-all ${
                      step - 1 >= index
                        ? 'border-[#d5b9a1] bg-[#f5e8dc] text-[#201d1a]'
                        : 'border-[#e7dfd7] bg-[#fbf8f4] text-[#5d5b57]'
                    }`}
                  >
                    <div
                      className={`mt-0.5 flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                        step - 1 >= index
                          ? 'bg-[#2b2a28] text-[#f6efe8]'
                          : 'bg-[#ede4d8] text-[#6b5f56]'
                      }`}
                    >
                      {step - 1 >= index ? '✓' : index + 1}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{label}</p>
                      <p className="text-xs text-[#706963]">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.aside>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="rounded-[30px] border border-[#e8dfd6] bg-[rgba(255,255,255,0.78)] p-5 shadow-[0_25px_80px_rgba(62,44,31,0.08)] backdrop-blur-2xl md:p-7"
            >
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#776d67]">Build flow</p>
                  <h2 className="mt-2 text-2xl font-semibold text-[#201d1a]">Tell your story</h2>
                </div>
                <span className="rounded-full border border-[#decdbb] bg-[#f4ebdf] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#5f5147]">
                  Step {step}/3
                </span>
              </div>

              <div className="mb-7 h-2 overflow-hidden rounded-full bg-[#efe6dc]">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#2f2d2a] via-[#b27d5a] to-[#5d7a6d]"
                  initial={{ width: 0 }}
                  animate={{ width: `${(step / 3) * 100}%` }}
                  transition={{ duration: 0.45 }}
                />
              </div>

              {step === 1 && <Step1 data={formData} setData={setFormData} onNext={nextStep} />}
              {step === 2 && <Step2 data={formData} setData={setFormData} onNext={nextStep} onBack={prevStep} />}
              {step === 3 && <Step3 data={formData} setData={setFormData} onBack={prevStep} onGenerate={handleGenerate} />}
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export default App;