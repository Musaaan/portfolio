<?php

namespace App\Http\Controllers;

use App\Models\FavoriteOperator;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\TekkenProfile;

class HobbyController extends Controller
{
    public function index(): Response
    {
        $profile = TekkenProfile::first();

        return Inertia::render('hobbies', [
            'operators' => FavoriteOperator::orderBy('sort_order')->orderBy('id')->get(),
            'tekken' => $profile?->only([
                'tekken_id', 'display_name', 'main_character', 'secondary_character',
                'rank_name', 'tekken_prowess', 'region', 'notes', 'synced_at',
            ]),
            'tekkenStats' => $profile?->stats(),
        ]);
    }
}