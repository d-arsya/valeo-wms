<?php

namespace App\Http\Controllers;

use App\Http\Requests\StockInRequest;
use App\Http\Requests\StockOutRequest;
use App\Models\ActivityLog;
use App\Models\Sparepart;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;

class StockController extends Controller
{
    /**
     * Show the form for stock in.
     */
    public function inForm(Request $request, Sparepart $sparepart)
    {
        return Inertia::render('stock/in', [
            'sparepart' => $sparepart->load(['brand', 'category', 'bin.rack', 'activityLogs.user']),
            'returnTo' => $request->query('return_to'),
        ]);
    }

    /**
     * Show the form for stock out.
     */
    public function outForm(Request $request, Sparepart $sparepart)
    {
        return Inertia::render('stock/out', [
            'sparepart' => $sparepart->load(['brand', 'category', 'bin.rack', 'activityLogs.user']),
            'picOptions' => User::query()->orderBy('name')->get(['id', 'name']),
            'returnTo' => $request->query('return_to'),
        ]);
    }

    /**
     * Process stock in transaction.
     */
    public function in(StockInRequest $request, Sparepart $sparepart)
    {
        $sparepart->recordStockIn($request->validated(), $request->user());

        return redirect()->route('spareparts.show', $sparepart)
            ->with('success', "Successfully added {$request->quantity} units to stock.");
    }

    /**
     * Process stock out transaction.
     */
    public function out(StockOutRequest $request, Sparepart $sparepart)
    {
        $sparepart->recordStockOut($request->validated());

        return redirect()->route('spareparts.show', $sparepart)
            ->with('success', "Successfully removed {$request->quantity} units from stock.");
    }
}
