import groupMatches from "./data/db"
import datesGroupPhase from "./data/dateOfMatches"
import MatchCard from "./components/MatchCard"
import { GroupPhase } from "./components/GroupPhase"
import { PlayoffPhase } from "./components/PlayoffPhase"
import { Header } from "./components/Header"
import { LiveStreamSection } from "./components/LiveStreamSection"
import { FaChevronLeft } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa";
import { useState } from "react";
import { useLanguage } from "./context/LanguageContext";

function App() {
  const { t } = useLanguage();
  const [phase, setPhase] = useState(0);
  const phases = [t('phases.groupStage'), t('phases.secondPhase'), t('phases.roundOf16'), t('phases.quarterFinal'), t('phases.semiFinal'), t('phases.thirdPlace'), t('phases.final')];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1410] via-[#2C2416] to-[#1a1410]">
      <Header />
      <div className="w-full max-w-6xl mx-auto">
        {/* Live Streaming Banner */}
        <div className="m-4 p-4 bg-gradient-to-r from-[#FF6B35] to-[#FFD700] rounded-lg shadow-2xl border-2 border-[#FFD700]">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{t('liveStreaming.title')}</h2>
          <p className="text-white/90 mb-2">{t('liveStreaming.description')}</p>
        </div>

        {/* Live Stream Channels */}
        <div className="m-4">
          <LiveStreamSection />
        </div>

        {/* Phase Navigation */}
        <div className="flex justify-around text-lg md:text-xl font-bold mb-4 text-white text-center bg-gradient-to-r from-[#2C2416] to-[#1a1410] border-y-2 border-[#FF6B35] p-3 items-center sticky top-16 z-40">
          <div onClick={() => setPhase((p) => Math.max(0, p - 1))} className="cursor-pointer hover:text-[#FF6B35] transition">
            <FaChevronLeft className={phase === 0 ? "opacity-30" : "opacity-100"} size={24} />
          </div>
          <span className="text-center flex-1">{phases[phase]}</span>
          <div onClick={() => setPhase((p) => Math.min(6, p + 1))} className="cursor-pointer hover:text-[#FF6B35] transition">
            <FaChevronRight className={phase === 6 ? "opacity-30" : "opacity-100"} size={24} />
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {phase === 0 && <GroupPhase matches={groupMatches} dates={datesGroupPhase} />}
          {phase >= 1 && <PlayoffPhase phase={phases[phase]} />}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#1a1410] border-t-2 border-[#FF6B35] text-center py-6 mt-8 text-[#b0b0b0]">
        <p className="mb-2">{t('footer.copyright')}</p>
        <div className="flex gap-4 justify-center text-sm">
          <a href="#" className="hover:text-[#FF6B35] transition">{t('footer.privacy')}</a>
          <a href="#" className="hover:text-[#FF6B35] transition">{t('footer.terms')}</a>
          <a href="#" className="hover:text-[#FF6B35] transition">{t('footer.contact')}</a>
        </div>
      </footer>
    </div>
  )
}

export default App
