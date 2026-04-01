import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';
import {
    PlusIcon,
    TrashIcon,
    FireIcon,
    RocketLaunchIcon,
    StarIcon,
    XMarkIcon,
    UsersIcon,
    CurrencyDollarIcon,
    ArrowRightIcon,
    PhotoIcon,
    CheckCircleIcon
} from '@heroicons/react/24/solid';
import { useState } from 'react';

export default function Index({ auth, services }) {
    const [showModal, setShowModal] = useState(false);
    const [selectedService, setSelectedService] = useState(null);
    const [isPanelOpen, setIsPanelOpen] = useState(false);

    const { data, setData, post, processing, reset } = useForm({
        name: '',
        description: '',
        price: '',
        image: null,
    });

    const getPackageStyles = (name) => {
        const lowerName = name.toLowerCase();
        if (lowerName.includes('start')) return { icon: <FireIcon className="h-8 w-8 text-orange-500" />, color: 'border-orange-500/20' };
        if (lowerName.includes('studio')) return { icon: <RocketLaunchIcon className="h-8 w-8 text-blue-500" />, color: 'border-blue-500/30' };
        if (lowerName.includes('max')) return { icon: <StarIcon className="h-8 w-8 text-purple-500" />, color: 'border-purple-500/40' };
        return { icon: <RocketLaunchIcon className="h-8 w-8 text-gray-500" />, color: 'border-white/5' };
    };

    const openDetails = (service) => {
        setSelectedService(service);
        setIsPanelOpen(true);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('services.store'), {
            forceFormData: true,
            onSuccess: () => {
                reset();
                setShowModal(false);
            },
        });
    };

    const deleteService = (e, id) => {
        e.stopPropagation();
        if (confirm('Bu paketi tamamilə silmək istədiyinizə əminsiniz?')) {
            router.delete(route('services.destroy', id), {
                onSuccess: () => {
                    if (isPanelOpen) setIsPanelOpen(false);
                }
            });
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-200 uppercase italic tracking-widest">Xidmət Paketləri</h2>}
        >
            <Head title="Xidmətlər" />

            <div className="py-12 bg-[#0a0c14] min-h-screen px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
                        <div className="text-center md:text-left">
                            <h3 className="text-4xl font-black text-white tracking-tighter uppercase italic">Media Planları</h3>
                            <p className="text-gray-500 mt-2 font-medium">Sistemdəki bütün xidmət və paketləri idarə edin.</p>
                        </div>
                        <button
                            onClick={() => setShowModal(true)}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-[1.5rem] font-black flex items-center gap-3 transition-all shadow-2xl shadow-blue-500/20 active:scale-95"
                        >
                            <PlusIcon className="h-6 w-6" /> YENİ PAKET YARAT
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {services.map((service) => {
                            const styles = getPackageStyles(service.name);
                            return (
                                <div key={service.id} className={`bg-[#12141c] rounded-[3rem] p-1 border ${styles.color} overflow-hidden group hover:shadow-3xl transition-all duration-500 flex flex-col relative`}>
                                    <div className="h-56 w-full relative overflow-hidden rounded-t-[2.8rem]">
                                        <img
                                            src={service.image || 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800'}
                                            className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-700"
                                            alt={service.name}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#12141c] via-[#12141c]/20 to-transparent"></div>
                                        
                                        <div className="absolute top-6 left-6 bg-white/5 backdrop-blur-xl p-3 rounded-2xl border border-white/10">
                                            {styles.icon}
                                        </div>

                                        <button 
                                            onClick={(e) => deleteService(e, service.id)}
                                            className="absolute top-6 right-6 p-3 bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white rounded-2xl transition-all border border-red-500/20 shadow-2xl shadow-red-500/30"
                                        >
                                            <TrashIcon className="h-5 w-5" />
                                        </button>

                                        <div className="absolute bottom-6 right-8 text-right">
                                            <span className="text-4xl font-black text-white">{Math.floor(service.price)}₼</span>
                                            <p className="text-gray-400 text-[10px] uppercase font-black tracking-widest">aylıq</p>
                                        </div>
                                    </div>

                                    <div className="p-8 pt-4 flex-grow flex flex-col">
                                        <h4 className="text-2xl font-bold text-white tracking-tight mb-2">{service.name}</h4>
                                        <p className="text-gray-500 text-sm italic mb-8 line-clamp-2 leading-relaxed">
                                            {service.description || 'Bu paket üçün təsvir qeyd edilməyib.'}
                                        </p>
                                        
                                        <button 
                                            onClick={() => openDetails(service)}
                                            className="w-full py-5 bg-white/5 hover:bg-blue-600 text-white rounded-[1.8rem] font-black transition-all border border-white/5 hover:border-blue-500 uppercase italic text-sm tracking-widest"
                                        >
                                            DETALLAR VƏ ABUNƏLƏR
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Yeni Paket Modalı - HEIGHT VE PADDING OPTIMALLASDIRILDI */}
            {showModal && (
                <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-in zoom-in-95 duration-300">
                    <div className="bg-[#12141c] border border-white/10 w-full max-w-md rounded-[2.5rem] shadow-3xl overflow-hidden">
                        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5 relative overflow-hidden">
                             <div className="absolute top-0 right-0 w-32 h-30 bg-blue-600/10 blur-3xl -mr-16 -mt-16 rounded-full"></div>
                            <h3 className="text-white font-black text-lg italic uppercase relative z-10">YENİ PAKET YARAT</h3>
                            <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-white p-2 bg-white/5 rounded-full transition-colors relative z-10"><XMarkIcon className="h-5 w-5" /></button>
                        </div>
                        <form onSubmit={submit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-gray-400 text-[10px] font-black uppercase tracking-widest mb-1.5 ml-2">Paket Adı</label>
                                <input 
                                    type="text" 
                                    placeholder="Məsələn: Sine-Studio" 
                                    className="w-full bg-[#0a0c14] border-white/5 rounded-2xl text-white py-3 px-5 text-sm focus:ring-blue-600 focus:border-blue-600 outline-none transition-all placeholder:text-gray-700" 
                                    onChange={e => setData('name', e.target.value)} 
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-gray-400 text-[10px] font-black uppercase tracking-widest mb-1.5 ml-2">Aylıq Qiymət (₼)</label>
                                <input 
                                    type="number" 
                                    placeholder="Qiymət daxil edin" 
                                    className="w-full bg-[#0a0c14] border-white/5 rounded-2xl text-white py-3 px-5 text-sm focus:ring-blue-600 outline-none transition-all placeholder:text-gray-700" 
                                    onChange={e => setData('price', e.target.value)} 
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-gray-400 text-[10px] font-black uppercase tracking-widest mb-1.5 ml-2">Paket Poster Şəkli</label>
                                <input 
                                    type="file" 
                                    id="file-upload" 
                                    className="hidden" 
                                    onChange={e => setData('image', e.target.files[0])} 
                                    accept="image/*"
                                />
                                <label 
                                    htmlFor="file-upload" 
                                    className={`flex flex-col items-center justify-center w-full h-28 bg-[#0a0c14] border-2 border-dashed ${data.image ? 'border-blue-500' : 'border-white/10'} rounded-[1.5rem] text-gray-400 cursor-pointer hover:bg-white/5 transition-all group`}
                                >
                                    {data.image ? (
                                        <div className="flex flex-col items-center">
                                            <CheckCircleIcon className="h-8 w-8 text-blue-500 mb-1" />
                                            <p className="text-white font-bold text-[10px] truncate max-w-[150px]">{data.image.name}</p>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center">
                                            <PhotoIcon className="h-7 w-7 text-gray-600 mb-1 group-hover:scale-110 transition-transform" />
                                            <p className="text-blue-500 font-bold text-[10px]">Şəkil seçin</p>
                                            <p className="text-[9px] text-gray-600 uppercase tracking-tighter">PNG, JPG UP TO 10MB</p>
                                        </div>
                                    )}
                                </label>
                            </div>

                            <div>
                                <label className="block text-gray-400 text-[10px] font-black uppercase tracking-widest mb-1.5 ml-2">Təsvir</label>
                                <textarea 
                                    placeholder="Paket haqqında qısa məlumat..." 
                                    className="w-full bg-[#0a0c14] border-white/5 rounded-2xl text-white py-3 px-5 min-h-[80px] text-sm focus:ring-blue-600 outline-none transition-all placeholder:text-gray-700 resize-none" 
                                    onChange={e => setData('description', e.target.value)} 
                                />
                            </div>

                            <button 
                                type="submit" 
                                disabled={processing} 
                                className="w-full bg-blue-600 text-white font-black py-4 rounded-[1.5rem] shadow-xl shadow-blue-500/20 italic uppercase tracking-tighter hover:bg-blue-700 transition-all disabled:opacity-50 active:scale-[0.98] text-sm"
                            >
                                {processing ? 'YÜKLƏNİR...' : 'PAKETİ SİSTEMƏ ƏLAVƏ ET'}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Slide-over Panel */}
            {isPanelOpen && selectedService && (
                <div className="fixed inset-0 z-[60] overflow-hidden">
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" onClick={() => setIsPanelOpen(false)} />
                    <div className="fixed inset-y-0 right-0 pl-10 max-w-full flex">
                        <div className="w-screen max-w-md animate-in slide-in-from-right duration-500">
                            <div className="h-full flex flex-col bg-[#0a0c14] shadow-2xl border-l border-white/10">
                                <div className="p-8 border-b border-white/5 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-3xl -mr-16 -mt-16 rounded-full"></div>
                                    <div className="flex items-center justify-between mb-8 relative z-10">
                                        <h2 className="text-2xl font-black text-white italic tracking-tighter uppercase">{selectedService.name}</h2>
                                        <button onClick={() => setIsPanelOpen(false)} className="p-2 bg-white/5 rounded-full text-gray-400 hover:text-white transition-all">
                                            <XMarkIcon className="h-6 w-6" />
                                        </button>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 relative z-10">
                                        <div className="bg-white/5 p-4 rounded-3xl border border-white/5">
                                            <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Abunəçilər</p>
                                            <div className="flex items-center gap-2 mt-1">
                                                <UsersIcon className="h-5 w-5 text-blue-500" />
                                                <span className="text-xl font-bold text-white">{selectedService.customers?.length || 0}</span>
                                            </div>
                                        </div>
                                        <div className="bg-white/5 p-4 rounded-3xl border border-white/5">
                                            <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Ümumi Gəlir</p>
                                            <div className="flex items-center gap-2 mt-1">
                                                <CurrencyDollarIcon className="h-5 w-5 text-green-500" />
                                                <span className="text-xl font-bold text-white">{(selectedService.customers?.length || 0) * selectedService.price}₼</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex-1 overflow-y-auto p-8">
                                    <h3 className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6">Paketə Bağlı Müştərilər</h3>
                                    <div className="space-y-4">
                                        {selectedService.customers?.length > 0 ? (
                                            selectedService.customers.map((customer) => (
                                                <div key={customer.id} className="flex items-center justify-between p-5 bg-white/5 rounded-[1.5rem] border border-white/5 hover:border-blue-500/50 transition-all group">
                                                    <div className="flex items-center gap-4">
                                                        <div className="h-10 w-10 rounded-xl bg-blue-600/20 border border-blue-500/20 flex items-center justify-center font-black text-blue-500 text-xs">
                                                            {customer.name.charAt(0)}
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-bold text-white">{customer.name}</p>
                                                            <p className="text-[10px] text-gray-500 italic uppercase tracking-tighter">İD: #{customer.id}</p>
                                                        </div>
                                                    </div>
                                                    <ArrowRightIcon className="h-4 w-4 text-gray-600 group-hover:text-blue-500 transition-all translate-x-0 group-hover:translate-x-1" />
                                                </div>
                                            ))
                                        ) : (
                                            <div className="text-center py-12">
                                                <UsersIcon className="h-12 w-12 text-gray-800 mx-auto mb-4" />
                                                <p className="text-gray-600 text-sm italic">Hələlik heç bir abunəçi tapılmadı.</p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="p-8 border-t border-white/5 bg-white/5">
                                    <button 
                                        onClick={(e) => deleteService(e, selectedService.id)}
                                        className="w-full py-4 bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white rounded-2xl font-black hover:scale-95 transition-all uppercase text-xs italic tracking-[0.2em] border border-red-500/20"
                                    >
                                        PAKETİ TAMAMİLƏ SİL
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}