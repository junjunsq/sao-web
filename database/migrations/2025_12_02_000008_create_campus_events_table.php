<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('campus_events', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description');
            $table->string('type'); // Orientation, Assembly, Recognition, Seminar, etc.
            $table->string('venue');
            $table->dateTime('start_datetime');
            $table->dateTime('end_datetime');
            $table->string('target_audience'); // All students, Specific year level, etc.
            $table->boolean('is_mandatory')->default(false);
            $table->integer('max_participants')->nullable();
            $table->foreignId('organized_by')->constrained('users')->onDelete('cascade');
            $table->enum('status', ['scheduled', 'ongoing', 'completed', 'cancelled'])->default('scheduled');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('campus_events');
    }
};
