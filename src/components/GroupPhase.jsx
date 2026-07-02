import MatchCard from "./MatchCard";
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

export function GroupPhase({ matches, dates }) {
    const { t } = useLanguage();
    const [groupMode, setGroupMode] = useState(false);

    const matchesByGroup = matches.reduce((acc, match) => {
        const group = match.Group;

        if (!acc[group]) {
            acc[group] = [];
        }

        acc[group].push(match);

        return acc;
    }, {});

    return (
        <div className="justify-center items-center">
            <div className="flex items-center justify-between px-2 -mb-4 -mt-4 bg-[#2C2416]/40 py-2 rounded-full w-full max-w-md mx-auto border border-[#FF6B35]/30">
                <button onClick={() => setGroupMode(false)} className={`px-6 py-2 text-white rounded-full transition-all ${!groupMode ? 'bg-[#FF6B35] text-white font-bold' : 'bg-transparent text-[#b0b0b0] hover:text-white'}`}>{t('groupPhase.byDate')}</button>
                <button onClick={() => setGroupMode(true)} className={`px-6 py-2 text-white rounded-full transition-all ${groupMode ? 'bg-[#FF6B35] text-white font-bold' : 'bg-transparent text-[#b0b0b0] hover:text-white'}`}>{t('groupPhase.byGroup')}</button>
            </div>
            {groupMode ? (
                <div className="p-2 w-full">
                    {
                        Object.keys(matchesByGroup)
                            .sort()
                            .map((group) => (
                                <div key={group}>
                                    <h2 className="text-base md:text-2xl font-semibold mb-4 mt-6 text-white text-center bg-gradient-to-r from-[#FF6B35] to-[#FFD700] rounded-lg py-2 px-2">
                                        {t('groupPhase.group')} {group}
                                    </h2>

                                    <div className="grid gap-x-3 sm:grid-cols-2">
                                        {matchesByGroup[group].map((match) => (
                                            <div key={match.idEvent} className="w-full mb-3">
                                                <MatchCard
                                                    match={match}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))
                    }
                </div>
            ) : (
                <div className="p-2 w-full">
                    {
                        dates.map((date) => (
                            <div key={date}>
                                <h2 className="text-base md:text-2xl font-semibold mb-4 mt-6 text-white text-center bg-gradient-to-r from-[#FF6B35] to-[#FFD700] rounded-lg py-2 px-2">{new Date(date).toLocaleString("pt-BR", { dateStyle: "medium", timeZone: "UTC", })}</h2>

                                <div className="grid gap-x-3 sm:grid-cols-2">
                                    {matches
                                        .filter((match) => match.strTimestamp.startsWith(date))
                                        .map((match) => (
                                            <div key={match.idEvent} className="w-full mb-3">
                                                <MatchCard match={match} />
                                            </div>
                                        ))}
                                </div>
                            </div>
                        ))
                    }
                </div>
            )}

        </div>
    );
}
