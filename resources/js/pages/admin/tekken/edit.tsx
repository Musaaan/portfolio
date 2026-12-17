import { Head, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

type Profile = {
    tekken_id: string | null;
    display_name: string | null;
    main_character: string | null;
    secondary_character: string | null;
    rank_name: string | null;
    tekken_prowess: number | null;
    region: string | null;
    notes: string | null;
};

const fields = [
    ['tekken_id', 'Tekken ID (hyphens are removed automatically)'],
    ['display_name', 'Display name'],
    ['main_character', 'Main character'],
    ['secondary_character', 'Secondary character'],
    ['rank_name', 'Rank (e.g. Tekken God)'],
    ['tekken_prowess', 'Tekken Prowess'],
    ['region', 'Region'],
] as const;

const inputClass = 'mt-1 w-full rounded-lg border bg-transparent px-3 py-2 text-sm';

export default function Edit({ profile }: { profile: Profile | null }) {
    const form = useForm({
        tekken_id: profile?.tekken_id ?? '23GA-E9JL-rATa',
        display_name: profile?.display_name ?? '',
        main_character: profile?.main_character ?? '',
        secondary_character: profile?.secondary_character ?? '',
        rank_name: profile?.rank_name ?? '',
        tekken_prowess: profile?.tekken_prowess?.toString() ?? '',
        region: profile?.region ?? '',
        notes: profile?.notes ?? '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        form.put('/admin/tekken', { preserveScroll: true });
    };

    return (
        <>
            <Head title="Tekken profile" />
            <div className="mx-auto max-w-2xl p-6">
                <h1 className="text-2xl font-bold">Tekken profile</h1>

                <form onSubmit={submit} className="mt-6 space-y-5">
                    {fields.map(([name, label]) => (
                        <div key={name}>
                            <label className="text-sm font-medium">{label}</label>
                            <input
                                className={inputClass}
                                value={form.data[name]}
                                onChange={(e) => form.setData(name, e.target.value)}
                            />
                            {form.errors[name] && <p className="mt-1 text-sm text-red-500">{form.errors[name]}</p>}
                        </div>
                    ))}

                    <div>
                        <label className="text-sm font-medium">Notes (why this character, your goals)</label>
                        <textarea
                            rows={5}
                            className={inputClass}
                            value={form.data.notes}
                            onChange={(e) => form.setData('notes', e.target.value)}
                        />
                        {form.errors.notes && <p className="mt-1 text-sm text-red-500">{form.errors.notes}</p>}
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            type="submit"
                            disabled={form.processing}
                            className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground disabled:opacity-50"
                        >
                            {form.processing ? 'Saving...' : 'Save'}
                        </button>
                        {form.recentlySuccessful && <p className="text-sm text-green-500">Saved.</p>}
                    </div>
                </form>
            </div>
        </>
    );
}