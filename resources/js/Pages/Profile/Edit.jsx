import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import { motion } from 'framer-motion';

export default function Edit({ mustVerifyEmail, status }) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter">
                    Profil <span className="text-blue-500 font-black">Tənzimləmələri</span>
                </h2>
            }
        >
            <Head title="Profil" />

            <div className="py-12 bg-[#08090f] min-h-screen">
                <div className="mx-auto max-w-7xl space-y-8 sm:px-6 lg:px-8">
                    
                    {/* Profil Məlumatları */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-[#11131f] border border-white/5 p-8 shadow-2xl sm:rounded-[2.5rem] overflow-hidden"
                    >
                        <UpdateProfileInformationForm
                            mustVerifyEmail={mustVerifyEmail}
                            status={status}
                            className="max-w-xl"
                        />
                    </motion.div>

                    {/* Şifrə Yeniləmə */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-[#11131f] border border-white/5 p-8 shadow-2xl sm:rounded-[2.5rem] overflow-hidden"
                    >
                        <UpdatePasswordForm className="max-w-xl" />
                    </motion.div>

                    {/* Hesabı Silmə (Daha diqqətçəkən sərhəd ilə) */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-[#11131f] border border-red-500/10 p-8 shadow-2xl sm:rounded-[2.5rem] overflow-hidden"
                    >
                        <DeleteUserForm className="max-w-xl" />
                    </motion.div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}