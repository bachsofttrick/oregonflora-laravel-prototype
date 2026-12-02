<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class TaxonEnumTree extends Model
{
    protected $table = 'taxaenumtree';

    protected $primaryKey = 'tid';

    public $timestamps = false;

    public function scopeForAuthority(Builder $query, int $taxAuthId = 1): Builder
    {
        return $query->where('taxauthid', $taxAuthId);
    }
}
