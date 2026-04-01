import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react'; // Link əlavə olundu

export default function Create({ auth }) {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        genre: '',
        status: 'watchlist',
        poster: null,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('movies.store'));
    };

    return (
        <AuthenticatedLayout user={auth.user} header={<h2 className="text-white">Yeni Film Əlavə Et</h2>}>
            <Head title="Add Movie" />

            <div className="py-12 bg-[#0f111a] min-h-screen">
                <div className="max-w-2xl mx-auto sm:px-6 lg:px-8">
                    
                    {/* Form konteynerinə 'relative' əlavə etdik ki, X düyməsi onun küncünə yapışsın */}
                    <form onSubmit={handleSubmit} className="bg-[#161926] p-8 rounded-2xl border border-gray-800 space-y-6 relative">
                        
                        {/* Çıxış (X) Düyməsi */}
                        <Link 
                            href={route('dashboard')} 
                            className="absolute top-4 right-4 text-gray-500 hover:text-red-500 bg-gray-800/20 p-2 rounded-lg transition-all border border-transparent hover:border-red-500/20"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </Link>

                        <h3 className="text-white text-lg font-bold mb-4">Film Məlumatları</h3>
                        
                        {/* Film Adı */}
                        <div>
                            <label className="block text-gray-400 text-sm mb-2">Film Adı</label>
                            <input 
                                type="text" 
                                className="w-full bg-[#1c2030] border-gray-700 rounded-lg text-white p-3 focus:border-blue-500 outline-none transition-all"
                                value={data.title}
                                placeholder="Məsələn: Star Wars"
                                onChange={e => setData('title', e.target.value)}
                            />
                            {errors.title && <div className="text-red-500 text-xs mt-1">{errors.title}</div>}
                        </div>

                        {/* Janr */}
                        <div>
                            <label className="block text-gray-400 text-sm mb-2">Janr</label>
                            <input 
                                type="text" 
                                className="w-full bg-[#1c2030] border-gray-700 rounded-lg text-white p-3 focus:border-blue-500 outline-none transition-all"
                                value={data.genre}
                                placeholder="Məsələn: Sci-Fi Adventure"
                                onChange={e => setData('genre', e.target.value)}
                            />
                        </div>

                        {/* Poster Yükləmə */}
                        <div>
                            <label className="block text-gray-400 text-sm mb-2 font-medium">Poster Şəkli</label>
                            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-700 border-dashed rounded-xl hover:border-blue-500 transition-colors">
                                <div className="space-y-1 text-center">
                                    <svg className="mx-auto h-12 w-12 text-gray-500" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <div className="flex text-sm text-gray-400">
                                        <label className="relative cursor-pointer bg-transparent rounded-md font-semibold text-blue-500 hover:text-blue-400 focus-within:outline-none">
                                            <span>Şəkil seçin</span>
                                            <input 
                                                type="file" 
                                                className="sr-only" 
                                                onChange={e => setData('poster', e.target.files[0])} 
                                            />
                                        </label>
                                    </div>
                                    <p className="text-xs text-gray-500">
                                        {data.poster ? data.poster.name : 'PNG, JPG up to 10MB'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <button 
                            disabled={processing}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-900/20 active:scale-[0.98]"
                        >
                            {processing ? 'Gözləyin...' : 'Filmi Yadda Saxla'}
                        </button>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}