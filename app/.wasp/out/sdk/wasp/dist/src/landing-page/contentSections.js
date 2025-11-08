import daBoiAvatar from '../client/static/da-boi.webp';
import kivo from '../client/static/examples/kivo.webp';
import messync from '../client/static/examples/messync.webp';
import microinfluencerClub from '../client/static/examples/microinfluencers.webp';
import promptpanda from '../client/static/examples/promptpanda.webp';
import reviewradar from '../client/static/examples/reviewradar.webp';
import scribeist from '../client/static/examples/scribeist.webp';
import searchcraft from '../client/static/examples/searchcraft.webp';
import { BlogUrl, DocsUrl } from '../shared/common';
export const features = [
    {
        name: 'Guided GST, TDS, ITR Filing',
        description: 'Easy-to-follow workflows for all major Indian tax compliances.',
        emoji: '🇮🇳',
        href: DocsUrl,
        size: 'large',
    },
    {
        name: 'Compliance Calendar & Alerts',
        description: 'Never miss a deadline. Receives timely reminders and status updates.',
        emoji: '📅',
        href: DocsUrl,
        size: 'medium',
    },
    {
        name: 'Document Upload & Storage',
        description: 'Scan, categorize, and secure all your receipts & tax docs in one place.',
        emoji: '📄',
        href: DocsUrl,
        size: 'medium',
    },
    {
        name: 'Auditor/CA Dashboard',
        description: 'Manage multiple clients and filings with ease.',
        emoji: '🧑‍💼',
        href: DocsUrl,
        size: 'small',
    },
    {
        name: 'Role-Based Access',
        description: 'Secure login, multi-role management for client, auditor, admin.',
        emoji: '🔐',
        href: DocsUrl,
        size: 'small',
    },
    {
        name: 'Stripe Payments Built-In',
        description: 'Subscriptions/pay-per-use workflows powered by Stripe.',
        emoji: '💸',
        href: DocsUrl,
        size: 'small',
    },
    {
        name: 'Analytics Dashboard',
        description: 'Track filings, documents, reminders and deadlines in real-time.',
        emoji: '📊',
        href: DocsUrl,
        size: 'small',
    },
];
export const testimonials = [
    {
        name: 'Da Boi',
        role: 'Wasp Mascot',
        avatarSrc: daBoiAvatar,
        socialUrl: 'https://twitter.com/wasplang',
        quote: "I don't even know how to code. I'm just a plushie.",
    },
    {
        name: 'Mr. Foobar',
        role: 'Founder @ Cool Startup',
        avatarSrc: daBoiAvatar,
        socialUrl: '',
        quote: 'This product makes me cooler than I already am.',
    },
    {
        name: 'Jamie',
        role: 'Happy Customer',
        avatarSrc: daBoiAvatar,
        socialUrl: '#',
        quote: 'My cats love it!',
    },
];
export const faqs = [
    {
        id: 1,
        question: 'Who can use TechnoFlare?',
        answer: 'Small businesses and auditors/CA in India seeking digital compliance. Multi-role support.',
        href: '#',
    },
    {
        id: 2,
        question: 'What compliance types are supported?',
        answer: 'GST, TDS, and ITR supported out of the box. Extendable for more.',
        href: '#',
    },
    {
        id: 3,
        question: 'How does TechnoFlare handle reminders?',
        answer: 'You get email/SMS dashboard alerts 7 days & 1 day before deadlines.',
        href: '#',
    },
    {
        id: 4,
        question: 'Is my data secure?',
        answer: 'Industry standard encryption, role-based access, S3 storage.',
        href: '#',
    },
];
export const footerNavigation = {
    app: [
        { name: 'Documentation', href: DocsUrl },
        { name: 'Blog', href: BlogUrl },
    ],
    company: [
        { name: 'About', href: 'https://wasp.sh' },
        { name: 'Privacy', href: '#' },
        { name: 'Terms of Service', href: '#' },
    ],
};
export const examples = [
    {
        name: 'Example #1',
        description: 'Describe your example here.',
        imageSrc: kivo,
        href: '#',
    },
    {
        name: 'Example #2',
        description: 'Describe your example here.',
        imageSrc: messync,
        href: '#',
    },
    {
        name: 'Example #3',
        description: 'Describe your example here.',
        imageSrc: microinfluencerClub,
        href: '#',
    },
    {
        name: 'Example #4',
        description: 'Describe your example here.',
        imageSrc: promptpanda,
        href: '#',
    },
    {
        name: 'Example #5',
        description: 'Describe your example here.',
        imageSrc: reviewradar,
        href: '#',
    },
    {
        name: 'Example #6',
        description: 'Describe your example here.',
        imageSrc: scribeist,
        href: '#',
    },
    {
        name: 'Example #7',
        description: 'Describe your example here.',
        imageSrc: searchcraft,
        href: '#',
    },
];
//# sourceMappingURL=contentSections.js.map