export type TekkenStatsData = {
    total: number;
    wins: number;
    losses: number;
    win_rate: number | null;
    current_rank: string | null;
    power: number | null;
    last_battle_at: string;
    characters: { name: string; games: number; wins: number }[];
    recent: { won: boolean; vs: string | null }[];
};

function Card({ label, value }: { label: string; value: string | number | null }) {
    if (value === null || value === '') return null;

    return (
        <div className="rounded-xl border p-4">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
            <p className="mt-1 text-lg font-semibold">{value}</p>
        </div>
    );
}

export default function TekkenStats({ stats }: { stats: TekkenStatsData | null }) {
    if (!stats) return null;

    return (
        <div className="mt-10">
            <h3 className="text-lg font-semibold">Recent battles</h3>
            <p className="text-sm text-muted-foreground">
                Last {stats.total} battles, data from ewgf.gg. Latest battle: {new Date(stats.last_battle_at).toLocaleDateString()}.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
                <Card label="Win rate" value={stats.win_rate !== null ? `${stats.win_rate}%` : null} />
                <Card label="Record" value={`${stats.wins}W - ${stats.losses}L`} />
                <Card label="Latest rank" value={stats.current_rank} />
                <Card label="Tekken Prowess" value={stats.power?.toLocaleString() ?? null} />
            </div>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
                <div>
                    <h4 className="font-medium">Most played</h4>
                    <ul className="mt-3 space-y-2 text-sm">
                        {stats.characters.map((c) => (
                            <li key={c.name} className="flex items-center justify-between rounded-lg border px-4 py-2">
                                <span className="font-medium">{c.name}</span>
                                <span className="text-muted-foreground">
                                    {c.games} games · {Math.round((c.wins / c.games) * 100)}% win
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="font-medium">Last {stats.recent.length} results</h4>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                        {stats.recent.map((m, i) => (
                            <span
                                key={i}
                                title={m.vs ? `vs ${m.vs}` : undefined}
                                className={`flex size-8 items-center justify-center rounded text-xs font-bold ${
                                    m.won ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'
                                }`}
                            >
                                {m.won ? 'W' : 'L'}
                            </span>
                        ))}
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">Newest first. Hover a result to see the opponent's character.</p>
                </div>
            </div>
        </div>
    );
}