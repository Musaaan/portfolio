import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, useState } from 'react';

export type Operator = {
    id: number;
    name: string;
    operator_class: string | null;
    rarity: number;
    tagline: string | null;
    description: string | null;
    image: string | null;
};

export default function OperatorCarousel({ operators }: { operators: Operator[] }) {
    const track = useRef<HTMLDivElement>(null);
    const [index, setIndex] = useState(0);

    if (operators.length === 0) {
        return <p className="text-muted-foreground">No favorite operators yet.</p>;
    }

    const goTo = (i: number) => {
        const el = track.current;
        if (!el) return;
        const next = Math.max(0, Math.min(operators.length - 1, i));
        el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
    };

    const onScroll = () => {
        const el = track.current;
        if (!el) return;
        setIndex(Math.round(el.scrollLeft / el.clientWidth));
    };

    return (
        <div>
            <div
                ref={track}
                onScroll={onScroll}
                className="flex snap-x snap-mandatory overflow-x-auto rounded-2xl border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
                {operators.map((op) => (
                    <article key={op.id} className="grid w-full shrink-0 snap-center md:grid-cols-2">
                        <div className="aspect-[4/3] bg-muted md:aspect-auto md:min-h-[420px]">
                            {op.image && (
                                <img
                                    src={`/storage/${op.image}`}
                                    alt={op.name}
                                    className="h-full w-full object-cover object-top"
                                />
                            )}
                        </div>

                        <div className="flex flex-col justify-center gap-3 p-6 md:p-10">
                            <p className="text-sm tracking-widest text-amber-500">{'★'.repeat(op.rarity)}</p>
                            <h3 className="text-3xl font-bold">{op.name}</h3>
                            {op.operator_class && <p className="text-sm text-muted-foreground">{op.operator_class}</p>}
                            {op.tagline && <p className="text-lg italic">{op.tagline}</p>}
                            {op.description && (
                                <p className="whitespace-pre-line leading-relaxed text-muted-foreground">{op.description}</p>
                            )}
                        </div>
                    </article>
                ))}
            </div>

            <div className="mt-4 flex items-center justify-center gap-4">
                <button
                    onClick={() => goTo(index - 1)}
                    disabled={index === 0}
                    aria-label="Previous operator"
                    className="rounded-full border p-2 disabled:opacity-30"
                >
                    <ChevronLeft className="size-5" />
                </button>

                <div className="flex gap-2">
                    {operators.map((op, i) => (
                        <button
                            key={op.id}
                            onClick={() => goTo(i)}
                            aria-label={`Go to ${op.name}`}
                            className={`size-2.5 rounded-full ${i === index ? 'bg-primary' : 'bg-muted-foreground/30'}`}
                        />
                    ))}
                </div>

                <button
                    onClick={() => goTo(index + 1)}
                    disabled={index === operators.length - 1}
                    aria-label="Next operator"
                    className="rounded-full border p-2 disabled:opacity-30"
                >
                    <ChevronRight className="size-5" />
                </button>
            </div>
        </div>
    );
}