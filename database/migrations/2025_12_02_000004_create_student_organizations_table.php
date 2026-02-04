<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('student_organizations', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('acronym')->nullable();
            $table->text('description');
            $table->string('type'); // Academic, Social, Cultural, Religious, etc.
            $table->foreignId('adviser_id')->nullable()->constrained('users')->onDelete('set null');
            $table->foreignId('president_id')->nullable()->constrained('users')->onDelete('set null');
            $table->enum('status', ['pending', 'active', 'inactive', 'dissolved'])->default('pending');
            $table->date('accreditation_date')->nullable();
            $table->date('accreditation_expiry')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('student_organizations');
    }
};
