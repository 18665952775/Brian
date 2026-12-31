import { IntroEditor } from "@/components/studio/IntroEditor";
import { ProductsEditor } from "@/components/studio/ProductsEditor";
import { StudioLocaleBar } from "@/components/studio/StudioLocaleBar";
import { getCatalog } from "@/lib/content";
import { studioLocale } from "@/lib/studio-locale";

export default async function StudioProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const locale = await studioLocale(searchParams);
  const { productsIntro, products } = await getCatalog(locale);
  return (
    <main>
      <h1>产品模块</h1>
      <StudioLocaleBar locale={locale} path="/studio/products" />
      <IntroEditor key={`intro-${locale}`} documentKey="productsIntro" intro={productsIntro} locale={locale} />
      <h2>系统与模块条目</h2>
      <ProductsEditor key={locale} products={products} locale={locale} />
    </main>
  );
}
