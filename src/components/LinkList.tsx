"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";

type Link = { id: string; title: string; url: string };

export default function LinkList({ links }: { links: Link[] }) {
  // 받기 전에는 비어 있어서 모든 카드가 0회로 보입니다.
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    fetch("/api/clicks")
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: Record<string, number>) =>
        // 받는 사이에 눌린 클릭(+1)이 덮어써지지 않도록 큰 값을 남깁니다.
        setCounts((prev) => {
          const next = { ...data };
          for (const [id, n] of Object.entries(prev)) next[id] = Math.max(n, next[id] ?? 0);
          return next;
        }),
      )
      .catch((error) => console.error("[clicks] 클릭 수 조회 실패", error));
  }, []);

  function handleClick(id: string) {
    // 화면 숫자는 바로 1 올리고, 서버에도 알립니다.
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true, // 페이지를 떠나도 요청이 끝까지 가도록
    }).catch((error) => console.error("[clicks] 클릭 수 저장 실패", error));
  }

  return (
    <nav className="flex w-full flex-col gap-4">
      {links.map((link) => (
        <LinkCard
          key={link.id}
          title={link.title}
          url={link.url}
          count={counts[link.id] ?? 0}
          onClick={() => handleClick(link.id)}
        />
      ))}
    </nav>
  );
}
