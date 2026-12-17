<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\TekkenProfileRequest;
use App\Models\TekkenProfile;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class TekkenProfileController extends Controller
{
    public function edit(): Response
    {
        return Inertia::render('admin/tekken/edit', [
            'profile' => TekkenProfile::first(),
        ]);
    }

    public function update(TekkenProfileRequest $request): RedirectResponse
    {
        $data = $request->validated();

        // "23GA-E9JL-rATa" -> "23GAE9JLrATa" (format yang diterima API)
        $data['tekken_id'] = preg_replace('/[^A-Za-z0-9]/', '', $data['tekken_id'] ?? '') ?: null;

        $profile = TekkenProfile::first();
        $profile ? $profile->update($data) : TekkenProfile::create($data);

        return back();
    }
}