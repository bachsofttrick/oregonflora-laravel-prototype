<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class CharacterDescription extends Model
{
    protected $table = 'kmdescr';

    protected $primaryKey = 'tid';

    public $timestamps = false;

    /** @param array<int, int> $characterIds */
    public function scopeForCharacters(Builder $query, array $characterIds): Builder
    {
        return $query->whereIn('kmdescr.cid', $characterIds);
    }
}
