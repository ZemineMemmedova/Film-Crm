<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Əvvəlcə test istifadəçisini yaradırıq
        $user = User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
          'password' => bcrypt('password'), // Burada 'p' hərfini əlavə etdik// Giriş edə bilmən üçün şifrə əlavə etdik
        ]);

        // 2. İNDİ TodoSeeder-i çağırırıq ki, tapşırıqlar yaransın
        $this->call([
            TodoSeeder::class,
        ]);
    }
}