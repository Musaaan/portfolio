import { Head } from '@inertiajs/react';
import OperatorCarousel from '@/components/operator-carousel';
import type { Operator } from '@/components/operator-carousel';
import TekkenStats from '@/components/tekken-stats';
import type { TekkenStatsData } from '@/components/tekken-stats';

type Tekken = {
    tekken_id: string | null;
    display_name: string | null;
    main_character: string | null;
    secondary_character: string | null;
    rank_name: string | null;
    tekken_prowess: number | null;
    region: string | null;
    notes: string | null;
} | null;

function Stat({ label, value }: { label: string; value: string | number | null }) {
    if (value === null || value === '') return null;

    return (
        <div className="rounded-xl border p-4">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
            <p className="mt-1 text-lg font-semibold">{value}</p>
        </div>
    );
}

export default function Hobbies({
    operators,
    tekken,
    tekkenStats,
}: {
    operators: Operator[];
    tekken: Tekken;
    tekkenStats: TekkenStatsData | null;
}) {    return (
        <>
            <Head title="Hobbies" />
            <main className="mx-auto max-w-5xl px-6 py-12">
                <h1 className="text-3xl font-bold">Hobbies</h1>
                <p className="mt-2 text-muted-foreground">When I'm not writing code, I'm probably playing one of these.</p>

                <section className="mt-12">
                    <h2 className="text-2xl font-semibold">Arknights</h2>
                    <p className="mt-2 max-w-2xl text-muted-foreground">
                        Playing since the early days. Here are some of my favorite operators.
                    </p>

                    <div className="mt-6">
                        <OperatorCarousel operators={operators} />
                    </div>

                    <p className="mt-3 text-xs text-muted-foreground">Arknights and its artwork belong to Hypergryph / Yostar.</p>
                </section>

                <section className="mt-16">
                    <h2 className="text-2xl font-semibold">Tekken 8</h2>

                    {!tekken ? (
                        <p className="mt-2 text-muted-foreground">Stats are coming soon.</p>
                    ) : (
                        <>
                            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
                                <Stat label="Main" value={tekken.main_character} />
                                <Stat label="Secondary" value={tekken.secondary_character} />
                                <Stat label="Highest rank" value={tekken.rank_name} />
                                <Stat label="Tekken Prowess" value={tekken.tekken_prowess?.toLocaleString() ?? null} />
                            </div>

                            {tekken.notes && (
                                <p className="mt-6 max-w-2xl whitespace-pre-line leading-relaxed text-muted-foreground">{tekken.notes}</p>
                            )}

                            {tekken.tekken_id && (
                                <a
                                    href={`https://ewgf.gg/player/${tekken.tekken_id}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="mt-6 inline-block text-sm underline"
                                >
                                    View full stats on ewgf.gg
                                </a>
                            )}
                            <TekkenStats stats={tekkenStats} />
                        </>
                    )}
                </section>
            </main>
        </>
    );
}