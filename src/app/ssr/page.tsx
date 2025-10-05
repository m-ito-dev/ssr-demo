import { ClientDemo } from "@/component/client-demo";

export default async function Page() {
  console.log("🔵 [Server] SSRPageがサーバーで実行されました");
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
    cache: "no-store", // SSRするためのポイント
  });
  const data = await res.json();

  return <div>{data.title}
  <div><ClientDemo /></div></div>;
}