<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class TekkenProfileRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'tekken_id' => ['nullable', 'string', 'max:30'],
            'display_name' => ['nullable', 'string', 'max:50'],
            'main_character' => ['nullable', 'string', 'max:50'],
            'secondary_character' => ['nullable', 'string', 'max:50'],
            'rank_name' => ['nullable', 'string', 'max:50'],
            'tekken_prowess' => ['nullable', 'integer', 'min:0'],
            'region' => ['nullable', 'string', 'max:50'],
            'notes' => ['nullable', 'string', 'max:2000'],
        ];
    }
}
