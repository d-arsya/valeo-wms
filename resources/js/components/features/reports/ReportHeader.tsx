import { FileText, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export function ReportHeader() {
    const handlePlaceholderExport = () => {
        toast.info('Fitur ekspor PDF sedang dalam pengembangan', {
            description: 'Fungsi ini akan segera tersedia di pembaruan berikutnya.',
            duration: 3000,
        });
    };

    return (
        <div className="flex items-center justify-between gap-2 bg-card/50 backdrop-blur-sm border p-3 md:p-6 rounded-xl md:rounded-2xl shadow-sm">
            <div className="flex items-center gap-2 md:gap-3 text-primary">
                <div className="p-1.5 md:p-2 bg-primary/10 rounded-lg shrink-0">
                    <FileText className="h-4 w-4 md:h-6 md:w-6" />
                </div>
                <div className="flex flex-col">
                    <h1 className="text-sm md:text-3xl font-extrabold tracking-tight">Laporan Transaksi</h1>
                    <p className="hidden md:block text-sm text-muted-foreground">
                        Monitor aktivitas Stok Masuk dan Stok Keluar.
                    </p>
                </div>
            </div>

            <Button 
                size="sm"
                onClick={handlePlaceholderExport}
                className="h-8 md:h-12 px-3 md:px-8 text-[10px] md:text-sm font-bold shadow-md shadow-primary/20 rounded-lg md:rounded-xl shrink-0"
            >
                <Download className="mr-1 md:mr-2 h-3 w-3 md:h-5 md:w-5" />
                <span className="hidden sm:inline">Export</span>
                <span className="inline sm:hidden">PDF</span>
            </Button>
        </div>
    );
}
