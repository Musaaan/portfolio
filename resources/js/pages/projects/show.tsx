import { Head, Link } from '@inertiajs/react';

type Project = {
    title: string;
    summary: string;
    description: string | null;
    tech_stack: string[] | null;
    live_url: string | null;
    github_url: string | null;
};

export default function Show({ project }: { project: Project }) {
    return (
        <>
            <Head title={project.title} />
            <main className="mx-auto max-w-3xl px-6 py-12">
                <Link href="/projects" className="text-sm text-muted-foreground hover:underline">
                    ← Back to projects
                </Link>

                <h1 className="mt-4 text-3xl font-bold">{project.title}</h1>
                <p className="mt-2 text-lg text-muted-foreground">{project.summary}</p>

                {project.description && <p className="mt-6 leading-relaxed">{project.description}</p>}

                <div className="mt-6 flex flex-wrap gap-2">
                    {project.tech_stack?.map((tech) => (
                        <span key={tech} className="rounded-full border px-3 py-1 text-xs">
                            {tech}
                        </span>
                    ))}
                </div>

                <div className="mt-8 flex gap-4">
                    {project.live_url && (
                        <a href={project.live_url} target="_blank" rel="noreferrer" className="underline">
                            Live demo
                        </a>
                    )}
                    {project.github_url && (
                        <a href={project.github_url} target="_blank" rel="noreferrer" className="underline">
                            GitHub
                        </a>
                    )}
                </div>
            </main>
        </>
    );
}