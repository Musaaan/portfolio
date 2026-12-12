import { Head, Link } from '@inertiajs/react';

type Project = {
    id: number;
    title: string;
    slug: string;
    summary: string;
    tech_stack: string[] | null;
};

export default function Home({ featured }: { featured: Project[] }) {
    return (
        <>
            <Head title="Home" />
            <main className="mx-auto max-w-5xl px-6 py-16">
                <section>
                    <p className="text-sm text-muted-foreground">Hi, I'm</p>
                    <h1 className="mt-2 text-4xl font-bold sm:text-5xl">Muhammad Ihsan</h1>
                    <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
                        Web developer who enjoys building with Laravel and React, and spends a little too much time on Arknights and Tekken.
                    </p>

                    <div className="mt-8 flex gap-4">
                        <Link href="/projects" className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground">
                            View projects
                        </Link>
                        <Link href="/about" className="rounded-lg border px-5 py-2.5 text-sm font-medium">
                            About me
                        </Link>
                    </div>
                </section>

                {featured.length > 0 && (
                    <section className="mt-16">
                        <h2 className="text-2xl font-semibold">Featured projects</h2>

                        <div className="mt-6 grid gap-6 sm:grid-cols-2">
                            {featured.map((project) => (
                                <Link
                                    key={project.id}
                                    href={`/projects/${project.slug}`}
                                    className="rounded-xl border p-6 transition hover:shadow-md"
                                >
                                    <h3 className="text-lg font-semibold">{project.title}</h3>
                                    <p className="mt-2 text-muted-foreground">{project.summary}</p>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </main>
        </>
    );
}