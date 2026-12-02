<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TaxonImage extends Model
{
    protected $table = 'media';

    protected $primaryKey = 'mediaID';

    public $timestamps = false;

    public function occurrence(): BelongsTo
    {
        return $this->belongsTo(Occurrence::class, 'occid', 'occid');
    }
}
