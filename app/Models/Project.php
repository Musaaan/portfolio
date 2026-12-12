<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Override;

class Project extends Model
{
    protected $fillable = [
        'title', 'slug', 'summary', 'description', 'image',
        'tech_stack', 'live_url', 'github_url', 'is_featured', 'sort_order',
    ];

    #[Override]
    protected function casts() :array
    {
        return [
            'tech_stack' => 'array',
            'is_featured' => 'boolean'
        ];
    }
}
