<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ChecklistTaxon extends Model
{
    protected $table = 'fmchklsttaxalink';

    protected $primaryKey = 'clTaxaID';

    public $timestamps = false;

    public function scopeOregon(Builder $query, int $checklistId = 1): Builder
    {
        return $query->where('clid', $checklistId);
    }

    public function checklist(): BelongsTo
    {
        return $this->belongsTo(Checklist::class, 'clid', 'clid');
    }
}
