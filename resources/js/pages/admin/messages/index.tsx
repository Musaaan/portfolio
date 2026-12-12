import { Head, router } from '@inertiajs/react';

type Message = {
    id: number;
    name: string;
    email: string;
    message: string;
    read_at: string | null;
    created_at: string;
};

export default function Index({ messages }: { messages: Message[] }) {
    const toggleRead = (message: Message) => {
        router.patch(`/admin/messages/${message.id}`, {}, { preserveScroll: true });
    };

    const destroy = (message: Message) => {
        if (confirm(`Delete the message from ${message.name}?`)) {
            router.delete(`/admin/messages/${message.id}`, { preserveScroll: true });
        }
    };

    return (
        <>
            <Head title="Messages" />
            <div className="p-6">
                <h1 className="text-2xl font-bold">Messages</h1>

                {messages.length === 0 && <p className="mt-6 text-muted-foreground">No messages yet.</p>}

                <div className="mt-6 space-y-4">
                    {messages.map((message) => (
                        <div key={message.id} className={`rounded-xl border p-5 ${message.read_at ? 'opacity-60' : 'border-primary/50'}`}>
                            <div className="flex flex-wrap items-start justify-between gap-2">
                                <div>
                                    <p className="font-semibold">
                                        {message.name}
                                        {!message.read_at && (
                                            <span className="ml-2 rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">New</span>
                                        )}
                                    </p>
                                    <a href={`mailto:${message.email}`} className="text-sm text-muted-foreground underline">
                                        {message.email}
                                    </a>
                                </div>
                                <p className="text-xs text-muted-foreground">{new Date(message.created_at).toLocaleString()}</p>
                            </div>

                            <p className="mt-4 whitespace-pre-line text-sm">{message.message}</p>

                            <div className="mt-4 flex gap-4 text-sm">
                                <button onClick={() => toggleRead(message)} className="underline">
                                    {message.read_at ? 'Mark as unread' : 'Mark as read'}
                                </button>
                                <button onClick={() => destroy(message)} className="text-red-500 underline">
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}