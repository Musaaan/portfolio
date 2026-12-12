export type Social = {
    label: string;
    text: string;
    href: string | null;
};

// Ganti semua nilai di bawah ini dengan milik Anda.
export const socials: Social[] = [
    { label: 'Email', text: 'you@example.com', href: 'mailto:you@example.com' },
    { label: 'GitHub', text: 'github.com/your-username', href: 'https://github.com/your-username' },
    { label: 'Discord', text: 'your_username', href: null },
    { label: 'Instagram', text: '@your-username', href: 'https://instagram.com/your-username' },
];