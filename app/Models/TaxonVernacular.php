<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class TaxonVernacular extends Model
{
    protected $table = 'taxavernaculars';

    protected $primaryKey = 'VID';

    public $timestamps = false;

    public function scopeEnglish(Builder $query): Builder
    {
        return $query->where('Language', 'English');
    }

    public function scopeBasename(Builder $query): Builder
    {
        return $query->where('Language', 'Basename');
    }
}
