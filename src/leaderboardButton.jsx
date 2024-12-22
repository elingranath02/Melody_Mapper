export function LeaderboardButton({ onClick, country, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-disabled={disabled}
      className={`text-center w-32 px-[25px] py-3 rounded-3xl text-lg bg-[#053544] ${disabled ? "opacity-60" : "md:hover:scale-125 transition-transform opacity-90"}`}
    >
      {country}
    </button>
  );
}
