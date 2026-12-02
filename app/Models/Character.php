<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Character extends Model
{
    protected $table = 'kmcharacters';

    protected $primaryKey = 'cid';

    public $timestamps = false;
}
