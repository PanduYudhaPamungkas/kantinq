<?php

namespace Database\Seeders;

use Illuminate\Support\Facades\DB;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class MenuSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('menus')->insert([
        [
            'id' => 1,
            'seller_id' => 3,
            'name' => 'Ayam Geprek',
            'description' => 'Ayam geprek dengan sambal bawang',
            'base_price' => 15000,
            'is_available' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ],
        [
            'id' => 2,
            'seller_id' => 3,
            'name' => 'Mie Ayam Bakso',
            'description' => 'Mie ayam dengan bakso sapi',
            'base_price' => 18000,
            'is_available' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ],
        [
            'id' => 3,
            'seller_id' => 3,
            'name' => 'Es Teh',
            'description' => 'Teh manis dingin',
            'base_price' => 5000,
            'is_available' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ],
        [
            'id' => 4,
            'seller_id' => 3,
            'name' => 'Kopi Susu',
            'description' => 'Kopi susu gula aren',
            'base_price' => 12000,
            'is_available' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ],
    ]);
    }
}
