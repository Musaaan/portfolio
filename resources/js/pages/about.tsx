import { Head, Link } from '@inertiajs/react';

// Hanya cantumkan yang benar-benar Anda kuasai, karena akan ditanyakan saat interview.
const skills = [
    { group: 'Web', items: ['PHP', 'Laravel', 'React', 'Tailwind CSS'] },
    { group: 'Mobile', items: ['Kotlin', 'Android'] },
    { group: 'Tools', items: ['Git', 'VS Code', 'Linux'] },
];

export default function About() {
    return (
        <>
            <Head title="About" />
            <main className="mx-auto max-w-3xl px-6 py-12">
                <h1 className="text-3xl font-bold">About me</h1>

                <p className="mt-6 text-lg leading-relaxed">
                    I’m a web and Android developer looking for a full-time role, remote or hybrid. I’ve built a website for a small
                    local business (UMKM) and an Android app in Kotlin, and I’m now working with Laravel and React. This portfolio is
                    built with them.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                    <a href="/cv.pdf" className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground">
                        Download CV
                    </a>
                    <Link href="/projects" className="rounded-lg border px-5 py-2.5 text-sm font-medium">
                        See my projects
                    </Link>
                    <Link href="/contact" className="rounded-lg border px-5 py-2.5 text-sm font-medium">
                        Get in touch
                    </Link>
                </div>

                <section className="mt-12">
                    <h2 className="text-xl font-semibold">What I’m looking for</h2>
                    <ul className="mt-4 list-disc space-y-1 pl-5 text-muted-foreground">
                        <li>Full-time, 9 to 5</li>
                        <li>Remote or hybrid</li>
                        <li>A team where I can keep learning and ship real work</li>
                    </ul>
                </section>

                <section className="mt-12">
                    <h2 className="text-xl font-semibold">Skills</h2>
                    <div className="mt-4 space-y-4">
                        {skills.map((group) => (
                            <div key={group.group}>
                                <p className="text-sm text-muted-foreground">{group.group}</p>
                                <div className="mt-2 flex flex-wrap gap-2">
                                    {group.items.map((item) => (
                                        <span key={item} className="rounded-full border px-3 py-1 text-sm">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mt-12">
                    <h2 className="text-xl font-semibold">How I think</h2>
                    <blockquote className="mt-4 border-l-4 pl-4 italic">
                        Nothing is ever guaranteed, but with knowledge we can push probability close to certainty.
                    </blockquote>
                    <p className="mt-2 text-xs text-muted-foreground">A line I like, paraphrased from No Game No Life.</p>

                    <p className="mt-4 leading-relaxed text-muted-foreground">
                        Pick one specific card from a deck and you have a 1 in 52 chance. Learn how a brand-new deck is arranged and the
                        odds change completely. I try to work the same way: when something is uncertain, whether it’s a bug, an
                        estimate, or an opponent, I look for what I can learn to shrink the uncertainty.
                    </p>
                </section>

                <section className="mt-12">
                    <h2 className="text-xl font-semibold">Beyond code</h2>
                    <p className="mt-4 leading-relaxed text-muted-foreground">
                        I play strategy and competitive games, like Arknights, Tekken, and chess, mostly for the thinking they demand.{' '}
                        <Link href="/hobbies" className="underline">
                            Read more about them
                        </Link>
                        .
                    </p>
                </section>
            </main>
        </>
    );
}