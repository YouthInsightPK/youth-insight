import { notFound } from "next/navigation";
import { getCollection } from "@/lib/admin/collections";
import { CollectionForm } from "@/components/admin/CollectionForm";

export default async function NewRowPage({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection } = await params;
  const config = getCollection(collection);
  if (!config) notFound();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-brand-700">New {config.singular}</h1>
      <CollectionForm
        collectionKey={collection}
        fields={config.fields}
        singular={config.singular}
      />
    </div>
  );
}
