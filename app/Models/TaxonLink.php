<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TaxonLink extends Model
{
    protected $table = 'taxalinks';

    protected $primaryKey = 'tlid';

    public $timestamps = false;
}
