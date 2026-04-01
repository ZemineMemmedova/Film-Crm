<?php

namespace App\Http\Controllers;

use App\Models\Service;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\Storage;

class ServiceController extends Controller
{
    /**
     * Xidmət paketlərinin siyahısını göstər.
     */
    public function index()
    {
        $services = Service::with('customers')->latest()->get();

        return Inertia::render('Services/Index', [
            'services' => $services
        ]);
    }

    /**
     * Yeni paket yarat (Fayl yükləmə ilə).
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:255',
            'description' => 'nullable|string',
            'price'       => 'required|numeric|min:0',
            'image'       => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048', // Artıq fayl gözləyirik
        ]);

        // Əgər şəkil yüklənibsə
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('services', 'public');
            $validated['image'] = '/storage/' . $path;
        }

        Service::create($validated);

        return Redirect::route('services.index')->with('success', 'Paket uğurla yaradıldı.');
    }

    /**
     * Paketi sil.
     */
  public function destroy(Service $service) 
{
    // Əgər paketin şəkli varsa, fiziki olaraq yaddaşdan da silirik
    if ($service->image) {
        $oldPath = str_replace('/storage/', '', $service->image);
        \Illuminate\Support\Facades\Storage::disk('public')->delete($oldPath);
    }

    $service->delete();

    return back()->with('success', 'Paket silindi.');
}

    /**
     * Paketi yenilə.
     */
    public function update(Request $request, Service $service)
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:255',
            'description' => 'nullable|string',
            'price'       => 'required|numeric|min:0',
            'image'       => 'nullable', // Fayl və ya string ola bilər
        ]);

        if ($request->hasFile('image')) {
            // Köhnə şəkli sil
            if ($service->image) {
                $oldPath = str_replace('/storage/', '', $service->image);
                Storage::disk('public')->delete($oldPath);
            }
            // Yenisini yüklə
            $path = $request->file('image')->store('services', 'public');
            $validated['image'] = '/storage/' . $path;
        }

        $service->update($validated);

        return Redirect::route('services.index')->with('success', 'Paket yeniləndi.');
    }
}