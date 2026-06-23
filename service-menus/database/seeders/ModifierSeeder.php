<?php

namespace Database\Seeders;

use Illuminate\Support\Facades\DB;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ModifierSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('modifiers')->insert([
        // Pilihan Karbo
        [
            'modifier_group_id' => 1,
            'name' => 'Nasi Putih',
            'price_adjust' => 0,
            'is_available' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ],
        [
            'modifier_group_id' => 1,
            'name' => 'Tanpa Nasi',
            'price_adjust' => -3000,
            'is_available' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ],

        // Tingkat Kepedasan
        [
            'modifier_group_id' => 2,
            'name' => 'Tidak Pedas',
            'price_adjust' => 0,
            'is_available' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ],
        [
            'modifier_group_id' => 2,
            'name' => 'Sedang',
            'price_adjust' => 0,
            'is_available' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ],
        [
            'modifier_group_id' => 2,
            'name' => 'Pedas',
            'price_adjust' => 0,
            'is_available' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ],
        [
            'modifier_group_id' => 2,
            'name' => 'Extra Pedas',
            'price_adjust' => 1000,
            'is_available' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ],

        // Ekstra Topping
        [
            'modifier_group_id' => 3,
            'name' => 'Telur',
            'price_adjust' => 3000,
            'is_available' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ],
        [
            'modifier_group_id' => 3,
            'name' => 'Keju',
            'price_adjust' => 4000,
            'is_available' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ],
        [
            'modifier_group_id' => 3,
            'name' => 'Bakso Urat',
            'price_adjust' => 5000,
            'is_available' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ],

        // Pilihan Gula
        [
            'modifier_group_id' => 4,
            'name' => 'Normal',
            'price_adjust' => 0,
            'is_available' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ],
        [
            'modifier_group_id' => 4,
            'name' => 'Less Sugar',
            'price_adjust' => 0,
            'is_available' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ],
        [
            'modifier_group_id' => 4,
            'name' => 'No Sugar',
            'price_adjust' => 0,
            'is_available' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ],

        // Pilihan Es
        [
            'modifier_group_id' => 5,
            'name' => 'Dengan Es',
            'price_adjust' => 0,
            'is_available' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ],
        [
            'modifier_group_id' => 5,
            'name' => 'Tanpa Es',
            'price_adjust' => 0,
            'is_available' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ],
    ]);
    }
}
