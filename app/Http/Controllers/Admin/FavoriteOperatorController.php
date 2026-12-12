<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\FavoriteOperatorRequest;
use App\Models\FavoriteOperator;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class FavoriteOperatorController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/operators/index', [
            'operators' => FavoriteOperator::orderBy('sort_order')->orderBy('id')->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/operators/form', ['operator' => null]);
    }

    public function store(FavoriteOperatorRequest $request): RedirectResponse
    {
        FavoriteOperator::create($this->payload($request));

        return redirect()->route('admin.operators.index');
    }

    public function edit(FavoriteOperator $operator): Response
    {
        return Inertia::render('admin/operators/form', ['operator' => $operator]);
    }

    public function update(FavoriteOperatorRequest $request, FavoriteOperator $operator): RedirectResponse
    {
        $operator->update($this->payload($request, $operator));

        return redirect()->route('admin.operators.index');
    }

    public function destroy(FavoriteOperator $operator): RedirectResponse
    {
        if ($operator->image) {
            Storage::disk('public')->delete($operator->image);
        }

        $operator->delete();

        return redirect()->route('admin.operators.index');
    }

    private function payload(FavoriteOperatorRequest $request, ?FavoriteOperator $operator = null): array
    {
        $data = $request->validated();
        $data['sort_order'] = $data['sort_order'] ?? 0;

        if ($request->hasFile('image')) {
            if ($operator?->image) {
                Storage::disk('public')->delete($operator->image);
            }
            $data['image'] = $request->file('image')->store('operators', 'public');
        } else {
            unset($data['image']);
        }

        return $data;
    }
}