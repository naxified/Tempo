import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/modules/Product/ProductView";
import { FLAVOR_BY_ID, FLAVOR_IDS, isFlavorId } from "@/data/flavors";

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
  return <ProductView initial={id} />;
}
