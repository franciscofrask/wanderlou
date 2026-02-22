'use client';

import { useEffect, useState } from 'react';
import { Box, Button, Group, Stack, Textarea, TextInput, Title, Loader, Notification, FileInput, Text } from '@mantine/core';
import { IconCheck, IconX, IconUser, IconPhoto } from '@tabler/icons-react';

export default function AdminProfile() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [notification, setNotification] = useState(null);

    // Form State
    const [formData, setFormData] = useState({
        display_name: '',
        title: '',
        excerpt: '',
        body_markdown: '',
        avatar_url: ''
    });

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await fetch('/api/admin/profile');
                if (res.ok) {
                    const data = await res.json();
                    setFormData({
                        display_name: data.user.display_name || '',
                        title: data.bio.title || '',
                        excerpt: data.bio.excerpt || '',
                        body_markdown: data.bio.body_markdown || '',
                        avatar_url: data.bio.avatar_url || ''
                    });
                } else {
                    showNotification('Error', 'No se pudieron cargar tus datos.', 'red', IconX);
                }
            } catch (error) {
                showNotification('Error', 'Ocurrió un error de red.', 'red', IconX);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setNotification(null);

        try {
            const res = await fetch('/api/admin/profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                showNotification('Guardado', 'Tu perfil ha sido actualizado exitosamente.', 'teal', IconCheck);
            } else {
                const data = await res.json();
                showNotification('Error', data.error || 'Ocurrió un error al guardar.', 'red', IconX);
            }
        } catch (error) {
            showNotification('Error', 'Error de red al intentar guardar.', 'red', IconX);
        } finally {
            setSaving(false);
        }
    };

    const showNotification = (title, message, color, Icon) => {
        setNotification({ title, message, color, icon: <Icon size={20} /> });
        // Auto-close after 5 seconds for success
        if (color === 'teal') {
            setTimeout(() => setNotification(null), 5000);
        }
    };

    if (loading) {
        return (
            <Box p="xl" style={{ display: 'flex', justifyContent: 'center' }}>
                <Loader color="primary.5" />
            </Box>
        );
    }

    return (
        <Box p="md" maw={800}>
            {notification && (
                <Notification
                    title={notification.title}
                    color={notification.color}
                    icon={notification.icon}
                    onClose={() => setNotification(null)}
                    mb="xl"
                >
                    {notification.message}
                </Notification>
            )}

            <Title order={1} ff="var(--font-serif)" size="h2" mb="xl">
                Configuración del Perfil
            </Title>

            <form onSubmit={handleSubmit}>
                <Stack gap="xl">
                    <Box>
                        <Title order={3} size="h4" mb="sm" fw={600}>Información Básica</Title>
                        <Stack gap="md">
                            <TextInput
                                label="Nombre a mostrar"
                                description="Este es el nombre que verán los visitantes del blog."
                                value={formData.display_name}
                                onChange={(e) => handleChange('display_name', e.currentTarget.value)}
                                required
                                leftSection={<IconUser size={16} />}
                            />
                            <TextInput
                                label="Enlace de la Foto de Perfil (URL)"
                                description="Pega el enlace de internet donde está albergada tu foto."
                                value={formData.avatar_url}
                                onChange={(e) => handleChange('avatar_url', e.currentTarget.value)}
                                placeholder="https://ejemplo.com/mifoto.jpg"
                                leftSection={<IconPhoto size={16} />}
                            />
                        </Stack>
                    </Box>

                    <Box>
                        <Title order={3} size="h4" mb="sm" fw={600}>Biografía del Blog</Title>
                        <Text size="sm" c="dimmed" mb="md">
                            Estos datos llenarán la tarjeta de "About Me" en la barra lateral del Home y la página completa de Perfil.
                        </Text>
                        <Stack gap="md">
                            <TextInput
                                label="Título Corto"
                                placeholder="Ej: Hi, I'm Sarah!"
                                value={formData.title}
                                onChange={(e) => handleChange('title', e.currentTarget.value)}
                            />
                            <Textarea
                                label="Descripción Corta (Sidebar)"
                                placeholder="Welcome to my field notes! I'm a nature enthusiast..."
                                value={formData.excerpt}
                                onChange={(e) => handleChange('excerpt', e.currentTarget.value)}
                                minRows={3}
                                autosize
                            />
                            <Textarea
                                label="Biografía Completa (Página Principal)"
                                placeholder="Cuéntale a tu audiencia tu historia completa..."
                                value={formData.body_markdown}
                                onChange={(e) => handleChange('body_markdown', e.currentTarget.value)}
                                minRows={8}
                                autosize
                                description="Puedes escribir en formato Markdown."
                            />
                        </Stack>
                    </Box>

                    <Group justify="flex-end" mt="md">
                        <Button type="submit" color="primary.5" loading={saving} size="md">
                            Guardar Cambios
                        </Button>
                    </Group>
                </Stack>
            </form>
        </Box>
    );
}
