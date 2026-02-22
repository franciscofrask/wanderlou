'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Box, Button, Container, Group, Paper, PasswordInput, Stack, Text, TextInput, Title } from '@mantine/core';
import { IconLock, IconUser } from '@tabler/icons-react';
import Link from 'next/link';

export default function Ingresar() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            // El backend de NextAuth espera que los datos se pasen como un string JSON en la propiedad "datos"
            // según la configuración personalizada proveída previamente.
            const userDatos = JSON.stringify({
                mail: email,
                password: password,
            });

            const res = await signIn('credentials', {
                datos: userDatos,
                redirect: false,
            });

            if (res?.error) {
                setError('Credenciales inválidas. Por favor, intenta de nuevo.');
            } else {
                router.push('/');
                // Opcional: router.refresh() si quieres forzar ruteo desde el servidor.
            }
        } catch (err) {
            setError('Ocurrió un error inesperado al iniciar sesión.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box bg="var(--mantine-color-gray-0)" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Container size="xs" w="100%">
                <Paper radius="md" p="xl" withBorder style={{ boxShadow: '0 10px 40px -10px rgba(0,0,0,0.1)' }}>
                    <Stack gap="xl">
                        <Box ta="center">
                            <Text ff="var(--font-serif)" size="xs" fw={700} c="primary.5" style={{ textTransform: 'uppercase', letterSpacing: '0.1em' }} mb={4}>
                                Portal Seguro
                            </Text>
                            <Title order={1} ff="var(--font-serif)" size={28} c="var(--text-main)">
                                Iniciar Sesión
                            </Title>
                        </Box>

                        <form onSubmit={handleSubmit}>
                            <Stack gap="md">
                                <TextInput
                                    label="Correo Electrónico"
                                    placeholder="usuario@ejemplo.com"
                                    leftSection={<IconUser size={16} />}
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.currentTarget.value)}
                                    size="md"
                                />

                                <PasswordInput
                                    label="Contraseña"
                                    placeholder="Tu contraseña secreta"
                                    leftSection={<IconLock size={16} />}
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.currentTarget.value)}
                                    size="md"
                                />

                                {error && (
                                    <Text c="red" size="sm" ta="center">
                                        {error}
                                    </Text>
                                )}

                                <Button
                                    type="submit"
                                    color="primary.5"
                                    size="md"
                                    radius="md"
                                    fullWidth
                                    loading={loading}
                                    mt="md"
                                >
                                    INGRESAR
                                </Button>
                            </Stack>
                        </form>
                    </Stack>

                    <Group justify="center" mt="xl">
                        <Text component={Link} href="/" size="sm" c="dimmed" style={{ textDecoration: 'none' }} _hover={{ color: 'primary.5' }}>
                            ← Volver al inicio
                        </Text>
                    </Group>
                </Paper>
            </Container>
        </Box>
    );
}
