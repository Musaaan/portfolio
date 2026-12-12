import { Head } from '@inertiajs/react';

const skills = ['PHP', 'Laravel', 'React', 'Tailwind CSS', 'MySQL', 'Git'];

export default function About() {
    return (
        <>
            <Head title="About" />
            <main className="mx-auto max-w-3xl px-6 py-12">
                <h1 className="text-3xl font-bold">About me</h1>

                <p className="mt-6 leading-relaxed text-muted-foreground">
                    Write a short introduction here: who you are, what you do, and what you are learning right now.
                </p>

                <h2 className="mt-10 text-xl font-semibold">Skills</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                    {skills.map((skill) => (
                        <span key={skill} className="rounded-full border px-3 py-1 text-sm">
                            {skill}
                        </span>
                    ))}
                </div>
            </main>
        </>
    );
}