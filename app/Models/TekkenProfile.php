<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TekkenProfile extends Model
{
    protected $fillable = [
        'tekken_id', 'display_name', 'main_character', 'secondary_character',
        'rank_name', 'tekken_prowess', 'region', 'notes', 'battles', 'synced_at',
    ];

    protected function casts(): array
    {
        return [
            'battles' => 'array',
            'synced_at' => 'datetime',
        ];
    }
}