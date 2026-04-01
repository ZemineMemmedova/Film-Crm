import DangerButton from '@/Components/DangerButton';
import InputError from '@/Components/InputError';
import Modal from '@/Components/Modal';
import { useForm } from '@inertiajs/react';
import { useRef, useState } from 'react';

export default function DeleteUserForm({ className = '' }) {
    const [confirmingUserDeletion, setConfirmingUserDeletion] = useState(false);
    const passwordInput = useRef();

    const {
        data,
        setData,
        delete: destroy,
        processing,
        reset,
        errors,
        clearErrors,
    } = useForm({
        password: '',
    });

    const confirmUserDeletion = () => {
        setConfirmingUserDeletion(true);
    };

    const deleteUser = (e) => {
        e.preventDefault();

        destroy(route('profile.destroy'), {
            preserveScroll: true,
            onSuccess: () => closeModal(),
            onError: () => passwordInput.current.focus(),
            onFinish: () => reset(),
        });
    };

    const closeModal = () => {
        setConfirmingUserDeletion(false);
        clearErrors();
        reset();
    };

    return (
        <section className={`space-y-6 ${className}`}>
            <header>
                <h2 className="text-xl font-black text-white italic uppercase tracking-tighter">
                    Hesabı <span className="text-red-500">Sil</span>
                </h2>
                <p className="mt-2 text-sm text-gray-500 font-medium leading-relaxed">
                    Hesabınız silindikdən sonra bütün resurslarınız və məlumatlarınız birdəfəlik silinəcək. 
                    Davam etməzdən əvvəl saxlamaq istədiyiniz məlumatları yükləyin.
                </p>
            </header>

            <button
                onClick={confirmUserDeletion}
                className="px-6 py-3 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl font-black uppercase italic tracking-widest text-[11px] hover:bg-red-500 hover:text-white transition-all duration-300 shadow-lg shadow-red-500/5"
            >
                Hesabı Tamamilə Sil
            </button>

            <Modal show={confirmingUserDeletion} onClose={closeModal}>
                <form onSubmit={deleteUser} className="p-8 bg-[#11131f] border border-white/5 rounded-[2rem]">
                    <h2 className="text-xl font-black text-white italic uppercase tracking-tighter">
                        Hesabınızı silməyə <span className="text-red-500 font-black">əminsiniz?</span>
                    </h2>

                    <p className="mt-4 text-sm text-gray-400 font-medium leading-relaxed">
                        Bu əməliyyat geri qaytarıla bilməz. Hesabınızı silmək istədiyinizi təsdiqləmək üçün lütfən şifrənizi daxil edin.
                    </p>

                    <div className="mt-8">
                        <label className="block text-[10px] font-black uppercase text-gray-500 mb-2 ml-1 tracking-widest">
                            Şifrəniz
                        </label>
                        <input
                            id="password"
                            type="password"
                            name="password"
                            ref={passwordInput}
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className="w-full bg-black/40 border border-white/5 rounded-2xl py-3 px-4 text-white focus:border-red-500 focus:ring-1 focus:ring-red-500/50 transition-all placeholder:text-gray-700 shadow-inner"
                            autoFocus
                            placeholder="••••••••"
                        />
                        <InputError message={errors.password} className="mt-2 text-xs font-bold text-red-500" />
                    </div>

                    <div className="mt-8 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={closeModal}
                            className="px-6 py-3 rounded-xl font-black uppercase italic tracking-widest text-[11px] text-gray-500 hover:text-white transition-colors"
                        >
                            Ləğv Et
                        </button>

                        <button
                            disabled={processing}
                            className={`px-8 py-3 rounded-xl font-black uppercase italic tracking-widest text-[11px] transition-all duration-300
                                ${processing ? 'bg-gray-800 text-gray-500' : 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-500/30 active:scale-95'}`}
                        >
                            {processing ? 'Silinir...' : 'Hesabı Sil'}
                        </button>
                    </div>
                </form>
            </Modal>
        </section>
    );
}