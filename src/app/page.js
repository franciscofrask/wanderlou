'use client';

import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Box, Button, Container, Grid, Group, Image, Stack, Text, Title, ActionIcon, TextInput, Badge, useMantineColorScheme } from '@mantine/core';
import { IconArrowRight, IconPlayerPlayFilled } from '@tabler/icons-react';
import Link from 'next/link';
import classes from './page.module.css';

export default function Home() {
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <Box>
      <Header />
      <Box component="main" style={{ flexGrow: 1 }}>
        {/* Hero Section */}
        <Box component="section" pos="relative" style={{ overflow: 'hidden' }} py={80}>
          {/* Floating icons (can be refined with CSS animations in a real app, keeping it simple here) */}
          <Box pos="absolute" right={40} top={80} c="primary.1" style={{ pointerEvents: 'none', animation: 'float 6s ease-in-out infinite' }}>
            <span className="material-symbols-outlined" style={{ fontSize: 96 }}>eco</span>
          </Box>
          <Box pos="absolute" left={40} bottom={80} c="secondary.1" style={{ pointerEvents: 'none', animation: 'float 7s ease-in-out infinite 1s' }}>
            <span className="material-symbols-outlined" style={{ fontSize: 128 }}>spa</span>
          </Box>

          <Container size="xl" px="md">
            <Grid gutter={48} align="center">
              <Grid.Col span={{ base: 12, lg: 6 }} style={{ zIndex: 10 }}>
                <Stack gap="xl" ta={{ base: 'center', lg: 'left' }}>
                  <Badge
                    variant="light"
                    color="primary"
                    size="lg"
                    radius="xl"
                    leftSection={<span className="material-symbols-outlined" style={{ fontSize: 16 }}>psychiatry</span>}
                    className={classes.heroBadge}
                  >
                    Nature&apos;s Calling
                  </Badge>

                  <Title ff="var(--font-serif)" size={64} fw={700} lh={1.1} c={isDark ? 'white' : 'var(--text-main)'}>
                    Wandering where the <br />
                    <Text span fs="italic" c="primary.5" inherit>wifi is weak.</Text>
                  </Title>

                  <Text size="lg" c="dimmed" maw={500} mx={{ base: 'auto', lg: 0 }}>
                    Join me as I explore ancient forests, misty mountains, and sustainable stays that bring us closer to the earth.
                  </Text>

                  <Group gap="md" justify={{ base: 'center', lg: 'flex-start' }} mt="md">
                    <Button
                      size="xl"
                      radius="xl"
                      color="primary.5"
                      rightSection={<IconArrowRight size={20} />}
                      style={{ boxShadow: '0 20px 25px -5px rgb(95 113 97 / 0.2), 0 8px 10px -6px rgb(95 113 97 / 0.2)', transition: 'transform 0.2s', '&:hover': { transform: 'scale(1.05)' } }}
                    >
                      Start Exploring
                    </Button>
                    <Button
                      size="xl"
                      radius="xl"
                      variant="default"
                      leftSection={<IconPlayerPlayFilled size={20} color="var(--mantine-color-secondary-5)" />}
                    >
                      Nature Vlog
                    </Button>
                  </Group>
                </Stack>
              </Grid.Col>

              <Grid.Col span={{ base: 12, lg: 6 }} pos="relative">
                <Box pos="relative" display="flex" style={{ justifyContent: 'center' }}>
                  <Box
                    pos="relative"
                    w="100%"
                    maw={400}
                    style={{
                      aspectRatio: '4/5',
                      overflow: 'hidden',
                      borderTopLeftRadius: '10rem',
                      borderTopRightRadius: '10rem',
                      borderBottomLeftRadius: '2rem',
                      borderBottomRightRadius: '2rem',
                      boxShadow: isDark
                        ? '0 0 0 8px var(--surface-dark), 0 25px 50px -12px rgba(0,0,0,0.25)'
                        : '0 0 0 8px rgba(255,255,255,0.5), 0 25px 50px -12px rgba(0,0,0,0.25)',
                      transition: 'transform 0.5s',
                    }}
                    className={classes.heroImageCard}
                  >
                    <Image
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7So42Ddt0j8u8uYSb4lTOp70oK-HI7DD9d7pelkLN4QfKdrJzKoZfg8JCpmqkfk2t5hRpdsVJR6IH-siKTeAlouQDh5vwG8KenJ8FAZ0eoSUZWDPYZzceGt4_Z0Gez5sTneC-UHtm4S91OfySGn4P_B6CtFvCDrLwrq6IeR4TFqXccXCC6md-AbiTO6X5M8hrkwiUtLHavdR1_NeaCUvjoE62Hr74SCIppqzke71zSvrsn9HC7d3ouOa9MwHX-f0vAALLHn3u7gs"
                      alt="Traveler"
                      h="100%"
                      fit="cover"
                      style={{ filter: 'brightness(0.95)' }}
                    />

                    {/* Floating location card */}
                    <Box pos="absolute" bottom={24} right={24} bg={isDark ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.95)'} style={{ backdropFilter: 'blur(4px)', borderRadius: 9999, border: `1px solid ${isDark ? '#3f3f46' : '#f5f5f4'}` }} p="xs" pr="md">
                      <Group gap="sm" wrap="nowrap">
                        <Box w={40} h={40} bg="primary.5" c="white" style={{ borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <span className="material-symbols-outlined">park</span>
                        </Box>
                        <Stack gap={0}>
                          <Text size="xs" fw={700} c="dimmed">Currently Hiking</Text>
                          <Text size="sm" fw={700} c={isDark ? 'white' : 'var(--text-main)'}>Swiss Alps</Text>
                        </Stack>
                      </Group>
                    </Box>
                  </Box>

                  {/* Decorative blobs */}
                  <Box pos="absolute" right={-16} top={40} w={192} h={192} bg="accent-sage" style={{ zIndex: -10, borderRadius: '50%', filter: 'blur(64px)', opacity: isDark ? 0.1 : 0.6, mixBlendMode: 'multiply' }} />
                  <Box pos="absolute" left={-16} bottom={40} w={224} h={224} bg="accent-earth" style={{ zIndex: -10, borderRadius: '50%', filter: 'blur(64px)', opacity: isDark ? 0.1 : 0.6, mixBlendMode: 'multiply' }} />
                </Box>
              </Grid.Col>
            </Grid>
          </Container>
        </Box>

        {/* Content Section */}
        <Box component="section" px="md" py="xl">
          <Container size="xl">
            {/* Filter Buttons */}
            <Group justify="center" gap="sm" pb={48}>
              <Button leftSection={<span className="material-symbols-outlined" style={{ fontSize: 18 }}>public</span>} radius="xl" color="primary.5" shadow="md">All Posts</Button>
              <Button variant="default" leftSection={<span className="material-symbols-outlined" style={{ fontSize: 18 }}>hiking</span>} radius="xl" c="dimmed">Hiking</Button>
              <Button variant="default" leftSection={<span className="material-symbols-outlined" style={{ fontSize: 18 }}>cabin</span>} radius="xl" c="dimmed">Cabins</Button>
              <Button variant="default" leftSection={<span className="material-symbols-outlined" style={{ fontSize: 18 }}>forest</span>} radius="xl" c="dimmed">Forests</Button>
              <Button variant="default" leftSection={<span className="material-symbols-outlined" style={{ fontSize: 18 }}>local_florist</span>} radius="xl" c="dimmed">Flora</Button>
            </Group>

            <Grid gutter={48}>
              <Grid.Col span={{ base: 12, lg: 8 }}>
                <Group justify="space-between" align="baseline" mb="xl">
                  <Title order={3} ff="var(--font-serif)" size={32} c={isDark ? 'white' : 'var(--text-main)'}>Latest from the Wild</Title>
                  <Anchor href="#" size="sm" fw={700} c="primary.5">View All</Anchor>
                </Group>

                <Grid>
                  {/* Article 1 */}
                  <Grid.Col span={{ base: 12, sm: 6 }}>
                    <Stack gap="md" className={classes.articleCard}>
                      <Box pos="relative" style={{ aspectRatio: '4/3', overflow: 'hidden', borderRadius: '1rem' }} bg="gray.1">
                        <ActionIcon pos="absolute" right={12} top={12} radius="xl" size="lg" variant="white" c="primary.5" shadow="sm" style={{ zIndex: 10 }}>
                          <span className="material-symbols-outlined" style={{ fontSize: 20 }}>favorite</span>
                        </ActionIcon>
                        <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFmZUAfN0fisUhigBFxJrtF9SVBSktCK1pR9klY5ppgxBCIgZbeJDV4zWIqLYNc6WeVdShOqIl0iya8CykG2S0pl64DLgYpX7C1B0iOaeyH3NA4esFex3IvjERTccIrVdkiRbrmPMmZL1SS3BaOgiCIr3WfljTc35qSfl6RO-OJZxX-Ho2jZQN4ipv5KBdZsdh6nmDmhjsPL6cR133zUbobkNBYVCTFeFTd9nJbGQjhSroOEBKJSe_qCYDpbr4cSLstmstTIxck9Q" alt="Post" h="100%" fit="cover" className={classes.articleImage} />
                      </Box>
                      <Stack gap="xs">
                        <Group gap="xs" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          <Text size="xs" fw={700} c="secondary.5">Eco-Stay</Text>
                          <Box w={4} h={4} style={{ borderRadius: '50%' }} bg="secondary.2" />
                          <Text size="xs" fw={700} c="secondary.5">5 min read</Text>
                        </Group>
                        <Title order={4} ff="var(--font-serif)" size={20} lh={1.2} c={isDark ? 'white' : 'var(--text-main)'} className={classes.articleTitle}>
                          Sustainable Mornings: Breakfast with a View
                        </Title>
                        <Text size="sm" c="dimmed" lineClamp={2}>
                          Discovering local ingredients and slow food movements in the heart of the countryside.
                        </Text>
                      </Stack>
                    </Stack>
                  </Grid.Col>

                  {/* Article 2 */}
                  <Grid.Col span={{ base: 12, sm: 6 }}>
                    <Stack gap="md" className={classes.articleCard}>
                      <Box pos="relative" style={{ aspectRatio: '4/3', overflow: 'hidden', borderRadius: '1rem' }} bg="gray.1">
                        <ActionIcon pos="absolute" right={12} top={12} radius="xl" size="lg" variant="white" c="primary.5" shadow="sm" style={{ zIndex: 10 }}>
                          <span className="material-symbols-outlined" style={{ fontSize: 20 }}>favorite</span>
                        </ActionIcon>
                        <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSlY7LgzTbOXPnRiUmBKU8qh51afNBJwjXodxhm9kiWlAkpF9AYphKRZ8fmSq8BrCyNM0iROnoUElz5h6AOak82SyDhR9m6gxJejG7xs-f-6OrWRSw3iXJ3K0e8PZDxawIOsKgSyKr4BodaQyGLs2Qr2T0AKb-pMRT7HxoW8KJ4G_Lss2kbl9T1cPpkxK3Fj4shPMi3TMA1TgiP2KJVxR510pyOYftwkjOCxkrM8TCmXpTjbjVsMS0B_LV0cufo8QBc-zUTvhM_s8" alt="Post" h="100%" fit="cover" className={classes.articleImage} />
                      </Box>
                      <Stack gap="xs">
                        <Group gap="xs" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          <Text size="xs" fw={700} c="secondary.5">Seasonal</Text>
                          <Box w={4} h={4} style={{ borderRadius: '50%' }} bg="secondary.2" />
                          <Text size="xs" fw={700} c="secondary.5">7 min read</Text>
                        </Group>
                        <Title order={4} ff="var(--font-serif)" size={20} lh={1.2} c={isDark ? 'white' : 'var(--text-main)'} className={classes.articleTitle}>
                          Spring Awakening: The Blossoms of the Valley
                        </Title>
                        <Text size="sm" c="dimmed" lineClamp={2}>
                          Timing is everything when trying to catch nature's most delicate display of renewal.
                        </Text>
                      </Stack>
                    </Stack>
                  </Grid.Col>
                </Grid>
              </Grid.Col>

              {/* Sidebar */}
              <Grid.Col span={{ base: 12, lg: 4 }}>
                <Box pos="sticky" top={96}>
                  <Stack gap="xl">
                    {/* Author Card */}
                    <Box
                      p="xl"
                      ta="center"
                      style={{ borderRadius: '1.5rem', border: `1px solid ${isDark ? '#2A2E2A' : '#f5f5f4'}`, boxShadow: isDark ? 'none' : '0 10px 40px -10px rgba(95, 113, 97, 0.15)' }}
                      bg={isDark ? 'var(--surface-dark)' : 'white'}
                      pos="relative"
                      mt={40}
                    >
                      <Box
                        w={96} h={96}
                        pos="absolute" top={-40} style={{ left: '50%', transform: 'translateX(-50%)', borderRadius: '50%', overflow: 'hidden', border: `4px solid ${isDark ? 'var(--surface-dark)' : 'white'}`, boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      >
                        <Image src="https://lh3.googleusercontent.com/aida-public/AB6AXuChYzCXAiMDtsBa5LnNgAITHtyDLM4eVm608Wt0jrXwJ75gSlPiXkchlzqEZRFoUwACIVdR3AP_DZ6Hofqsx_6LaQv-AQInRFFwcXJj-mzul4CAt8Bh4gmJZHNQMWsYK7q3UZ39jeFhy7jEJZtWtZ3RvsgafXa6gYhtRRr44gWv-Z5aL-GtfA0igtod9A8iLdsQdBlXtcAYDYGNu1VO5Pe__3fKO8HV88Jd4zKLgM2wwemPCM87euSveHQ4LkiATp_5UIWQzX3VsHo" alt="Author" h="100%" fit="cover" />
                      </Box>

                      <Box mt="xl" pt="sm">
                        <Title order={3} ff="var(--font-serif)" size={24} c={isDark ? 'white' : 'var(--text-main)'} mb="md">Hi, I&apos;m Sarah!</Title>
                        <Box w={48} h={2} bg="primary.2" mx="auto" mb="md" style={{ borderRadius: 9999 }} />
                        <Text size="sm" c="dimmed" lh={1.6} mb="sm">
                          Welcome to my field notes! I&apos;m a nature enthusiast obsessed with mossy trails, ethical travel, and finding the perfect sunrise spot.
                        </Text>
                        <Anchor href="#" size="sm" fw={700} c="primary.5">Read my journal →</Anchor>
                      </Box>
                    </Box>

                    {/* Newsletter Card */}
                    <Box p="xl" style={{ borderRadius: '1.5rem', border: '1px solid var(--mantine-color-primary-1)' }} bg={isDark ? 'rgba(95, 113, 97, 0.1)' : '#F0F4F1'}>
                      <Title order={3} ff="var(--font-serif)" size={20} c={isDark ? 'white' : 'var(--text-main)'} mb="xs">Join the Adventure</Title>
                      <Text size="sm" c="dimmed" mb="md">Get hiking tips and eco-friendly guides delivered to your inbox.</Text>
                      <Stack gap="xs">
                        <TextInput placeholder="Your email address" radius="xl" size="md" />
                        <Button radius="xl" size="md" color="primary.5" fullWidth>Subscribe</Button>
                      </Stack>
                    </Box>
                  </Stack>
                </Box>
              </Grid.Col>
            </Grid>
          </Container>
        </Box>

        {/* Quote Banner */}
        <Box component="section" mt={48} py={64} bg={isDark ? 'var(--mantine-color-primary-9)' : 'primary.5'} c="white" ta="center">
          <Container size="md">
            <Stack align="center" gap="md">
              <span className="material-symbols-outlined" style={{ fontSize: 48 }}>landscape</span>
              <Title ff="var(--font-serif)" size={36} fw={700}>&quot;In every walk with nature one receives far more than he seeks.&quot;</Title>
              <Text size="lg" fw={500} style={{ opacity: 0.9 }}>- John Muir</Text>
            </Stack>
          </Container>
        </Box>
      </Box>
      <Footer />
    </Box>
  );
}

function Anchor({ href, children, ...props }) {
  return <Text component={Link} href={href} style={{ textDecoration: 'none' }} {...props}>{children}</Text>;
}
