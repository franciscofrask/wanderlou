'use client';

import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { Box, Button, Container, Grid, Group, Image, Stack, Text, Title, Badge, ActionIcon, Avatar, useMantineColorScheme } from '@mantine/core';
import { IconCalendarEvent, IconUsersGroup, IconMap, IconMessageCircle, IconStar, IconArrowRight, IconHeart } from '@tabler/icons-react';
import Link from 'next/link';
import classes from '../page.module.css';

const retreats = [
    {
        title: 'Bali Jungle Wellness',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDc9ginL6p1UgaLGw-PQ_AV3OqbGbJYXFEWOlfMZBPSCnKI7c47EftuPM00atSy3ft1PDt3y122G1oVFvcVRvGPgNwsbzFj6zKzX5wS9ToTLNlWOhfo1hdPpeCI7UhVeLeFx4Gn7UhCezGOm_8IKYRhJIYlZ8Rth4MbUSLGyt4kaR0sGdgtfhRo-3zAoDCUp5s8aDs8cAsS-svA7JuKsU3L_i04F_prAmW_z0BW7IRGvvIq7f42ZQlce673fOTJJGY_yaZz9805768',
        date: 'Oct 12 - 22, 2024',
        price: '$2,500',
        desc: '10 days of yoga, culture, and relaxation in the heart of Ubud. Includes daily workshops, spa treatments, and forest excursions.',
        spots: '3 Spots Left!',
        locations: ['Ubud', 'Canggu', 'Nusa Penida'],
    },
    {
        title: 'Amalfi Coast Trails',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsVkkl6y0I0esLXbClgGIc4IDGpzqNX_jBPX6agNTMJWfkzhSNEJc0L_dRZ44r3Q7_jRijTCOlRDJJn0oBngCPn2UiFik5_8-Iqha4xUWvcVUUQWJ7NHdLQ9IT9LsfTF1bgKH9vZs6gz6CFaeuDmANT7AsGEsZFh9483IiI5JL-Agr8bhL6fFwQ1vgA8ZHi4mcUtbVEprCrsCmWI891Qxn7taP_FlPzh6YUTIdgW7ZMde2W-3seEu53jGbeUB7Uy-rb-BZxD9cxA4',
        date: 'May 15 - 25, 2025',
        price: '$3,200',
        desc: 'Hike the stunning Italian coastline, indulge in authentic pasta making classes, and sail to Capri on a private boat.',
        spots: 'New!',
        locations: ['Positano', 'Capri', 'Amalfi'],
    }
];

