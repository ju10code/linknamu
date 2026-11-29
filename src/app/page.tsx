import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";

// 보여 주기용 더미 값입니다. 나중에 진짜 내용으로 바꿔 주세요.
const profile = {
  name: "김개발",
  bio: "풀스택 개발자 ¦ 요즘에는 AI 개발에 관심이 많아요!",
  imageSrc: "/profile.jpeg",
};

const links = [
  { title: "🐙 깃허브", url: "https://github.com/ju10code" },
  { title: "✍️ 블로그", url: "https://blog.naver.com/ranto28" },
  { title: "📫 이메일", url: "mailto:qurisjudy@gmail.com" },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center gap-10 px-6 py-16 sm:py-24">
      <ProfileHeader {...profile} />
      <nav className="flex w-full flex-col gap-4">
        {links.map((link) => (
          <LinkCard key={link.title} {...link} />
        ))}
      </nav>
    </main>
  );
}
