'use client';

import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { Box, Button, Container, Grid, Group, Image, Stack, Text, Title, TextInput, Textarea, Select, ActionIcon, useMantineColorScheme } from '@mantine/core';
import { IconSend, IconPhoto, IconAt, IconWorld, IconPin, IconPlus, IconBrandInstagram, IconBrandPinterest, IconBrandTwitterFilled } from '@tabler/icons-react';
import classes from '../page.module.css';

export default function Profile() {
    const { colorScheme } = useMantineColorScheme();
    const isDark = colorScheme === 'dark';

    return (
        <Box bg={isDark ? 'var(--background-dark)' : 'var(--background-light)'} style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>

            {/* Background Decor */}
            <Box pos="absolute" inset={0} style={{ pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
                {/* We can use CSS patterns or absolutely positioned icons here for the leaf decor */}
                <Box pos="absolute" top="10%" left="10%" c={isDark ? 'primary.9' : 'primary.1'} style={{ transform: 'rotate(-15deg)', opacity: 0.5 }}>
                    <span className="material-symbols-outlined" style={{ fontSize: 200 }}>forest</span>
                </Box>
                <Box pos="absolute" bottom="10%" right="10%" c={isDark ? 'primary.9' : 'primary.1'} style={{ transform: 'rotate(15deg)', opacity: 0.5 }}>
                    <span className="material-symbols-outlined" style={{ fontSize: 200 }}>eco</span>
                </Box>
                <Box pos="absolute" top="50%" left="50%" w={800} h={800} bg="primary.1" style={{ transform: 'translate(-50%, -50%)', borderRadius: '50%', filter: 'blur(100px)', opacity: isDark ? 0.05 : 0.4, mixBlendMode: isDark ? 'normal' : 'multiply' }} />
            </Box>

            <Header />

            <Box component="main" style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 10 }} py={48}>
                <Container size="xl" w="100%">
                    <Grid gutter={48}>

                        {/* Left Column: Profile Info */}
                        <Grid.Col span={{ base: 12, lg: 5 }}>
                            <Stack gap="xl">
                                {/* Profile Card */}
                                <Box bg={isDark ? 'var(--surface-dark)' : 'white'} p={32} style={{ borderRadius: '1rem', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)', border: `2px solid ${isDark ? '#3E3228' : '#D7CCC8'}`, position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
                                    <Box pos="absolute" top={16} right={16} c="secondary.6" style={{ opacity: 0.2, transform: 'rotate(12deg)', transition: 'transform 0.5s' }} _hover={{ transform: 'rotate(6deg)' }}>
                                        <span className="material-symbols-outlined" style={{ fontSize: 96 }}>local_post_office</span>
                                    </Box>

                                    <Box pos="relative" style={{ zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                        <Box pos="relative" mb="xl">
                                            <Box w={176} h={176} p={8} className={`${classes.organicShape} ${classes.woodBorder}`} style={{ boxShadow: '0 10px 15px -3px rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <Box w="100%" h="100%" bg={isDark ? 'var(--surface-dark)' : 'white'} className={classes.organicShape} style={{ overflow: 'hidden', border: `4px solid ${isDark ? 'var(--surface-dark)' : 'white'}` }}>
                                                    <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuBORZ73uxz8oEDy4NBsPfXi5-4a27od01AqvRQ7O05jcppjOA9GR-knHErFCiBlfSaT2osXJDmYEXHknrSdLJyhBel62nvxz4srRRXcYeirLf-S9vJHWXZf-4SfQAVoT2TgQOZYtI-t630lb6Ass9Qaf4jnPSyK4SpTlzw1PErmr_IzOH_8DkxeiiqYFrr0QC565iktTlWb4TLYQYTMo1GDCC8Yj0D3OFetmN7dyraSM6_I5FqfrkEYja5T9a5UEXJ37KtrG8Aptns" w="100%" h="100%" fit="cover" alt="Sophie" />
                                                </Box>
                                            </Box>
                                            <Box pos="absolute" bottom={-4} right={-4} bg="primary.5" c="white" p={8} style={{ borderRadius: '50%', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', border: `4px solid ${isDark ? 'var(--surface-dark)' : 'white'}` }}>
                                                <span className="material-symbols-outlined" style={{ fontSize: 20 }}>favorite</span>
                                            </Box>
                                        </Box>

                                        <Title order={1} size={32} fw={900} c={isDark ? 'white' : 'gray.9'} mb="xs">Sophie&apos;s Adventures</Title>
                                        <Text size="xs" fw={700} c={isDark ? 'primary.5' : 'secondary.6'} style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }} mb="md">Traveler • Photographer • Dreamer</Text>
                                        <Text size="md" c={isDark ? 'gray.3' : 'gray.7'} fw={500} lh={1.6} mb="xl">
                                            Hi! I&apos;m Sophie. Welcome to my earthy corner of the web. I chase green forests, rustic cabins, and the perfect cup of coffee. Exploring nature&apos;s hidden gems, one trail at a time! 🌿
                                        </Text>

                                        <Group gap="sm" justify="center" w="100%">
                                            <ActionIcon size={40} radius="xl" bg={isDark ? 'gray.8' : 'gray.1'} c={isDark ? 'gray.3' : 'gray.7'} _hover={{ bg: 'secondary.6', color: 'white' }}>
                                                <IconPhoto size={20} />
                                            </ActionIcon>
                                            <ActionIcon size={40} radius="xl" bg={isDark ? 'gray.8' : 'gray.1'} c={isDark ? 'gray.3' : 'gray.7'} _hover={{ bg: 'secondary.6', color: 'white' }}>
                                                <IconAt size={20} />
                                            </ActionIcon>
                                            <ActionIcon size={40} radius="xl" bg={isDark ? 'gray.8' : 'gray.1'} c={isDark ? 'gray.3' : 'gray.7'} _hover={{ bg: 'secondary.6', color: 'white' }}>
                                                <IconWorld size={20} />
                                            </ActionIcon>
                                        </Group>
                                    </Box>
                                </Box>

                                {/* Stats */}
                                <Grid gutter="xs">
                                    {[
                                        { val: '28', label: 'Countries' },
                                        { val: '142', label: 'Flights' },
                                        { val: '500+', label: 'Coffees' },
                                    ].map((stat, i) => (
                                        <Grid.Col span={4} key={i}>
                                            <Box bg={isDark ? 'var(--surface-dark)' : 'white'} p="md" style={{ borderRadius: '0.75rem', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', border: `1px solid ${isDark ? '#3E3228' : '#D7CCC8'}`, textAlign: 'center', cursor: 'pointer', transition: 'border-color 0.2s' }} _hover={{ borderColor: 'var(--mantine-color-primary-5)' }}>
                                                <Title size={24} fw={900} c={isDark ? 'primary.5' : 'secondary.6'} style={{ transition: 'transform 0.2s' }} _hover={{ transform: 'scale(1.1)' }}>{stat.val}</Title>
                                                <Text size="xs" fw={600} c="dimmed" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>{stat.label}</Text>
                                            </Box>
                                        </Grid.Col>
                                    ))}
                                </Grid>

                                {/* Top Destinations */}
                                <Box bg={isDark ? 'var(--surface-dark)' : 'white'} p="xl" style={{ borderRadius: '0.75rem', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', border: `1px solid ${isDark ? '#3E3228' : '#D7CCC8'}` }}>
                                    <Group gap="sm" mb="md">
                                        <span className="material-symbols-outlined" style={{ color: 'var(--mantine-color-secondary-6)' }}>push_pin</span>
                                        <Title order={3} size={16} fw={700} c={isDark ? 'white' : 'gray.9'}>Top Destinations</Title>
                                    </Group>
                                    <Group gap="md" style={{ overflowX: 'auto', paddingBottom: 8 }} wrap="nowrap" className="hide-scrollbar">
                                        <Stack gap="xs" align="center" style={{ minWidth: 80 }}>
                                            <Box w={80} h={80} p={4} style={{ borderRadius: '50%', border: `2px solid ${isDark ? '#4A3B32' : '#f3f4f6'}` }}>
                                                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLl30P3JY7DwqiIoGW4LSrcgHVT7yM8fOX-R7c10eNITW_t-WmHgj9WKMWhsTuhTkVLc1tGunuf6422HCF1dzoyRcjszhbCXQK9CuWLuOfoAO5LZ1jPAULU3CxwMiVSNCO-CthkGiPpQE3-fY8tro0HSAYxekQ1R6qAFFEHblFKOBHneQxU0gz3JMO2feuR47JLO2C2fIc0WeQSch-uiVVWxvTNgNIt4OuyFojz8O1sYblqFvnJngaTZjQFR9NeWizGBIM2hyYOGc" alt="Kyoto" w="100%" h="100%" radius="50%" fit="cover" />
                                            </Box>
                                            <Text size="xs" fw={700} c={isDark ? 'gray.3' : 'gray.7'}>Kyoto</Text>
                                        </Stack>
                                        <Stack gap="xs" align="center" style={{ minWidth: 80 }}>
                                            <Box w={80} h={80} p={4} style={{ borderRadius: '50%', border: `2px solid ${isDark ? '#4A3B32' : '#f3f4f6'}` }}>
                                                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuDd6aMLQxQ_uI79tUDbCLTRimNhaPCGFcGaBFOmhGCDFj-bGmWaOKXxfJp_UQKlzDAFgytEGc5tApuOTy56jQ4TDEn9VNw7c3IAqzhQd9hJQ0nkpfjN6zZ4vTk67tg9gpBJWf1rw09R9oEaSZ9bZBiimla16NMgHsQd3G30azby2IBW35yTXT7DVM5Og2YNXoOuf-cSvVxYgnQofoJdRPnKe8tqsk9Vz7O8CoYnSjjm1XR5pz_K3pL_tvTkCAXcYgSWVxD7bf7R3QE" alt="Paris" w="100%" h="100%" radius="50%" fit="cover" />
                                            </Box>
                                            <Text size="xs" fw={700} c={isDark ? 'gray.3' : 'gray.7'}>Paris</Text>
                                        </Stack>
                                        <Stack gap="xs" align="center" style={{ minWidth: 80 }}>
                                            <Box w={80} h={80} p={4} style={{ borderRadius: '50%', border: `2px solid ${isDark ? '#4A3B32' : '#f3f4f6'}` }}>
                                                <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnmjlXwhCNVj3l_2_-MqE2J3qadHJdlrQae0uv-hwKUjT1Akk8HQ-vCAgID2PaJRiXhYGRbBlmTX8o58UQdUX_GNT6-At9IeK11AKUis8gj-2ST4YqDKo_YkJKXM43ZXDHGG7Dx236xl4nKDn-A8NMZlQvAXa6kApElXJn2sCMf2u5_8KTudaLavPqrWfHC6MexCzMu4FV10ANty5jcnuPlD9Gcnr9DIYcZuBuUEUfcQfjQAkp3MUQEBqPodQ8S8ZxiHjunk7utF4" alt="Bali" w="100%" h="100%" radius="50%" fit="cover" />
                                            </Box>
                                            <Text size="xs" fw={700} c={isDark ? 'gray.3' : 'gray.7'}>Bali</Text>
                                        </Stack>
                                        <Stack gap="xs" align="center" style={{ minWidth: 80 }}>
                                            <Box w={80} h={80} p={4} style={{ borderRadius: '50%', border: `2px solid ${isDark ? '#4A3B32' : '#f3f4f6'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }} bg={isDark ? 'gray.8' : 'gray.0'}>
                                                <span className="material-symbols-outlined" style={{ color: 'var(--mantine-color-gray-5)' }}>add</span>
                                            </Box>
                                            <Text size="xs" fw={700} c={isDark ? 'gray.3' : 'gray.7'}>Next?</Text>
                                        </Stack>
                                    </Group>
                                </Box>
                            </Stack>
                        </Grid.Col>

                        {/* Right Column: Contact Form */}
                        <Grid.Col span={{ base: 12, lg: 7 }} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <Box bg={isDark ? 'var(--surface-dark)' : 'white'} p={{ base: 32, lg: 40 }} style={{ borderRadius: '1rem', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)', border: `2px solid ${isDark ? '#3E3228' : '#D7CCC8'}`, position: 'relative', overflow: 'hidden' }}>
                                <Box pos="relative" style={{ zIndex: 10 }}>
                                    <Stack gap="xs" mb={32}>
                                        <Group gap="md">
                                            <Box w={40} h={40} bg="primary.1" c="primary.5" style={{ borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <span className="material-symbols-outlined">send</span>
                                            </Box>
                                            <Title order={2} size={30} fw={900} c={isDark ? 'white' : 'gray.9'} style={{ letterSpacing: '-0.025em' }}>Drop me a note! 🍃</Title>
                                        </Group>
                                        <Text c="dimmed" pl={56}>
                                            Have a question, collaboration idea, or just want to say hi? I&apos;d love to hear from you.
                                        </Text>
                                    </Stack>

                                    <form>
                                        <Stack gap="xl">
                                            <Grid gutter="xl">
                                                <Grid.Col span={{ base: 12, md: 6 }}>
                                                    <TextInput
                                                        label="Your Name"
                                                        placeholder="Sophie Traveler"
                                                        size="md"
                                                        radius="xl"
                                                        leftSection={<span className="material-symbols-outlined" style={{ fontSize: 20, color: 'var(--mantine-color-gray-5)' }}>person</span>}
                                                        styles={{ label: { marginLeft: 12, marginBottom: 8, fontWeight: 700 } }}
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={{ base: 12, md: 6 }}>
                                                    <TextInput
                                                        label="Email Address"
                                                        placeholder="hello@example.com"
                                                        size="md"
                                                        radius="xl"
                                                        leftSection={<span className="material-symbols-outlined" style={{ fontSize: 20, color: 'var(--mantine-color-gray-5)' }}>mail</span>}
                                                        styles={{ label: { marginLeft: 12, marginBottom: 8, fontWeight: 700 } }}
                                                    />
                                                </Grid.Col>
                                            </Grid>

                                            <Select
                                                label="Subject"
                                                placeholder="Select a subject"
                                                size="md"
                                                radius="xl"
                                                defaultValue="Just saying hi!"
                                                data={['Just saying hi!', 'Travel advice needed', 'Collaboration / Sponsorship', 'Press Inquiry']}
                                                leftSection={<span className="material-symbols-outlined" style={{ fontSize: 20, color: 'var(--mantine-color-gray-5)' }}>topic</span>}
                                                styles={{ label: { marginLeft: 12, marginBottom: 8, fontWeight: 700 } }}
                                            />

                                            <Textarea
                                                label="Your Message"
                                                placeholder="Write your message here..."
                                                size="md"
                                                radius="xl"
                                                minRows={5}
                                                styles={{ label: { marginLeft: 12, marginBottom: 8, fontWeight: 700 }, input: { borderRadius: '1.5rem', paddingTop: '1rem', paddingBottom: '1rem', paddingLeft: '3rem' } }}
                                            />
                                            {/* Using absolute positioning to fake a leftSection for Textarea, as Textarea doesn't support leftSection natively in the same way */}
                                            <span className="material-symbols-outlined" style={{ position: 'absolute', bottom: '135px', left: '16px', fontSize: 20, color: 'var(--mantine-color-gray-5)', pointerEvents: 'none' }}>edit_note</span>

                                            <Group justify="flex-end" mt="sm">
                                                <Button
                                                    size="lg"
                                                    radius="xl"
                                                    color="primary.5"
                                                    rightSection={<IconSend size={20} />}
                                                    style={{ boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                                                >
                                                    Send Message
                                                </Button>
                                            </Group>
                                        </Stack>
                                    </form>
                                </Box>
                            </Box>
                        </Grid.Col>
                    </Grid>
                </Container>
            </Box>

            {/* Footer is simpler on this page in the original HTML, but we can reuse the global one or create a simplified version. Using the full footer for consistency across the Next.js app. */}
            <Footer />
        </Box>
    );
}
