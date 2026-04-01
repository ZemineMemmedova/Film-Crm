<?php

namespace App\Http\Controllers;

use App\Models\Movie;
use App\Models\Customer;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MovieController extends Controller
{
    /**
     * Dashboard üçün statistikaları və son izlənilənləri göndərən metod
     */
    public function dashboard()
    {
        $stats = [
            'total_movies'    => Movie::count(), // Cəmi filmlər
            'total_customers' => Customer::count(), // Dinamik müştəri sayı
            'rented_count'    => Movie::where('status', 'rented')->count(), // İcarədə olanlar
            'watched_count'   => Movie::where('status', 'watched')->count(), // İzlənilənlər
        ];

        // Ən son izlənilən 5 filmi tarixinə görə gətiririk
        $recentWatched = Movie::where('status', 'watched')
            ->orderBy('updated_at', 'desc')
            ->take(5)
            ->get();

        return Inertia::render('Dashboard', [
            'stats' => $stats,
            'recentWatched' => $recentWatched
        ]);
    }

    /**
     * Filmlərin siyahısı və Axtarış (Search) funksiyası
     */
    public function index(Request $request)
    {
        $query = $request->input('search');

        // Axtarış sözü varsa, başlığa və ya janra görə filtrləyirik
        $movies = Movie::query()
            ->when($query, function ($q, $search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('genre', 'like', "%{$search}%");
            })
            ->orderBy('created_at', 'desc')
            ->get();

        return Inertia::render('Movies/Index', [
            'movies' => $movies,
            'filters' => $request->only(['search']) // Axtarış sözünü inputda saxlamaq üçün
        ]);
    }

    public function create()
    {
        return Inertia::render('Movies/Create');
    }

    /**
     * Yeni film əlavə etmək
     */
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'genre' => 'nullable|string|max:100',
            'poster' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ]);

        $movie = new Movie();
        $movie->title = $request->title;
        $movie->genre = $request->genre;
        $movie->status = 'watchlist';

        if ($request->hasFile('poster')) {
            $imageName = time() . '.' . $request->poster->extension();
            $request->poster->move(public_path('posters'), $imageName);
            $movie->poster = $imageName;
        }

        $movie->save();

        return redirect()->route('movies.index')->with('success', 'Film uğurla əlavə edildi!');
    }

    /**
     * Film statusunu yeniləmək
     */
    public function update(Request $request, Movie $movie)
    {
        $request->validate([
            'status' => 'required|string|in:watchlist,rented,watched',
        ]);

        $movie->update([
            'status' => $request->status,
        ]);

        return back()->with('success', 'Film statusu yeniləndi!');
    }
}