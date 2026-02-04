<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('clearance_requirements', function (Blueprint $table) {
            $table->id();
            $table->foreignId('clearance_id')->constrained('student_clearances')->onDelete('cascade');
            $table->string('department'); // e.g., Library, Registrar, Finance, etc.
            $table->enum('status', ['pending', 'cleared', 'with_obligation'])->default('pending');
            $table->text('obligation_details')->nullable();
            $table->foreignId('cleared_by')->nullable()->constrained('users')->onDelete('set null');
            $table->timestamp('cleared_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('clearance_requirements');
    }
};
