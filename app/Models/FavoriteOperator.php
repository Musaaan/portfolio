<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class FavoriteOperator extends Model
{
    protected $fillable = [
        'name', 'operator_class', 'rarity', 'tagline',
        'description', 'image', 'sort_order',
    ];
}