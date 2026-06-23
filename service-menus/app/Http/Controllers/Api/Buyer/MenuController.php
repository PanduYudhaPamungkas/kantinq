<?php

namespace App\Http\Controllers\Api\Buyer;

use App\Http\Controllers\Controller;
use App\Models\Menu;
use Illuminate\Http\Request;

class MenuController extends Controller
{
    // Ambil semua menu yang aktif/is_available = true beserta modifier groups dan modifiers-nya
    public function index()
    {
        $menus = Menu::with(['modifierGroups.modifiers'])
            ->where('is_available', true)
            ->get();

        if ($menus->isEmpty()) {
            return response()->json([
                'status' => 'success',
                'message' => 'Belum ada menu yang tersedia saat ini.',
                'data' => []
            ], 200);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Berhasil mengambil daftar menu',
            'data' => $menus
        ], 200);
    }

    // Ambil detail 1 menu berdasarkan ID (hanya jika menu tersebut aktif/is_available = true)
    public function show($id)
    {
        $menu = Menu::with(['modifierGroups.modifiers'])
            ->where('id', $id)
            ->where('is_available', true)
            ->first();

        if (!$menu) {
            return response()->json([
                'status' => 'error',
                'message' => 'Menu tidak ditemukan atau sedang tidak tersedia',
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Berhasil mengambil detail menu',
            'data' => $menu
        ], 200);
    }
}