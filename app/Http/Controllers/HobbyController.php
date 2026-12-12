<?php

namespace App\Http\Controllers;

use App\Models\FavoriteOperator;
use Inertia\Inertia;
use Inertia\Response;

class HobbyController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('hobbies', [
            'operators' => FavoriteOperator::orderBy('sort_order')->orderBy('id')->get(),
        ]);
    }
}