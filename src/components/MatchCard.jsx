import TeamCard from "./TeamCard";
import { FaLocationDot } from "react-icons/fa6";
//import { useEffect, useState } from "react";


const MatchCard = ({ match }) => {



    //const searchResults =
    // "https://www.thesportsdb.com/api/v1/json/123/lookupevent.php?id=" + match.idEvent;

    /*const [matchResults, setMatchResults] = useState(null);

    useEffect(() => {
        const getResults = async () => {
            const response = await fetch(
                `https://www.thesportsdb.com/api/v1/json/123/lookupevent.php?id=${match.idEvent}`
            );

            const json = await response.json();

            console.log(json);

            setMatchResults(json.events?.[0] ?? null);
        };

        getResults();
    }, [match.idEvent]);*/

    return (
        <div className="flex flex-col gap-3 items-center justify-center bg-gradient-to-b from-[#2C2416] to-[#1a1410] rounded-lg border border-[#FF6B35]/30 hover:border-[#FF6B35] transition-all duration-300 w-full overflow-hidden shadow-lg hover:shadow-[0_0_20px_rgba(255,107,53,0.3)]">
            <div className="flex w-full justify-between bg-[#1a1410] border-b border-[#FF6B35]/30 text-white p-3 items-center">
                <span className="text-xs font-semibold md:text-sm">{new Date(match.strTimestamp).toLocaleString("pt-BR", { dateStyle: "long", timeStyle: "short" })}</span>
                <div className="flex gap-2 items-center bg-[#FF6B35]/10 rounded-full px-3 py-1">
                    <span className="text-xs md:text-sm font-semibold text-[#FF6B35]">Grupo {match.Group}</span>
                </div>
            </div>
            <div className="flex gap-3 items-center justify-center w-full px-2 py-3">
                <div className="flex-1 flex justify-end">
                    <TeamCard teamName={match.HomeTeam} teamScore={match.HomeScore} teamFlag={match.HomeTeam} typeTeam="home" />
                </div>
                <p className="text-2xl font-bold text-[#FF6B35]">X</p>
                <div className="flex-1 flex justify-start">
                    <TeamCard teamName={match.AwayTeam} teamScore={match.AwayScore} teamFlag={match.AwayTeam} typeTeam="away" />
                </div>
            </div>
            <div className="flex items-center gap-2 pb-3 px-2">
                <FaLocationDot className="text-[#FF6B35]" />
                <span className="text-xs md:text-sm text-[#b0b0b0] font-semibold">{match.Location}</span>
            </div>
        </div>
    );
}

export default MatchCard;
