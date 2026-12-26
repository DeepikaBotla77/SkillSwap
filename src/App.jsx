import { useCallback, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import ExploreSkills from './components/ExploreSkills.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import ExchangeForm from './components/ExchangeForm.jsx';
import Testimonials from './components/Testimonials.jsx';
import FAQ from './components/FAQ.jsx';
import Footer from './components/Footer.jsx';
import SkillModal from './components/SkillModal.jsx';
import Toast from './components/Toast.jsx';
import BackToTop from './components/BackToTop.jsx';

export default function App() {
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [prefilledSkill, setPrefilledSkill] = useState('');
  const [toast, setToast] = useState(null);

  const showToast = useCallback((nextToast) => {
    setToast({ id: Date.now(), ...nextToast });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  const handleRequestExchange = useCallback(
    (skillName) => {
      setSelectedSkill(null);
      setPrefilledSkill(skillName);

      const formSection = document.getElementById('share-skills');
      if (formSection) {
        formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      showToast({
        type: 'info',
        title: 'Skill selected',
        message: `Added “${skillName}” to your exchange form below.`,
      });
    },
    [showToast],
  );

  const handleClearPrefill = useCallback(() => {
    setPrefilledSkill('');
  }, []);

  const handleSocialClick = useCallback(
    (platform) => {
      showToast({
        type: 'info',
        title: `${platform} preview`,
        message: `This demo site does not link to a live ${platform} profile.`,
      });
    },
    [showToast],
  );

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main>
        <Hero />
        <ExploreSkills onSelectSkill={setSelectedSkill} />
        <HowItWorks />
        <ExchangeForm
          prefilledSkill={prefilledSkill}
          onClearPrefill={handleClearPrefill}
          onNotify={showToast}
        />
        <Testimonials />
        <FAQ />
      </main>

      <Footer onSocialClick={handleSocialClick} />

      <SkillModal
        skill={selectedSkill}
        onClose={() => setSelectedSkill(null)}
        onRequestExchange={handleRequestExchange}
      />

      <Toast toast={toast} onDismiss={dismissToast} />
      <BackToTop />
    </div>
  );
}
