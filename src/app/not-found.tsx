import { LocaleLink } from "@/components/LocaleLink";
import { getUi } from "@/lib/i18n";
import { getLocale } from "@/lib/locale";

export default async function NotFound() {
  const copy = getUi(await getLocale());
  return (
    <main className="shell">
      <p className="kicker">404</p>
      <h1>{copy.notFoundTitle}</h1>
      <p className="lead">{copy.notFoundLead}</p>
      <p className="section">
        <LocaleLink className="btn" href="/">
          {copy.backHome}
        </LocaleLink>
      </p>
    </main>
  );
}
