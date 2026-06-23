<?php

namespace App\Http\Controllers\Api\Seller;

use App\Http\Controllers\Controller;
use App\Models\Menu;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class MenuController extends Controller
{
    // Helper function untuk membangun query dasar yang sudah terfilter berdasarkan seller_id dari token JWT
    private function sellerMenuQuery()
    {
        $currentUserId = request()->header('x-user-id');

        return Menu::with(['modifierGroups.modifiers'])
            ->where('seller_id', $currentUserId);
    }

    // Ambil semua menu milik seller yang sedang login (berdasarkan token JWT)
    public function index()
    {
        $menus = $this->sellerMenuQuery()->get();

        if ($menus->isEmpty()) {
            return response()->json([
                'status' => 'success',
                'message' => 'Anda belum memiliki menu.',
                'data' => []
            ], 200);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Berhasil mengambil daftar menu Anda',
            'data' => $menus
        ], 200);
    }

    // Ambil detail 1 menu milik seller berdasarkan ID (pastikan menu tersebut milik seller yang sedang login)
    public function show($id)
    {
        $menu = $this->sellerMenuQuery()->with('modifierGroups.modifiers')->find($id);

        if (!$menu) {
            return response()->json([
                'status' => 'error',
                'message' => 'Menu tidak ditemukan atau ini bukan menu milik Anda',
            ], 404);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Berhasil mengambil detail menu',
            'data' => $menu
        ], 200);
    }

    // Membuat menu baru untuk seller yang sedang login
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'base_price' => 'required|numeric|min:0',
            'is_available' => 'nullable|boolean',
            'modifier_group_ids' => 'nullable|array',
            'modifier_group_ids.*' => 'exists:modifier_groups,id'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'message' => 'Validasi gagal',
                'errors' => $validator->errors()
            ], 422);
        }
        $currentUserId = request()->header('x-user-id');
        DB::beginTransaction();

        try {
            $menu = Menu::create([
                'seller_id' => $currentUserId,
                'name' => $request->name,
                'description' => $request->description,
                'base_price' => $request->base_price,
                'is_available' => $request->is_available ?? true,
            ]);

            if ($request->has('modifier_group_ids')) {
                $menu->modifierGroups()->attach($request->modifier_group_ids);
            }

            DB::commit();

            $menuWithRelations = $this->sellerMenuQuery()->find($menu->id);

            return response()->json([
                'status' => 'success',
                'message' => 'Berhasil menambahkan menu baru',
                'data' => $menuWithRelations
            ], 201);

        } catch (\Throwable $e) {
            DB::rollBack();

            return response()->json([
                'status' => 'error',
                'message' => 'Gagal membuat menu: ' . $e->getMessage()
            ], 500);
        }
    }

    // Memperbarui menu milik seller yang sedang login berdasarkan ID
    public function update(Request $request, $id)
    {
        $menu = $this->sellerMenuQuery()->find($id);

        if (!$menu) {
            return response()->json([
                'status' => 'error',
                'message' => 'Menu tidak ditemukan atau ini bukan menu milik Anda',
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'base_price' => 'sometimes|required|numeric|min:0',
            'is_available' => 'nullable|boolean',
            'modifier_group_ids' => 'nullable|array',
            'modifier_group_ids.*' => 'exists:modifier_groups,id'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'message' => 'Validasi gagal',
                'errors' => $validator->errors()
            ], 422);
        }

        DB::beginTransaction();

        try {
            $menu->update($request->only([
                'name', 'description', 'base_price', 'is_available'
            ]));

            if ($request->has('modifier_group_ids')) {
                $menu->modifierGroups()->sync($request->modifier_group_ids);
            }

            DB::commit();

            $updatedMenu = $this->sellerMenuQuery()->find($menu->id);

            return response()->json([
                'status' => 'success',
                'message' => 'Berhasil memperbarui menu',
                'data' => $updatedMenu
            ], 200);

        } catch (\Throwable $e) {
            DB::rollBack();
            return response()->json([
                'status' => 'error',
                'message' => 'Gagal memperbarui menu: ' . $e->getMessage()
            ], 500);
        }
    }

    // Menghapus menu milik seller yang sedang login berdasarkan ID (hapus permanen dari database)
    public function destroy($id)
    {
        $menu = $this->sellerMenuQuery()->find($id);

        if (!$menu) {
            return response()->json([
                'status' => 'error',
                'message' => 'Menu tidak ditemukan atau ini bukan menu milik Anda',
            ], 404);
        }

        DB::beginTransaction();

        try {
            $menu->modifierGroups()->detach();

            $menu->delete();

            DB::commit();

            return response()->json([
                'status' => 'success',
                'message' => 'Berhasil menghapus menu secara permanen',
            ], 200);

        } catch (\Throwable $e) {
            DB::rollBack();
            return response()->json([
                'status' => 'error',
                'message' => 'Gagal menghapus menu: ' . $e->getMessage()
            ], 500);
        }
    }
}