import { Head, Link } from '@inertiajs/react';
import { useEffect, useMemo, useRef } from 'react';
import { useForm } from '@inertiajs/react';
import { usePage } from '@inertiajs/react';
import { Plus, Warehouse } from 'lucide-react';
import Heading from '@/components/heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import spareparts from '@/routes/spareparts';
import type { PaginatedResponse, Sparepart, StockStatus } from '@/types';
// Data now provided directly from controller via Inertia props
import { SparepartsFilters } from '@/components/features/spareparts/spareparts-filters';
import { SparepartsPagination } from '@/components/features/spareparts/spareparts-pagination';
import { SparepartsSummaryCards } from '@/components/features/spareparts/spareparts-summary-cards';
import { SparepartsTable } from '@/components/features/spareparts/spareparts-table';
import { getBinLabel } from '@/components/features/spareparts/spareparts-utils';

type Props = {
    spareparts: PaginatedResponse<Sparepart>;
};

export default function Index({ spareparts: response }: Props) {
    const rows = response.data ?? [];
    // Initialize form state from current URL query or defaults
    const pageSearchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
    const initialSearch = pageSearchParams?.get('search') ?? '';
    const initialStatus = (pageSearchParams?.get('status') as StockStatus) ?? 'ALL';

    const form = useForm<{ search: string; status: StockStatus | 'ALL' }>({
        search: initialSearch,
        status: initialStatus as StockStatus | 'ALL',
    });

    const submitRef = useRef<number | null>(null);

    const lowStockCount = rows.filter((item) => item.status !== 'OK').length;
    const totalActualStock = rows.reduce((sum, item) => sum + item.actual_stock, 0);

    const filteredRows = useMemo(() => {
        const normalizedSearch = (form.data.search ?? '').trim().toLowerCase();

        return rows.filter((item) => {
            const statusMatched = form.data.status === 'ALL' || item.status === form.data.status;

            if (!statusMatched) return false;
            if (!normalizedSearch) return true;

            const searchableContent = [
                item.material_number,
                item.part_name,
                item.specification,
                item.brand?.name ?? '',
                item.category?.name ?? '',
                getBinLabel(item),
            ]
                .join(' ')
                .toLowerCase();

            return searchableContent.includes(normalizedSearch);
        });
    }, [rows, form.data.search, form.data.status]);

    const hasActiveFilter = (form.data.search ?? '').trim().length > 0 || form.data.status !== 'ALL';

    // Debounced submit to backend so pagination + filter come from controller
    useEffect(() => {
        // clear any pending
        if (submitRef.current) {
            window.clearTimeout(submitRef.current);
        }

        submitRef.current = window.setTimeout(() => {
            const query: Record<string, string> = {};
            if ((form.data.search ?? '').trim().length) query.search = (form.data.search ?? '').trim();
            if (form.data.status && form.data.status !== 'ALL') query.status = form.data.status;

            const url = spareparts.index.url({ query });

            form.get(url, { preserveState: true, preserveScroll: true, replace: true });
        }, 350);

        return () => {
            if (submitRef.current) window.clearTimeout(submitRef.current);
        };
    }, [form.data.search, form.data.status]);

    return (
        <>
            <Head title="Spareparts" />

            <div className="space-y-6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div className="space-y-3">
                        <Heading
                            title="Sparepart Master"
                            description="Daftar barang WMS dengan status stok, lokasi bin, dan akses cepat ke detail data."
                        />
                        <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                            <Badge variant="outline" className="rounded-full">
                                {response.total} items
                            </Badge>
                            <Badge variant="outline" className="rounded-full">
                                {lowStockCount} attention items
                            </Badge>
                            <Badge variant="outline" className="rounded-full">
                                {totalActualStock} actual stock
                            </Badge>
                        </div>
                    </div>

                    <Button asChild className="w-full gap-2 lg:w-auto">
                        <Link href={spareparts.create()}>
                            <Plus className="size-4" />
                            Add sparepart
                        </Link>
                    </Button>
                </div>

                <SparepartsSummaryCards
                    total={response.total}
                    lowStockCount={lowStockCount}
                    totalActualStock={totalActualStock}
                />

                <Card className="gap-0 overflow-hidden">
                    <CardHeader className="border-b border-border/60 pb-4">
                        <CardTitle className="flex items-center gap-2 text-base">
                            <Warehouse className="size-4 text-muted-foreground" />
                            Sparepart list
                        </CardTitle>
                        <CardDescription>
                            Klik material number atau tombol detail untuk melihat data lengkap.
                        </CardDescription>
                    </CardHeader>

                    <SparepartsFilters
                        searchValue={form.data.search}
                        statusValue={form.data.status as any}
                        resultCount={filteredRows.length}
                        totalCount={rows.length}
                        hasActiveFilter={hasActiveFilter}
                        onSearchChange={(v) => form.setData('search', v)}
                        onStatusChange={(v) => form.setData('status', v as StockStatus | 'ALL')}
                        onReset={() => {
                            form.setData('search', '');
                            form.setData('status', 'ALL');
                        }}
                    />

                    <CardContent className="p-0">
                        <SparepartsTable rows={filteredRows} />
                    </CardContent>

                    {!hasActiveFilter ? (
                        <SparepartsPagination
                            currentPage={response.current_page}
                            lastPage={response.last_page}
                            from={response.from}
                            to={response.to}
                            total={response.total}
                            prevPageUrl={response.prev_page_url}
                            nextPageUrl={response.next_page_url}
                        />
                    ) : null}
                </Card>
            </div>
        </>
    );
}

Index.layout = {
    breadcrumbs: [
        {
            title: 'Spareparts',
            href: spareparts.index(),
        },
    ],
};
