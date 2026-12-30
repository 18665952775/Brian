import { HomeEditor } from "@/components/studio/HomeEditor";
import { getDocument } from "@/lib/content";

export default async function StudioHomeEditPage() {
  const home = await getDocument("home");
  return (
    <main>
      <h1>首页文案</h1>
      <HomeEditor home={home} />
    </main>
  );
}
