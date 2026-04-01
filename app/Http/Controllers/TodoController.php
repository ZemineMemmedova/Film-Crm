<?php

namespace App\Http\Controllers;

use App\Models\Todo;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TodoController extends Controller
{
    /**
     * Bütün tapşırıqları statuslarına görə sıralanmış şəkildə gətirir.
     */
  public function index()
{
    return Inertia::render('Todos/Index', [
        'todos' => auth()->user()->todos()
            ->orderBy('created_at', 'asc') // 'desc' yerinə 'asc' yazdıq ki, yeni gələn alta düşsün
            ->get()
    ]);
}

    /**
     * Yeni tapşırıq yaradır (Title, Priority və Status ilə).
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title'    => 'required|string|max:255',
            'priority' => 'required|in:low,medium,high',
            'status'   => 'required|in:pending,in_progress,done', // Yeni əlavə olunan hissə
            'due_date' => 'nullable|date',
        ]);

        auth()->user()->todos()->create($validated);

        return back();
    }

    /**
     * Tapşırığın statusunu sütunlar arasında dəyişir.
     */
    public function updateStatus(Request $request, Todo $todo)
    {
        // Təhlükəsizlik: Yalnız tapşırıq sahibi statusu dəyişə bilsin
        if ($todo->user_id !== auth()->id()) {
            abort(403);
        }

        $validated = $request->validate([
            'status' => 'required|in:pending,in_progress,done'
        ]);

        $todo->update($validated);

        return back();
    }

    /**
     * Köhnə checkbox sistemi üçün (əgər istifadə olunarsa).
     */
    public function toggle(Todo $todo)
    {
        $todo->update([
            'is_completed' => !$todo->is_completed
        ]);

        return back();
    }
    
    /**
     * Tapşırığı silir.
     */
    public function destroy(Todo $todo)
    {
        // Təhlükəsizlik yoxlaması
        if ($todo->user_id !== auth()->id()) {
            abort(403);
        }

        $todo->delete();

        return back();
    }
}