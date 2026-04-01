import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { 
    TvIcon, 
    UsersIcon, 
    ClockIcon, 
    CheckBadgeIcon, 
    ArrowTrendingUpIcon,
    ChevronRightIcon
} from '@heroicons/react/24/outline';

export default function Dashboard({ auth, stats, recentWatched }) {
    
    const cards = [
        { name: 'Cəmi Filmlər', value: stats.total_movies, icon: TvIcon, color: 'text-blue-500', bg: 'bg-blue-500/10' },
        { name: 'Müştərilər', value: stats.total_customers, icon: UsersIcon, color: 'text-purple-500', bg: 'bg-purple-500/10' }, // Dinamik rəqəm burada tətbiq olundu
        { name: 'Kirayədə (Rented)', value: stats.rented_count, icon: ClockIcon, color: 'text-orange-500', bg: 'bg-orange-500/10' },
        { name: 'İzlənilib (Watched)', value: stats.watched_count, icon: CheckBadgeIcon, color: 'text-green-500', bg: 'bg-green-500/10' },
    ];

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <h2 className="font-semibold text-xl text-gray-200 leading-tight tracking-tight">
                    İdarə etmə paneli
                    </h2>
                </div>
            }
        >
            <Head title="Dashboard" />

            <div className="py-8 bg-[#0f111a] min-h-screen px-4 sm:px-6 lg:px-8 font-sans">
                <div className="max-w-7xl mx-auto space-y-8">
                    
                    {/* 1. Üst Statistika Kartları */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                        {cards.map((item) => (
                            <div key={item.name} className="bg-[#161926] border border-gray-800 p-6 rounded-2xl hover:border-gray-700 transition-all group">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-gray-400 text-xs md:text-sm font-medium uppercase tracking-wider">{item.name}</p>
                                        <h3 className="text-white text-2xl md:text-3xl font-bold mt-1 tracking-tight">{item.value}</h3>
                                    </div>
                                    <div className={`p-3 rounded-xl transition-transform group-hover:scale-110 duration-300 ${item.bg}`}>
                                        <item.icon className={`h-6 w-6 md:h-8 md:w-8 ${item.color}`} />
                                    </div>
                                </div>
                                <div className="mt-4 flex items-center text-xs text-gray-500">
                                    <ArrowTrendingUpIcon className="h-3 w-3 text-green-500 mr-1" />
                                    <span className="text-green-500 font-medium">+5%</span>
                                    <span className="ml-2 italic tracking-tighter text-[10px]">keçən aydan</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        
                        {/* 2. Sol Tərəf: Watched List (İzlənilənlər Siyahısı) */}
                        <div className="lg:col-span-2 bg-[#161926] border border-gray-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col h-full">
                            <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-[#1c2030]/30">
                                <div className="flex items-center gap-2">
                                    <CheckBadgeIcon className="h-5 w-5 text-green-500" />
                                    <h3 className="text-white font-bold text-lg tracking-tight">Son İzlənilənlər</h3>
                                </div>
                                <Link 
                                    href={route('movies.index')} 
                                    className="text-blue-500 text-xs font-semibold hover:text-blue-400 flex items-center gap-1 transition-colors"
                                >
                                    Hamısına Bax <ChevronRightIcon className="h-3 w-3" />
                                </Link>
                            </div>

                            {/* SCROLL TƏTBİQ OLUNAN HİSSƏ */}
                            <div className="p-6 overflow-y-auto max-h-[300px] scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-transparent hover:scrollbar-thumb-gray-700">
                                {recentWatched && recentWatched.length > 0 ? (
                                    <div className="space-y-4">
                                        {recentWatched.map((movie) => (
                                            <div 
                                                key={movie.id} 
                                                className="flex items-center justify-between p-3 rounded-xl hover:bg-[#1c2030] transition-all border border-transparent hover:border-gray-700 group"
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className="relative">
                                                        <img 
                                                            src={`/posters/${movie.poster}`} 
                                                            className="h-14 w-11 object-cover rounded-md shadow-lg border border-gray-800"
                                                            alt={movie.title}
                                                            onError={(e) => { e.target.src = "https://via.placeholder.com/100x150?text=Film"; }}
                                                        />
                                                        <div className="absolute -bottom-1 -right-1 bg-green-500 h-3 w-3 rounded-full border-2 border-[#161926] shadow-sm"></div>
                                                    </div>
                                                    <div>
                                                        <p className="text-white font-semibold text-sm group-hover:text-blue-400 transition-colors tracking-tight line-clamp-1">
                                                            {movie.title}
                                                        </p>
                                                        <p className="text-gray-500 text-xs mt-0.5">{movie.genre}</p>
                                                    </div>
                                                </div>
                                                <div className="text-right flex-shrink-0">
                                                    <span className="text-green-500 text-[10px] font-bold uppercase tracking-widest bg-green-500/10 px-2 py-1 rounded">
                                                        İzlənilib
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center justify-center py-16 text-center">
                                        <div className="bg-gray-800/30 p-4 rounded-full mb-4">
                                            <TvIcon className="h-10 w-10 text-gray-600" />
                                        </div>
                                        <p className="text-gray-400 text-sm italic">Hələlik heç bir fəaliyyət yoxdur.</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* 3. Sağ Tərəf: Film Əlavə Et Bloku */}
                        <div className="space-y-6 flex flex-col justify-start">
                            <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden group">
                                <div className="relative z-10">
                                    <h3 className="text-2xl font-black mb-3 leading-tight tracking-tight">Yeni Film?</h3>
                                    <p className="text-blue-100 text-xs opacity-80 mb-8 leading-relaxed">
                                        Sistemə yeni filmlər əlavə edərək kolleksiyanı genişləndir.
                                    </p>
                                    <Link 
                                        href={route('movies.create')} 
                                        className="bg-white text-blue-700 font-bold py-3.5 px-6 rounded-xl hover:bg-gray-100 hover:shadow-lg transition-all block text-center text-sm shadow-md"
                                    >
                                        Film Əlavə Et
                                    </Link>
                                </div>
                                <div className="absolute -top-10 -right-10 h-32 w-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all duration-700"></div>
                                <div className="absolute -bottom-10 -left-10 h-24 w-24 bg-indigo-500/20 rounded-full blur-xl"></div>
                            </div>

                            {/* Sürətli Keçidlər */}
                            <div className="bg-[#161926] border border-gray-800 rounded-2xl p-6">
                                <h4 className="text-white font-bold text-xs mb-4 tracking-widest uppercase opacity-50">Sürətli Menyu</h4>
                                <div className="space-y-3">
                                    <Link href="/profile" className="flex items-center justify-between text-gray-400 hover:text-white transition-colors text-xs p-2 hover:bg-[#1c2030] rounded-lg">
                                        <span>Hesab Tənzimləmələri</span>
                                        <ChevronRightIcon className="h-3 w-3" />
                                    </Link>
                                    <Link href="/movies" className="flex items-center justify-between text-gray-400 hover:text-white transition-colors text-xs p-2 hover:bg-[#1c2030] rounded-lg">
                                        <span>Film Explorer</span>
                                        <ChevronRightIcon className="h-3 w-3" />
                                    </Link>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}