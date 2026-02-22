'use client';

import { Box, Card, Grid, Group, Stack, Text, Title } from '@mantine/core';
import { IconArticle, IconMapPins, IconUsers } from '@tabler/icons-react';
import Link from 'next/link';

export function AdminStatsGrid({ stats }) {
    const statCards = [
        { title: 'Publicaciones (Posts)', value: stats.posts, icon: IconArticle, color: 'blue', link: '/admin/posts' },
        { title: 'Destinos Activos', value: stats.destinations, icon: IconMapPins, color: 'teal', link: '/admin/destinations' },
        { title: 'Mensajes Nuevos', value: stats.messages, icon: IconUsers, color: 'grape', link: '/admin' },
    ];

    return (
        <Box p="md">
            <Stack gap="xl">
                <Box>
                    <Title order={1} ff="var(--font-serif)" size="h2" mb="xs">
                        Resumen del Sitio
                    </Title>
                    <Text c="dimmed">
                        Bienvenido al panel de administración de Roots & Routes.
                    </Text>
                </Box>

                <Grid>
                    {statCards.map((stat, i) => (
                        <Grid.Col span={{ base: 12, sm: 4 }} key={i}>
                            <Link href={stat.link} style={{ textDecoration: 'none' }}>
                                <Card shadow="sm" padding="lg" radius="md" withBorder _hover={{ borderColor: 'var(--mantine-color-primary-5)' }}>
                                    <Group justify="space-between" mt="md" mb="xs">
                                        <Text fw={500} c="var(--text-main)">{stat.title}</Text>
                                        <stat.icon size={28} color={`var(--mantine-color-${stat.color}-6)`} stroke={1.5} />
                                    </Group>
                                    <Text size="xl" fw={700} ff="var(--font-serif)" c="var(--text-main)">
                                        {stat.value}
                                    </Text>
                                </Card>
                            </Link>
                        </Grid.Col>
                    ))}
                </Grid>
            </Stack>
        </Box>
    );
}
