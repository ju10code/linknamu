import { connection } from "next/server";
import { getClicksCollection } from "@/lib/mongodb";

// 모든 링크의 클릭 수를 한 번에 돌려줍니다. 예: { "github": 42 }
export async function GET() {
  await connection(); // 빌드 때 미리 굳히지 않고, 요청마다 DB에서 읽습니다.
  try {
    const clicks = await getClicksCollection();
    const docs = await clicks.find().toArray();
    const counts: Record<string, number> = {};
    for (const doc of docs) counts[doc._id] = doc.count;
    return Response.json(counts);
  } catch (error) {
    console.error("[clicks] 클릭 수 조회 실패", error);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}

// 받은 링크 id의 클릭 수를 1 올립니다. body: { "id": "github" }
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return Response.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }
  if (typeof id !== "string" || !/^[a-z0-9-]{1,40}$/.test(id)) {
    return Response.json({ error: "잘못된 링크 id입니다." }, { status: 400 });
  }

  try {
    const clicks = await getClicksCollection();
    const result = await clicks.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return Response.json({ id, count: result?.count ?? 1 });
  } catch (error) {
    console.error("[clicks] 클릭 수 증가 실패", error);
    return Response.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
