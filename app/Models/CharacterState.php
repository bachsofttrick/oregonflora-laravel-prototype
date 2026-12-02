<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CharacterState extends Model
{
    protected $table = 'kmcs';

    protected $primaryKey = 'stateID';

    public $timestamps = false;
}
