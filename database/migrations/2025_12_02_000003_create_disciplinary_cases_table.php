<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('disciplinary_cases', function (Blueprint $table) {
            $table->id();
            $table->string('case_number')->unique();
            $table->foreignId('student_id')->constrained('users')->onDelete('cascade');
            $table->string('violation_type');
            $table->text('description');
            $table->date('incident_date');
            $table->string('reported_by');
            $table->enum('severity', ['minor', 'moderate', 'major', 'severe'])->default('minor');
            $table->enum('status', ['reported', 'under_investigation', 'resolved', 'closed'])->default('reported');
            $table->text('action_taken')->nullable();
            $table->text('sanction')->nullable();
            $table->foreignId('handled_by')->nullable()->constrained('users')->onDelete('set null');
            $table->timestamp('resolved_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('disciplinary_cases');
    }
};
