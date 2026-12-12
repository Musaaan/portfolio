import { Head, Link, router } from '@inertiajs/react';

type Project = {
    id: number;
    title: string;
    slug: string;
    is_featured: boolean;
    image: string | null;
};

export default function Index({ projects }: { projects: Project[] }) {
    const destroy = (project: Project) => {
        if (confirm(`Delete "${project.title}"?`)) {
            router.delete(`/admin/projects/${project.id}`);
        }
    };

    return (
        <>
            <Head title="Manage projects" />
            <div className="p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Projects</h1>
                    <Link href="/admin/projects/create" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
                        New project
                    </Link>
                </div>

                <div className="mt-6 overflow-x-auto rounded-xl border">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b text-muted-foreground">
                            <tr>
                                <th className="px-4 py-3">Title</th>
                                <th className="px-4 py-3">Slug</th>
                                <th className="px-4 py-3">Featured</th>
                                <th className="px-4 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {projects.map((project) => (
                                <tr key={project.id} className="border-b last:border-0">
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-3">
                                            {project.image && (
                                                <img
                                                    src={`/storage/${project.image}`}
                                                    alt=""
                                                    className="h-10 w-16 rounded object-cover"
                                                />
                                            )}
                                            <span className="font-medium">{project.title}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-muted-foreground">{project.slug}</td>
                                    <td className="px-4 py-3">{project.is_featured ? 'Yes' : '-'}</td>
                                    <td className="px-4 py-3">
                                        <div className="flex justify-end gap-4">
                                            <Link href={`/admin/projects/${project.id}/edit`} className="underline">
                                                Edit
                                            </Link>
                                            <button onClick={() => destroy(project)} className="text-red-500 underline">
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