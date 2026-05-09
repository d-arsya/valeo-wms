<?php

namespace App\Http\Controllers;

use App\Models\Sparepart;
use BaconQrCode\Renderer\Image\SvgImageBackEnd;
use BaconQrCode\Renderer\ImageRenderer;
use BaconQrCode\Renderer\RendererStyle\RendererStyle;
use BaconQrCode\Writer;
use Inertia\Inertia;

use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class QrCodeController extends Controller
{
    /**
     * Display the printable label.
     */
    public function show(Sparepart $sparepart)
    {
        $renderer = new ImageRenderer(
            new RendererStyle(200),
            new SvgImageBackEnd()
        );
        $writer = new Writer($renderer);
        
        $qrCodeSvg = $writer->writeString($this->getQrContent($sparepart));

        return Inertia::render('labels/Show', [
            'sparepart' => $sparepart->load(['brand', 'category', 'bin.rack']),
            'qrCodeSvg' => $qrCodeSvg,
        ]);
    }

    /**
     * Generate and save the QR code file.
     */
    public function generate(Sparepart $sparepart)
    {
        $renderer = new ImageRenderer(
            new RendererStyle(400),
            new SvgImageBackEnd()
        );
        $writer = new Writer($renderer);
        
        $qrCodeContent = $writer->writeString($this->getQrContent($sparepart));
        
        $fileName = 'qr-' . $sparepart->material_number . '-' . Str::random(5) . '.svg';
        $filePath = 'qrcodes/' . $fileName;
        
        // Save to public storage
        Storage::disk('public')->put($filePath, $qrCodeContent);
        
        // Delete old QR if exists
        if ($sparepart->qr_code_path) {
            Storage::disk('public')->delete($sparepart->qr_code_path);
        }
        
        // Update database
        $sparepart->update([
            'qr_code_path' => $filePath
        ]);

        return back()->with('success', 'QR Code berhasil di-generate!');
    }

    /**
     * Get the content string for the QR code (AC-2 requirement).
     */
    private function getQrContent(Sparepart $sparepart): string
    {
        $sparepart->load(['brand', 'bin.rack']);
        
        $location = $sparepart->bin && $sparepart->bin->rack 
            ? "{$sparepart->bin->rack->code}-{$sparepart->bin->code}"
            : "Unknown";

        return implode("\n", [
            "Material #: " . $sparepart->material_number,
            "Location: " . $location,
            "Brand: " . ($sparepart->brand->name ?? '-'),
            "Spec: " . ($sparepart->specification ?? '-')
        ]);
    }
}
