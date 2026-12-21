import Link from "next/link";

export function StudioLocaleBar({ locale, path }: { locale: "zh" | "en"; path: string }) {
  return (
    <p className="studio-locale">
      正在编辑
      <Link href={path} aria-current={locale === "zh" ? "page" : undefined}>
        中文
      </Link>
      <Link href={`${path}?lang=en`} aria-current={locale === "en" ? "page" : undefined}>
        English
      </Link>
    </p>
  );
}
