import { useLanguage } from '../context/LanguageContext';

export function PlayoffPhase({ phase }) {
    const { t } = useLanguage();
    
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="text-center p-8 bg-gradient-to-b from-[#2C2416] to-[#1a1410] rounded-lg border-2 border-[#FF6B35] shadow-2xl max-w-md">
                <div className="text-6xl mb-4">🏆</div>
                <p className="text-white text-3xl font-bold mb-2">{phase}</p>
                <p className="text-[#FF6B35] text-xl font-semibold">{t('playoffPhase.comingSoon')}</p>
                <p className="text-[#b0b0b0] mt-4">{t('playoffPhase.followDetails')}</p>
            </div>
        </div>
    )
}
