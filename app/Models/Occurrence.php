<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Occurrence extends Model
{
    protected $table = 'omoccurrences';

    protected $primaryKey = 'occid';

    public $timestamps = false;

    public function collection(): BelongsTo
    {
        return $this->belongsTo(Collection::class, 'collid', 'collID');
    }
}
