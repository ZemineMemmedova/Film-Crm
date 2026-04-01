import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function Index({ auth, movies, filters }) {
    // Axtarış sözünü saxlamaq üçün state
    const [search, setSearch] = useState(filters.search || '');

    // Axtarış funksiyası (Yazdıqca filtrasiya üçün)
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (search !== (filters.search || '')) {
                router.get(route('movies.index'), { search: search }, { 
                    preserveState: true, 
                    replace: true, 
                    preserveScroll: true 
                });
            }
        }, 300);

        return () => clearTimeout(delayDebounceFn);
    }, [search]);

    // Status rəngləri və stilləri
    const getStatusStyle = (status) => {
        switch (status) {
            case 'watched': return 'bg-green-500/20 text-green-400 border-green-500/50';
            case 'rented': return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
            default: return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
        }
    };

    const handleStatusChange = (id, newStatus) => {
        router.patch(route('movies.update', id), {
            status: newStatus
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-200 leading-tight">Filmlər</h2>}
        >
            <Head title="Movies" />

            <div className="py-6 md:py-12 bg-[#0f111a] min-h-screen px-3 sm:px-6">
                <div className="max-w-7xl mx-auto">
                    
                    {/* Axtarış Bölməsi */}
                    <div className="mb-8 max-w-md mx-auto md:mx-0">
                        <div className="relative group">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500 group-focus-within:text-blue-500 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </span>
                            <input
                                type="text"
                                placeholder="Film və ya janr axtar..."
                                className="w-full bg-[#161926] border border-gray-800 rounded-2xl py-3 pl-10 pr-4 text-white focus:border-blue-500 focus:ring-0 transition-all shadow-2xl placeholder:text-gray-600"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    {(!movies || movies.length === 0) ? (
                        <div className="py-20 text-center text-gray-400 px-4 bg-[#161926] rounded-3xl border border-dashed border-gray-800">
                            Axtarışa uyğun və ya bazada heç bir film tapılmadı.
                        </div>
                    ) : (
                        /* Grid: Mobildə 2 sütun (grid-cols-2) */
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
                            {movies.map((movie) => (
                                <div
                                    key={movie.id}
                                    className="bg-[#161926] border border-gray-800 rounded-xl overflow-hidden hover:border-blue-500 transition-all duration-300 group flex flex-col relative"
                                >
                                    {/* Film Posteri */}
                                    <div className="relative h-44 sm:h-64 md:h-80 overflow-hidden">
                                        <img
                                            src={`/posters/${movie.poster}`}
                                            className="w-full h-full object-cover md:group-hover:scale-110 transition-transform duration-500"
                                            alt={movie.title}
                                            onError={(e) => {
                                                e.target.src = "https://via.placeholder.com/300x450?text=No+Poster";
                                            }}
                                        />
                                        
                                        {/* Status Badge */}
                                        <div className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 z-10">
                                            <span className={`
                                                px-1.5 py-0.5 md:px-3 md:py-1 
                                                rounded-md font-bold border uppercase
                                                text-[7px] sm:text-[10px] md:text-xs 
                                                tracking-tighter md:tracking-normal
                                                shadow-lg backdrop-blur-sm
                                                ${getStatusStyle(movie.status)}
                                                whitespace-nowrap overflow-hidden text-ellipsis
                                            `}>
                                                {movie.status || 'N/A'}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Film Detalları */}
                                    <div className="p-2.5 md:p-4 flex flex-col flex-grow">
                                        <h3 className="text-white font-bold text-[10px] sm:text-sm md:text-lg mb-0.5 md:mb-1 truncate">
                                            {movie.title}
                                        </h3>
                                        <p className="text-gray-400 text-[8px] sm:text-[11px] md:text-sm mb-2 md:mb-4">
                                            {movie.genre}
                                        </p>

                                        {/* Status Yeniləmə Seçimi */}
                                        <div className="mt-auto flex flex-col gap-0.5 md:gap-2">
                                            <label className="text-[7px] md:text-[10px] text-gray-500 uppercase tracking-tighter">
                                                Update Status
                                            </label>
                                            <select
                                                value={movie.status}
                                                onChange={(e) => handleStatusChange(movie.id, e.target.value)}
                                                className="bg-[#1c2030] text-gray-300 border-gray-700 rounded-md 
                                                    text-[9px] sm:text-xs 
                                                    w-full sm:w-auto md:w-auto lg:w-auto
                                                    max-w-[200px] md:max-w-[250px] lg:max-w-[300px] 
                                                    min-w-[150px] py-1 px-1 sm:px-2
                                                    focus:ring-0 focus:border-blue-500 outline-none
                                                    !appearance-none sm:appearance-auto"
                                                style={{ maxWidth: "100px", width: "auto", minWidth: "100px", overflow: "hidden !important" }}
                                            >
                                                <option value="watchlist">Watchlist</option>
                                                <option value="watched">Watched</option>
                                                <option value="rented">Rented</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}