import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

export default function Index({ auth, todos }) {
    const { data, setData, post, processing, reset } = useForm({
        title: '',
        priority: 'medium',
        status: 'pending'
    });

    // Statik tapşırıqları idarə etmək üçün state (Finish basanda silinməsi üçün)
    const [activeStaticTodos, setActiveStaticTodos] = useState([
        { id: 's1', title: 'CRM Layihəsinin strukturunu qoru', status: 'pending', priority: 'high' },
        { id: 's2', title: 'Elif xanımın məlumatlarının yenilənməsi', status: 'in_progress', priority: 'medium' },
        { id: 's3', title: 'Frontend Web Development proqramını tamamla', status: 'done', priority: 'high' }
    ]);

    // Bütün tapşırıqları birləşdiririk
    const allTodos = [...activeStaticTodos, ...(todos || [])];

    const submit = (e) => {
        e.preventDefault();
        post(route('todos.store'), {
            onSuccess: () => reset('title'),
        });
    };

    // "Finish" funksiyası - həm silir, həm də statusu tamamlayır
    const handleFinish = (id) => {
        const stringId = id.toString();

        if (stringId.startsWith('s')) {
            // Statik tapşırığı ekrandan silirik
            setActiveStaticTodos(prev => prev.filter(t => t.id !== id));
        } else {
            // Bazadan gələn tapşırığı həm silirik, həm də bazada yeniləyirik
            // Qeyd: Əgər tam silmək istəyirsənsə route('todos.destroy', id) istifadə edə bilərsən
            router.delete(route('todos.destroy', id), { preserveScroll: true });
        }
    };

    const columns = [
        { id: 'pending', title: 'PENDING', color: 'bg-[#ff9f0a]', shadow: 'shadow-[#ff9f0a]/20', text: 'text-[#ff9f0a]' },
        { id: 'in_progress', title: 'IN PROGRESS', color: 'bg-[#0a84ff]', shadow: 'shadow-[#0a84ff]/20', text: 'text-[#0a84ff]' },
        { id: 'done', title: 'DONE', color: 'bg-[#30d158]', shadow: 'shadow-[#30d158]/20', text: 'text-[#30d158]' }
    ];

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="To-Do Board" />
            <div className="py-12 bg-[#08090f] min-h-screen text-gray-300 font-sans">
                <div className="max-w-[1400px] mx-auto px-4">
                    
                    {/* Giriş Formu */}
                    <div className="mb-14 max-w-3xl mx-auto">
                        <form onSubmit={submit} className="flex flex-col md:flex-row gap-3 p-3 bg-[#11131f] rounded-3xl border border-white/5 shadow-2xl items-center">
                            <input
                                type="text"
                                placeholder="Nə planlaşdırırsınız?.."
                                className="flex-1 bg-transparent border-none text-white focus:ring-0 font-bold placeholder:text-gray-700 px-4"
                                value={data.title}
                                onChange={e => setData('title', e.target.value)}
                                required
                            />
                            
                            <div className="flex gap-2 p-1 bg-black/20 rounded-2xl">
                                <select 
                                    className="bg-transparent border-none text-[10px] font-black uppercase text-gray-400 focus:ring-0 cursor-pointer"
                                    value={data.status}
                                    onChange={e => setData('status', e.target.value)}
                                >
                                    <option value="pending">Pending</option>
                                    <option value="in_progress">In Progress</option>
                                    <option value="done">Done</option>
                                </select>

                                <select 
                                    className="bg-transparent border-none text-[10px] font-black uppercase text-gray-400 focus:ring-0 cursor-pointer"
                                    value={data.priority}
                                    onChange={e => setData('priority', e.target.value)}
                                >
                                    <option value="high">High</option>
                                    <option value="medium">Medium</option>
                                    <option value="low">Low</option>
                                </select>

                                <button 
                                    disabled={processing}
                                    className="bg-[#2463eb] hover:bg-[#3b82f6] text-white h-10 w-10 rounded-xl font-black transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center active:scale-95"
                                >
                                    +
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Sütunlar */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {columns.map((col) => (
                            <div key={col.id} className="bg-[#11131f]/50 rounded-[2.5rem] p-6 min-h-[600px] border border-white/5 backdrop-blur-sm">
                                <div className="flex items-center justify-between mb-8 px-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`h-2 w-2 rounded-full ${col.color} animate-pulse`}></div>
                                        <h3 className={`font-black uppercase italic text-xs tracking-[0.2em] ${col.text}`}>{col.title}</h3>
                                    </div>
                                    <span className="bg-white/5 text-gray-500 px-3 py-1 rounded-full text-[10px] font-black">
                                        {allTodos.filter(t => t.status === col.id).length}
                                    </span>
                                </div>

                                <div className="space-y-4">
                                    <AnimatePresence mode="popLayout">
                                        {allTodos.filter(t => t.status === col.id).map((todo) => (
                                            <motion.div
                                                key={todo.id}
                                                layout
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, scale: 0.9 }}
                                                className="group bg-[#161926] p-5 h-auto min-h-[110px] rounded-3xl border border-white/5 shadow-xl hover:border-white/10 transition-all relative overflow-hidden flex flex-col justify-between"
                                            >
                                                {/* Prioritet Yan Xətti */}
                                                <div className={`absolute left-0 top-6 w-1 h-8 rounded-r-full ${
                                                    todo.priority === 'high' ? 'bg-red-500' : 
                                                    todo.priority === 'medium' ? 'bg-yellow-500' : 'bg-blue-500'
                                                }`} />

                                                <p className="text-gray-200 font-bold text-sm mb-4 pl-2 break-words whitespace-pre-wrap leading-relaxed">
                                                    {todo.title}
                                                </p>

                                                {/* Yalnız Finish Düyməsi */}
                                                <div className="flex justify-start pt-3 border-t border-white/5 mt-auto">
                                                    <button 
                                                        onClick={() => handleFinish(todo.id)}
                                                        className="text-[9px] font-black uppercase text-gray-500 hover:text-[#30d158] transition-all flex items-center gap-1 group-hover:tracking-widest"
                                                    >
                                                        <span className="text-lg leading-none">✓</span> Finish Task
                                                    </button>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}