import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { socials } from '@/lib/socials';

const inputClass = 'mt-1 w-full rounded-lg border bg-transparent px-3 py-2 text-sm';

export default function Contact() {
    const [sent, setSent] = useState(false);

    const form = useForm({
        name: '',
        email: '',
        message: '',
        website: '', // honeypot
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        setSent(false);
        form.post('/contact', {
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
                setSent(true);
            },
        });
    };

    return (
        <>
            <Head title="Contact" />
            <main className="mx-auto max-w-5xl px-6 py-12">
                <h1 className="text-3xl font-bold">Contact</h1>
                <p className="mt-2 text-muted-foreground">Questions, collaborations, or just a game match? Send me a message.</p>

                <div className="mt-10 grid gap-12 md:grid-cols-[2fr_1fr]">
                    <form onSubmit={submit} className="space-y-5">
                        <div>
                            <label className="text-sm font-medium">Name</label>
                            <input className={inputClass} value={form.data.name} onChange={(e) => form.setData('name', e.target.value)} />
                            {form.errors.name && <p className="mt-1 text-sm text-red-500">{form.errors.name}</p>}
                        </div>

                        <div>
                            <label className="text-sm font-medium">Email</label>
                            <input
                                type="email"
                                className={inputClass}
                                value={form.data.email}
                                onChange={(e) => form.setData('email', e.target.value)}
                            />
                            {form.errors.email && <p className="mt-1 text-sm text-red-500">{form.errors.email}</p>}
                        </div>

                        <div>
                            <label className="text-sm font-medium">Message</label>
                            <textarea
                                rows={6}
                                className={inputClass}
                                value={form.data.message}
                                onChange={(e) => form.setData('message', e.target.value)}
                            />
                            {form.errors.message && <p className="mt-1 text-sm text-red-500">{form.errors.message}</p>}
                        </div>

                        {/* Honeypot: tidak terlihat oleh manusia */}
                        <div className="absolute left-[-9999px]" aria-hidden="true">
                            <label>Website</label>
                            <input
                                tabIndex={-1}
                                autoComplete="off"
                                value={form.data.website}
                                onChange={(e) => form.setData('website', e.target.value)}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={form.processing}
                            className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground disabled:opacity-50"
                        >
                            {form.processing ? 'Sending...' : 'Send message'}
                        </button>

                        {sent && <p className="text-sm text-green-500">Thanks! Your message has been sent.</p>}
                    </form>

                    <aside>
                        <h2 className="text-lg font-semibold">Find me elsewhere</h2>
                        <ul className="mt-4 space-y-3 text-sm">
                            {socials.map((social) => (
                                <li key={social.label}>
                                    <span className="text-muted-foreground">{social.label}</span>
                                    <br />
                                    {social.href ? (
                                        <a
                                            href={social.href}
                                            target={social.href.startsWith('http') ? '_blank' : undefined}
                                            rel="noreferrer"
                                            className="underline"
                                        >
                                            {social.text}
                                        </a>
                                    ) : (
                                        <span>{social.text}</span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </aside>
                </div>
            </main>
        </>
    );
}