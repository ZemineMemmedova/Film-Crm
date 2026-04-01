<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Movie;

class MovieSeeder extends Seeder
{
    public function run(): void
    {
        $movies = [
            [
                'title' => 'Alice in Wonderland',
                'genre' => 'Sci-Fi',
                'rating' => 5,
                'status' => 'watched',
                'poster' => 'Alice_in_Wonderland.png', // posters qovluğundakı adla eyni olmalıdır
            ],
            [
                'title' => 'The 100',
                'genre' => 'Adventure',
                'rating' => 4,
                'status' => 'watched',
                'poster' => 'the100.jpg',
            ],
            [
                'title' => 'Stranger Things',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'stranger_things.webp',
            ],
            [
                'title' => 'Alice in Borderland',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'alice.jpg',
            ],
            [
                'title' => 'Aquamarine',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'Aquamarine.webp',
            ],
            [
                'title' => 'Avatar',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'avatar.jpg',
            ],
            [
                'title' => 'Charlie chocolate factory',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'charlies-and-fabrice.webp',
            ],
             [
                'title' => 'Cobra kai',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'cobra-kai.jpg',
            ],
             [
                'title' => 'Agent cody banks',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'cody-banks.jpg',
            ],
             [
                'title' => 'Dangal',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'dangal.jpg',
            ],
             [
                'title' => 'Escape room',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'escape-room.jpg',
            ],
             [
                'title' => 'Five feet apart',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'five-feet.webp',
            ],
             [
                'title' => 'Game of Thrones',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'game-of-throns.jpg',
            ],
             [
                'title' => 'Harry Potter',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'harrypotter.jpg',
            ],
             [
                'title' => 'Like stars on earth',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'her-cocuk-ozeldir.jpg',
            ],
             [
                'title' => 'The Hunger Game',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'hungergame.jpg',
            ],
             [
                'title' => 'Intersteller',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'intersteller.png',
            ],
             [
                'title' => 'Iron man',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'ironman.jpg',
            ],
             [
                'title' => 'La Casa de Papal',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'lacasedepapel.jpg',
            ],
             [
                'title' => 'Lord of Rings',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'lordofrings.jpg',
            ],
             [
                'title' => 'Lost',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'lost.jpg',
            ],
             [
                'title' => 'Manifest',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'manifest.jpg',
            ],
             [
                'title' => 'Avengers',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'marvel.jpeg',
            ],
             [
                'title' => 'Passengers',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'passenger.jpg',
            ],
             [
                'title' => 'Pirates of the Caribbean',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'pirates.jpg',
            ],
             [
                'title' => 'Sherlock Homles',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'sherlock.jpg',
            ],
             [
                'title' => 'Spiderwick Chronicles',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'spidervick.jpg',
            ],
             [
                'title' => 'Bridge to Terabithia',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'therebitia.jpg',
            ],
             [
                'title' => 'Under the Dome',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'under.jpg',
            ],
             [
                'title' => 'Upgrade',
                'genre' => 'Mystery',
                'rating' => 5,
                'status' => 'watchlist',
                'poster' => 'upgrade.jpg',
            ],
            
            
            // Bura öz 30 filmini bu formatda əlavə et...
        ];

        foreach ($movies as $movie) {
            Movie::create($movie);
        }
    }
}