<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Checklist extends Model
{
    protected $table = 'fmchecklists';

    protected $primaryKey = 'clid';

    public $timestamps = false;
}
