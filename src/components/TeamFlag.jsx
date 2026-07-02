export const TeamFlag = ({ team }) => {
    const baseUrl = "https://www.thesportsdb.com/images/icons/svg/flags/";
    const teamName = team.toString().replace(/\s/g, '-').replace('ç', 'c');
    return (
        <div className="border-2 border-[#FF6B35] rounded-md overflow-hidden w-8 h-6 shadow-md hover:shadow-lg transition-shadow">
            <img src={`${baseUrl}${teamName}.svg`} alt={team} className="w-full h-full" />
        </div>
    );
}
