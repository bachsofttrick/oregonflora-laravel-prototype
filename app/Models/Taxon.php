<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Taxon extends Model
{
    protected $table = 'taxa';

    protected $primaryKey = 'tid';

    public $timestamps = false;

    public function getRouteKeyName(): string
    {
        return 'tid';
    }

    public function getScinameAttribute(): string
    {
        return (string) ($this->attributes['sciName'] ?? $this->attributes['sciname'] ?? '');
    }

    /** @return HasMany<TaxonVernacular> */
    public function vernaculars(): HasMany
    {
        return $this->hasMany(TaxonVernacular::class, 'TID', 'tid');
    }

    /** @return HasMany<TaxonStatus> */
    public function statuses(): HasMany
    {
        return $this->hasMany(TaxonStatus::class, 'tid', 'tid');
    }
}
