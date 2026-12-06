import { PageHero } from "@/components/page-hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ProductCard } from "@/features/landing/product-card";
import { INTRO, PRODUCTS } from "@/features/landing/products";

export default function Home() {
  return (
    <>
      <SiteHeader title="Glory Agency Dashboard" />
      <main className="mx-auto w-full max-w-7xl flex-1 space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <PageHero
          tone="dark"
          badge="Beranda Agen"
          title="Glory Agency Dashboard"
        >
          {INTRO}
        </PageHero>
        <section>
          <h2 className="mb-4 text-sm font-bold tracking-widest text-neutral-500 uppercase">
            Pilih Kalkulator
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.code} product={product} />
            ))}
          </div>
        </section>
      </main>
      <SiteFooter
        title="Kalkulator Produk"
        items={PRODUCTS.map(({ code, type }) => `${code} · ${type}`)}
      />
    </>
  );
}
