<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Menu extends Model
{
    use HasFactory;
    protected $table = 'menus';

    protected $fillable = [
        'seller_id',
        'name',
        'description',
        'base_price',
        'is_available',
    ];

    protected $casts = [
        'is_available' => 'boolean',
    ];

    // Relasi Many-to-Many ke ModifierGroup
    // Menghubungkan menu dengan grup opsi modifikasi melalui tabel pivot 'menu_modifier_group'
    // Satu menu bisa punya banyak grup modifikasi, dan satu grup modifikasi bisa dipakai di banyak menu
    public function modifierGroups()
    {
        return $this->belongsToMany(ModifierGroup::class, 'menu_modifier_group');
    }
}