type LinkCardProps = {
  title: string;
  url: string;
  count: number;
  onClick: () => void;
};

export default function LinkCard({ title, url, count, onClick }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="relative block w-full rounded-2xl bg-white/45 px-16 py-4 text-center text-[15px] font-semibold shadow-[0_6px_20px_-6px_rgba(180,110,70,0.22),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md transition duration-300 ease-out hover:-translate-y-px hover:bg-white/60 hover:shadow-[0_10px_24px_-8px_rgba(180,110,70,0.3),inset_0_1px_0_rgba(255,255,255,0.9)]"
    >
      {title}
      <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-normal text-[#7a6559] tabular-nums">
        {count}회
      </span>
    </a>
  );
}
