import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

type Operator = {
    id: number;
    name: string;
    operator_class: string | null;
    rarity: number;
    tagline: string | null;
    description: string | null;
    sort_order: number;
};

const classes = ['Vanguard', 'Guard', 'Defender', 'Sniper', 'Caster', 'Medic', 'Supporter', 'Specialist'];
const inputClass = 'mt-1 w-full rounded-lg border bg-transparent px-3 py-2 text-sm';

export default function Form({ operator }: { operator: Operator | null }) {
    const form = useForm({
        _method: operator ? 'put' : 'post',
        name: operator?.name ?? '',
        operator_class: operator?.operator_class ?? '',
        rarity: operator?.rarity ?? 6,
        tagline: operator?.tagline ?? '',
        description: operator?.description ?? '',
        sort_order: operator?.sort_order ?? 0,
        image: null as File | null,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        form.post(operator ? `/admin/operators/${operator.id}` : '/admin/operators', { forceFormData: true });
    };

    return (
        <>
            <Head title={operator ? 'Edit operator' : 'New operator'} />
            <div className="mx-auto max-w-2xl p-6">
                <Link href="/admin/operators" className="text-sm text-muted-foreground hover:underline">
                    ← Back to list
                </Link>
                <h1 className="mt-4 text-2xl font-bold">{operator ? 'Edit operator' : 'New operator'}</h1>

                <form onSubmit={submit} className="mt-6 space-y-5">
                    <div>
                        <label className="text-sm font-medium">Name</label>
                        <input className={inputClass} value={form.data.name} onChange={(e) => form.setData('name', e.target.value)} />
                        {form.errors.name && <p className="mt-1 text-sm text-red-500">{form.errors.name}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm font-medium">Class</label>
                            <select
                                className={inputClass}
                                value={form.data.operator_class}
                                onChange={(e) => form.setData('operator_class', e.target.value)}
                            >
                                <option value="">-</option>
                                {classes.map((c) => (
                                    <option key={c} value={c}>
                                        {c}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="text-sm font-medium">Rarity</label>
                            <select
                                className={inputClass}
                                value={form.data.rarity}
                                onChange={(e) => form.setData('rarity', Number(e.target.value))}
                            >
                                {[6, 5, 4, 3, 2, 1].map((r) => (
                                    <option key={r} value={r}>
                                        {'★'.repeat(r)}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="text-sm font-medium">Tagline (one short sentence)</label>
                        <input className={inputClass} value={form.data.tagline} onChange={(e) => form.setData('tagline', e.target.value)} />
                        {form.errors.tagline && <p className="mt-1 text-sm text-red-500">{form.errors.tagline}</p>}
                    </div>

                    <div>
                        <label className="text-sm font-medium">Description (why you like this operator)</label>
                        <textarea
                            rows={6}
                            className={inputClass}
                            value={form.data.description}
                            onChange={(e) => form.setData('description', e.target.value)}
                        />
                        {form.errors.description && <p className="mt-1 text-sm text-red-500">{form.errors.description}</p>}
                    </div>

                    <div>
                        <label className="text-sm font-medium">Image (max 4 MB)</label>
                        <input
                            type="file"
                            accept="image/*"
                            className={inputClass}
                            onChange={(e) => form.setData('image', e.target.files?.[0] ?? null)}
                        />
                        {form.errors.image && <p className="mt-1 text-sm text-red-500">{form.errors.image}</p>}
                    </div>

                    <label className="flex items-center gap-2 text-sm">
                        Order
                        <input
                            type="number"
                            min={0}
                            className="w-20 rounded-lg border bg-transparent px-2 py-1"
                            value={form.data.sort_order}
                            onChange={(e) => form.setData('sort_order', Number(e.target.value))}
                        />
                    </label>

                    <button
                        type="submit"
                        disabled={form.processing}
                        className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground disabled:opacity-50"
                    >
                        {form.processing ? 'Saving...' : 'Save'}
                    </button>
                </form>
            </div>
        </>
    );
}