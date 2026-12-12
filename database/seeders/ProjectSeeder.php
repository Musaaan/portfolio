<?php

namespace Database\Seeders;

use App\Models\Project;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $projects = [
            [
                'title' => 'Portfolio Website',
                'slug' => 'portfolio-website',
                'summary' => 'My personal site built with Laravel 13 and React.',
                'description' => 'A portfolio with a project showcase, hobby pages, and an admin area.',
                'tech_stack' => ['Laravel', 'React', 'Inertia', 'Tailwind CSS'],
                'github_url' => 'https://github.com/',
                'is_featured' => true,
                'sort_order' => 1,
            ],
            [
                'title' => 'Sample Project',
                'slug' => 'sample-project',
                'summary' => 'A placeholder project to test the layout.',
                'description' => 'Replace this with a real project later.',
                'tech_stack' => ['PHP', 'MySQL'],
                'sort_order' => 2,
            ],
        ];

        foreach ($projects as $data) {
            Project::updateOrCreate(['slug' => $data['slug']], $data);
        }
    }
}
