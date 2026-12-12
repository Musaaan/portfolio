import { Head } from '@inertiajs/react';
import OperatorCarousel from '@/components/operator-carousel';
import type { Operator } from '@/components/operator-carousel';

export default function Hobbies({ operators }: { operators: Operator[] }) {
    return (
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
                    <h2 className="text-2xl font-semibold">Tekken</h2>
                    <p className="mt-2 text-muted-foreground">Stats and match history are coming soon.</p>
                </section>
            </main>
        </>
    );
}