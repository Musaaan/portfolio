<?php

namespace App\Http\Controllers;

use App\Http\Requests\ContactRequest;
use App\Models\ContactMessage;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ContactController extends Controller
{
    public function show(): Response
    {
        return Inertia::render('contact');
    }

    public function store(ContactRequest $request): RedirectResponse
    {
        // Honeypot: kolom ini tersembunyi untuk manusia. Kalau terisi, pengirimnya bot.
        if ($request->filled('website')) {
            return back();
        }

        ContactMessage::create($request->safe()->only(['name', 'email', 'message']));

        return back();
    }
}