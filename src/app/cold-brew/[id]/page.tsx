import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/modules/Product/ProductView";
import { JsonLd } from "@/components/shared/JsonLd";
import { FLAVOR_BY_ID, FLAVOR_IDS, isFlavorId, PACKS } from "@/data/flavors";
import { flavorHref } from "@/lib/nav";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return FLAVOR_IDS.map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps<"/cold-brew/[id]">): Promise<Metadata> {
  const { id } = await params;
  if (!isFlavorId(id)) return {};
  const f = FLAVOR_BY_ID[id];
  return {
    title: f.name,
    description: `${f.line}. ${f.short}`,
    openGraph: { images: [f.img.color] },
  };
}

export default async function FlavorPage({ params }: PageProps<"/cold-brew/[id]">) {
  const { id } = await params;
  if (!isFlavorId(id)) notFound();
  const f = FLAVOR_BY_ID[id];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: `Tempo ${f.name} Cold Brew`,
          description: f.short,
          image: `${SITE_URL}${f.img.color}`,
          brand: { "@type": "Brand", name: "Tempo Cold Brew" },
          aggregateRating: { "@type": "AggregateRating", ratingValue: f.rating, reviewCount: f.reviews },
          offers: PACKS.map((p) => ({
            "@type": "Offer",
            name: p.label,
            price: p.price,
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}${flavorHref(f.id)}`,
          })),
        }}
      />
      <ProductView initial={id} />
    </>
  );
}
