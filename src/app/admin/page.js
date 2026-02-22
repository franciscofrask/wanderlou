import db from '@/lib/db';
import { AdminStatsGrid } from '@/components/admin/AdminStatsGrid';

// Componente de servidor (Server Component) para cargar datos iniciales seguros
export default async function AdminDashboard() {
    let stats = { posts: 0, destinations: 0, messages: 0 };

    try {
        const [[postsRes]] = await db.query("SELECT COUNT(*) as count FROM content_items WHERE content_type = 'post'");
        const [[destinationsRes]] = await db.query("SELECT COUNT(*) as count FROM countries WHERE is_active = 1");
        const [[messagesRes]] = await db.query("SELECT COUNT(*) as count FROM contact_messages WHERE status = 'new'");

        stats.posts = postsRes.count;
        stats.destinations = destinationsRes.count;
        stats.messages = messagesRes.count;
    } catch (err) {
        console.error("Error fetching admin stats:", err);
    }

    return <AdminStatsGrid stats={stats} />;
}
