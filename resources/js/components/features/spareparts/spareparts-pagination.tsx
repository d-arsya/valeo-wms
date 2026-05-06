import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

type Props = {
    currentPage: number;
    lastPage: number;
    from: number | null;
    to: number | null;
    total: number;
    prevPageUrl: string | null;
    nextPageUrl: string | null;
};

export function SparepartsPagination({
    currentPage,
    lastPage,
    from,
    to,
    total,
    prevPageUrl,
    nextPageUrl,
}: Props) {
    if (lastPage <= 1) {
        return null;
    }

    return (
        <div className="flex flex-col gap-3 border-t border-border/60 px-6 py-4 text-sm lg:flex-row lg:items-center lg:justify-between">
            <p className="text-muted-foreground">
                Menampilkan {from ?? 0}-{to ?? 0} dari {total} sparepart
            </p>

            <div className="flex items-center gap-2">
                <Button
                    asChild={Boolean(prevPageUrl)}
                    variant="outline"
                    size="sm"
                    disabled={!prevPageUrl}
                >
                    {prevPageUrl ? (
                        <Link href={prevPageUrl} preserveScroll>
                            <ChevronLeft className="size-4" />
                            Prev
                        </Link>
                    ) : (
                        <span className="inline-flex items-center gap-2">
                            <ChevronLeft className="size-4" />
                            Prev
                        </span>
                    )}
                </Button>

                <span className="px-2 text-muted-foreground">
                    Page {currentPage} / {lastPage}
                </span>

                <Button
                    asChild={Boolean(nextPageUrl)}
                    variant="outline"
                    size="sm"
                    disabled={!nextPageUrl}
                >
                    {nextPageUrl ? (
                        <Link href={nextPageUrl} preserveScroll>
                            Next
                            <ChevronRight className="size-4" />
                        </Link>
                    ) : (
                        <span className="inline-flex items-center gap-2">
                            Next
                            <ChevronRight className="size-4" />
                        </span>
                    )}
                </Button>
            </div>
        </div>
    );
}
