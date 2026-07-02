import { useState } from 'react';
import { FaPlay, FaVolumeUp } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

export function LiveStreamSection() {
    const { t } = useLanguage();
    const [isWatching, setIsWatching] = useState(false);
    const [selectedStream, setSelectedStream] = useState(null);

    const streamChannels = [
        { id: 1, name: 'ESPN Brasil', type: 'HD', status: 'live', viewers: '245K' },
        { id: 2, name: 'SporTV', type: 'FHD', status: 'live', viewers: '512K' },
        { id: 3, name: 'Globo Play', type: 'HD', status: 'live', viewers: '1.2M' },
        { id: 4, name: 'YouTube World Cup', type: 'Full HD', status: 'live', viewers: '892K' },
    ];

    const handleWatchStream = (stream) => {
        setSelectedStream(stream);
        setIsWatching(true);
    };

    return (
        <div id="live" className="w-full">
            {isWatching && selectedStream ? (
                <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
                    <div className="bg-[#2C2416] rounded-lg border-2 border-[#FF6B35] w-full max-w-4xl">
                        <div className="flex justify-between items-center p-4 border-b border-[#FF6B35]/30">
                            <h3 className="text-white text-xl font-bold flex items-center gap-2">
                                <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
                                {selectedStream.name}
                            </h3>
                            <button 
                                onClick={() => setIsWatching(false)}
                                className="text-white hover:text-[#FF6B35] text-2xl"
                            >
                                ✕
                            </button>
                        </div>
                        <div className="aspect-video bg-black flex items-center justify-center">
                            <div className="text-center text-white">
                                <FaPlay className="text-6xl mx-auto mb-4 text-[#FF6B35]" />
                                <p className="text-xl mb-2">{t('liveStreaming.loading')}</p>
                                <p className="text-[#b0b0b0]">{selectedStream.viewers} {t('liveStreaming.watching')}</p>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    {streamChannels.map((stream) => (
                        <div
                            key={stream.id}
                            onClick={() => handleWatchStream(stream)}
                            className="bg-gradient-to-br from-[#2C2416] to-[#1a1410] rounded-lg border-2 border-[#FF6B35]/30 hover:border-[#FF6B35] transition-all cursor-pointer p-4 hover:shadow-[0_0_20px_rgba(255,107,53,0.3)] group"
                        >
                            <div className="flex items-start justify-between mb-3">
                                <div>
                                    <h3 className="text-white font-bold text-lg group-hover:text-[#FF6B35] transition">{stream.name}</h3>
                                    <div className="flex gap-2 mt-2">
                                        <span className="bg-[#FF6B35] text-white text-xs px-2 py-1 rounded">🔴 LIVE</span>
                                        <span className="bg-[#FFD700]/10 text-[#FFD700] text-xs px-2 py-1 rounded">{stream.type}</span>
                                    </div>
                                </div>
                                <FaPlay className="text-3xl text-[#FF6B35] group-hover:scale-110 transition transform" />
                            </div>
                            <div className="flex justify-between items-center text-[#b0b0b0] text-sm">
                                <span className="flex items-center gap-1">
                                    <FaVolumeUp className="text-[#FF6B35]" />
                                    {stream.viewers}
                                </span>
                                <span className="group-hover:text-[#FF6B35] transition">{t('liveStreaming.watch')}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
