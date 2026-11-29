type LinkCardProps = {
  title: string;
  url: string;
};

export default function LinkCard({ title, url }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full rounded-2xl bg-white/45 px-6 py-4 text-center text-[15px] font-semibold shadow-[0_6px_20px_-6px_rgba(180,110,70,0.22),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-md transition duration-300 ease-out hover:-translate-y-px hover:bg-white/60 hover:shadow-[0_10px_24px_-8px_rgba(180,110,70,0.3),inset_0_1px_0_rgba(255,255,255,0.9)]"
    >
      {title}
    </a>
  );
}
