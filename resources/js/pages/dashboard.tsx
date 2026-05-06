import { Head, Link } from '@inertiajs/react';
import { ArrowRight, BarChart3, QrCode, ScanLine, Warehouse } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { dashboard } from '@/routes';
import spareparts from '@/routes/spareparts';
import { cn } from '@/lib/utils';

const metrics = [
    {
        title: 'Spareparts',
        value: 'Master data',
        description: 'Kelola material number, lokasi bin, dan status stok dari satu tempat.',
        icon: Warehouse,
    },
    {
        title: 'Scanner',
        value: 'Mobile ready',
        description: 'Akses scan QR cepat untuk alur input stok yang lebih ringkas.',
        icon: ScanLine,
    },
    {
        title: 'Reports',
        value: 'Audit friendly',
        description: 'Laporan dibuat rapi untuk kebutuhan kontrol dan review internal.',
        icon: QrCode,
    },
];

const quickLinks = [
    {
        title: 'Open spareparts',
        href: spareparts.index(),
        icon: Warehouse,
    },
    {
        title: 'View reports',
        href: '/reports',
        icon: BarChart3,
    },
];

export default function Dashboard() {
    return (
        <>
            <Head title="Dashboard" />
            <div className="space-y-6">
                <Card className="overflow-hidden border-border/60 bg-card/80 shadow-none">
                    <CardHeader className="space-y-4 border-b border-border/60 pb-6">
                        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                            <div className="space-y-2">
                                <CardDescription className="text-xs font-medium uppercase tracking-[0.2em]">
                                    Valeo WMS
                                </CardDescription>
                                <CardTitle className="text-3xl font-semibold tracking-tight md:text-4xl">
                                    Dashboard operasional yang ringkas dan jelas.
                                </CardTitle>
                                <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
                                    Fokus utama ada pada akses cepat ke spareparts, pemindaian QR,
                                    dan laporan. Tampilan sengaja dibuat tenang supaya data lebih
                                    mudah dibaca.
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {quickLinks.map((link) => (
                                    <Button key={link.title} asChild variant="outline">
                                        <Link href={link.href} className="gap-2">
                                            <link.icon className="size-4" />
                                            {link.title}
                                        </Link>
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="grid gap-4 p-6 md:grid-cols-3">
                        {metrics.map((metric) => (
                            <div
                                key={metric.title}
                                className={cn(
                                    'rounded-xl border border-border/60 bg-background/70 p-5',
                                    'shadow-none transition-colors hover:border-primary/20',
                                )}
                            >
                                <metric.icon className="mb-4 size-5 text-primary" />
                                <p className="text-sm font-medium text-muted-foreground">
                                    {metric.title}
                                </p>
                                <p className="mt-1 text-xl font-semibold tracking-tight">
                                    {metric.value}
                                </p>
                                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                                    {metric.description}
                                </p>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <div className="grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
                    <Card className="border-border/60 bg-card/80 shadow-none">
                        <CardHeader>
                            <CardTitle className="text-base">Next actions</CardTitle>
                            <CardDescription>
                                Jalur kerja berikutnya dibuat singkat supaya mudah dieksekusi.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {[
                                'Buka spareparts untuk cek data master dan layout list.',
                                'Lanjutkan ke create, show, dan edit setelah theme stabil.',
                                'Pastikan warna, radius, dan spacing tetap konsisten di semua page.',
                            ].map((item) => (
                                <div
                                    key={item}
                                    className="flex items-start gap-3 rounded-lg border border-border/60 bg-background/70 p-4"
                                >
                                    <span className="mt-1 size-2 rounded-full bg-primary" />
                                    <p className="text-sm leading-6 text-muted-foreground">
                                        {item}
                                    </p>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    <Card className="border-border/60 bg-card/80 shadow-none">
                        <CardHeader>
                            <CardTitle className="text-base">System snapshot</CardTitle>
                            <CardDescription>
                                Tampilan yang sedang kamu bangun mengarah ke UI yang tenang,
                                formal, dan mudah dipelajari.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {[
                                'Emerald sebagai primary color',
                                'Font sans yang lebih formal dan modern',
                                'Komponen lebih lembut, tanpa banyak ornamen',
                            ].map((item) => (
                                <div
                                    key={item}
                                    className="flex items-center justify-between rounded-lg border border-border/60 px-4 py-3"
                                >
                                    <span className="text-sm text-foreground">{item}</span>
                                    <ArrowRight className="size-4 text-muted-foreground" />
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
