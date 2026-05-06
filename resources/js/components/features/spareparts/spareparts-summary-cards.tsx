import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

type Props = {
    total: number;
    lowStockCount: number;
    totalActualStock: number;
};

export function SparepartsSummaryCards({
    total,
    lowStockCount,
    totalActualStock,
}: Props) {
    const stats = [
        {
            title: 'Material coverage',
            value: `${total} spareparts`,
            description: 'Master data yang bisa dipakai untuk barcode dan scan bin.',
        },
        {
            title: 'At risk',
            value: `${lowStockCount} item`,
            description: 'Item dengan status ATTENTION atau NG.',
        },
        {
            title: 'Total actual stock',
            value: totalActualStock.toString(),
            description: 'Jumlah stok aktual pada data yang ditampilkan.',
        },
    ];

    return (
        <div className="grid gap-4 md:grid-cols-3">
            {stats.map((stat) => (
                <Card key={stat.title} className="gap-0 border-border/60 bg-card/80 shadow-none">
                    <CardHeader className="space-y-2 pb-3">
                        <CardDescription className="text-xs font-medium uppercase tracking-[0.2em]">
                            {stat.title}
                        </CardDescription>
                        <CardTitle className="text-2xl tracking-tight">
                            {stat.value}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm leading-6 text-muted-foreground">
                            {stat.description}
                        </p>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
