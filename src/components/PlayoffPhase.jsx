export function PlayoffPhase({ phase }) {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="text-center p-8 bg-gradient-to-b from-[#2C2416] to-[#1a1410] rounded-lg border-2 border-[#FF6B35] shadow-2xl max-w-md">
                <div className="text-6xl mb-4">🏆</div>
                {phase === 'Segunda Fase' && <p className="text-white text-3xl font-bold mb-2">Segunda Fase</p>}
                {phase === 'Oitavas-de-Final' && <p className="text-white text-3xl font-bold mb-2">Oitavas-de-Final</p>}
                {phase === 'Quartas-de-Final' && <p className="text-white text-3xl font-bold mb-2">Quartas-de-Final</p>}
                {phase === 'Semi-Final' && <p className="text-white text-3xl font-bold mb-2">Semi-Final</p>}
                {phase === 'Terceiro Lugar' && <p className="text-white text-3xl font-bold mb-2">Terceiro Lugar</p>}
                {phase === 'Final' && <p className="text-white text-3xl font-bold mb-2">⭐ FINAL ⭐</p>}
                <p className="text-[#FF6B35] text-xl font-semibold">Em breve...</p>
                <p className="text-[#b0b0b0] mt-4">Acompanhe todos os detalhes quando os jogos forem confirmados</p>
            </div>
        </div>
    )
}
