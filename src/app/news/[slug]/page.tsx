import { redirect } from "next/navigation";

export const instant = false;

export default async function NewsAliasPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  redirect(`/${slug}`);
}
