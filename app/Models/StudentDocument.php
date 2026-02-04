<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class StudentDocument extends Model
{
    use HasFactory;

    protected $fillable = [
        'request_number',
        'student_id',
        'document_type',
        'purpose',
        'status',
        'requested_date',
        'target_release_date',
        'actual_release_date',
        'processed_by',
        'released_by',
        'notes',
    ];

    protected $casts = [
        'requested_date' => 'date',
        'target_release_date' => 'date',
        'actual_release_date' => 'date',
    ];

    public function student(): BelongsTo
    {
        return $this->belongsTo(User::class, 'student_id');
    }

    public function processedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'processed_by');
    }

    public function releasedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'released_by');
    }

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($document) {
            if (!$document->request_number) {
                $document->request_number = 'DOC-' . date('Y') . '-' . str_pad(static::whereYear('created_at', date('Y'))->count() + 1, 5, '0', STR_PAD_LEFT);
            }
        });
    }
}
