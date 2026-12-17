<?php

namespace App\Console\Commands;

use App\Models\TekkenProfile;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Http;

class SyncTekken extends Command
{
    protected $signature = 'tekken:sync';

    protected $description = 'Fetch recent battles from ewgf.gg and store them';

    public function handle(): int
    {
        $profile = TekkenProfile::first();

        if (! $profile?->tekken_id) {
            $this->error('Isi Tekken ID dulu di /admin/tekken.');
            return self::FAILURE;
        }

        if (! config('services.ewgf.token')) {
            $this->error('EWGF_API_TOKEN belum diisi di .env.');
            return self::FAILURE;
        }

        $response = Http::withToken(config('services.ewgf.token'))
            ->acceptJson()
            ->timeout(20)
            ->get(config('services.ewgf.base_url') . "/external/battles/{$profile->tekken_id}");

        if ($response->failed()) {
            $this->error('Gagal: ' . ($response->json('error.code') ?? 'HTTP ' . $response->status()));
            return self::FAILURE;
        }

        $profile->update([
            'battles' => $response->json(),
            'synced_at' => now(),
        ]);

        $this->info('Tersimpan.');

        return self::SUCCESS;
    }
}