<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Modifier extends Model
{
    use HasFactory;

    protected $table = 'modifiers';

    protected $fillable = [
        'modifier_group_id',
        'name',
        'price_adjust',
        'is_available',
    ];

    protected $casts = [
        'price_adjust' => 'integer',
        'is_available' => 'boolean',
    ];

    
    // Relasi Belongs-To ke ModifierGroup
    // Menandakan bahwa opsi modifikasi ini adalah milik sebuah grup tertentu
    public function group()
    {
        return $this->belongsTo(ModifierGroup::class, 'modifier_group_id');
    }
}