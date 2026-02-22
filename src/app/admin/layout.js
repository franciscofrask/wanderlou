import { getServerSession } from 'next-auth/next';
import { redirect } from 'next/navigation';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { AdminShell } from '@/components/admin/AdminShell';

export const metadata = {
    title: 'Admin Dashboard | Roots & Routes',
};

export default async function AdminLayout({ children }) {
    // Verificamos en el servidor si hay sesión activa para proteger toda la ruta /admin
    const session = await getServerSession(authOptions);

    if (!session) {
        redirect('/autenticacion/ingresar');
    }

    return (
        <AdminShell>
            {children}
        </AdminShell>
    );
}
