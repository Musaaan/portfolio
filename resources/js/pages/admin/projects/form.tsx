import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

type Project = {
    id: number;
    title: string;
    slug: string;
    summary: string;
    description: string | null;
    tech_stack: string[] | null;
    live_url: string | null;
    github_url: string | null;
    is_featured: boolean;
    sort_order: number;
};

const textFields = [
    ['title', 'Title'],
    ['slug', 'Slug (optional, made from the title if empty)'],
    ['summary', 'Short summary'],
    ['tech_stack', 'Tech stack (separate with commas)'],
    ['live_url', 'Live URL'],
    ['github_url', 'GitHub URL'],
] as const;

const inputClass = 'mt-1 w-full rounded-lg border bg-transparent px-3 py-2 text-sm';

export default function Form({ project }: { project: Project | null }) {
    const form = useForm({
        _method: project ? 'put' : 'post',
        title: project?.title ?? '',
        slug: project?.slug ?? '',
        summary: project?.summary ?? '',
        description: project?.description ?? '',
        tech_stack: project?.tech_stack?.join(', ') ?? '',
        live_url: project?.live_url ?? '',
        github_url: project?.github_url ?? '',
        is_featured: project?.is_featured ?? false,
        sort_order: project?.sort_order ?? 0,
        image: null as File | null,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        form.post(project ? `/admin/projects/${project.id}` : '/admin/projects', {
            forceFormData: true,
        });
    };

    return (
        <>
            <Head title={project ? 'Edit project' : 'New project'} />
            <div className="mx-auto max-w-2xl p-6">
                <Link href="/admin/projects" className="text-sm text-muted-foreground hover:underline">
                    ← Back to list
                </Link>
                <h1 className="mt-4 text-2xl font-bold">{project ? 'Edit project' : 'New project'}</h1>

                <form onSubmit={submit} className="mt-6 space-y-5">
                    {textFields.map(([name, label]) => (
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
                        <label className="text-sm font-medium">Description</label>
                        <textarea
                            rows={6}
                            className={inputClass}
                            value={form.data.description}
                            onChange={(e) => form.setData('description', e.target.value)}
                        />
                        {form.errors.description && <p className="mt-1 text-sm text-red-500">{form.errors.description}</p>}
                    </div>

                    <div>
                        <label className="text-sm font-medium">Image (max 2 MB)</label>
                        <input
                            type="file"
                            accept="image/*"
                            className={inputClass}
                            onChange={(e) => form.setData('image', e.target.files?.[0] ?? null)}
                        />
                        {form.errors.image && <p className="mt-1 text-sm text-red-500">{form.errors.image}</p>}
                    </div>

                    <div className="flex items-center gap-6">
                        <label className="flex items-center gap-2 text-sm">
                            <input
                                type="checkbox"
                                checked={form.data.is_featured}
                                onChange={(e) => form.setData('is_featured', e.target.checked)}
                            />
                            Featured on Home
                        </label>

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
                    </div>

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