'use client';

import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import { Box, Button, Container, Grid, Group, Image, Stack, Text, Title, Avatar, TypographyStylesProvider, ActionIcon, TextInput, Textarea, Badge, useMantineColorScheme } from '@mantine/core';
import { IconMessageCircle, IconShare, IconHeart, IconBrandInstagram, IconBrandPinterest, IconBrandTwitterFilled } from '@tabler/icons-react';
import Link from 'next/link';
import classes from '../page.module.css';

export default function Post() {
    const { colorScheme } = useMantineColorScheme();
    const isDark = colorScheme === 'dark';

    return (
        <Box bg={isDark ? 'var(--background-dark)' : 'var(--background-light)'}>
            <Header />
            <Box component="main" pb={96}>
                {/* Breadcrumb & Hero */}
                <Container size="xl" pt="xl">
                    <Group gap="xs" style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.75rem', fontWeight: 700 }} c="dimmed" mb="xl">
                        <Anchor href="#" c="dimmed" _hover={{ color: 'primary.5' }}>Home</Anchor>
                        <Text span>/</Text>
                        <Anchor href="#" c="dimmed" _hover={{ color: 'primary.5' }}>Asia</Anchor>
                        <Text span>/</Text>
                        <Text span c="primary.5" ff="var(--font-serif)" fs="italic" style={{ textTransform: 'capitalize', letterSpacing: 'normal', fontSize: '0.875rem' }}>Japan</Text>
                    </Group>

                    <Box pos="relative" style={{ height: '500px', '@media (min-width: 768px)': { height: '650px' }, borderRadius: '3rem 3rem 1rem 1rem', overflow: 'hidden', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}>
                        <Image
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbWLeKjq0x52gNZigSik1fblKR7gYpOFauvkMs9Y-Pb9SUIPTQZgzHzjPTyrj1UzDEAu5gZ52PNTZA4F5kSuOfG6MRLELxWu6LKCzoypaLiTPMiZ5Lqs3kEF0eSB-QeoJ0Q4G-FaGLj_Zqhis7655VM0WvI6hl9trHrshz1z0hmLdIotdaRp3AJnUEy70-w55rB6ZlUzwDUMpLL6uIh36IC49SYSu7RqMOP4UljZ5IfLQS13X17OSr7OrwINy2ZPFEVOrOB0tQVaE"
                            alt="Hero"
                            pos="absolute"
                            inset={0}
                            w="100%"
                            h="100%"
                            fit="cover"
                            style={{ transition: 'transform 1s' }}
                            className={classes.heroImageCard}
                        />
                        <Box pos="absolute" inset={0} bg="linear-gradient(to top, rgba(44,36,32,0.8), rgba(44,36,32,0.2), transparent)" />

                        <Box pos="absolute" bottom={0} left={0} p={{ base: 32, md: 64 }} w="100%" maw={1000}>
                            <Group gap="md" mb="xl">
                                <Box px="md" py={6} bg="rgba(95, 113, 97, 0.9)" c="white" style={{ backdropFilter: 'blur(4px)', borderRadius: 9999, border: '1px solid rgba(255,255,255,0.2)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                                    Travel Guide
                                </Box>
                                <Group gap="xs" px="md" py={6} bg="rgba(255,255,255,0.2)" c="white" style={{ backdropFilter: 'blur(12px)', borderRadius: 9999, border: '1px solid rgba(255,255,255,0.2)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                                    <span className="material-symbols-outlined" style={{ fontSize: 14 }}>calendar_month</span> April 2023
                                </Group>
                                <Group gap="xs" px="md" py={6} bg="rgba(255,255,255,0.2)" c="white" style={{ backdropFilter: 'blur(12px)', borderRadius: 9999, border: '1px solid rgba(255,255,255,0.2)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                                    <span className="material-symbols-outlined" style={{ fontSize: 14 }}>schedule</span> 14 Days
                                </Group>
                            </Group>

                            <Title ff="var(--font-serif)" size={56} lh={1.1} c="white" mb="xl" style={{ textShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                                Japan: Cherry Blossoms & Matcha Dreams
                            </Title>

                            <Group gap="md" mt={32}>
                                <Group gap={0}>
                                    <Avatar src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaoBEQPpP2dxt5HSEQZVxw06cIK4teBZhJbRHOoC8S0mBE4Lw7YNo1h0CqK5xSB-iAVw7oYfbJ27xJifHVRbAGoC5QTMJf6N_viMSgIvUXH5TE6PGCNdKdxkJp7dFTa_J8CyVeBd7y-gPM0IsF0PV6cyV2O0EYgVfBciGvyfLfV45ms8xHCLsdKPbmiAkiNXOp5epA1d2mKzhZ9hu62htkpe3cVmbz7GoUnTyurUXfKAmMlfuuPuBgWuCUS0pLa9WUc-lTZDEjTPw" size="lg" radius="xl" style={{ border: '2px solid white', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
                                    <Avatar size="lg" radius="xl" color="white" style={{ backgroundColor: 'rgba(160,137,117,0.8)', border: '2px solid white', backdropFilter: 'blur(4px)', marginLeft: -12, fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 700 }}>+2</Avatar>
                                </Group>
                                <Text c="rgba(255,255,255,0.9)" size="sm" fw={500} style={{ letterSpacing: '0.05em' }}>
                                    Journal by <Text span ff="var(--font-serif)" fs="italic" size="lg" ml={4} c="white" style={{ borderBottom: '1px solid var(--mantine-color-primary-5)' }}>Sarah Jenkins</Text>
                                </Text>
                            </Group>
                        </Box>
                    </Box>
                </Container>

                {/* Content & Sidebar */}
                <Container size="xl" pt={64}>
                    <Grid gutter={64}>
                        <Grid.Col span={{ base: 12, lg: 8 }}>
                            <Box pos="relative" pl={40} py="sm" mb={40} style={{ borderLeft: '4px solid rgba(95, 113, 97, 0.4)' }}>
                                <Text pos="absolute" top={-16} left={24} size={64} ff="var(--font-serif)" c="rgba(95, 113, 97, 0.2)" lh={1}>&quot;</Text>
                                <Text ff="var(--font-serif)" fs="italic" size={28} lh={1.6} c={isDark ? 'var(--mantine-color-secondary-2)' : 'secondary.6'}>
                                    My heart is still in Tokyo. From the bustling streets of Shibuya to the quiet temples of Kyoto, this trip was a dream come true.
                                </Text>
                            </Box>

                            <TypographyStylesProvider style={{ fontSize: '1.125rem', lineHeight: 2 }}>
                                <div dangerouslySetInnerHTML={{
                                    __html: `
                  <p style="margin-bottom: 2rem;">
                    Stepping off the plane at Narita Airport, the air felt different—charged with a quiet efficiency and the subtle scent of impending spring. We arrived just in time for the <strong style="color: var(--mantine-color-primary-5); font-family: var(--font-serif); font-weight: 700;">Sakura</strong> season, a bucket-list item I've held close to my heart for years. The sheer beauty of pink petals dancing in the wind against the backdrop of modern skyscrapers is something photos simply cannot do justice.
                  </p>
                  
                  <h2 style="font-family: var(--font-serif); font-size: 1.875rem; margin-top: 4rem; margin-bottom: 2rem; display: flex; align-items: center; gap: 1rem; color: var(--mantine-color-secondary-6); border-bottom: 1px solid rgba(160, 137, 117, 0.2); padding-bottom: 1rem;">
                    Culinary Delights in Osaka
                  </h2>
                  <p style="margin-bottom: 1.5rem;">
                    They call Osaka "Japan's Kitchen" for a reason. We spent three days here, primarily eating our way through Dotonbori. The Takoyaki (octopus balls) were piping hot and creamy on the inside, a perfect contrast to the crisp exterior. 
                  </p>
                  <p style="margin-bottom: 1.5rem;">
                    One tip for fellow travelers: don't be afraid to enter the small, curtained doorways of Izakayas. The best meals we had were in places where the menu was only in Japanese, and we ordered by pointing at what looked delicious on our neighbor's table.
                  </p>
                ` }} />
                            </TypographyStylesProvider>

                            {/* Image Grid */}
                            <Grid gutter="md" my={48} p="md" bg={isDark ? 'var(--surface-dark)' : '#f3f0e8'} style={{ borderRadius: '1rem', transform: 'rotate(1deg)', transition: 'transform 0.3s' }} _hover={{ transform: 'rotate(0)' }}>
                                <Grid.Col span={{ base: 12, sm: 6 }}>
                                    <Box pos="relative" style={{ borderRadius: '0.5rem', overflow: 'hidden' }} className={classes.articleCard}>
                                        <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtRefxj-vv-0VLjod0XEaj7JnRrfFmYJ1BDDREj-vBCBfU07H4ckphjEkHHFJIm42vSc7e-rmTflIM5nNJwxOrAi3QcIIipmfBubm_LW12eWxT8r4yVl6rpoFS0yCr-My9BLaMuVtigHvUHNv8_GL8xEd9xWENuW3mC5pPJ7wKMQnNFXfEvQJa-02rPDslSthtlvI8WBtLhUGxXKQs0inZVpUYIUyy44s8m6uwMRWbFJYJOswStAooxhPrUzDXTMSCtguV9CY_KIo" alt="Ramen" h={288} fit="cover" className={classes.articleImage} />
                                    </Box>
                                </Grid.Col>
                                <Grid.Col span={{ base: 12, sm: 6 }}>
                                    <Box pos="relative" style={{ borderRadius: '0.5rem', overflow: 'hidden' }} className={classes.articleCard}>
                                        <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkGLvZHZntD8xpoCRbn2t0_8zxhViPVzg6GYJbCdYGyVo2z2KRYn3Gp_ZJhdkcWYVas0etqwW4F2kmORGB7UC0_H6E-_5LOITMTIKpGjBjv0PWE82KxwCWuC6uAPahKTI3eYu5xMPIHEpxwIH8urWIMnr7oP_jTJkx_4VU_kQ_dyP9Wzx7rF_tAWufwbwExf7M4VA3haE3Yj6g2nBT5FlBHA-VbxHKsfLb54bzZLLbwpgDrKdrcPtwssfGEzTv_TaDzNwJK7vNizQ" alt="Street Food" h={288} fit="cover" className={classes.articleImage} />
                                    </Box>
                                </Grid.Col>
                            </Grid>

                            <TypographyStylesProvider style={{ fontSize: '1.125rem', lineHeight: 2 }}>
                                <div dangerouslySetInnerHTML={{
                                    __html: `
                  <h2 style="font-family: var(--font-serif); font-size: 1.875rem; margin-top: 4rem; margin-bottom: 2rem; display: flex; align-items: center; gap: 1rem; color: var(--mantine-color-secondary-6); border-bottom: 1px solid rgba(160, 137, 117, 0.2); padding-bottom: 1rem;">
                    Kyoto's Silent Beauty
                  </h2>
                  <p style="margin-bottom: 1.5rem;">
                    Kyoto was the serene antidote to Tokyo's neon energy. We woke up at 5 AM to visit the Fushimi Inari Shrine, hoping to beat the crowds. Walking through the thousands of vermilion torii gates as the sun rose was a spiritual experience. The silence was profound, broken only by the chirping of early birds and our own footsteps.
                  </p>
                ` }} />
                            </TypographyStylesProvider>

                            {/* Tags & Actions */}
                            <Box my={64} p="md" bg={isDark ? 'transparent' : 'rgba(243, 240, 232, 0.5)'} style={{ borderRadius: '0.5rem', borderTop: '1px double var(--mantine-color-gray-3)', borderBottom: '1px double var(--mantine-color-gray-3)' }}>
                                <Group justify="space-between" align="center">
                                    <Group gap="sm">
                                        <Badge variant="outline" color="gray" radius="xl" size="lg" style={{ letterSpacing: '0.05em' }}>#SoloTravel</Badge>
                                        <Badge variant="outline" color="gray" radius="xl" size="lg" style={{ letterSpacing: '0.05em' }}>#Japan</Badge>
                                        <Badge variant="outline" color="gray" radius="xl" size="lg" style={{ letterSpacing: '0.05em' }}>#Foodie</Badge>
                                    </Group>
                                    <Group gap="sm">
                                        <Button variant="default" radius="xl" leftSection={<IconShare size={18} />}>Share</Button>
                                        <Button variant="default" radius="xl" leftSection={<IconHeart size={18} />} c="red.6" _hover={{ bg: 'red.0' }}>Save</Button>
                                    </Group>
                                </Group>
                            </Box>

                            {/* Comments Section */}
                            <Box bg={isDark ? 'var(--surface-dark)' : 'white'} p={{ base: 32, lg: 40 }} style={{ borderRadius: '1rem', border: '2px solid rgba(163, 177, 138, 0.5)', boxShadow: '2px 4px 12px rgba(140, 107, 93, 0.15)' }}>
                                <Title order={3} ff="var(--font-serif)" size={28} ta="center" mb="sm" c="secondary.6">
                                    Leave a Sweet Note
                                </Title>
                                <Text ta="center" size="sm" c="dimmed" fs="italic" mb={40}>Your email address will not be published. Required fields are marked *</Text>

                                <form>
                                    <Stack gap="xl" mb={64}>
                                        <Group grow align="flex-start">
                                            <TextInput label="Name *" placeholder="Your name" radius="md" size="md" />
                                            <TextInput label="Email *" placeholder="hello@example.com" radius="md" size="md" />
                                        </Group>
                                        <Textarea label="Comment *" placeholder="Share your thoughts..." radius="md" size="md" minRows={4} />
                                        <Button color="primary.5" radius="xl" size="md" style={{ alignSelf: 'center' }} px={40}>POST COMMENT</Button>
                                    </Stack>
                                </form>

                                <Box>
                                    <Title order={4} ff="var(--font-serif)" size={18} c="secondary.6" mb="xl" pb="md" style={{ borderBottom: '1px solid var(--mantine-color-gray-3)' }}>3 Lovely Comments</Title>
                                    <Stack gap={40}>
                                        {/* Comment 1 */}
                                        <Group align="flex-start" wrap="nowrap">
                                            <Avatar src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgYLv2YAADVEfI68EevdYCFXia9TyB5CQQKAyXe-CSVo6z31s5HCldFeXsbvvPxP9el8B9InrWQgQdP6YD0tuxG_liYKX83IpbI0jya8cnkiHX2AzC2vXbQrZifkhFETtkCC87uoOULwco95v5mgiHnSjBwjpjiCxvdkaqMZBG_ePdQPflt58LtTMwXwdbUAPv_AYX8vIQgC9B4iUsSlBWrq6fT3Z7s5jKxJU0KTS199QATszHFXhAzFnOWzBP7hxoFFNrW7GWhl8" size={56} radius="xl" />
                                            <Box flex={1} bg={isDark ? 'rgba(42,46,42,0.3)' : 'rgba(243, 240, 232, 0.3)'} p="xl" style={{ borderRadius: '0.75rem', borderTopLeftRadius: 0, border: `1px solid ${isDark ? '#3E3228' : '#e5e7eb'}` }}>
                                                <Group justify="space-between" mb="xs">
                                                    <Text ff="var(--font-serif)" fw={700} size="lg">Elena Rodriguez</Text>
                                                    <Text size="xs" fw={700} c="dimmed" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>2 days ago</Text>
                                                </Group>
                                                <Text size="sm" c="dimmed" lh={1.6} ff="var(--font-serif)" fs="italic">&quot;This brings back so many memories! I went to Kyoto last year and fell in love with Arashiyama. Did you get a chance to visit the bamboo grove? The photos are stunning by the way! 🌸&quot;</Text>
                                                <Text mt="md" size="xs" fw={700} c="primary.5" style={{ textTransform: 'uppercase', letterSpacing: '0.1em', cursor: 'pointer' }}>Reply</Text>
                                            </Box>
                                        </Group>
                                    </Stack>
                                </Box>
                            </Box>
                        </Grid.Col>

                        {/* Sidebar */}
                        <Grid.Col span={{ base: 12, lg: 4 }} visibleFrom="lg">
                            <Box pos="sticky" top={112}>
                                <Stack gap="xl">
                                    {/* Author Widget */}
                                    <Box bg={isDark ? 'var(--surface-dark)' : 'white'} p="xl" style={{ borderRadius: '1rem', border: `1px solid ${isDark ? '#2A2E2A' : '#e5e7eb'}`, boxShadow: '2px 4px 12px rgba(140, 107, 93, 0.15)', textAlign: 'center' }}>
                                        <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuA355CMGlXUZ7Tss4Sop_fYMP7lpZ_qQCF3b12KmmvzmSd20FfgTFaTkLbdmzZl8wP-IF8d5L5XAVy8dbZU78dR4eYUXn7_olvOYUD6Pw3_cRmCvR1_caUxzwrBYyc89r-8FMHmMCuJUGzQm9hL7HcUXj1H9du2R--5yFg-Re8hzLNGvEyWIfVtDEb70GdetH8BhgBZlbKLczuRcRikf8KFkTCkBZ0NAG2sIc_7c1h37_D8YSDRA75MCUqXwYP7LSMcti2IkJPqsrg" alt="Author" w={112} h={112} radius="100%" mx="auto" mb="md" style={{ border: `4px solid ${isDark ? 'var(--surface-dark)' : 'white'}`, boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
                                        <Title order={3} ff="var(--font-serif)" size={24} c="secondary.6" mb="xs">Sarah Jenkins</Title>
                                        <Text size="xs" fw={700} c="primary.5" style={{ textTransform: 'uppercase', letterSpacing: '0.1em' }} mb="xl">Traveler • Photographer</Text>
                                        <Text size="sm" c="dimmed" lh={1.6} ff="var(--font-serif)" fs="italic" mb="xl">Hi! I&apos;m Sarah. I travel the world solo and document the beautiful little details I find along the way.</Text>
                                        <Button variant="default" radius="xl" fullWidth>View Profile</Button>
                                    </Box>

                                    {/* Popular Posts */}
                                    <Box bg={isDark ? 'var(--surface-dark)' : 'white'} p="xl" style={{ borderRadius: '1rem', border: `1px solid ${isDark ? '#2A2E2A' : '#e5e7eb'}`, boxShadow: '2px 4px 12px rgba(140, 107, 93, 0.15)' }}>
                                        <Text size="xs" fw={700} c="dimmed" mb="xl" pb="xs" style={{ textTransform: 'uppercase', letterSpacing: '0.1em', borderBottom: `1px solid ${isDark ? '#3E3228' : '#e5e7eb'}` }}>Popular now</Text>
                                        <Stack gap="xl">
                                            {[
                                                { num: '01', title: '5 Days in Paris Guide', meta: 'Europe • 5 min read' },
                                                { num: '02', title: 'Best Cafes in Seoul', meta: 'Asia • 3 min read' },
                                                { num: '03', title: 'Bali on a Budget', meta: 'Asia • 8 min read' },
                                            ].map((post, i) => (
                                                <Group gap="md" align="flex-start" wrap="nowrap" key={i} style={{ cursor: 'pointer' }}>
                                                    <Text ff="var(--font-serif)" fs="italic" size={32} fw={700} c="gray.3" lh={1}>{post.num}</Text>
                                                    <Box>
                                                        <Title order={5} ff="var(--font-serif)" size={16} mb={4} c={isDark ? 'white' : 'var(--text-main)'}>{post.title}</Title>
                                                        <Text size="xs" c="dimmed" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>{post.meta}</Text>
                                                    </Box>
                                                </Group>
                                            ))}
                                        </Stack>
                                    </Box>
                                </Stack>
                            </Box>
                        </Grid.Col>
                    </Grid>
                </Container>
            </Box>
            <Footer />
        </Box>
    );
}

function Anchor({ href, children, ...props }) {
    return <Text component={Link} href={href} style={{ textDecoration: 'none' }} {...props}>{children}</Text>;
}
