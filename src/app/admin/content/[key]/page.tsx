import { notFound } from "next/navigation";
import { getSingleton } from "@/lib/admin/singletons";
import { getSingletonValue } from "@/lib/admin/data";
import { SingletonForm } from "@/components/admin/SingletonForm";
import { Icon } from "@/components/admin/Icon";

export default async function SingletonEditorPage({
  params,
}: {
  params: Promise<{ key: string }>;
}) {
  const { key } = await params;
  const config = getSingleton(key);
  if (!config) notFound();

  const value = await getSingletonValue(key);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-brand-600">
        <Icon name={config.icon} className="h-5 w-5" />
        <h1 className="text-2xl font-bold text-brand-700">{config.label}</h1>
      </div>
      <p className="-mt-3 text-sm text-muted">{config.description}</p>
      <SingletonForm singletonKey={key} fields={config.fields} value={value} />
    </div>
  );
}
