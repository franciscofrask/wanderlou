'use client';

import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { Box, Button, Container, Grid, Group, Image, Stack, Text, Title, TextInput, ActionIcon, useMantineColorScheme } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';
import Link from 'next/link';
import classes from '../page.module.css';

const destinations = [
    { country: 'France', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_hlAjYQaFOp-_Hq-ZLihVVfFQ5sC8lWiIgqtckG95yAmAGlhlsXh-Byc6nwaWuHX28a4ZU--tRpa4Kh-HDOlQsRfefO8_WRVDllOpPSNB3Vk-MjExul6z4vZxe_75zJ34B8HCf-HaOZ3-rzqrhsO1-Jz2cSr8iNWTEM3-63cAwmi5zsljqGe3Bs9xL1-86QkGBw123qCYDqcohumumZjutW2ClOj2PvbwoqhzS71tQ-WdmVzsgifIgJZkoDyQWD79l95t1LXk3j0', guides: 12 },
    { country: 'Japan', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYmWq6LO46K9IsLZlwgbshr0p85m9kFdiCSx17oh3liVO09Nxb4S8ckzfB4qYZhKwXcpzURuXQpfZTL_iazd9kCd0DvxQM0r5lZXpf_HeYy5FyZ9gsT_ThH1QDMjVS3c0QQRnsaYAqlfFxnGWl7U0xw1GFL041EsS57JSWJQ3ozGbSK1rfz77aZY35v_xE005lNOZhYlJhX7U7FeuT-wUTPq5CvtywbWyHJRp12tCSKUxoidozG6WFjdlzcLHpSFeP-LVRvtMXxZs', guides: 8 },
    { country: 'Greece', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCV7_SP7vs3VatkEYzHbaJH4EtKdZKbCvhWLd4xecoxwyKuK3f7SihHll7tjDB-tNTWo8FUbQvHwSwTzRGvNPbft8hR38k18DoTYeMdy0qN1fP5kJI7PRCNxdXWCKSM7AhmuZi9lpXlsgnSahyVsAjNzbg7q5kAFc7XHjD2qmjpww1tpi6EmiJUgC3fL_l0vVMQgUbSbVMl1tI_WnFtRfq63AMst6b0wcU-2FuM27O_HCBXeBhynijf-moUT-k8JDARToAIBopd7o8', guides: 6 },
    { country: 'Indonesia', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3s8txo-jHDmSG6lAC9lmYsKMadCUC7qFcGIoZhuHWrCShT1P_45MDAgJ7LhjTq5QBpsUaPNQvoVzio6lpkfv49uqka59JLIu4RpX_OBEIF6OtfYkH0Y2f3ZD7_MrwvI8vz0bZ0ztm5gbfGl855yt9XeWeVdyOyyLzHSAlOy4LKjsRzR0M_W6y0m0gmFCVrTV4ypPHDHYztlhzfNFWKLTpmDMn7rVWboHHwu3Wn3FQEr3M5dmgl9NO_a11VEL92V4_uUwWnIkDFrQ', guides: 9 },
    { country: 'Peru', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3TR4SaEv9Ol7_FQTkrwRlWs8tlyq9HzrFxemGD1N4H1ykwmlE5f4p6-O0ogUwSxsRZA9nMy4ZwtGE9ntGzn64DgCJpOWzyNawHAZ8fg6-qGa0C-k0DBMWl802YSmYziHi1uu3oM6X2O9BakxYN4pmKlhrtH0wMZGbdaVugmbtlhiaPWJ5jtLgITdjbdJD-sZb-LCgb7VcZ_oeTPXAECuiF3_hObBbPIRHQ0yUqpKALdv6bzr2GvUCq6-srM08q-CsVNKFVr2NBys', guides: 5 },
    { country: 'United States', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1HlCnFmJ25boPx_dY4v9Zbk2AFzf_LwVny5I0GJspvitcQmE1kF3JeF6TOzWV2xzyzUwSfg6Vp7S3AIUYfQoXJGsSe4xHblHNk1o0Wt-Rty4PBLqh9HhP01L_Sc_ucHDA5A7jKZ0-t6bVy8svcxhnI_Sx84JCdazn9D6g9O6WznJu5fFSBpJ0EvXSuNyg1-_e7Dkow-gHQlkActssSKeJ8LzGtLzbeg7zMuSQpYatUCr3CUb3maviGS_mKYkTc-qWiAMRo0k-3P8', guides: 15 },
    { country: 'Australia', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdaUAvxdLHEhoCmoKBuitz39d_MM9xAXiSxwmeIU86y-UZvn89lgiF6e13GbTPU-aDtIMWP7JyEaIVBn1Q-hdd2AnEBS7g7rzWt6UJsGUuG5Qf_KVgwDXvqqGUjAibwCxfF-7RThZI0T2jmZbi6oa8Tn97SuYrlX_aQKD_H0kRLBlQXJA0gfkVNtVd-aJ0Dosth6kv2pUGSgDp7CEiUcWV7eVxIJYpBpILMScy5xLbkXFCnH5_wI3B89ux8elgQu2LVjTO5AS03ag', guides: 7 },
    { country: 'South Africa', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNxi1SYNnmeqIUNxqaTlQMyMLHH3w61C0Zxhv3Wcnyx_1k6bRpyxqVdEMhBKwdVGYbIAAKBfrat2z2muFbcu6pCrJX_O9pOIqstHSn03LR27zXo_X1ZbuYhYIMqpGjiJFLvfV91a0GsVB18xBHmpsqL1L1-o7a0n5YjADEsR7jpXy6DTWbLWYYHL_lyARzHaqGbPrr3c7H6AzfzYOfPWDBqA1BE75D3L-tHgau73sELR3qTSk8QyzqvxZ8eLkIHeEeK7uuv4nmhUc', guides: 4 },
];

export default function Destinations() {
    const { colorScheme } = useMantineColorScheme();
    const isDark = colorScheme === 'dark';

    return (
        <Box>
            <Header />
            <Box component="main" style={{ flexGrow: 1 }}>
                {/* Hero Section */}
                <Box component="section" pos="relative" py={80} style={{ overflow: 'hidden' }}>
                    <Box pos="absolute" inset={0} style={{ zIndex: 0, opacity: 0.2, pointerEvents: 'none' }}>
                        <Box pos="absolute" right={0} top={0} w={500} h={500} bg="primary.1" style={{ borderRadius: '50%', filter: 'blur(64px)', transform: 'translate(50%, -50%)' }} />
                        <Box pos="absolute" left={0} bottom={0} w={400} h={400} bg="secondary.1" style={{ borderRadius: '50%', filter: 'blur(64px)', transform: 'translate(-50%, 50%)' }} />
                    </Box>
                    <Container size="md" pos="relative" style={{ zIndex: 1, textAlign: 'center' }}>
                        <Box
                            display="inline-block"
                            py={4} px="sm"
                            mb="md"
                            bg={isDark ? 'var(--mantine-color-primary-9)' : 'primary.1'}
                            c={isDark ? 'white' : 'primary.9'}
                            style={{ borderRadius: 9999, border: '1px solid var(--mantine-color-primary-2)', textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.05em' }}
                        >
                            Start your journey
                        </Box>
                        <Title ff="var(--font-serif)" size={64} fw={900} mb="lg" c={isDark ? 'white' : 'var(--text-main)'}>Where to next?</Title>
                        <Text size="lg" c="dimmed" mb={40} maw={600} mx="auto">
                            Pick a continent to start your adventure. Whether it&apos;s the beaches of Asia or the history of Europe, discover your perfect getaway.
                        </Text>

                        <Box pos="relative" maw={500} mx="auto">
                            <TextInput
                                size="xl"
                                radius="xl"
                                placeholder="Search for a specific country or city..."
                                leftSection={<IconSearch size={22} color="var(--mantine-color-primary-5)" />}
                                rightSectionWidth={100}
                                rightSection={<Button radius="xl" size="md" color="primary.5" mr={4} fullWidth>Go</Button>}
                                styles={{ input: { boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)', border: 'none' } }}
                            />
                        </Box>
                    </Container>
                </Box>

                {/* Regions */}
                <Box component="section" py="xl">
                    <Container size="xl">
                        <Title order={3} ff="var(--font-serif)" mb="lg" c={isDark ? 'white' : 'var(--text-main)'}>Choose a Region</Title>
                        <Group gap="sm">
                            <Button radius="xl" color="primary.5" leftSection={<Box bg="rgba(255,255,255,0.2)" p={4} style={{ borderRadius: '50%' }}><span className="material-symbols-outlined filled" style={{ fontSize: 20 }}>public</span></Box>}>
                                All World
                            </Button>
                            <Button variant="default" radius="xl" leftSection={<Box bg={isDark ? 'var(--surface-dark)' : 'rgba(160,137,117,0.3)'} c="secondary.6" p={4} style={{ borderRadius: '50%' }}><span className="material-symbols-outlined" style={{ fontSize: 20 }}>euro</span></Box>}>Europe</Button>
                            <Button variant="default" radius="xl" leftSection={<Box bg={isDark ? 'var(--surface-dark)' : 'rgba(160,137,117,0.3)'} c="secondary.6" p={4} style={{ borderRadius: '50%' }}><span className="material-symbols-outlined" style={{ fontSize: 20 }}>temple_buddhist</span></Box>}>Asia</Button>
                            <Button variant="default" radius="xl" leftSection={<Box bg={isDark ? 'var(--surface-dark)' : 'rgba(160,137,117,0.3)'} c="secondary.6" p={4} style={{ borderRadius: '50%' }}><span className="material-symbols-outlined" style={{ fontSize: 20 }}>location_city</span></Box>}>Americas</Button>
                            <Button variant="default" radius="xl" leftSection={<Box bg={isDark ? 'var(--surface-dark)' : 'rgba(160,137,117,0.3)'} c="secondary.6" p={4} style={{ borderRadius: '50%' }}><span className="material-symbols-outlined" style={{ fontSize: 20 }}>landscape</span></Box>}>Africa</Button>
                            <Button variant="default" radius="xl" leftSection={<Box bg={isDark ? 'var(--surface-dark)' : 'rgba(160,137,117,0.3)'} c="secondary.6" p={4} style={{ borderRadius: '50%' }}><span className="material-symbols-outlined" style={{ fontSize: 20 }}>water_drop</span></Box>}>Oceania</Button>
                        </Group>
                    </Container>
                </Box>

                {/* Destinations Grid */}
                <Box component="section" pb={96}>
                    <Container size="xl">
                        <Grid gutter="xl">
                            {destinations.map((dest, i) => (
                                <Grid.Col span={{ base: 12, sm: 6, lg: 3 }} key={i}>
                                    <Box
                                        component={Link}
                                        href="#"
                                        className={classes.articleCard}
                                        display="block"
                                        p="xs"
                                        bg={isDark ? 'var(--surface-dark)' : 'white'}
                                        style={{
                                            borderRadius: '2rem',
                                            boxShadow: isDark ? 'none' : '0 10px 40px -10px rgba(62, 54, 46, 0.08)',
                                            border: `1px solid ${isDark ? '#2A2E2A' : '#f5f5f4'}`,
                                            transition: 'transform 0.3s, box-shadow 0.3s',
                                            textDecoration: 'none'
                                        }}
                                        _hover={{ transform: 'translateY(-8px)', boxShadow: isDark ? 'none' : '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                                    >
                                        <Box pos="relative" style={{ aspectRatio: '4/5', overflow: 'hidden', borderRadius: '1.5rem' }}>
                                            <Image
                                                src={dest.img}
                                                alt={dest.country}
                                                h="100%"
                                                fit="cover"
                                                className={classes.articleImage}
                                            />
                                            <Box pos="absolute" inset={0} bg="linear-gradient(to top, rgba(95, 113, 97, 0.8), transparent, transparent)" style={{ opacity: 0.8 }} />

                                            <Box pos="absolute" bottom={16} left={16} right={16} c="white">
                                                <Title order={4} ff="var(--font-serif)" size={24} mb={4}>{dest.country}</Title>
                                                <Group gap={6} c="rgba(255,255,255,0.9)">
                                                    <span className="material-symbols-outlined" style={{ fontSize: 16 }}>article</span>
                                                    <Text size="sm" fw={500}>{dest.guides} Travel Guides</Text>
                                                </Group>
                                            </Box>
                                        </Box>
                                    </Box>
                                </Grid.Col>
                            ))}
                        </Grid>

                        <Group justify="center" mt={64}>
                            <Button size="lg" radius="xl" variant="default" rightSection={<span className="material-symbols-outlined">expand_more</span>}>
                                Load More Destinations
                            </Button>
                        </Group>
                    </Container>
                </Box>
            </Box>
            <Footer />
        </Box>
    );
}
