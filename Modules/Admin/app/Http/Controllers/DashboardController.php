<?php

namespace Modules\Admin\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    /**
     * Menampilkan statistik dashboard administrator.
     */
    public function index(): JsonResponse
    {
        // Statistik utama
        $totalOrders = DB::table('orders')->count();

        $paidQuery = DB::table('orders')
            ->where('status', 'paid');

        $totalPaidOrders = (clone $paidQuery)->count();

        $totalPaidNominal = (int) (clone $paidQuery)
            ->sum('nominal');

        $totalPendingOrders = DB::table('orders')
            ->where('status', 'pending')
            ->count();

        // Jumlah data katalog dan pengguna
        $totalGames = DB::table('games')->count();
        $totalPpob = DB::table('ppob')->count();
        $totalUsers = DB::table('users')->count();

        // Ringkasan status transaksi
        $statusSummary = DB::table('orders')
            ->select('status')
            ->selectRaw('COUNT(*) as total')
            ->selectRaw('COALESCE(SUM(nominal), 0) as total_nominal')
            ->groupBy('status')
            ->get()
            ->map(fn ($item) => [
                'status' => $item->status,
                'total' => (int) $item->total,
                'total_nominal' => (int) $item->total_nominal,
            ]);

        // Pendapatan tujuh hari terakhir
        $startDate = now()->subDays(6)->startOfDay();
        $endDate = now()->endOfDay();

        $revenueRows = DB::table('orders')
            ->selectRaw('DATE(created_at) as tanggal')
            ->selectRaw('SUM(nominal) as total')
            ->where('status', 'paid')
            ->whereBetween('created_at', [$startDate, $endDate])
            ->groupByRaw('DATE(created_at)')
            ->get()
            ->keyBy('tanggal');

        // Isi tanggal yang tidak memiliki transaksi dengan angka nol
        $revenueChart = collect(range(6, 0))
            ->map(function (int $daysAgo) use ($revenueRows) {
                $date = now()->startOfDay()->subDays($daysAgo);
                $row = $revenueRows->get($date->toDateString());

                return [
                    'date' => $date->toDateString(),
                    'label' => $date->format('d/m'),
                    'total' => (int) ($row?->total ?? 0),
                ];
            })
            ->values();

        // Lima transaksi terbaru
        $latestOrders = DB::table('orders')
            ->select(
                'id',
                'provider',
                'nominal',
                'status',
                'created_at'
            )
            ->orderByDesc('created_at')
            ->limit(5)
            ->get()
            ->map(fn ($order) => [
                'id' => $order->id,
                'provider' => $order->provider,
                'nominal' => (int) $order->nominal,
                'status' => $order->status,
                'created_at' => $order->created_at,
            ]);

        return response()->json([
            'success' => true,
            'data' => [
                'stats' => [
                    'total_paid_nominal' => $totalPaidNominal,
                    'total_orders' => $totalOrders,
                    'total_paid_orders' => $totalPaidOrders,
                    'total_pending_orders' => $totalPendingOrders,
                    'total_games' => $totalGames,
                    'total_ppob' => $totalPpob,
                    'total_users' => $totalUsers,
                ],
                'status_summary' => $statusSummary,
                'revenue_chart' => $revenueChart,
                'latest_orders' => $latestOrders,
            ],
        ]);
    }
}