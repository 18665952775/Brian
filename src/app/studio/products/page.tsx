import { IntroEditor } from "@/components/studio/IntroEditor";
import { ProductsEditor } from "@/components/studio/ProductsEditor";
import { getCatalog } from "@/lib/content";

export default async function StudioProductsPage() {
  const { productsIntro, products } = await getCatalog();
  return (
    <main>
      <h1>产品模块</h1>
      <IntroEditor documentKey="productsIntro" intro={productsIntro} />
      <h2>模块条目</h2>
      <ProductsEditor products={products} />
    </main>
  );
}
