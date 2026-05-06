import { ListFilter, Search, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import type { StockStatus } from '@/types';

type StatusFilter = StockStatus | 'ALL';

type Props = {
    searchValue: string;
    statusValue: StatusFilter;
    resultCount: number;
    totalCount: number;
    hasActiveFilter: boolean;
    onSearchChange: (value: string) => void;
    onStatusChange: (value: StatusFilter) => void;
    onReset: () => void;
};

export function SparepartsFilters({
    searchValue,
    statusValue,
    resultCount,
    totalCount,
    hasActiveFilter,
    onSearchChange,
    onStatusChange,
    onReset,
}: Props) {
    return (
        <div className="space-y-4 border-b border-border/60 px-6 py-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-2 text-sm font-medium">
                    <ListFilter className="size-4 text-muted-foreground" />
                    Filter spareparts
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline" className="rounded-full">
                        {resultCount} of {totalCount} shown
                    </Badge>
                    {hasActiveFilter ? (
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="h-8"
                            onClick={onReset}
                        >
                            <X className="size-4" />
                            Reset
                        </Button>
                    ) : null}
                </div>
            </div>

            <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_220px]">
                <div className="relative">
                    <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        type="search"
                        value={searchValue}
                        onChange={(event) => onSearchChange(event.target.value)}
                        placeholder="Cari material, part, brand, category, atau lokasi..."
                        className="pl-9"
                        aria-label="Search spareparts"
                    />
                </div>

                <Select
                    value={statusValue}
                    onValueChange={(value) => onStatusChange(value as StatusFilter)}
                >
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Filter status" />
                    </SelectTrigger>
                    <SelectContent align="end">
                        <SelectItem value="ALL">Semua status</SelectItem>
                        <SelectItem value="OK">✅ OK</SelectItem>
                        <SelectItem value="ATTENTION">😮 ATTENTION</SelectItem>
                        <SelectItem value="NG">😡 NG</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>
    );
}
