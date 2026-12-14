import { Head, router, usePage } from '@inertiajs/react';
import { formatDistanceToNow } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import { CheckCircle2, ClipboardList, Clock, PackageCheck, XCircle } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface MrItem {
    id: number;
    sparepart_id: number;
    material_number: string;
    part_name: string;
    actual_stock: number;
    unit: string;
    qty_requested: number;
    qty_approved: number | null;
    unit_price: number;
    subtotal: number;
}

interface MaterialRequestRow {
    id: number;
    request_code: string;
    source_type: 'PREVENTIVE_MAINTENANCE' | 'DOWNTIME_REPAIR';
    status: 'PENDING_GUDANG' | 'FULFILLED' | 'REJECTED';
    line_name: string;
    machine_name: string;
    requester_name: string;
    approver_name: string | null;
    notes: string | null;
    rejection_note: string | null;
    total_cost: number;
    created_at: string | null;
    approved_at: string | null;
    items: MrItem[];
}

interface Props {
    materialRequests: MaterialRequestRow[];
    stats: {
        pending: number;
        pending_pm: number;
        pending_downtime: number;
        fulfilled_today: number;
    };
    filters: {
        source: string;
        status: string;
    };
}

export default function MaterialRequestsIndex({ materialRequests, stats, filters }: Props) {
    const { auth } = usePage().props;
    const isAdmin = auth.user?.role === 'admin';

    const [rejectTarget, setRejectTarget] = useState<MaterialRequestRow | null>(null);
    const [rejectionNote, setRejectionNote] = useState('');
    const [processingId, setProcessingId] = useState<number | null>(null);

    const applyFilter = (nextSource: string, nextStatus: string) => {
        router.get(
            '/material-requests',
            {
                source: nextSource !== 'ALL' ? nextSource : undefined,
                status: nextStatus !== 'ALL' ? nextStatus : undefined,
            },
            { preserveState: true, replace: true },
        );
    };

    const handleApprove = (mr: MaterialRequestRow) => {
        if (!window.confirm(`Setujui & keluarkan stok untuk ${mr.request_code}?`)) return;
        setProcessingId(mr.id);
        router.post(
            `/material-requests/${mr.id}/approve`,
            {},
            {
                preserveScroll: true,
                onFinish: () => setProcessingId(null),
            },
        );
    };

    const handleRejectSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!rejectTarget || rejectionNote.trim().length < 3) return;
        setProcessingId(rejectTarget.id);
        router.post(
            `/material-requests/${rejectTarget.id}/reject`,
            { rejection_note: rejectionNote.trim() },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setRejectTarget(null);
                    setRejectionNote('');
                },
                onFinish: () => setProcessingId(null),
            },
        );
    };

    return (
        <>
            <Head title="Material Request Queue" />

            <div className="space-y-6 p-4 md:p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
                            <ClipboardList className="size-6 text-primary" />
                            Material Request Queue (2 Sumber)
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Setujui permintaan part dari Preventive Maintenance maupun Downtime Repair — stok berkurang &amp; biaya maintenance tersinkron otomatis.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Select value={filters.source} onValueChange={(v) => applyFilter(v, filters.status)}>
                            <SelectTrigger className="w-48">
                                <SelectValue placeholder="Filter Sumber" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="ALL">Semua Sumber</SelectItem>
                                <SelectItem value="DOWNTIME_REPAIR">Downtime Repair</SelectItem>
                                <SelectItem value="PREVENTIVE_MAINTENANCE">Preventive Maintenance</SelectItem>
                            </SelectContent>
                        </Select>

                        <Select value={filters.status} onValueChange={(v) => applyFilter(filters.source, v)}>
                            <SelectTrigger className="w-44">
                                <SelectValue placeholder="Filter Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="ALL">Semua Status</SelectItem>
                                <SelectItem value="PENDING_GUDANG">Pending Gudang</SelectItem>
                                <SelectItem value="FULFILLED">Fulfilled</SelectItem>
                                <SelectItem value="REJECTED">Rejected</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription className="flex items-center justify-between">
                                <span>Total Pending</span>
                                <Clock className="size-4 text-amber-600" />
                            </CardDescription>
                            <CardTitle className="text-3xl text-amber-600">{stats.pending}</CardTitle>
                        </CardHeader>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>Pending — Downtime Repair</CardDescription>
                            <CardTitle className="text-3xl text-orange-600">{stats.pending_downtime}</CardTitle>
                        </CardHeader>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription>Pending — Preventive Maintenance</CardDescription>
                            <CardTitle className="text-3xl text-blue-600">{stats.pending_pm}</CardTitle>
                        </CardHeader>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2">
                            <CardDescription className="flex items-center justify-between">
                                <span>Fulfilled Hari Ini</span>
                                <PackageCheck className="size-4 text-emerald-600" />
                            </CardDescription>
                            <CardTitle className="text-3xl text-emerald-600">{stats.fulfilled_today}</CardTitle>
                        </CardHeader>
                    </Card>
                </div>

                <div className="space-y-4">
                    {materialRequests.map((mr) => {
                        const isDowntime = mr.source_type === 'DOWNTIME_REPAIR';
                        const hasInsufficientStock = mr.items.some((item) => item.qty_requested > item.actual_stock);

                        return (
                            <Card key={mr.id} className={mr.status === 'PENDING_GUDANG' ? 'border-l-4 border-l-amber-500' : ''}>
                                <CardHeader className="pb-3">
                                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                                        <div className="space-y-1">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className="font-mono text-base font-bold">{mr.request_code}</span>
                                                <Badge
                                                    className={
                                                        isDowntime
                                                            ? 'bg-orange-100 text-orange-800 hover:bg-orange-100'
                                                            : 'bg-blue-100 text-blue-800 hover:bg-blue-100'
                                                    }
                                                >
                                                    {isDowntime ? 'DOWNTIME REPAIR' : 'PREVENTIVE MAINTENANCE'}
                                                </Badge>
                                                <Badge
                                                    variant="outline"
                                                    className={
                                                        mr.status === 'FULFILLED'
                                                            ? 'border-emerald-300 text-emerald-700'
                                                            : mr.status === 'REJECTED'
                                                              ? 'border-red-300 text-red-700'
                                                              : 'border-amber-300 text-amber-700'
                                                    }
                                                >
                                                    {mr.status}
                                                </Badge>
                                            </div>
                                            <div className="text-sm font-medium">
                                                {mr.machine_name} <span className="text-muted-foreground">• {mr.line_name}</span>
                                            </div>
                                            <div className="text-xs text-muted-foreground">
                                                Pemohon: <span className="font-medium text-foreground">{mr.requester_name}</span> •{' '}
                                                {mr.created_at && formatDistanceToNow(new Date(mr.created_at), { addSuffix: true, locale: idLocale })}
                                            </div>
                                        </div>

                                        <div className="text-right">
                                            <div className="text-xs text-muted-foreground">Estimasi / Total Biaya</div>
                                            <div className="text-lg font-bold">Rp {mr.total_cost.toLocaleString('id-ID')}</div>
                                        </div>
                                    </div>
                                </CardHeader>

                                <CardContent className="space-y-3">
                                    {mr.notes && <p className="text-sm text-muted-foreground">{mr.notes}</p>}

                                    <div className="overflow-x-auto rounded border">
                                        <table className="w-full text-left text-sm">
                                            <thead className="bg-muted/50 text-xs uppercase text-muted-foreground">
                                                <tr>
                                                    <th className="px-3 py-2">Material No</th>
                                                    <th className="px-3 py-2">Part Name</th>
                                                    <th className="px-3 py-2 text-right">Diminta</th>
                                                    <th className="px-3 py-2 text-right">Stok WMS</th>
                                                    <th className="px-3 py-2 text-right">Subtotal</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y">
                                                {mr.items.map((item) => {
                                                    const short = item.qty_requested > item.actual_stock;
                                                    return (
                                                        <tr key={item.id}>
                                                            <td className="px-3 py-2 font-mono text-xs">{item.material_number}</td>
                                                            <td className="px-3 py-2 font-medium">{item.part_name}</td>
                                                            <td className="px-3 py-2 text-right">
                                                                {item.qty_requested} {item.unit}
                                                            </td>
                                                            <td className={`px-3 py-2 text-right font-medium ${short && mr.status === 'PENDING_GUDANG' ? 'text-red-600' : ''}`}>
                                                                {item.actual_stock} {item.unit}
                                                            </td>
                                                            <td className="px-3 py-2 text-right">Rp {item.subtotal.toLocaleString('id-ID')}</td>
                                                        </tr>
                                                    );
                                                })}
                                            </tbody>
                                        </table>
                                    </div>

                                    {mr.rejection_note && (
                                        <div className="rounded bg-red-50 p-2.5 text-xs text-red-700">
                                            <span className="font-semibold">Alasan Penolakan ({mr.approver_name}):</span> {mr.rejection_note}
                                        </div>
                                    )}

                                    {mr.status === 'PENDING_GUDANG' && isAdmin && (
                                        <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                                            {hasInsufficientStock && (
                                                <span className="mr-auto text-xs font-medium text-red-600">
                                                    Peringatan: Ada item yang stok gudangnya kurang dari permintaan.
                                                </span>
                                            )}
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="gap-1.5 text-red-600 hover:text-red-700"
                                                disabled={processingId === mr.id}
                                                onClick={() => {
                                                    setRejectTarget(mr);
                                                    setRejectionNote('');
                                                }}
                                            >
                                                <XCircle className="size-4" />
                                                Tolak
                                            </Button>
                                            <Button
                                                size="sm"
                                                className="gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700"
                                                disabled={processingId === mr.id || hasInsufficientStock}
                                                onClick={() => handleApprove(mr)}
                                            >
                                                <CheckCircle2 className="size-4" />
                                                Terima &amp; Keluarkan Barang
                                            </Button>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        );
                    })}

                    {materialRequests.length === 0 && (
                        <Card>
                            <CardContent className="py-10 text-center text-sm text-muted-foreground">
                                Belum ada Material Request yang cocok dengan filter.
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>

            <Dialog open={Boolean(rejectTarget)} onOpenChange={(open) => !open && setRejectTarget(null)}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Tolak Material Request — {rejectTarget?.request_code}</DialogTitle>
                        <DialogDescription>Masukkan alasan penolakan agar teknisi mengetahui tindak lanjutnya.</DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleRejectSubmit} className="space-y-4">
                        <div className="space-y-1.5">
                            <Label htmlFor="rejection_note">Alasan Penolakan</Label>
                            <Input
                                id="rejection_note"
                                required
                                value={rejectionNote}
                                onChange={(e) => setRejectionNote(e.target.value)}
                                placeholder="Misal: Stok kosong, sedang menunggu PO..."
                            />
                        </div>
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={() => setRejectTarget(null)}>
                                Batal
                            </Button>
                            <Button type="submit" variant="destructive" disabled={processingId !== null}>
                                Tolak Request
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}

MaterialRequestsIndex.layout = {
    breadcrumbs: [{ title: 'Material Requests', href: '/material-requests' }],
};

