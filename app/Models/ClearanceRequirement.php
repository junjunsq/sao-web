<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ClearanceRequirement extends Model
{
    use HasFactory;

    protected $fillable = [
        'clearance_id',
        'department',
        'status',
        'obligation_details',
        'cleared_by',
        'cleared_at',
    ];

    protected $casts = [
        'cleared_at' => 'datetime',
    ];

    public function clearance(): BelongsTo
    {
        return $this->belongsTo(StudentClearance::class, 'clearance_id');
    }

    public function clearedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'cleared_by');
    }
}
