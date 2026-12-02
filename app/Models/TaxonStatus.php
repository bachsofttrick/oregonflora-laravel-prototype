<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TaxonStatus extends Model
{
    protected $table = 'taxstatus';

    protected $primaryKey = 'tid';

    public $timestamps = false;

    public function scopeForAuthority(Builder $query, int $taxAuthId = 1): Builder
    {
        return $query->where('taxauthid', $taxAuthId);
    }

    public function familyTaxon(): BelongsTo
    {
        return $this->belongsTo(Taxon::class, 'family', 'sciname');
    }
}
