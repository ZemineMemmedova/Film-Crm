<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use App\Models\Service;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Redirect;

class CustomerController extends Controller
{
    /**
     * Müştəri siyahısını və mövcud xidmətləri göstərir.
     */
    public function index()
    {
        // Müştəriləri onlara bağlı xidmətlərlə (services) birlikdə gətiririk
        $customers = Customer::with('services')->latest()->get();
        
        // Paket seçim siyahısı üçün bütün xidmətləri gətiririk
        $services = Service::all();

        return Inertia::render('Customers/Index', [
            'customers' => $customers,
            'services'  => $services
        ]);
    }

    public function create()
    {
        return Inertia::render('Customers/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'  => 'required|string|max:255',
            'email' => 'required|email|unique:customers,email',
            'phone' => 'nullable|string|max:20',
        ]);

        Customer::create($validated);

        return Redirect::route('customers.index')->with('success', 'Müştəri əlavə edildi.');
    }

    /**
     * Müştəriyə paket (Service) təyin edən yeni metod.
     */
    public function assignService(Request $request, Customer $customer)
    {
        $request->validate([
            'service_id' => 'required|exists:services,id'
        ]);

        // sync() köhnə paketi silib yenisini yazır (birdən çox paket olmasın deyə)
        $customer->services()->sync([$request->service_id]);

        return back()->with('success', 'Paket təyin edildi.');
    }

    public function destroy(Customer $customer)
    {
        $customer->delete();
        return Redirect::back()->with('success', 'Müştəri silindi.');
    }
}