import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { StockStatusBadge } from '@/components/features/spareparts/stock-status-badge';
import {
    formatCurrency,
    formatDate,
    getBinLabel,
} from '@/components/features/spareparts/spareparts-utils';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import spareparts from '@/routes/spareparts';
import type { Sparepart } from '@/types';

type Props = {
    rows: Sparepart[];
};

export function SparepartsTable({ rows }: Props) {
    if (rows.length === 0) {
        return (
            <div className="flex min-h-64 flex-col items-center justify-center gap-2 px-6 text-center">
                <p className="text-sm font-medium text-foreground">
                    Tidak ada sparepart yang cocok dengan filter saat ini.
                </p>
                <p className="max-w-md text-sm text-muted-foreground">
                    Ubah kata kunci pencarian atau status filter untuk melihat data lain.
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto border-t border-border/60 bg-card/80">
            <table className="min-w-275 w-full border-collapse text-sm">
                <thead className="bg-muted/50 text-left text-muted-foreground">
                    <tr>
                        <th className="px-6 py-4 font-medium tracking-wide">Material</th>
                        <th className="px-6 py-4 font-medium tracking-wide">Part</th>
                        <th className="px-6 py-4 font-medium tracking-wide">Location</th>
                        <th className="px-6 py-4 font-medium tracking-wide">Brand</th>
                        <th className="px-6 py-4 font-medium tracking-wide text-right">Stock</th>
                        <th className="px-6 py-4 font-medium tracking-wide text-right">Safety</th>
                        <th className="px-6 py-4 font-medium tracking-wide">Status</th>
                        <th className="px-6 py-4 font-medium tracking-wide">Last PO</th>
                        <th className="px-6 py-4 font-medium tracking-wide text-right">
                            Actions
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((sparepart, index) => {
                        const isAttention = sparepart.status !== 'OK';

                        return (
                            <tr
                                key={sparepart.id}
                                className={cn(
                                    'border-t border-border/60 transition-colors hover:bg-muted/30',
                                    isAttention && 'bg-amber-500/4',
                                    index % 2 === 0 && 'bg-background',
                                )}
                            >
                                <td className="px-6 py-4 align-top">
                                    <div className="space-y-1">
                                        <Link
                                            href={spareparts.show(sparepart.id)}
                                            className="font-medium text-foreground transition-colors hover:text-primary"
                                        >
                                            {sparepart.material_number}
                                        </Link>
                                        <p className="text-xs leading-5 text-muted-foreground">
                                            Created {formatDate(sparepart.created_at)}
                                        </p>
                                    </div>
                                </td>
                                <td className="px-6 py-4 align-top">
                                    <div className="space-y-1">
                                        <p className="font-medium text-foreground">
                                            {sparepart.part_name}
                                        </p>
                                        <p className="text-xs leading-5 text-muted-foreground">
                                            {sparepart.specification}
                                        </p>
                                    </div>
                                </td>
                                <td className="px-6 py-4 align-top">
                                    <div className="space-y-1">
                                        <p className="font-medium">
                                            {getBinLabel(sparepart)}
                                        </p>
                                        <p className="text-xs leading-5 text-muted-foreground">
                                            {sparepart.bin?.rack?.code ?? '-'} /{' '}
                                            {sparepart.bin?.code ?? '-'}
                                        </p>
                                    </div>
                                </td>
                                <td className="px-6 py-4 align-top">
                                    <div className="space-y-1">
                                        <p className="font-medium">
                                            {sparepart.brand?.name ?? '-'}
                                        </p>
                                        <p className="text-xs leading-5 text-muted-foreground">
                                            {sparepart.category?.name ?? '-'}
                                        </p>
                                    </div>
                                </td>
                                <td className="px-6 py-4 align-top text-right">
                                    <div className="space-y-1">
                                        <p
                                            className={cn(
                                                'font-semibold tabular-nums',
                                                isAttention &&
                                                    'text-amber-600 dark:text-amber-400',
                                            )}
                                        >
                                            {sparepart.actual_stock}
                                        </p>
                                        <p className="text-xs leading-5 text-muted-foreground">
                                            Current actual stock
                                        </p>
                                    </div>
                                </td>
                                <td className="px-6 py-4 align-top text-right">
                                    <div className="space-y-1">
                                        <p className="font-semibold tabular-nums">
                                            {sparepart.safety_stock}
                                        </p>
                                        <p className="text-xs leading-5 text-muted-foreground">
                                            Minimum threshold
                                        </p>
                                    </div>
                                </td>
                                <td className="px-6 py-4 align-top">
                                    <StockStatusBadge status={sparepart.status} />
                                </td>
                                <td className="px-6 py-4 align-top">
                                    <div className="space-y-1">
                                        <p className="font-medium">
                                            {sparepart.last_po_number ?? '-'}
                                        </p>
                                        <p className="text-xs leading-5 text-muted-foreground">
                                            {sparepart.last_supplier ?? '-'}
                                        </p>
                                        <p className="text-xs leading-5 text-muted-foreground">
                                            GR {formatDate(sparepart.last_gr_date)} -{' '}
                                            {formatCurrency(
                                                sparepart.price_per_unit,
                                            )}
                                        </p>
                                    </div>
                                </td>
                                <td className="px-6 py-4 align-top">
                                    <div className="flex justify-end gap-2 whitespace-nowrap">
                                        <Button asChild variant="outline" size="sm">
                                            <Link
                                                href={spareparts.show(sparepart.id)}
                                            >
                                                Detail
                                                <ArrowRight className="size-4" />
                                            </Link>
                                        </Button>
                                        <Button asChild size="sm">
                                            <Link
                                                href={spareparts.edit(sparepart.id)}
                                            >
                                                Edit
                                            </Link>
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
