import { MongoClient, type Collection } from "mongodb";

type ClickDoc = { _id: string; count: number };

// 개발 중 파일이 바뀔 때마다 새로 연결되지 않도록 접속을 한 번만 만들어 재사용합니다.
const globalForMongo = globalThis as unknown as {
  mongoClientPromise?: Promise<MongoClient>;
};

function getClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error(".env.local에 MONGODB_URI가 없습니다.");
  }
  globalForMongo.mongoClientPromise ??= new MongoClient(uri).connect();
  return globalForMongo.mongoClientPromise;
}

export async function getClicksCollection(): Promise<Collection<ClickDoc>> {
  const client = await getClient();
  return client.db("linknamu").collection<ClickDoc>("clicks");
}
