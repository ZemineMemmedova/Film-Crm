<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TodoSeeder extends Seeder
{
    public function run(): void
{
    $user = \App\Models\User::first(); // Sənin profilin

    for ($i = 1; $i <= 10; $i++) {
        $user->todos()->create([
            'title' => "Nümunə tapşırıq $i",
            'status' => ['pending', 'in_progress', 'done'][rand(0, 2)],
            'priority' => ['low', 'medium', 'high'][rand(0, 2)],
        ]);
    }
}
}