const itineraries = [
    {
        title: 'Japan: Cherry Blossom Route',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDixyBYsqxyw-K1rtFxOH6JJGOkEyRTylbNKdWquEoLic4cOCXe8x1l60BzKrsYySy2XZVQc6h-_u_tMhS1P2l6UieltEhZbJwARszyIAYNPmkNuwY4XYcM7u9HmbtkVpieM9G3EWA3dQkugIT2vYu1oqHdLIvVVso_zrWTkKv7zTi9fA1m1eM33eTkRdFHeNgNQoY-q-CanxiHeQ5osF3nkXcNHG54wpyi3R0Pvy06NIJtFCJKy2fZbW9KsibSiX11wOQSf2Wkp6U',
        duration: '14 Days',
        status: 'Upcoming',
        route: 'Tokyo → Kyoto → Osaka → Nara',
        desc: "My complete guide to navigating Japan during Sakura season. Includes JR Pass tips, best photo spots, and affordable ryokan stays.",
        avatars: ['https://lh3.googleusercontent.com/aida-public/AB6AXuDWYoifUGH5Qia3-4__PaxtTvnm-G0D34LriZSWOBHIF7sn9YZf8Nw1Mm13u1OMs7dhGWuBJP3IHEdZooLfxmUXyQU1_u9QWXZi3LdB5jFqjRKV9Jt9vsfkIdds13ZTXFLFiDnPGLg6wE1InN7-1la4IUV843xRqQMEvwN1Sig1qvYWnapIDFGfWKd9zIQKyjb6TsFr0yMnwJs0EodlJBPNMbTo2ms_ajRyekLHVb73Lkge-o696dIOLEiJLYoUjHXTl3Np17RIyZs', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXH5jT19cNm5SXHiraoAP8CoCvMIIE-CB0AshWNHR7GbpNXv4xoeGwC8UBEXyGXC0vXiWXCw1omNAFDavy-st1EbbB3qyekm8yKOOG_OtwAPSwFPN7gPHhhwLJc67De402XkH0-SgNV8VjbYyma2oYRYzJD1RfIpBNsYFewquzivsF0Jj5oIJueeqLC34sCkycPj6K9cewRtiHcXZZWJBqxOC_SHXHTECl78QreGEyvnmhv9LwFV89l2IWZfqAK00As-4pQqennAg'],
        count: 12
    },
    {
        title: 'Weekend in Paris',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQw2Bvd68DRomTz24cO9jRNeYjG_SHBA26Mg1X-pwcJ-Il4NuyXzTYI_8FodYFxM77S7DibwA015GQnzTXTdXfQvm3SFMedrOJ67-dzgLOqA_tW8qEDnoYPviqSjlzxCeYbndneoZ-xRWmmDnXRf-7DVKIB788fHdr3SIA2pJMUnEJ8_LhiJvwlQ3f7zzk2Qq60E6MOSh4BXdCrWAxS8hBLD0nxPV6RGUirLiNn60JkOzQvZaorwld3lWq_E24o26QNNR6HI65Z5g',
        duration: '3 Days',
        status: 'Available',
        route: 'Le Marais → Montmartre → Latin Quarter',
        desc: "A curated itinerary for a romantic solo weekend. Includes the best croissants, hidden vintage shops, and a Seine river cruise.",
        avatars: ['https://lh3.googleusercontent.com/aida-public/AB6AXuCxKsQyCSrrou0Ov7n-4zWY7oFQ4Q3XzSPZAFEcJ5hTGBS4zjM348kquFX0pDQF9I4mj1KXKjnrRTidiE0hked7p_LW6szgr-wh_7dXfzm5rLMdqKTewmNRYgjifJi-FikJCDScJjbs8AgYoWFPgxewPahfRi6pKoHYNzxCZwWh5LRe2wFzxFRIQ43mpPNMXcELNLHX2vf3LPm3-no6nJkgYSBI0CVENOILLENmtB2agfxe4ceB10lnLx4bVZr7z4UpeGm6mFcSNyQ'],
        count: 4
    },
    {
        title: 'Island Hopping in Greece',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJ5XXGJ_VyZZJb3wy8eyLgFcB-I7yijxMZWg4fzZoerEQ3irMytZ3l4PU0mO23clyCMYvi0m1eGdsyU9tbKy8GHiFNKYljLoT8ziK-etLSha-J76k6lokXQf-gZ0XYkJMcFDkiUt04tYXe4VRKudcUr-qd70UfuBIl5-Wxdcfal-_LXhGNOxhnuu0aD3reKP4cHyc22sjZA8IQ6kMP635svCov7mliFOtbhkT-1E8kA_wm4HZs3b9SFbeSbSG4w23tkviQjydI1Lc',
        duration: '10 Days',
        status: 'Sold Out',
        route: 'Athens → Mykonos → Santorini → Milos',
        desc: "How to see the Greek islands without breaking the bank. Ferry schedules, hostel recommendations, and best sunset spots.",
        avatars: ['https://lh3.googleusercontent.com/aida-public/AB6AXuAgmx2oN-hElDx7fvfY4AS4LpJFl7fjPsfVrXUHhGs6-1tRvlQ8ElHV-AB9BmqCzdJDAWaM84lN4M2shHg7bMnMWPHK5Zvl1WJaV9rWHH5BwVcNvmKOsQIigYIaN9_QcYxZnmPybQ5O5NlC9yn7wl2EWUZTdhUcv39WzuBWNUTnAaBt84gB-I9aQlqExXDfn6w68GrbDIAzVLM_7x94eqbMADY2xxGndWYJvWxNKrjjqg8tLhg1dWFelCYuWGWssPrACv5FsLqi-r8', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDStgh27CCoVMAVWs0uz_K7QJsEaT7CfQl64gxJw4kv7U0EAhanoj46Gr6VIcsOwxwbbSVHH1ur4S-U4W76WGl_xMxn7-yVfBolsrij9KsDzgaJQSDIGg8grFc7tMmncVmfcM6jIoopU-rL1t70blJEtNo2LYP0wNcXnDkl_AWXNqudl7tL3rhtVeD_2KqN_Vz4LLLhd3aAwIDzw2JSKly_9UNgr4T4TxUEaIF0fTqtlHX2-QRfts6P1x41tNfgPAWSaesgd7eIVR4'],
        count: 28
    }
];

export default function Itineraries() {
    const { colorScheme } = useMantineColorScheme();
    const isDark = colorScheme === 'dark';

    return (
        <Box>
            <Header />
            <Box component="main" style={{ flexGrow: 1 }} pb={96}>
                {/* Hero Section */}
                <Container size="xl" pt="md" pb="xl">
                    <Box pos="relative" style={{ borderRadius: '1.5rem', overflow: 'hidden', minHeight: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Image
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdmLl9TIj-pLCzzp4mnhGv0O_CtnGqbjFy0liD-9Izd1DpUG93ZlPxIsshKW1UdHsTvXChK__bW_ANFFeaTuicv_rlAzD45D8zvwjFMMUZKwAgV-NLI39S3EAhGsN6DWl88OmS17Lm8grqaM8jpkgs5ycPo4LZ0yWXnH1aWfQj0fkBNAHVD7mohZE8AA_5Y5JyaakHZ4nTZUqTclYEk7twWwDE6YgY6j7eq5oCj952CVaTUltYcnEIOQR6Wp4m8u1bJgBzFf7FPAA"
                            alt="Hero"
                            pos="absolute"
                            inset={0}
                            w="100%"
                            h="100%"
                            fit="cover"
                            style={{ zIndex: 0, transition: 'transform 0.7s' }}
                            className={classes.heroImageCard}
                        />
                        <Box pos="absolute" inset={0} style={{ zIndex: 1, background: 'linear-gradient(to top, rgba(44, 36, 31, 0.8), rgba(44, 36, 31, 0.3), transparent)' }} />

                        <Box pos="relative" style={{ zIndex: 2 }} ta="center" maw={800} px="xl">
                            <Badge color="primary.5" size="lg" radius="xl" variant="filled" style={{ backgroundColor: 'rgba(95, 113, 97, 0.9)', backdropFilter: 'blur(4px)' }} mb="md">
                                Travel With Intention
                            </Badge>
                            <Title ff="var(--font-serif)" size={56} fw={900} lh={1.1} c="var(--mantine-color-secondary-1)" mb="lg">
                                Curated Itineraries for the <Text span c="secondary.5" inherit>Wild at Heart</Text>
                            </Title>
                            <Text c="gray.2" size="xl" fw={500} maw={700} mx="auto" mb={40}>
                                Discover hidden gems, plan your perfect getaway, or join our exclusive nature retreats designed for female travelers.
                            </Text>

                            <Group gap="md" justify="center">
                                <Button size="xl" radius="xl" color="primary.5" leftSection={<IconCalendarEvent size={20} />} style={{ boxShadow: '0 20px 25px -5px rgba(0,0,0,0.3)' }}>
                                    Plan a Trip
                                </Button>
                                <Button size="xl" radius="xl" variant="default" c="primary.5" leftSection={<IconUsersGroup size={20} />}>
                                    View Group Trips
                                </Button>
                            </Group>
                        </Box>
                    </Box>
                </Container>

                {/* Upcoming Retreats */}
                <Box component="section" py="xl">
                    <Container size="xl">
                        <Group justify="space-between" align="flex-end" mb="xl">
                            <Box>
                                <Group gap="sm" mb="xs">
                                    <span className="material-symbols-outlined" style={{ fontSize: 36, color: 'var(--mantine-color-primary-5)' }}>flight_takeoff</span>
                                    <Title order={2} ff="var(--font-serif)" size={32} c={isDark ? 'white' : 'var(--text-main)'}>Upcoming Nature Retreats</Title>
                                </Group>
                                <Text c="secondary.6" fw={500}>Join a community of like-minded women on unforgettable journeys into the wild.</Text>
                            </Box>
                            <Button variant="subtle" color="primary.5" fw={700} rightSection={<IconArrowRight size={16} />}>See all trips</Button>
                        </Group>

                        <Grid gutter="xl">
                            {retreats.map((retreat, i) => (
                                <Grid.Col span={{ base: 12, lg: 6 }} key={i}>
                                    <Box
                                        display="flex"
                                        style={{
                                            flexDirection: 'column',
                                            '@media (min-width: 768px)': { flexDirection: 'row' },
                                            borderRadius: '1.5rem',
                                            overflow: 'hidden',
                                            border: `1px solid ${isDark ? '#4A3B32' : '#e5e7eb'}`,
                                            backgroundColor: isDark ? '#3E3228' : '#F0EAD6',
                                            boxShadow: isDark ? 'none' : '0 4px 6px -1px rgba(0,0,0,0.05)',
                                            transition: 'box-shadow 0.3s'
                                        }}
                                        _hover={{ boxShadow: isDark ? 'none' : '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                                    >
                                        <Box style={{ width: '100%', '@media (min-width: 768px)': { width: '40%' }, minHeight: 250, position: 'relative' }}>
                                            <Image src={retreat.image} alt={retreat.title} h="100%" fit="cover" pos="absolute" inset={0} />
                                            <Badge pos="absolute" top={16} left={16} color="primary.5" variant="filled" style={{ backdropFilter: 'blur(4px)' }}>
                                                {retreat.spots}
                                            </Badge>
                                        </Box>
                                        <Box p={32} style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                            <Box>
                                                <Group justify="space-between" align="flex-start" mb="xs">
                                                    <Text size="sm" fw={700} c="secondary.6" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>{retreat.date}</Text>
                                                    <Badge color="primary.5" variant="light" size="lg">{retreat.price}</Badge>
                                                </Group>
                                                <Title order={3} ff="var(--font-serif)" size={24} mb="xs" c={isDark ? 'white' : 'var(--text-main)'}>{retreat.title}</Title>
                                                <Text size="sm" c="dimmed" mb="md" lineClamp={2}>{retreat.desc}</Text>

                                                <Group gap="xs" mb="xl" style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--mantine-color-secondary-6)' }}>
                                                    {retreat.locations.map((loc, j) => (
                                                        <Group gap={4} key={j}>
                                                            <span className="material-symbols-outlined" style={{ fontSize: 16 }}>location_on</span>
                                                            <Text span>{loc}</Text>
                                                            {j < retreat.locations.length - 1 && <Box w={32} h={1} bg="secondary.3" mx={4} />}
                                                        </Group>
                                                    ))}
                                                </Group>
                                            </Box>
                                            <Group gap="md">
                                                <Button color="primary.5" radius="xl" style={{ flex: 1 }}>{i === 0 ? 'Join Waitlist' : "I'm Interested"}</Button>
                                                <ActionIcon size="xl" radius="xl" variant="default" color="secondary.6" style={{ backgroundColor: isDark ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.5)' }}>
                                                    {i === 0 ? <IconHeart size={20} /> : <span className="material-symbols-outlined">share</span>}
                                                </ActionIcon>
                                            </Group>
                                        </Box>
                                    </Box>
                                </Grid.Col>
                            ))}
                        </Grid>
                    </Container>
                </Box>

                {/* Explore Itineraries */}
                <Box component="section" py="xl">
                    <Container size="xl">
                        <Group justify="space-between" align="center" mb="xl">
                            <Group gap="sm">
                                <span className="material-symbols-outlined" style={{ fontSize: 36, color: 'var(--mantine-color-primary-5)' }}>map</span>
                                <Title order={2} ff="var(--font-serif)" size={32} c={isDark ? 'white' : 'var(--text-main)'}>Explore Itineraries</Title>
                            </Group>
                            <Group gap="xs" style={{ overflowX: 'auto', flexWrap: 'nowrap', paddingBottom: 8 }} className="hide-scrollbar">
                                <Button radius="xl" color="primary.5" size="sm" shadow="sm">All Trips</Button>
                                <Button radius="xl" variant="default" size="sm" c="dimmed">Solo Travel</Button>
                                <Button radius="xl" variant="default" size="sm" c="dimmed">Budget Friendly</Button>
                                <Button radius="xl" variant="default" size="sm" c="dimmed">Luxury</Button>
                                <Button radius="xl" variant="default" size="sm" c="dimmed">Europe</Button>
                            </Group>
                        </Group>

                        <Grid gutter="xl">
                            {itineraries.map((item, i) => (
                                <Grid.Col span={{ base: 12, md: 6, lg: 4 }} key={i}>
                                    <Box
                                        display="flex"
                                        style={{
                                            flexDirection: 'column',
                                            borderRadius: '1.5rem',
                                            overflow: 'hidden',
                                            border: `1px solid ${isDark ? '#4A3B32' : '#e5e7eb'}`,
                                            backgroundColor: isDark ? '#3E3228' : '#F0EAD6',
                                            transition: 'all 0.3s',
                                            height: '100%'
                                        }}
                                        _hover={{ boxShadow: isDark ? 'none' : '0 10px 15px -3px rgba(0,0,0,0.1)', transform: 'translateY(-4px)' }}
                                        className={classes.articleCard}
                                    >
                                        <Box pos="relative" style={{ aspectRatio: '4/3', overflow: 'hidden' }}>
                                            <Image src={item.image} alt={item.title} h="100%" fit="cover" className={classes.articleImage} />
                                            <Group pos="absolute" top={12} left={12} gap="xs">
                                                <Badge color="dark" variant="filled" style={{ backgroundColor: 'rgba(44,36,31,0.8)', backdropFilter: 'blur(4px)' }}>{item.duration}</Badge>
                                                <Badge color={i === 2 ? 'secondary.6' : 'primary.5'} variant="filled" style={{ backdropFilter: 'blur(4px)' }}>{item.status}</Badge>
                                            </Group>
                                        </Box>
                                        <Box p={20} display="flex" style={{ flexDirection: 'column', flexGrow: 1 }}>
                                            <Box mb="md">
                                                <Title order={3} ff="var(--font-serif)" size={20} mb={4} c={isDark ? 'white' : 'var(--text-main)'} className={classes.articleTitle}>{item.title}</Title>
                                                <Text size="xs" fw={500} c="secondary.6">{item.route}</Text>
                                            </Box>
                                            <Text size="sm" c="dimmed" mb="xl" lineClamp={3}>{item.desc}</Text>

                                            <Box mt="auto" pt="md" style={{ borderTop: `1px solid ${isDark ? 'rgba(212,163,115,0.1)' : 'rgba(212,163,115,0.2)'}` }}>
                                                <Group justify="space-between" align="center">
                                                    <Group gap={0}>
                                                        {item.avatars.map((avatar, j) => (
                                                            <Avatar key={j} src={avatar} size="sm" radius="xl" style={{ border: `2px solid ${isDark ? '#3E3228' : '#F0EAD6'}`, marginLeft: j > 0 ? -8 : 0 }} />
                                                        ))}
                                                        <Avatar size="sm" radius="xl" color="secondary.6" style={{ backgroundColor: isDark ? '#4A3B32' : '#E6DCC8', border: `2px solid ${isDark ? '#3E3228' : '#F0EAD6'}`, marginLeft: -8, fontSize: '0.75rem', fontWeight: 700 }}>
                                                            +{item.count}
                                                        </Avatar>
                                                    </Group>
                                                    <Button variant="subtle" size="xs" color="primary.5" leftSection={<IconMessageCircle size={16} />}>Discussion</Button>
                                                </Group>
                                            </Box>
                                        </Box>
                                    </Box>
                                </Grid.Col>
                            ))}
                        </Grid>

                        <Group justify="center" mt={48}>
                            <Button size="lg" radius="xl" variant="default" c="secondary.6">Load More Itineraries</Button>
                        </Group>
                    </Container>
                </Box>
            </Box>
            <Footer />
        </Box>
    );
}
