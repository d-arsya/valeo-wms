import { Head, router } from '@inertiajs/react';
import { Cpu, Plus, Trash2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface BomSparepart {
    id: number;
    material_number: string;
    part_name: string;
    actual_stock: number;
    unit: string;
    status: string;
    qty_typical: number;
    is_critical: boolean;
    notes: string | null;
}

interface MachineBom {
    id: number;
    name: string;
    line_name: string;
    spareparts: BomSparepart[];
}

interface SparepartOption {
    id: number;
    material_number: string;
    part_name: string;
    actual_stock: number;
    unit: string | null;
}

interface Props {
    machines: MachineBom[];
    spareparts: SparepartOption[];
}

export default function BomIndex({ machines, spareparts }: Props) {
    const [selectedMachineId, setSelectedMachineId] = useState<number>(machines[0]?.id ?? 0);
    const [sparepartId, setSparepartId] = useState<string>(spareparts[0] ? String(spareparts[0].id) : '');
    const [qtyTypical, setQtyTypical] = useState<number>(1);
    const [isCritical, setIsCritical] = useState<boolean>(false);
    const [notes, setNotes] = useState<string>('');

    const selectedMachine = machines.find((m) => m.id === selectedMachineId) ?? machines[0];

    const handleAdd = (e: FormEvent) => {
        e.preventDefault();
        if (!selectedMachine || !sparepartId) return;

        router.post(
            `/bom/${selectedMachine.id}/spareparts`,
            {
                sparepart_id: Number(sparepartId),
                qty_typical: qtyTypical,
                is_critical: isCritical,
                notes: notes || null,
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setQtyTypical(1);
                    setIsCritical(false);
                    setNotes('');
                },
            },
        );
    };

    const handleRemove = (machineId: number, spId: number) => {
        if (!window.confirm('Hapus sparepart ini dari BOM mesin?')) return;
        router.delete(`/bom/${machineId}/spareparts/${spId}`, { preserveScroll: true });
    };

    return (
        <>
            <Head title="BOM Sparepart per Mesin" />

            <div className="space-y-6 p-4 md:p-6">
                <div>
                    <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight">
                        <Cpu className="size-6 text-primary" />
                        Bill of Materials (BOM) Sparepart per Mesin
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Daftar part standar tiap mesin sebagai acuan cepat saat teknisi mengajukan Material Request dari PM maupun Downtime Report.
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-12">
                    <Card className="lg:col-span-4">
                        <CardHeader>
                            <CardTitle className="text-base">Pilih Mesin ({machines.length})</CardTitle>
                            <CardDescription>Klik mesin untuk melihat &amp; mengatur daftar BOM-nya.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-1.5">
                            {machines.map((m) => (
                                <button
                                    key={m.id}
                                    type="button"
                                    onClick={() => setSelectedMachineId(m.id)}
                                    className={`flex w-full items-center justify-between rounded-md border px-3 py-2 text-left text-sm transition ${
                                        selectedMachine?.id === m.id ? 'border-primary bg-primary/5 font-semibold' : 'hover:bg-muted/40'
                                    }`}
                                >
                                    <div>
                                        <div>{m.name}</div>
                                        <div className="text-xs font-normal text-muted-foreground">{m.line_name}</div>
                                    </div>
                                    <Badge variant="secondary">{m.spareparts.length} part</Badge>
                                </button>
                            ))}
                        </CardContent>
                    </Card>

                    <Card className="lg:col-span-8">
                        <CardHeader>
                            <CardTitle className="text-base">
                                BOM: {selectedMachine?.name ?? '-'} ({selectedMachine?.line_name ?? '-'})
                            </CardTitle>
                            <CardDescription>Tambahkan sparepart yang rutin dipakai pada mesin ini.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {selectedMachine && (
                                <>
                                    <form onSubmit={handleAdd} className="grid gap-3 rounded-lg border bg-muted/30 p-3 sm:grid-cols-12">
                                        <div className="space-y-1 sm:col-span-5">
                                            <Label className="text-xs">Sparepart</Label>
                                            <Select value={sparepartId} onValueChange={setSparepartId}>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Pilih part" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {spareparts.map((sp) => (
                                                        <SelectItem key={sp.id} value={String(sp.id)}>
                                                            {sp.part_name} ({sp.material_number})
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        <div className="space-y-1 sm:col-span-2">
                                            <Label className="text-xs">Qty Standar</Label>
                                            <Input
                                                type="number"
                                                min={1}
                                                value={qtyTypical}
                                                onChange={(e) => setQtyTypical(Math.max(1, Number(e.target.value)))}
                                            />
                                        </div>

                                        <div className="space-y-1 sm:col-span-3">
                                            <Label className="text-xs">Catatan</Label>
                                            <Input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Opsional" />
                                        </div>

                                        <div className="flex items-end sm:col-span-2">
                                            <Button type="submit" className="w-full gap-1">
                                                <Plus className="size-4" />
                                                Simpan
                                            </Button>
                                        </div>

                                        <label className="flex cursor-pointer items-center gap-2 text-xs sm:col-span-12">
                                            <Checkbox checked={isCritical} onCheckedChange={(v) => setIsCritical(Boolean(v))} />
                                            <span>Tandai sebagai Critical Sparepart (wajib stok selalu aman)</span>
                                        </label>
                                    </form>

                                    <div className="overflow-x-auto rounded-md border">
                                        <table className="w-full text-left text-sm">
                                            <thead className="bg-muted/50 text-xs uppercase text-muted-foreground">
                                                <tr>
                                                    <th className="px-3 py-2">Part</th>
                                                    <th className="px-3 py-2 text-right">Qty Standar</th>
                                                    <th className="px-3 py-2 text-right">Stok Aktual</th>
                                                    <th className="px-3 py-2">Keterangan</th>
                                                    <th className="px-3 py-2 text-right">Aksi</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y">
                                                {selectedMachine.spareparts.map((sp) => (
                                                    <tr key={sp.id}>
                                                        <td className="px-3 py-2">
                                                            <div className="flex items-center gap-2 font-medium">
                                                                <span>{sp.part_name}</span>
                                                                {sp.is_critical && (
                                                                    <Badge variant="destructive" className="text-[10px]">
                                                                        CRITICAL
                                                                    </Badge>
                                                                )}
                                                            </div>
                                                            <div className="font-mono text-xs text-muted-foreground">{sp.material_number}</div>
                                                        </td>
                                                        <td className="px-3 py-2 text-right">
                                                            {sp.qty_typical} {sp.unit}
                                                        </td>
                                                        <td className="px-3 py-2 text-right">
                                                            <Badge variant={sp.status === 'NG' ? 'destructive' : 'outline'}>
                                                                {sp.actual_stock} {sp.unit}
                                                            </Badge>
                                                        </td>
                                                        <td className="px-3 py-2 text-xs text-muted-foreground">{sp.notes || '-'}</td>
                                                        <td className="px-3 py-2 text-right">
                                                            <Button
                                                                size="icon"
                                                                variant="ghost"
                                                                className="text-destructive"
                                                                onClick={() => handleRemove(selectedMachine.id, sp.id)}
                                                            >
                                                                <Trash2 className="size-4" />
                                                            </Button>
                                                        </td>
                                                    </tr>
                                                ))}
                                                {selectedMachine.spareparts.length === 0 && (
                                                    <tr>
                                                        <td colSpan={5} className="px-3 py-6 text-center text-muted-foreground">
                                                            Belum ada sparepart di BOM mesin ini.
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

BomIndex.layout = {
    breadcrumbs: [{ title: 'BOM Mesin', href: '/bom' }],
};

