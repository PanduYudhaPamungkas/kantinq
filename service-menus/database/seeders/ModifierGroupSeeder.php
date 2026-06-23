<?php

namespace Database\Seeders;

use Illuminate\Support\Facades\DB;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ModifierGroupSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('modifier_groups')->insert([
        [
            'id' => 1,
            'seller_id' => 3,
            'name' => 'Pilihan Karbo',
            'is_required' => true,
            'min_selections' => 1,
            'max_selections' => 1,
            'created_at' => now(),
            'updated_at' => now(),
        ],
        [
            'id' => 2,
            'seller_id' => 3,
            'name' => 'Tingkat Kepedasan',
            'is_required' => true,
            'min_selections' => 1,
            'max_selections' => 1,
            'created_at' => now(),
            'updated_at' => now(),
        ],
        [
            'id' => 3,
            'seller_id' => 3,
            'name' => 'Ekstra Topping',
            'is_required' => false,
            'min_selections' => 0,
            'max_selections' => 3,
            'created_at' => now(),
            'updated_at' => now(),
        ],
        [
            'id' => 4,
            'seller_id' => 3,
            'name' => 'Pilihan Gula',
            'is_required' => true,
            'min_selections' => 1,
            'max_selections' => 1,
            'created_at' => now(),
            'updated_at' => now(),
        ],
        [
            'id' => 5,
            'seller_id' => 3,
            'name' => 'Pilihan Es',
            'is_required' => true,
            'min_selections' => 1,
            'max_selections' => 1,
            'created_at' => now(),
            'updated_at' => now(),
        ],
    ]);
    }
}
