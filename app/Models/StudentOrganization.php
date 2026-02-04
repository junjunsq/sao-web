<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class StudentOrganization extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'acronym',
        'description',
        'type',
        'adviser_id',
        'president_id',
        'status',
        'accreditation_date',
        'accreditation_expiry',
    ];

    protected $casts = [
        'accreditation_date' => 'date',
        'accreditation_expiry' => 'date',
    ];

    public function adviser(): BelongsTo
    {
        return $this->belongsTo(User::class, 'adviser_id');
    }

    public function president(): BelongsTo
    {
        return $this->belongsTo(User::class, 'president_id');
    }

    public function members(): HasMany
    {
        return $this->hasMany(OrganizationMember::class, 'organization_id');
    }

    public function activities(): HasMany
    {
        return $this->hasMany(ActivityProposal::class, 'organization_id');
    }
}
