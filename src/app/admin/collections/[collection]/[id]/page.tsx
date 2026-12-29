import { notFound } from "next/navigation";
import { getCollection } from "@/lib/admin/collections";
import { getRow } from "@/lib/admin/data";
import { CollectionForm } from "@/components/admin/CollectionForm";

export default async function EditRowPage({
  params,
}: {
  params: Promise<{ collection: string; id: string }>;
}) {
  const { collection, id } = await params;
  const config = getCollection(collection);
  if (!config) notFound();

  const row = await getRow(collection, id);
  if (!row) notFound();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-brand-700">Edit {config.singular}</h1>
      <CollectionForm
        collectionKey={collection}
        fields={config.fields}
        initial={row}
        singular={config.singular}
      />
    </div>
  );
}
