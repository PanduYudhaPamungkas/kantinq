<?php

namespace App\Http\Controllers\Api\Seller;

use App\Http\Controllers\Controller;
use App\Models\ModifierGroup;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class ModifierController extends Controller
{
    private function sellerModifierQuery()
    {
        $currentUserId = request()->header('x-user-id');
        return ModifierGroup::with(['modifiers'])->where('seller_id', $currentUserId);
    }

    // Ambil semua grup modifikasi milik seller yang sedang login
    public function index()
    {
        $modifierGroups = $this->sellerModifierQuery()->get();

        if ($modifierGroups->isEmpty()) {
            return response()->json([
                'status' => 'success',
                'message' => 'Anda belum memiliki grup modifikasi.',
                'data' => []
            ], 200);
        }

        return response()->json([
            'status' => 'success',
            'message' => 'Berhasil mengambil daftar modifikasi',
            'data' => $modifierGroups
        ], 200);
    }

    // POST: Membuat grup modifikasi baru beserta opsi-opsinya sekaligus
    public function store(Request $request)
    {
        // PERBAIKAN 1: Tambahkan validasi untuk form setting (Wajib, Min, Max)
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255', 
            'is_required' => 'required|boolean',
            'min_selections' => 'required|integer|min:0',
            'max_selections' => 'required|integer|min:1',
            'modifiers' => 'required|array|min:1',
            'modifiers.*.name' => 'required|string|max:255',
            // PERBAIKAN 2: Hapus min:0 agar seller bisa bikin opsi diskon harga (harga minus)
            'modifiers.*.price_adjust' => 'required|numeric' 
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
            // PERBAIKAN 3: Masukkan data setting ke dalam insert parent-nya
            $modifierGroup = ModifierGroup::create([
                'seller_id' => $currentUserId,
                'name' => $request->name,
                'is_required' => $request->is_required,
                'min_selections' => $request->min_selections,
                'max_selections' => $request->max_selections,
            ]);

            $modifiersData = [];
            foreach ($request->modifiers as $modifier) {
                $modifiersData[] = [
                    'modifier_group_id' => $modifierGroup->id,
                    'name' => $modifier['name'],
                    'is_available' => 1,
                    // Fallback ke 0 jika kosong
                    'price_adjust' => $modifier['price_adjust'] ?? 0, 
                    'created_at' => now(),
                    'updated_at' => now(),
                ];
            }
            DB::table('modifiers')->insert($modifiersData);

            DB::commit();

            $newModifierGroup = $this->sellerModifierQuery()->find($modifierGroup->id);

            return response()->json([
                'status' => 'success',
                'message' => 'Berhasil menambahkan grup modifikasi beserta opsinya',
                'data' => $newModifierGroup
            ], 201);

        } catch (\Throwable $e) {
            DB::rollBack();
            return response()->json([
                'status' => 'error',
                'message' => 'Gagal membuat modifikasi: ' . $e->getMessage()
            ], 500);
        }
    }

    // Update grup modifikasi beserta opsi-opsinya sekaligus
    public function update(Request $request, $id)
    {
        $modifierGroup = $this->sellerModifierQuery()->find($id);

        if (!$modifierGroup) {
            return response()->json([
                'status' => 'error',
                'message' => 'Grup modifikasi tidak ditemukan atau bukan milik Anda',
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'is_required' => 'nullable|boolean',
            'min_selections' => 'nullable|integer',
            'max_selections' => 'nullable|integer',
            'modifiers' => 'required|array|min:1',
            'modifiers.*.id' => 'nullable|exists:modifiers,id',
            'modifiers.*.name' => 'required|string|max:255',
            // PERBAIKAN 4: Hapus min:0 di fungsi update juga
            'modifiers.*.price_adjust' => 'required|numeric'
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
            $modifierGroup->update($request->only([
                'name', 'is_required', 'min_selections', 'max_selections'
            ]));

            $providedIds = collect($request->modifiers)->pluck('id')->filter()->all();
            $modifierGroup->modifiers()->whereNotIn('id', $providedIds)->delete();

            foreach ($request->modifiers as $modData) {
                if (isset($modData['id'])) {
                    $modifierGroup->modifiers()->where('id', $modData['id'])->update([
                        'name' => $modData['name'],
                        'price_adjust' => $modData['price_adjust'] ?? 0
                    ]);
                } else {
                    $modifierGroup->modifiers()->create([
                        'name' => $modData['name'],
                        'price_adjust' => $modData['price_adjust'] ?? 0
                    ]);
                }
            }

            DB::commit();

            $updatedGroup = $this->sellerModifierQuery()->find($modifierGroup->id);

            return response()->json([
                'status' => 'success',
                'message' => 'Berhasil memperbarui modifikasi',
                'data' => $updatedGroup
            ], 200);

        } catch (\Throwable $e) {
            DB::rollBack();
            return response()->json([
                'status' => 'error',
                'message' => 'Gagal memperbarui modifikasi: ' . $e->getMessage()
            ], 500);
        }
    }

    // Menghapus grup modifikasi beserta semua opsi-opsinya sekaligus
    public function destroy($id)
    {
        $modifierGroup = $this->sellerModifierQuery()->find($id);

        if (!$modifierGroup) {
            return response()->json([
                'status' => 'error',
                'message' => 'Grup modifikasi tidak ditemukan atau bukan milik Anda',
            ], 404);
        }

        DB::beginTransaction();

        try {
            $modifierGroup->menus()->detach();
            $modifierGroup->modifiers()->delete();
            $modifierGroup->delete();

            DB::commit();

            return response()->json([
                'status' => 'success',
                'message' => 'Berhasil menghapus grup modifikasi secara permanen',
            ], 200);

        } catch (\Throwable $e) {
            DB::rollBack();
            return response()->json([
                'status' => 'error',
                'message' => 'Gagal menghapus modifikasi: ' . $e->getMessage()
            ], 500);
        }
    }
}