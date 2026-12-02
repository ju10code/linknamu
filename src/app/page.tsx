import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";

// 보여 주기용 더미 값입니다. 나중에 진짜 내용으로 바꿔 주세요.
const profile = {
  name: "김개발",
  bio: "풀스택 개발자 ¦ 요즘에는 AI 개발에 관심이 많아요!",
  imageSrc: "/profile.jpeg",
};

// id는 클릭 수를 저장하는 고정 이름입니다. 제목은 바꿔도 되지만 id는 바꾸지 마세요.
const links = [
  { id: "github", title: "🐙 깃허브", url: "https://github.com/ju10code" },
  { id: "blog", title: "✍️ 블로그", url: "https://blog.naver.com/ranto28" },
  { id: "email", title: "📫 이메일", url: "mailto:qurisjudy@gmail.com" },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center gap-10 px-6 py-16 sm:py-24">
      <ProfileHeader {...profile} />
      <LinkList links={links} />
    </main>
  );
}
