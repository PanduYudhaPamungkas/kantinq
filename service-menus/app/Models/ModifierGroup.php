<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ModifierGroup extends Model
{
    use HasFactory;

    protected $table = 'modifier_groups';

    protected $fillable = [
        'seller_id',
        'name',
        'is_required',
        'min_selections',
        'max_selections',
    ];

    protected $casts = [
        'is_required' => 'boolean',
        'min_selections' => 'integer',
        'max_selections' => 'integer',
    ];

    // Relasi Has-Many ke Modifier
    // Satu grup bisa memiliki banyak opsi detail (Misal: Grup "Kepedasan" punya opsi "Sedang" & "Pedas")
    public function modifiers()
    {
        return $this->hasMany(Modifier::class);
    }

    
    //  Relasi Many-to-Many ke Menu
    //  Menghubungkan grup ini kembali ke menu-menu yang menggunakannya
    public function menus()
    {
        return $this->belongsToMany(Menu::class, 'menu_modifier_group');
    }
}