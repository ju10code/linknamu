import Image from "next/image";

type ProfileHeaderProps = {
  name: string;
  bio: string;
  imageSrc: string;
};

export default function ProfileHeader({ name, bio, imageSrc }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center gap-2 text-center">
      <div className="rounded-full bg-white/70 p-1.5 shadow-[0_12px_32px_-8px_rgba(180,110,70,0.35),0_2px_6px_rgba(180,110,70,0.12)]">
        <Image
          src={imageSrc}
          alt={`${name} 프로필 사진`}
          width={112}
          height={112}
          priority
          className="h-28 w-28 rounded-full object-cover"
        />
      </div>
      <h1 className="mt-4 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="max-w-xs text-[15px] leading-relaxed text-[#7a6559]">{bio}</p>
    </header>
  );
}
