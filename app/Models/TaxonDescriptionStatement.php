<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TaxonDescriptionStatement extends Model
{
    protected $table = 'taxadescrstmts';

    protected $primaryKey = 'tdsid';

    public $timestamps = false;
}
