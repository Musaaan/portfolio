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

// Diperbarui manual. Ubah angkanya di sini.
const chessRatings = [
    { label: 'Rapid', value: 946 },
    { label: 'Blitz', value: 592 },
    { label: 'Bullet', value: 647 },
];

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
}) {
    return (
        <>
            <Head title="Hobbies" />
            <main className="mx-auto max-w-5xl px-6 py-12">
                <h1 className="text-3xl font-bold">Hobbies</h1>
                <p className="mt-2 max-w-2xl text-muted-foreground">
                    I like games that reward thinking: reading the situation, making a plan, and learning from every loss.
                </p>

                <section className="mt-12">
                    <h2 className="text-2xl font-semibold">Arknights</h2>

                    <div className="mt-4 max-w-2xl space-y-4 leading-relaxed text-muted-foreground">
                        <p>
                            Arknights is a strategy game that doesn’t depend on reflexes. There is no dodging and no precise timing, and
                            you can pause at any moment, so every win comes from planning. What keeps me playing are the endgame modes:
                            Integrated Strategies, a roguelike, and Contingency Contract.
                        </p>
                        <p>
                            The game also reaches far beyond itself: music, anime, fan art, comics, memes, even stickers. The community
                            likes to joke that it’s a music studio disguised as a tower defense game, and Monster Siren Records makes
                            that joke easy to believe. Each track fits its purpose perfectly. “Lullaby” is for sleeping, with the catch
                            that it’s sleep forever.
                        </p>
                        <p>
                            I’m a bit fanatical about the soundtrack. My favorites are “Unmask” for Lappland Alter, whose tempo rises
                            and falls like her unstable mind, “Requiem” for Patriot, and the Contingency Contract theme, whose lyrics
                            are genuinely motivating.
                        </p>
                    </div>

                    <p className="mt-8 text-sm font-medium">Some of my favorite operators</p>
                    <div className="mt-3">
                        <OperatorCarousel operators={operators} />
                    </div>

                    <p className="mt-3 text-xs text-muted-foreground">Arknights and its artwork belong to Hypergryph / Yostar.</p>
                </section>

                <section className="mt-16">
                    <h2 className="text-2xl font-semibold">Tekken 8</h2>

                    <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                        Tekken is single-player competitive: I’m tired of 5v5 MOBAs and tactical shooters like CS and Valorant, where a
                        foolish teammate can decide the match, so here every loss is on me, because I couldn’t read my opponent.
                    </p>

                    {tekken && (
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
                        </>
                    )}

                    <TekkenStats stats={tekkenStats} />
                </section>

                <section className="mt-16">
                    <h2 className="text-2xl font-semibold">Chess</h2>

                    <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                        I dislike turn-based gacha games that mostly sell visuals. Chess is turn-based too, but there’s no meta to chase
                        and no farming: just the position in front of me.
                    </p>

                    <p className="mt-6 text-sm text-muted-foreground">Current ratings (I’m still learning)</p>
                    <div className="mt-2 grid grid-cols-3 gap-4 md:max-w-md">
                        {chessRatings.map((r) => (
                            <Stat key={r.label} label={r.label} value={r.value} />
                        ))}
                    </div>
                </section>
            </main>
        </>
    );
}