<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Service;

class ServiceSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $services = [
            [
                'name' => 'Sine-Start',
                'description' => 'Sinema dünyasına ilk addım. 1 Cihaz dəstəyi, Standart HD keyfiyyət və əsas film kataloquna giriş.',
                'price' => 15.00,
                'image' => 'https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=800',
            ],
            [
                'name' => 'Sine-Studio',
                'description' => 'Ən populyar seçim! 2 Cihaz eyni anda, Full HD (1080p) keyfiyyət və bütün yeni premyeralara limitsiz giriş.',
                'price' => 35.00,
                'image' => 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=800&auto=format&fit=crop',
            ],
            [
                'name' => 'Sine-Max',
                'description' => 'Məhdudiyyətsiz həzz. 4 Cihaz, 4K Ultra HDR, Oflayn izləmə rejimi və yeni filmlərə erkən baxış imkanı.',
                'price' => 55.00,
                'image' => 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop',
            ],
        ];

        foreach ($services as $service) {
            Service::updateOrCreate(['name' => $service['name']], $service);
        }
    }
}