<?php

namespace Database\Seeders;

use Illuminate\Support\Facades\DB;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class MenuModifierGroupSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('menu_modifier_group')->insert([
        // Ayam Geprek
        [
            'menu_id' => 1,
            'modifier_group_id' => 1,
            'updated_at' => now(),
            'created_at' => now(),
        ],
        [
            'menu_id' => 1,
            'modifier_group_id' => 2,
            'updated_at' => now(),
            'created_at' => now(),
        ],
        [
            'menu_id' => 1,
            'modifier_group_id' => 3,
            'updated_at' => now(),
            'created_at' => now(),
        ],

        // Mie Ayam Bakso
        [
            'menu_id' => 2,
            'modifier_group_id' => 2,
            'updated_at' => now(),
            'created_at' => now(),
        ],
        [
            'menu_id' => 2,
            'modifier_group_id' => 3,
            'updated_at' => now(),
            'created_at' => now(),
        ],
        [
            'menu_id' => 2,
            'modifier_group_id' => 2,
            'updated_at' => now(),
            'created_at' => now(),
        ],
        [
            'menu_id' => 2,
            'modifier_group_id' => 3,
            'updated_at' => now(),
            'created_at' => now(),
        ],

        // Es Teh
        [
            'menu_id' => 3,
            'modifier_group_id' => 4,
            'updated_at' => now(),
            'created_at' => now(),
        ],
        [
            'menu_id' => 3,
            'modifier_group_id' => 5,
            'updated_at' => now(),
            'created_at' => now(),
        ],

        // Kopi Susu
        [
            'menu_id' => 4,
            'modifier_group_id' => 4,
            'updated_at' => now(),
            'created_at' => now(),
        ],
        [
            'menu_id' => 4,
            'modifier_group_id' => 5,
            'updated_at' => now(),
            'created_at' => now(),
        ],
    ]);
    }
}
