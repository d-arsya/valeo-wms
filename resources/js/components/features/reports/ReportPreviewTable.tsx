import { Search, ChevronUp, ChevronDown } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { id } from 'date-fns/locale';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { ActivityLog, PaginatedResponse } from '@/types';

interface ReportPreviewTableProps {
    logs: PaginatedResponse<ActivityLog>;
    onReset: () => void;
}

export function ReportPreviewTable({ logs, onReset }: ReportPreviewTableProps) {
    return (
        <Card className="lg:col-span-3 border-none shadow-xl bg-card/80 backdrop-blur-md overflow-hidden">
            <CardHeader className="pb-0 bg-muted/20 border-b border-border/40">
                <div className="flex items-center justify-between py-2">
                    <div>
                        <CardTitle className="text-xl font-bold">Preview Aktivitas</CardTitle>
                        <CardDescription>
                            Menampilkan total {logs.total} data transaksi.
                        </CardDescription>
                    </div>
                    <Badge variant="outline" className="bg-background/50 font-mono text-[10px] px-3 py-1 text-primary border-primary/20">
                        PRATINJAU LANGSUNG
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="p-0">
                {/* Desktop View Table */}
                <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-sm text-left border-collapse">
                        <thead>
                            <tr className="bg-muted/30 border-b border-border/40">
                                <th className="px-6 py-4 font-bold text-muted-foreground uppercase tracking-tighter text-[11px]">Performed At</th>
                                <th className="px-6 py-4 font-bold text-muted-foreground uppercase tracking-tighter text-[11px]">Control ID</th>
                                <th className="px-6 py-4 font-bold text-muted-foreground uppercase tracking-tighter text-[11px]">Material Number</th>
                                <th className="px-6 py-4 font-bold text-muted-foreground uppercase tracking-tighter text-[11px] text-center">Type</th>
                                <th className="px-6 py-4 font-bold text-muted-foreground uppercase tracking-tighter text-[11px] text-right">Quantity</th>
                                <th className="px-6 py-4 font-bold text-muted-foreground uppercase tracking-tighter text-[11px]">Operator</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.data.map((log) => (
                                <tr key={log.id} className="border-b border-border/40 hover:bg-muted/30 transition-colors group">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex flex-col">
                                            <span className="font-semibold text-foreground">{format(parseISO(log.performed_at), 'dd MMM yyyy', { locale: id })}</span>
                                            <span className="text-[10px] text-muted-foreground tabular-nums">{format(parseISO(log.performed_at), 'HH:mm:ss')}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="font-mono text-xs bg-muted px-2 py-1 rounded-md text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                            {log.control_id}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-foreground">{log.sparepart?.material_number || '-'}</span>
                                            <span className="text-[10px] text-muted-foreground line-clamp-1">{log.sparepart?.part_name || '-'}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <Badge 
                                            className={cn(
                                                "px-3 py-1 font-extrabold text-[10px] rounded-full border-none shadow-sm",
                                                log.type === 'IN' 
                                                    ? "bg-emerald-500/10 text-emerald-600 shadow-emerald-500/10" 
                                                    : "bg-rose-500/10 text-rose-600 shadow-rose-500/10"
                                            )}
                                        >
                                            {log.type === 'IN' ? 'STOCK IN' : 'STOCK OUT'}
                                        </Badge>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <span className={cn(
                                            "font-black text-base tabular-nums",
                                            log.type === 'IN' ? "text-emerald-600" : "text-rose-600"
                                        )}>
                                            {log.type === 'IN' ? '+' : '-'}{log.quantity}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary">
                                                {log.user?.name?.charAt(0) || 'U'}
                                            </div>
                                            <span className="text-xs font-medium text-muted-foreground truncate max-w-[100px]">
                                                {log.user?.name || 'Unknown'}
                                            </span>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {/* Mobile View - Premium List Style */}
                <div className="md:hidden">
                    {Object.entries(
                        logs.data.reduce((acc, log) => {
                            const date = format(parseISO(log.performed_at), 'eeee, dd MMM yyyy', { locale: id });
                            if (!acc[date]) acc[date] = [];
                            acc[date].push(log);
                            return acc;
                        }, {} as Record<string, ActivityLog[]>)
                    ).map(([date, items]) => (
                        <div key={date} className="relative">
                            {/* Date Header */}
                            <div className="sticky top-0 z-10 bg-muted/90 backdrop-blur-sm px-4 py-1.5 border-y border-border/40">
                                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80">
                                    {date}
                                </span>
                            </div>

                            <div className="divide-y divide-border/20">
                                {items.map((log) => (
                                    <div key={log.id} className="p-4 flex items-center justify-between gap-4 active:bg-muted/50 transition-colors">
                                        <div className="flex items-center gap-3 min-w-0">
                                            {/* Status Icon */}
                                            <div className={cn(
                                                "h-10 w-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm",
                                                log.type === 'IN' 
                                                    ? "bg-emerald-500/10 text-emerald-600 border border-emerald-500/20" 
                                                    : "bg-rose-500/10 text-rose-600 border border-rose-500/20"
                                            )}>
                                                {log.type === 'IN' ? <ChevronUp className="h-6 w-6" /> : <ChevronDown className="h-6 w-6" />}
                                            </div>

                                            <div className="flex flex-col min-w-0">
                                                <span className="text-sm font-black text-foreground truncate uppercase font-mono">
                                                    {log.sparepart?.material_number || '-'}
                                                </span>
                                                <div className="flex items-center gap-1.5">
                                                    <span className="text-[10px] font-medium text-muted-foreground truncate">
                                                        {log.user?.name?.split(' ')[0] || 'Unknown'}
                                                    </span>
                                                    <span className="text-[10px] text-muted-foreground/40">•</span>
                                                    <span className="text-[10px] font-mono text-muted-foreground/60">
                                                        {format(parseISO(log.performed_at), 'HH:mm')}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="text-right shrink-0">
                                            <span className={cn(
                                                "text-lg font-black tabular-nums tracking-tighter",
                                                log.type === 'IN' ? "text-emerald-600" : "text-rose-600"
                                            )}>
                                                {log.type === 'IN' ? '+' : '-'}{log.quantity}
                                            </span>
                                            <p className="text-[9px] font-mono text-muted-foreground/50 leading-none">
                                                {log.control_id}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {logs.data.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
                        <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center mb-4">
                            <Search className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <h3 className="text-lg font-bold text-foreground">Tidak ada data ditemukan</h3>
                        <p className="text-sm text-muted-foreground max-w-xs mt-1">
                            Coba ubah filter atau kriteria pencarian Anda.
                        </p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
