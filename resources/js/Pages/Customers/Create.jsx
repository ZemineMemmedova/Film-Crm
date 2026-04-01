import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';

export default function Create({ auth }) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        phone: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('customers.store'));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-200 leading-tight">Yeni Müştəri Əlavə Et</h2>}
        >
            <Head title="Yeni Müştəri" />

            <div className="py-12 bg-[#0f111a] min-h-screen">
                <div className="max-w-md mx-auto px-4">
                    <div className="bg-[#161926] p-8 rounded-2xl border border-gray-800 shadow-2xl relative">
                        
                        {/* ÇIXIŞ (X) DÜYMƏSİ - Sağ yuxarı küncdə */}
                        <Link 
                            href={route('customers.index')}
                            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 text-gray-400 hover:bg-red-500 hover:text-white transition-all font-bold"
                        >
                            ✕
                        </Link>

                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <label className="block text-gray-400 text-sm mb-2">Ad Soyad</label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="w-full bg-[#0f111a] border border-gray-800 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                                    placeholder="Məs: Zəminə Məmmədova"
                                />
                                {errors.name && <div className="text-red-500 text-xs mt-1">{errors.name}</div>}
                            </div>

                            <div>
                                <label className="block text-gray-400 text-sm mb-2">E-poçt Ünvanı</label>
                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className="w-full bg-[#0f111a] border border-gray-800 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                                    placeholder="misal@mail.com"
                                />
                                {errors.email && <div className="text-red-500 text-xs mt-1">{errors.email}</div>}
                            </div>

                            <div>
                                <label className="block text-gray-400 text-sm mb-2">Telefon Nömrəsi</label>
                                <input
                                    type="text"
                                    value={data.phone}
                                    onChange={(e) => setData('phone', e.target.value)}
                                    className="w-full bg-[#0f111a] border border-gray-800 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                                    placeholder="+994 -- --- -- --"
                                />
                            </div>

                            <div className="flex gap-3 pt-2">
                                {/* Ləğv Et Düyməsi */}
                                <Link
                                    href={route('customers.index')}
                                    className="flex-1 text-center py-3 rounded-xl border border-gray-800 text-gray-400 hover:bg-gray-800 transition-all font-bold text-sm"
                                >
                                    Ləğv Et
                                </Link>

                                {/* Qeyd Et Düyməsi */}
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="flex-[2] bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold text-sm transition-all shadow-lg shadow-blue-900/20 disabled:opacity-50"
                                >
                                    {processing ? 'Yadda saxlanılır...' : 'Müştərini Qeyd Et'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}