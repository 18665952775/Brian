import { AboutEditor } from "@/components/studio/AboutEditor";
import { getDocument } from "@/lib/content";

export default async function StudioAboutPage() {
  const about = await getDocument("about");
  return (
    <main>
      <h1>关于页</h1>
      <AboutEditor about={about} />
    </main>
  );
}
