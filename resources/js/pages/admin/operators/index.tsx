import { Head, Link, router } from '@inertiajs/react';

type Operator = {
    id: number;
    name: string;
    operator_class: string | null;
    rarity: number;
    image: string | null;
};

export default function Index({ operators }: { operators: Operator[] }) {
    const destroy = (op: Operator) => {
        if (confirm(`Delete "${op.name}"?`)) {
            router.delete(`/admin/operators/${op.id}`);
        }
    };

    return (
        <>
            <Head title="Favorite operators" />
            <div className="p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Favorite operators</h1>
                    <Link href="/admin/operators/create" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
                        New operator
                    </Link>
                </div>

                <div className="mt-6 overflow-x-auto rounded-xl border">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b text-muted-foreground">
                            <tr>
                                <th className="px-4 py-3">Operator</th>
                                <th className="px-4 py-3">Class</th>
                                <th className="px-4 py-3">Rarity</th>
                                <th className="px-4 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {operators.map((op) => (
                                <tr key={op.id} className="border-b last:border-0">
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-3">
                                            {op.image && (
                                                <img src={`/storage/${op.image}`} alt="" className="size-10 rounded object-cover object-top" />
                                            )}
                                            <span className="font-medium">{op.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-muted-foreground">{op.operator_class ?? '-'}</td>
                                    <td className="px-4 py-3">{'★'.repeat(op.rarity)}</td>
                                    <td className="px-4 py-3">
                                        <div className="flex justify-end gap-4">
                                            <Link href={`/admin/operators/${op.id}/edit`} className="underline">
                                                Edit
                                            </Link>
                                            <button onClick={() => destroy(op)} className="text-red-500 underline">
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}