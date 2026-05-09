import { Filter, Search, FileText, Calendar as CalendarIcon, ChevronDown, ChevronUp } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { id } from 'date-fns/locale';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';

interface ReportFiltersProps {
    data: {
        from: string;
        to: string;
        type: string;
        search: string;
        control_id: string;
    };
    setData: (key: string, value: any) => void;
    onApply: () => void;
    onReset: () => void;
    hasFilters: boolean;
    processing: boolean;
}

export function ReportFilters({ data, setData, onApply, onReset, hasFilters, processing }: ReportFiltersProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    // Calculate active filters count
    const activeFiltersCount = [
        data.from,
        data.to,
        data.type !== 'all' ? data.type : null,
        data.search,
        data.control_id
    ].filter(Boolean).length;

    return (
        <div className="lg:col-span-1 space-y-3">
            {/* Mobile Toggle Button */}
            <Button 
                variant={isExpanded ? "secondary" : "outline"}
                onClick={() => setIsExpanded(!isExpanded)}
                className={cn(
                    "w-full md:hidden flex items-center justify-between h-10 px-4 rounded-xl border-dashed transition-all",
                    hasFilters && !isExpanded && "border-primary bg-primary/5 text-primary"
                )}
            >
                <div className="flex items-center gap-2">
                    <Filter className={cn("h-4 w-4", hasFilters && "text-primary")} />
                    <span className="font-bold text-sm">
                        {isExpanded ? 'Sembunyikan Filter' : 'Tampilkan Filter'}
                    </span>
                    {activeFiltersCount > 0 && (
                        <Badge className="ml-1 h-5 w-5 p-0 flex items-center justify-center rounded-full">
                            {activeFiltersCount}
                        </Badge>
                    )}
                </div>
                {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>

            <Card className={cn(
                "border-none shadow-xl bg-card/80 backdrop-blur-md overflow-hidden transition-all duration-300",
                !isExpanded && "hidden md:block"
            )}>
                <CardHeader className="pb-4 hidden md:block border-b border-border/40 mb-4 bg-muted/20">
                    <CardTitle className="text-lg flex items-center gap-2 font-bold">
                        <Filter className="h-4 w-4 text-primary" />
                        Filter Laporan
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-4 md:p-6">
                    <form 
                        onSubmit={(e) => { e.preventDefault(); onApply(); }}
                        className="space-y-4"
                    >
                        {/* Date Group */}
                        <div className="space-y-3">
                            <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
                                <div className="space-y-1.5">
                                    <Label className="text-[10px] font-bold uppercase text-muted-foreground">From</Label>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant="outline"
                                                className={cn(
                                                    "w-full justify-start text-left font-normal rounded-lg h-10 border-border/60 text-xs",
                                                    !data.from && "text-muted-foreground"
                                                )}
                                            >
                                                <CalendarIcon className="mr-1.5 h-3.5 w-3.5 text-primary shrink-0" />
                                                <span className="truncate">{data.from ? format(parseISO(data.from), "dd/MM/yy") : "Start"}</span>
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0 rounded-xl overflow-hidden shadow-2xl border-none" align="start">
                                            <Calendar
                                                mode="single"
                                                locale={id}
                                                captionLayout="dropdown-buttons"
                                                fromYear={2020}
                                                toYear={new Date().getFullYear() + 2}
                                                selected={data.from ? parseISO(data.from) : undefined}
                                                onSelect={(date) => {
                                                    const formattedDate = date ? format(date, 'yyyy-MM-dd') : '';
                                                    setData('from', formattedDate);
                                                    if (data.to && date && parseISO(data.to) < date) {
                                                        setData('to', '');
                                                    }
                                                }}
                                                initialFocus
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-[10px] font-bold uppercase text-muted-foreground">To</Label>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant="outline"
                                                disabled={!data.from}
                                                className={cn(
                                                    "w-full justify-start text-left font-normal rounded-lg h-10 border-border/60 text-xs",
                                                    !data.to && "text-muted-foreground"
                                                )}
                                            >
                                                <CalendarIcon className="mr-1.5 h-3.5 w-3.5 text-primary shrink-0" />
                                                <span className="truncate">{data.to ? format(parseISO(data.to), "dd/MM/yy") : "End"}</span>
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0 rounded-xl overflow-hidden shadow-2xl border-none" align="start">
                                            <Calendar
                                                mode="single"
                                                locale={id}
                                                captionLayout="dropdown-buttons"
                                                fromYear={data.from ? parseISO(data.from).getFullYear() : 2020}
                                                toYear={new Date().getFullYear() + 2}
                                                selected={data.to ? parseISO(data.to) : undefined}
                                                onSelect={(date) => setData('to', date ? format(date, 'yyyy-MM-dd') : '')}
                                                disabled={(date) => data.from ? date < parseISO(data.from) : false}
                                                initialFocus
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </div>
                            </div>
                        </div>

                        <Separator className="bg-border/40" />

                        {/* Search Group */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                            <div className="space-y-1.5">
                                <Label className="text-[10px] font-bold uppercase text-muted-foreground">Transaction Type</Label>
                                <Select value={data.type} onValueChange={v => setData('type', v)}>
                                    <SelectTrigger className="rounded-lg h-10 border-border/60 text-xs">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Types</SelectItem>
                                        <SelectItem value="IN">Stock IN</SelectItem>
                                        <SelectItem value="OUT">Stock OUT</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            
                            <div className="space-y-1.5">
                                <Label className="text-[10px] font-bold uppercase text-muted-foreground">Control ID</Label>
                                <div className="relative">
                                    <FileText className="absolute left-3 top-3 h-3.5 w-3.5 text-muted-foreground" />
                                    <Input 
                                        placeholder="ID..."
                                        className="pl-9 rounded-lg h-10 border-border/60 text-xs"
                                        value={data.control_id}
                                        onChange={e => setData('control_id', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <Label className="text-[10px] font-bold uppercase text-muted-foreground">Material Number</Label>
                            <div className="relative">
                                <Search className="absolute left-3 top-3 h-3.5 w-3.5 text-muted-foreground" />
                                <Input 
                                    placeholder="Search..."
                                    className="pl-9 rounded-lg h-10 border-border/60 text-xs"
                                    value={data.search}
                                    onChange={e => setData('search', e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="flex gap-2 pt-2">
                            <Button 
                                type="submit"
                                className="flex-1 rounded-lg h-10 font-bold text-xs" 
                                disabled={processing}
                            >
                                Apply
                            </Button>
                            <Button 
                                type="button"
                                variant="outline"
                                onClick={onReset} 
                                className="rounded-lg h-10 px-3 border-border/60 text-xs" 
                                disabled={!hasFilters || processing}
                            >
                                Reset
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
