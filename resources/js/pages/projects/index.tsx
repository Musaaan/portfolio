import { Head, Link } from '@inertiajs/react';

type Project = {
    id: number;
    title: string;
    slug: string;
    summary: string;
    tech_stack: string[] | null;
};

export default function Index({ projects }: { projects: Project[] }) {
    return (
        <>
            <Head title="Projects" />
            <main className="mx-auto max-w-5xl px-6 py-12">
                <h1 className="text-3xl font-bold">Projects</h1>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    {projects.map((project) => (
                        <Link
                            key={project.id}
                            href={`/projects/${project.slug}`}
                            className="rounded-xl border p-6 transition hover:shadow-md"
                        >
                            <h2 className="text-xl font-semibold">{project.title}</h2>
                            <p className="mt-2 text-muted-foreground">{project.summary}</p>

                            <div className="mt-4 flex flex-wrap gap-2">
                                {project.tech_stack?.map((tech) => (
                                    <span key={tech} className="rounded-full border px-3 py-1 text-xs">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </Link>
                    ))}
                </div>
            </main>
        </>
    );
}