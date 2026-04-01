import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';

// 'services' prop-u əlavə edildi ki, paketləri select-də göstərə bilək
export default function Index({ auth, customers, services }) { 
    const { delete: destroy, processing } = useForm();

    const handleDelete = (id) => {
        if (confirm('Bu müştərini silmək istədiyinizə əminsiniz? Bu geri qaytarıla bilməz.')) {
            destroy(route('customers.destroy', id), {
                preserveScroll: true,
            });
        }
    };

    // Paketi müştəriyə bağlamaq üçün funksiya
    const handleAssignService = (customerId, serviceId) => {
        router.post(route('customers.assignService', customerId), {
            service_id: serviceId
        }, { preserveScroll: true });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="font-semibold text-xl text-gray-200 leading-tight tracking-tight italic uppercase">
                    Müştəri Portfeli
                </h2>
            }
        >
            <Head title="Müştərilər" />

            <div className="py-8 bg-[#0a0c14] min-h-screen px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    
                    <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
                        <div>
                            <h3 className="text-3xl font-black text-white tracking-tighter uppercase italic drop-shadow-md">
                                Müştəri Bazası
                            </h3>
                            <p className="text-gray-500 text-sm mt-1 font-medium italic">
                                Sistemdə olan bütün aktiv abunəçilərin siyahısı
                            </p>
                        </div>
                        <Link
                            href={route('customers.create')}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-[1.2rem] font-black text-xs uppercase tracking-widest transition-all shadow-2xl shadow-blue-500/20 active:scale-95 flex items-center gap-2"
                        >
                            <span>+</span> Yeni Müştəri Əlavə Et
                        </Link>
                    </div>

                    <div className="bg-[#12141c] border border-white/5 rounded-[2rem] overflow-hidden shadow-3xl">
                        
                        {/* MOBİL GÖRÜNÜŞ */}
                        <div className="block sm:hidden">
                            {customers.length > 0 ? customers.map((c) => (
                                <div key={c.id} className="p-6 border-b border-white/5 relative bg-gradient-to-br from-transparent to-blue-500/5 group">
                                    <button 
                                        onClick={() => handleDelete(c.id)}
                                        disabled={processing}
                                        className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-xl border border-red-500/20 transition-all font-bold disabled:opacity-50"
                                    >
                                        ✕
                                    </button>

                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="h-14 w-14 rounded-2xl bg-blue-600 flex items-center justify-center text-white text-xl font-black shadow-lg shadow-blue-600/30">
                                            {c.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="text-white font-bold text-lg leading-tight group-hover:text-blue-400 transition-colors">{c.name}</p>
                                           <select 
    className="mt-2 bg-[#1a1d29] text-blue-400 border border-white/10 rounded-lg font-black uppercase text-[10px] appearance-none focus:ring-0 focus:border-blue-500 block w-full p-2"
    onChange={(e) => handleAssignService(c.id, e.target.value)}
    value={c.services?.[0]?.id || ''}
>
    {/* Option-ların rəngini qara etmək lazımdır ki, açılan siyahı oxunsun */}
    <option value="" className="bg-[#12141c] text-gray-400">PAKET TƏYİN ET</option>
    {services.map(s => (
        <option key={s.id} value={s.id} className="bg-[#12141c] text-white">
            {s.name}
        </option>
    ))}
</select>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-3 bg-black/20 p-4 rounded-2xl border border-white/5">
                                        <div className="flex items-center gap-3 text-gray-400 text-xs">
                                            <span className="text-blue-500 font-bold italic">@</span> 
                                            <span className="truncate">{c.email}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-gray-400 text-xs">
                                            <span className="text-green-500 font-bold italic">#</span> 
                                            <span>{c.phone || 'Qeyd yoxdur'}</span>
                                        </div>
                                    </div>
                                </div>
                            )) : (
                                <div className="p-20 text-center text-gray-600 italic text-sm uppercase tracking-widest font-black opacity-20">
                                    Məlumat Tapılmadı
                                </div>
                            )}
                        </div>

                        {/* DESKTOP GÖRÜNÜŞ */}
                        <div className="hidden sm:block overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-white/5 text-gray-500 text-[10px] uppercase font-black tracking-[0.3em] border-b border-white/5 italic">
                                    <tr>
                                        <th className="p-6">Müştəri Profili</th>
                                        <th className="p-6">Rəqəmsal Əlaqə</th>
                                        <th className="p-6">Aktiv Paket</th> {/* Yeni sütun başlığı */}
                                        <th className="p-6">Status</th>
                                        <th className="p-6 text-right">İşləmlər</th>
                                    </tr>
                                </thead>
                                <tbody className="text-gray-300 divide-y divide-white/5">
                                    {customers.map((c) => (
                                        <tr key={c.id} className="hover:bg-white/5 transition-all group">
                                            <td className="p-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="h-10 w-10 rounded-xl bg-gray-800 flex items-center justify-center text-xs font-black border border-white/10 group-hover:border-blue-500/50 group-hover:text-blue-500 transition-all">
                                                        {c.name.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="font-bold text-white group-hover:text-blue-400 transition-colors">{c.name}</span>
                                                        <span className="text-[9px] text-gray-600 tracking-widest uppercase font-black mt-0.5">Müştəri ID: #{c.id}</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-6">
                                                <div className="flex flex-col gap-1.5">
                                                    <span className="text-xs text-gray-300 font-medium">{c.email}</span>
                                                    <span className="text-[10px] text-gray-600 italic">{c.phone || 'Telefon qeyd edilməyib'}</span>
                                                </div>
                                            </td>
                                            <td className="p-6">
                                                {/* Paket Seçim Menyusu */}
                                                <select 
                                                    className="bg-[#0a0c14] border border-white/5 text-blue-500 text-[10px] font-black uppercase rounded-xl focus:ring-0 focus:border-blue-500/50 block w-full p-2"
                                                    onChange={(e) => handleAssignService(c.id, e.target.value)}
                                                    value={c.services?.[0]?.id || ''}
                                                >
                                                    <option value="">Paket Seçin</option>
                                                    {services?.map((s) => (
                                                        <option key={s.id} value={s.id}>{s.name} - {s.price}₼</option>
                                                    ))}
                                                </select>
                                            </td>
                                            <td className="p-6">
                                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-[9px] font-black uppercase tracking-widest border border-green-500/20">
                                                    <span className="h-1 w-1 rounded-full bg-green-500"></span>
                                                    Aktiv
                                                </span>
                                            </td>
                                            <td className="p-6 text-right">
                                                <button 
                                                    onClick={() => handleDelete(c.id)}
                                                    disabled={processing}
                                                    className="px-4 py-2 text-[10px] font-black uppercase tracking-tighter bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-xl transition-all border border-red-500/10 disabled:opacity-50"
                                                >
                                                    {processing ? '...' : 'SİSTEMDƏN SİL'}
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="mt-8 text-center">
                        <p className="text-gray-700 text-[10px] font-black uppercase tracking-[0.5em] italic">
                            Film Media CRM © 2026 - Müştəri İdarəetmə Modulu
                        </p>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}