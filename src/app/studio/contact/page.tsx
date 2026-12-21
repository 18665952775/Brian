import { ContactEditor } from "@/components/studio/ContactEditor";
import { StudioLocaleBar } from "@/components/studio/StudioLocaleBar";
import { getDocument } from "@/lib/content";
import { studioLocale } from "@/lib/studio-locale";

export default async function StudioContactPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const locale = await studioLocale(searchParams);
  const contactPage = await getDocument("contactPage", locale);
  return (
    <main>
      <h1>演示页文案</h1>
      <StudioLocaleBar locale={locale} path="/studio/contact" />
      <ContactEditor contactPage={contactPage} locale={locale} />
    </main>
  );
}
