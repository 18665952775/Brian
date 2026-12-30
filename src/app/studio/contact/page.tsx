import { ContactEditor } from "@/components/studio/ContactEditor";
import { getDocument } from "@/lib/content";

export default async function StudioContactPage() {
  const contactPage = await getDocument("contactPage");
  return (
    <main>
      <h1>演示页文案</h1>
      <ContactEditor contactPage={contactPage} />
    </main>
  );
}
