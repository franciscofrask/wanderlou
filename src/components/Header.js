'use client';

import { Group, Box, Text, Button, ActionIcon, Avatar, Container, useMantineColorScheme, Menu } from '@mantine/core';
import { IconMenu2, IconMoon, IconSun, IconLogout, IconUserCircle } from '@tabler/icons-react';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

export function Header() {
    const { colorScheme, toggleColorScheme } = useMantineColorScheme();
    const { data: session, status } = useSession();

    return (
        <Box
            component="header"
            pos="sticky"
            top={0}
            style={{ zIndex: 100, backdropFilter: 'blur(10px)' }}
            bg={colorScheme === 'dark' ? 'rgba(42, 46, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)'}
            bd={`1px solid ${colorScheme === 'dark' ? '#2A2E2A' : '#e5e7eb'}`}
            py="md"
        >
            <Container size="xl" px="md">
                <Group justify="space-between" align="center" wrap="nowrap">
                    {/* Logo & Brand */}
                    <Group gap="sm" wrap="nowrap" component={Link} href="/" style={{ textDecoration: 'none' }}>
                        <Box
                            w={40} h={40}
                            style={{ borderRadius: '50%', backgroundColor: 'rgba(95, 113, 97, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        >
                            <Text c="primary.5" span><span className="material-symbols-outlined" style={{ fontSize: 24 }}>forest</span></Text>
                        </Box>
                        <Text ff="var(--font-serif)" fw={700} fs="italic" size="xl" c={colorScheme === 'dark' ? 'white' : 'var(--text-main)'}>
                            Roots & Routes
                        </Text>
                    </Group>

                    {/* Desktop Nav */}
                    <Group gap="xl" visibleFrom="lg">
                        <Text component={Link} href="/" size="sm" fw={600} c="dimmed" style={{ textDecoration: 'none', transition: 'color 0.2s' }} _hover={{ color: 'primary.5' }}>Home</Text>
                        <Text component={Link} href="/planner" size="sm" fw={600} c="primary.5" style={{ textDecoration: 'none', transition: 'color 0.2s', borderBottom: '2px solid var(--mantine-color-primary-5)' }}>Planner</Text>
                        <Text component={Link} href="/destinations" size="sm" fw={600} c="dimmed" style={{ textDecoration: 'none', transition: 'color 0.2s' }}>Destinations</Text>
                        <Text component={Link} href="/itineraries" size="sm" fw={600} c="dimmed" style={{ textDecoration: 'none', transition: 'color 0.2s' }}>Hiking Trails</Text>
                        <Text component={Link} href="#" size="sm" fw={600} c="dimmed" style={{ textDecoration: 'none', transition: 'color 0.2s' }}>Eco-Travel</Text>
                        <Text component={Link} href="/post" size="sm" fw={600} c="dimmed" style={{ textDecoration: 'none', transition: 'color 0.2s' }}>Journal</Text>
                    </Group>

                    {/* User Actions */}
                    <Group gap="sm" wrap="nowrap">
                        <ActionIcon variant="default" onClick={toggleColorScheme} size="lg" radius="xl" visibleFrom="sm">
                            {colorScheme === 'dark' ? <IconSun size={18} /> : <IconMoon size={18} />}
                        </ActionIcon>
                        <Button radius="xl" color="primary.5" fw={700} shadow="md" visibleFrom="sm">
                            Subscribe
                        </Button>

                        <Menu shadow="md" width={200} position="bottom-end">
                            <Menu.Target>
                                <Box w={40} h={40} style={{ borderRadius: '50%', overflow: 'hidden', border: '2px solid white', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', cursor: 'pointer' }}>
                                    <Avatar src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKz0Z2HzoaQ5yWx7SzmmmeKw_sA8G4rG6lAegGq8TAYIUAUEystnqcLZb5cLRGDMtBZY9K_scH72kmbM3uXpoxp180u-Jt_v4GLEqciJiqUU7gg9NOR0jpJOEmRxv64W7n7bV-B5v0V5AAo7THBY-8EgnS8GNKAEn5p4b7Up1VpL6uwLrxkVE57XpLhu8cVT3I2AdXYkW2_9jvypuhIyPxNLBjs7ombpex280e2aICaMTAws8kJHmG46qAbyzONJw9Ts93OtORb7g" alt="Profile" w="100%" h="100%" />
                                </Box>
                            </Menu.Target>

                            <Menu.Dropdown>
                                {status === 'authenticated' ? (
                                    <>
                                        <Menu.Label>Logueado como {session.user.nombre}</Menu.Label>
                                        <Menu.Item component={Link} href="/profile" leftSection={<IconUserCircle size={14} />}>
                                            Mi Perfil
                                        </Menu.Item>
                                        <Menu.Divider />
                                        <Menu.Item
                                            color="red"
                                            leftSection={<IconLogout size={14} />}
                                            onClick={() => signOut({ callbackUrl: '/' })}
                                        >
                                            Cerrar sesión
                                        </Menu.Item>
                                    </>
                                ) : (
                                    <>
                                        <Menu.Item component={Link} href="/profile" leftSection={<IconUserCircle size={14} />}>
                                            Ver Perfil Autor
                                        </Menu.Item>
                                    </>
                                )}
                            </Menu.Dropdown>
                        </Menu>

                        <ActionIcon variant="subtle" size="lg" hiddenFrom="lg" c={colorScheme === 'dark' ? 'white' : 'var(--text-main)'}>
                            <IconMenu2 />
                        </ActionIcon>
                    </Group>
                </Group>
            </Container>
        </Box>
    );
}
