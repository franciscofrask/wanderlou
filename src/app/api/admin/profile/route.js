import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import db from '@/lib/db';

export async function GET(req) {
    const session = await getServerSession(authOptions);

    if (!session) {
        return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    try {
        // 1. Obtener datos del usuario (admin_users)
        const [userRows] = await db.query(
            'SELECT display_name, email FROM admin_users WHERE id = ?',
            [session.user.id]
        );

        if (userRows.length === 0) {
            return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 });
        }

        const user = userRows[0];

        // 2. Obtener la biografía y avatar (content_items slug 'autor-perfil' y content_media)
        const [profilePageRows] = await db.query(
            `SELECT id, title, excerpt, body_markdown 
             FROM content_items 
             WHERE slug = 'autor-perfil' AND content_type = 'page' AND deleted_at IS NULL LIMIT 1`
        );

        let bioData = {
            title: '',
            excerpt: '',
            body_markdown: '',
            avatar_url: ''
        };

        if (profilePageRows.length > 0) {
            const profilePage = profilePageRows[0];
            bioData.title = profilePage.title || '';
            bioData.excerpt = profilePage.excerpt || '';
            bioData.body_markdown = profilePage.body_markdown || '';

            // Obtener avatar (la imagen con rol 'cover' asociada a este page)
            const [mediaRows] = await db.query(
                `SELECT m.public_url 
                 FROM content_media cm
                 JOIN media_assets m ON m.id = cm.media_id
                 WHERE cm.content_id = ? AND cm.role = 'cover' LIMIT 1`,
                [profilePage.id]
            );

            if (mediaRows.length > 0) {
                bioData.avatar_url = mediaRows[0].public_url || '';
            }
        }

        return NextResponse.json({
            user: {
                display_name: user.display_name,
                email: user.email,
            },
            bio: bioData
        });

    } catch (error) {
        console.error("Error fetching profile:", error);
        return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
    }
}

export async function PUT(req) {
    const session = await getServerSession(authOptions);

    if (!session) {
        return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
    }

    try {
        const body = await req.json();
        const { display_name, title, excerpt, body_markdown, avatar_url } = body;

        // Validaciones básicas
        if (!display_name) {
            return NextResponse.json({ error: 'El nombre es requerido' }, { status: 400 });
        }

        await db.query('START TRANSACTION');

        // 1. Actualizar nombre de usuario
        await db.query(
            'UPDATE admin_users SET display_name = ? WHERE id = ?',
            [display_name, session.user.id]
        );

        // 2. Manejar la página de perfil en content_items
        const [profilePageRows] = await db.query(
            `SELECT id FROM content_items WHERE slug = 'autor-perfil' AND content_type = 'page' AND deleted_at IS NULL LIMIT 1`
        );

        let profileContentId;

        if (profilePageRows.length === 0) {
            // No existe, crearla
            // Using logic derived from sp_content_create but inline for exact control over 'page' type manually
            const [insertResult] = await db.query(
                `INSERT INTO content_items (content_type, status, slug, title, excerpt, body_markdown, created_by, updated_by) 
                 VALUES ('page', 'published', 'autor-perfil', ?, ?, ?, ?, ?)`,
                [title || '', excerpt || '', body_markdown || '', session.user.id, session.user.id]
            );
            profileContentId = insertResult.insertId;
        } else {
            // Ya existe, actualizar
            profileContentId = profilePageRows[0].id;
            await db.query(
                `UPDATE content_items 
                 SET title = ?, excerpt = ?, body_markdown = ?, updated_by = ? 
                 WHERE id = ?`,
                [title || '', excerpt || '', body_markdown || '', session.user.id, profileContentId]
            );
        }

        // 3. Manejar el Avatar URL
        // In travel_blog.sql, media is stored in media_assets and linked in content_media.
        // We will insert/update a media_asset of type 'other' (or external) with the public url, 
        // and link it as 'cover' in content_media.
        if (avatar_url) {
            // Check if there is already an avatar for this page
            const [existingMediaLinks] = await db.query(
                `SELECT media_id FROM content_media WHERE content_id = ? AND role = 'cover'`,
                [profileContentId]
            );

            let mediaId;

            if (existingMediaLinks.length > 0) {
                mediaId = existingMediaLinks[0].media_id;
                // Update existing media URL
                await db.query(
                    `UPDATE media_assets SET public_url = ? WHERE id = ?`,
                    [avatar_url, mediaId]
                );
            } else {
                // Insert new media asset
                const [mediaInsertRes] = await db.query(
                    `INSERT INTO media_assets (storage_provider, storage_key, public_url, mime_type, size_bytes, created_by)
                     VALUES ('local', 'avatar-url', ?, 'image/jpeg', 0, ?)`,
                    [avatar_url, session.user.id]
                );
                mediaId = mediaInsertRes.insertId;

                // Link the media to the content_item
                await db.query(
                    `INSERT INTO content_media (content_id, media_id, role, sort_order) 
                     VALUES (?, ?, 'cover', 1)`,
                    [profileContentId, mediaId]
                );
            }
        }

        await db.query('COMMIT');

        return NextResponse.json({ success: true, message: 'Perfil actualizado exitosamente' });

    } catch (error) {
        await db.query('ROLLBACK');
        console.error("Error updating profile:", error);
        return NextResponse.json({ error: 'Error interno del servidor al actualizar' }, { status: 500 });
    }
}
