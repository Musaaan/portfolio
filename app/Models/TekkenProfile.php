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

    public function stats(): ?array
    {
        $raw = $this->battles;
        $id = $this->tekken_id;

        if (! $raw || ! $id) {
            return null;
        }

        $mine = collect($raw['data'] ?? $raw)
            ->filter(fn ($b) => is_array($b)
                && isset($b['battle_at'])
                && in_array($id, [$b['p1_tekken_id'] ?? null, $b['p2_tekken_id'] ?? null], true))
            ->sortByDesc('battle_at')
            ->values()
            ->map(function ($b) use ($id) {
                $side = ($b['p1_tekken_id'] ?? null) === $id ? 1 : 2;
                $other = $side === 1 ? 2 : 1;
                $winner = (int) ($b['winner'] ?? 0);

                return [
                    'at' => $b['battle_at'],
                    'decided' => in_array($winner, [1, 2], true),
                    'won' => $winner === $side,
                    'char' => $b["p{$side}_char"] ?? null,
                    'opponent_char' => $b["p{$other}_char"] ?? null,
                    'rank' => $b["p{$side}_dan_rank"] ?? null,
                    'power' => $b["p{$side}_tekken_power"] ?? null,
                ];
            });

        if ($mine->isEmpty()) {
            return null;
        }

        $latest = $mine->first();
        $decided = $mine->where('decided', true);
        $total = $decided->count();
        $wins = $decided->where('won', true)->count();

        return [
            'total' => $total,
            'wins' => $wins,
            'losses' => $total - $wins,
            'win_rate' => $total ? (int) round($wins / $total * 100) : null,
            'current_rank' => $latest['rank'],
            'power' => $latest['power'],
            'last_battle_at' => $latest['at'],
            'characters' => $decided
                ->whereNotNull('char')
                ->groupBy('char')
                ->map(fn ($g, $char) => [
                    'name' => $char,
                    'games' => $g->count(),
                    'wins' => $g->where('won', true)->count(),
                ])
                ->sortByDesc('games')
                ->values()
                ->take(3)
                ->all(),
            'recent' => $decided
                ->take(10)
                ->map(fn ($m) => ['won' => $m['won'], 'vs' => $m['opponent_char']])
                ->values()
                ->all(),
        ];
    }
}