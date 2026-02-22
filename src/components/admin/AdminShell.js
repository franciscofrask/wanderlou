'use client';

import { AppShell, Burger, Group, NavLink, Box, Text, Avatar, useMantineColorScheme, ActionIcon, ScrollArea } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconDashboard, IconUserCircle, IconMapPins, IconArticle, IconSettings, IconLogout, IconSun, IconMoon } from '@tabler/icons-react';
import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
    { icon: IconDashboard, label: 'Dashboard', href: '/admin' },
    { icon: IconUserCircle, label: 'Mi Perfil', href: '/admin/profile' },
    { icon: IconMapPins, label: 'Destinos', href: '/admin/destinations' },
    { icon: IconArticle, label: 'Publicaciones', href: '/admin/posts' },
];

export function AdminShell({ children }) {
    const [opened, { toggle }] = useDisclosure();
    const { colorScheme, toggleColorScheme } = useMantineColorScheme();
    const pathname = usePathname();
    const { data: session } = useSession();

    const isDark = colorScheme === 'dark';

    return (
        <AppShell
            header={{ height: 60 }}
            navbar={{ width: 250, breakpoint: 'sm', collapsed: { mobile: !opened } }}
            padding="md"
            bg={isDark ? 'var(--mantine-color-dark-8)' : 'var(--mantine-color-gray-0)'}
        >
            <AppShell.Header>
                <Group h="100%" px="md" justify="space-between">
                    <Group>
                        <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
                        <Text ff="var(--font-serif)" fw={700} fs="italic" size="lg" c={isDark ? 'white' : 'var(--text-main)'}>
                            Roots & Routes Admin
                        </Text>
                    </Group>

                    <Group>
                        <ActionIcon variant="default" onClick={toggleColorScheme} size="lg" radius="xl">
                            {isDark ? <IconSun size={18} /> : <IconMoon size={18} />}
                        </ActionIcon>
                    </Group>
                </Group>
            </AppShell.Header>

            <AppShell.Navbar p="md">
                <AppShell.Section grow component={ScrollArea}>
                    <Box mb="xl">
                        {navItems.map((item) => (
                            <NavLink
                                component={Link}
                                href={item.href}
                                key={item.label}
                                active={pathname === item.href}
                                label={item.label}
                                leftSection={<item.icon size={20} stroke={1.5} />}
                                variant="filled"
                                color="primary.5"
                                style={{ borderRadius: '0.5rem', marginBottom: '0.25rem' }}
                                fw={500}
                            />
                        ))}
                    </Box>
                </AppShell.Section>

                <AppShell.Section>
                    <Box pt="md" style={{ borderTop: `1px solid ${isDark ? 'var(--mantine-color-dark-4)' : 'var(--mantine-color-gray-3)'}` }}>
                        <Group wrap="nowrap" mb="sm">
                            <Avatar radius="xl" color="primary.5" />
                            <Box style={{ flex: 1, minWidth: 0 }}>
                                <Text size="sm" fw={500} truncate>
                                    {session?.user?.nombre || 'Admin'}
                                </Text>
                                <Text size="xs" c="dimmed" truncate>
                                    {session?.user?.mail || ''}
                                </Text>
                            </Box>
                        </Group>
                        <NavLink
                            onClick={() => signOut({ callbackUrl: '/' })}
                            label="Cerrar sesión"
                            leftSection={<IconLogout size={20} stroke={1.5} />}
                            color="red"
                            variant="subtle"
                            style={{ borderRadius: '0.5rem' }}
                            fw={500}
                        />
                    </Box>
                </AppShell.Section>
            </AppShell.Navbar>

            <AppShell.Main>
                {children}
            </AppShell.Main>
        </AppShell>
    );
}
