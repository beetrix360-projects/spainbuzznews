import { EditPostClient } from "@/components/dashboard/EditPostClient";

export const instant = false;

export default async function EditPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <EditPostClient slug={slug} />;
}
