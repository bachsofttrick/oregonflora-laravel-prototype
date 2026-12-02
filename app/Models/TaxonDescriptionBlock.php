<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class TaxonDescriptionBlock extends Model
{
    protected $table = 'taxadescrblock';

    protected $primaryKey = 'tdbid';

    public $timestamps = false;

    /** @return HasMany<TaxonDescriptionStatement> */
    public function statements(): HasMany
    {
        return $this->hasMany(TaxonDescriptionStatement::class, 'tdbid', 'tdbid');
    }
}
