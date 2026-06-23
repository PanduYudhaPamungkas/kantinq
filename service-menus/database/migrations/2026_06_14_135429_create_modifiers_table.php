<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('modifiers', function (Blueprint $table) {
            $table->id();
            
            // Relasi ke tabel modifier_groups. Jika grup dihapus, opsi di dalamnya ikut terhapus.
            $table->foreignId('modifier_group_id')->constrained()->onDelete('cascade');
            
            $table->string('name');
            $table->integer('price_adjust')->default(0);
            $table->boolean('is_available')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('modifiers');
    }
};