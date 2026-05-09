<?php
namespace App\Http\Controllers;

use App\Http\Requests\ReportFilterRequest;
use App\Models\ActivityLog;
use Inertia\Inertia;

class ReportController extends Controller
{
    /**
     * Display the reports index page.
     */
    public function index(ReportFilterRequest $request)
    {
        $filters = $request->validated();
        
        $logs = ActivityLog::with(['sparepart', 'user'])
            ->filter($filters)
            ->orderBy('performed_at', 'desc')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('reports/Index', [
            'logs' => $logs,
            'filters' => $filters,
        ]);
    }
}
