'use client';

import { Header } from '../../components/Header';
import { Box, Group, SegmentedControl, Text, Title, Paper, Badge, Timeline, ActionIcon, Avatar, Button, useMantineColorScheme, ScrollArea } from '@mantine/core';
import { IconCamera, IconHome, IconHeart, IconDots, IconSun, IconCloud, IconMapPinPlus } from '@tabler/icons-react';
import classes from './page.module.css';

export default function Planner() {
    const { colorScheme } = useMantineColorScheme();
    const isDark = colorScheme === 'dark';

    const timelineItems = [
        {
            title: 'Big Sur',
            icon: IconCamera,
            color: 'teal',
            weather: { temp: '72°F', icon: IconSun, color: 'orange' },
            desc: 'Must see McWay Falls. The lighting is perfect around 4pm for that golden hour...',
            images: [
                'https://lh3.googleusercontent.com/aida-public/AB6AXuC7So42Ddt0j8u8uYSb4lTOp70oK-HI7DD9d7pelkLN4QfKdrJzKoZfg8JCpmqkfk2t5hRpdsVJR6IH-siKTeAlouQDh5vwG8KenJ8FAZ0eoSUZWDPYZzceGt4_Z0Gez5sTneC-UHtm4S91OfySGn4P_B6CtFvCDrLwrq6IeR4TFqXccXCC6md-AbiTO6X5M8hrkwiUtLHavdR1_NeaCUvjoE62Hr74SCIppqzke71zSvrsn9HC7d3ouOa9MwHX-f0vAALLHn3u7gs',
                'https://lh3.googleusercontent.com/aida-public/AB6AXuDFmZUAfN0fisUhigBFxJrtF9SVBSktCK1pR9klY5ppgxBCIgZbeJDV4zWIqLYNc6WeVdShOqIl0iya8CykG2S0pl64DLgYpX7C1B0iOaeyH3NA4esFex3IvjERTccIrVdkiRbrmPMmZL1SS3BaOgiCIr3WfljTc35qSfl6RO-OJZxX-Ho2jZQN4ipv5KBdZsdh6nmDmhjsPL6cR133zUbobkNBYVCTFeFTd9nJbGQjhSroOEBKJSe_qCYDpbr4cSLstmstTIxck9Q'
            ],
            distance: '85 miles'
        },
        {
            title: 'Carmel-by-the-Sea',
            icon: IconHome,
            color: 'olive',
            weather: { temp: '68°F', icon: IconCloud, color: 'gray' },
            desc: 'Lunch at the cottage. Don\'t forget to visit the local bakery for sourdough.',
            images: [
                'https://lh3.googleusercontent.com/aida-public/AB6AXuDSlY7LgzTbOXPnRiUmBKU8qh51afNBJwjXodxhm9kiWlAkpF9AYphKRZ8fmSq8BrCyNM0iROnoUElz5h6AOak82SyDhR9m6gxJejG7xs-f-6OrWRSw3iXJ3K0e8PZDxawIOsKgSyKr4BodaQyGLs2Qr2T0AKb-pMRT7HxoW8KJ4G_Lss2kbl9T1cPpkxK3Fj4shPMi3TMA1TgiP2KJVxR510pyOYftwkjOCxkrM8TCmXpTjbjVsMS0B_LV0cufo8QBc-zUTvhM_s8'
            ],
            distance: '26 miles'
        },
        {
            title: 'Santa Cruz',
            icon: IconHeart,
            color: 'red',
            weather: { temp: '70°F', icon: IconSun, color: 'orange' },
            desc: 'Sunset at the boardwalk. The classic roller coaster is a must-ride!',
            images: [],
            distance: '45 miles'
        }
    ];

    return (
        <Box display="flex" style={{ flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
            <Header />

            <Box style={{ display: 'flex', flexGrow: 1, overflow: 'hidden' }}>

                {/* ---------- LEFT MAP AREA ---------- */}
                <Box className={classes.mapArea} style={{ flexGrow: 1 }}>
                    {/* Filters overlay */}
                    <Box pos="absolute" top={20} left={20} style={{ zIndex: 10 }}>
                        <Paper radius="xl" p={4} shadow="sm" bg={isDark ? 'var(--mantine-color-dark-7)' : 'white'} withBorder>
                            <SegmentedControl
                                radius="xl"
                                size="sm"
                                data={[
                                    { label: 'All', value: 'all' },
                                    { label: <Group gap={6}><IconCamera size={14} /><span>Photo Ops</span></Group>, value: 'photos' },
                                    { label: <Group gap={6}><span className="material-symbols-outlined" style={{ fontSize: 14 }}>forest</span><span>Nature</span></Group>, value: 'nature' },
                                    { label: <Group gap={6}><IconHeart size={14} color="var(--mantine-color-red-6)" /><span>Favorites</span></Group>, value: 'favs' },
                                ]}
                                color="primary.5"
                            />
                        </Paper>
                    </Box>

                    {/* Faux Map Markers */}
                    <Box className={classes.mapMarker} style={{ top: '35%', left: '25%', borderColor: 'var(--mantine-color-teal-5)', color: 'var(--mantine-color-teal-5)' }}>
                        <IconCamera size={18} />
                    </Box>

                    {/* Path line mockup (CSS path would be complex, just using absolute positions for generic feel) */}

                    <Box style={{ position: 'absolute', top: '65%', left: '45%' }}>
                        <Box className={classes.mapMarker} style={{ borderColor: 'var(--mantine-color-olive-5)', color: 'var(--mantine-color-olive-5)', position: 'relative' }}>
                            <IconHome size={18} />
                        </Box>
                        <Paper pos="absolute" bottom={-30} left={-40} w={120} ta="center" shadow="sm" radius="xl" p={4}>
                            <Text size="xs" fw={700}>Carmel-by-the-Sea</Text>
                        </Paper>
                    </Box>

                    <Box className={classes.mapMarker} style={{ top: '80%', left: '70%', borderColor: 'var(--mantine-color-red-5)', color: 'var(--mantine-color-red-5)' }}>
                        <IconHeart size={18} />
                    </Box>
                </Box>

                {/* ---------- RIGHT ITINERARY PANEL ---------- */}
                <Box
                    w={{ base: '100%', md: 450 }}
                    bg={isDark ? '#312D29' : '#F5F0E6'}
                    style={{ borderLeft: `1px solid ${isDark ? '#4A4641' : '#E5DED1'}`, display: 'flex', flexDirection: 'column' }}
                >
                    <ScrollArea style={{ flexGrow: 1 }} scrollbarSize={6}>
                        <Box p="xl">
                            <Group justify="space-between" align="flex-start" mb="sm">
                                <Text size="xs" fw={700} c="dimmed" style={{ letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                                    California Route 1
                                </Text>
                                <ActionIcon variant="subtle" color="gray"><IconDots size={20} /></ActionIcon>
                            </Group>

                            <Title order={1} size="h2" ff="var(--font-serif)" lh={1.2} mb="xl" c={isDark ? 'white' : 'var(--text-main)'}>
                                Pacific Coast Highway Roadtrip
                            </Title>

                            <Group grow mb={40}>
                                <Paper p="md" radius="md" bg={isDark ? 'var(--mantine-color-dark-6)' : 'white'} shadow="sm">
                                    <Text size="xs" c="dimmed" mb={4}>Total Distance</Text>
                                    <Group gap={6} align="baseline">
                                        <Text size="xl" fw={700}>450</Text>
                                        <Text size="xs" c="dimmed">miles</Text>
                                    </Group>
                                </Paper>
                                <Paper p="md" radius="md" bg={isDark ? 'var(--mantine-color-dark-6)' : 'white'} shadow="sm">
                                    <Text size="xs" c="dimmed" mb={4}>Est. Time</Text>
                                    <Group gap={6} align="baseline">
                                        <Text size="xl" fw={700}>5</Text>
                                        <Text size="xs" c="dimmed">Days</Text>
                                    </Group>
                                </Paper>
                            </Group>

                            <Timeline active={1} bulletSize={32} lineWidth={2} color="gray.3">
                                {timelineItems.map((item, index) => (
                                    <Timeline.Item
                                        key={index}
                                        bullet={
                                            <Box bg={isDark ? 'var(--mantine-color-dark-7)' : 'white'} w="100%" h="100%" style={{ borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `2px solid var(--mantine-color-${item.color}-5)`, color: `var(--mantine-color-${item.color}-5)` }}>
                                                <item.icon size={16} />
                                            </Box>
                                        }
                                        pb={32}
                                    >
                                        <Box className={classes.timelineContent}>
                                            <Group justify="space-between" mb="xs">
                                                <Text fw={700} size="lg" c={isDark ? 'white' : 'var(--text-main)'}>{item.title}</Text>
                                                <Badge variant="light" color={item.weather.color} size="sm" radius="sm" leftSection={<item.weather.icon size={12} />}>
                                                    {item.weather.temp}
                                                </Badge>
                                            </Group>

                                            <Text size="sm" c="dimmed" lh={1.4} mb="md">
                                                {item.desc}
                                            </Text>

                                            <Group justify="space-between" align="flex-end">
                                                <Group gap={-8}>
                                                    {item.images.map((img, i) => (
                                                        <Avatar key={i} src={img} radius="xl" size="md" style={{ border: '2px solid white' }} />
                                                    ))}
                                                </Group>
                                                <Text size="xs" fw={600} c="dimmed" style={{ letterSpacing: '0.05em' }}>{item.distance}</Text>
                                            </Group>
                                        </Box>
                                    </Timeline.Item>
                                ))}
                            </Timeline>
                        </Box>
                    </ScrollArea>

                    {/* Bottom Sticky action */}
                    <Box p="md" bg={isDark ? '#312D29' : '#F5F0E6'} style={{ borderTop: `1px solid ${isDark ? '#4A4641' : '#E5DED1'}` }}>
                        <Button fullWidth size="lg" radius="md" color="primary.6" leftSection={<IconMapPinPlus size={20} />}>
                            Add Point of Interest
                        </Button>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
