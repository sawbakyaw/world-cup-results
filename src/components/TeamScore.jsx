export const TeamScore = ({ score }) => {
    return (
        <div className="flex gap-2 items-center justify-center w-12 h-14 bg-gradient-to-br from-[#FF6B35] to-[#FFD700] rounded-lg border-2 border-[#FFD700] shadow-lg">
            <span className="text-3xl font-bold py-2 text-white drop-shadow-md">{score}</span>
        </div>
    );
}
