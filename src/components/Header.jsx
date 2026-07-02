export function Header() {
    return (
        <header className="sticky top-0 z-50 bg-gradient-to-r from-[#1a1410] via-[#2C2416] to-[#1a1410] border-b-2 border-[#FF6B35] text-white p-4 flex items-center justify-between gap-4 shadow-lg">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#FF6B35] flex items-center justify-center font-bold text-lg">⚽</div>
                <div>
                    <span className="text-xl md:text-2xl font-bold block">World Cup Live</span>
                    <span className="text-xs md:text-sm text-[#FFD700]">Tabela Completa</span>
                </div>
            </div>
            <nav className="hidden md:flex gap-6 items-center">
                <a href="#live" className="hover:text-[#FF6B35] transition">Live</a>
                <a href="#matches" className="hover:text-[#FF6B35] transition">Jogos</a>
                <a href="#bets" className="hover:text-[#FF6B35] transition">Apostas</a>
            </nav>
        </header>
    );
}
