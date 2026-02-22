'use client';

import { useEffect, useState } from 'react';
import { signOut } from 'next-auth/react';
import { Box, Container, Loader, Paper, Stack, Text, Title } from '@mantine/core';

export default function CerrarSesion() {
    const [status, setStatus] = useState('signing_out');

    useEffect(() => {
        const performSignOut = async () => {
            try {
                // signOut redirige por defecto a la página principal o a la página configurada
                // Le pasamos redirect: true y callbackUrl: '/' para asegurarnos de que vaya al inicio
                await signOut({ redirect: true, callbackUrl: '/' });
            } catch (error) {
                console.error("Error al cerrar sesión", error);
                setStatus('error');
            }
        };

        performSignOut();
    }, []);

    return (
        <Box bg="var(--mantine-color-gray-0)" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Container size="xs" w="100%">
                <Paper radius="md" p="xl" withBorder style={{ boxShadow: '0 10px 40px -10px rgba(0,0,0,0.1)' }} ta="center">
                    <Stack gap="md" align="center">
                        {status === 'signing_out' ? (
                            <>
                                <Loader color="primary.5" size="lg" />
                                <Title order={2} ff="var(--font-serif)" size={24} c="var(--text-main)">
                                    Cerrando sesión...
                                </Title>
                                <Text c="dimmed" size="sm">
                                    Por favor espera un momento.
                                </Text>
                            </>
                        ) : (
                            <>
                                <Title order={2} ff="var(--font-serif)" size={24} c="red">
                                    Ocurrió un error
                                </Title>
                                <Text c="dimmed" size="sm">
                                    No pudimos cerrar tu sesión automáticamente. Por favor intenta de nuevo.
                                </Text>
                            </>
                        )}
                    </Stack>
                </Paper>
            </Container>
        </Box>
    );
}
