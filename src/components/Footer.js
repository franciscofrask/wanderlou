'use client';

import { Box, Container, Grid, Group, Stack, Text, Anchor, useMantineColorScheme, ActionIcon } from '@mantine/core';

export function Footer() {
    const { colorScheme } = useMantineColorScheme();
    const bg = colorScheme === 'dark' ? 'var(--background-dark)' : 'var(--background-light)';
    const borderTop = `1px solid ${colorScheme === 'dark' ? '#2A2E2A' : '#e5e7eb'}`;

    return (
        <Box component="footer" bg={bg} pt={64} pb={32} style={{ borderTop }}>
            <Container size="xl" px="md">
                <Grid gutter={48}>
                    <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
                        <Stack gap="md">
                            <Group gap="xs">
                                <Box
                                    w={32} h={32}
                                    style={{ borderRadius: '50%', backgroundColor: 'var(--mantine-color-primary-5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                >
                                    <Text c="white" span><span className="material-symbols-outlined" style={{ fontSize: 18 }}>park</span></Text>
                                </Box>
                                <Text ff="var(--font-serif)" fw={700} fs="italic" size="xl" c={colorScheme === 'dark' ? 'white' : 'var(--text-main)'}>
                                    Roots & Routes
                                </Text>
                            </Group>
                            <Text size="sm" c="dimmed">
                                Curating the most beautiful, untamed corners of the world for the mindful traveler.
                            </Text>
                        </Stack>
                    </Grid.Col>

                    <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
                        <Text fw={700} mb="md" c={colorScheme === 'dark' ? 'white' : 'var(--text-main)'}>Explore</Text>
                        <Stack gap="xs">
                            <Anchor href="/destinations" c="dimmed" size="sm" underline="never" _hover={{ color: 'primary.5' }}>Destinations</Anchor>
                            <Anchor href="/itineraries" c="dimmed" size="sm" underline="never" _hover={{ color: 'primary.5' }}>Hiking Guides</Anchor>
                            <Anchor href="#" c="dimmed" size="sm" underline="never" _hover={{ color: 'primary.5' }}>Sustainable Living</Anchor>
                            <Anchor href="/post" c="dimmed" size="sm" underline="never" _hover={{ color: 'primary.5' }}>Photography</Anchor>
                        </Stack>
                    </Grid.Col>

                    <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
                        <Text fw={700} mb="md" c={colorScheme === 'dark' ? 'white' : 'var(--text-main)'}>Community</Text>
                        <Stack gap="xs">
                            <Anchor href="/profile" c="dimmed" size="sm" underline="never" _hover={{ color: 'primary.5' }}>About Me</Anchor>
                            <Anchor href="#" c="dimmed" size="sm" underline="never" _hover={{ color: 'primary.5' }}>Contact</Anchor>
                            <Anchor href="#" c="dimmed" size="sm" underline="never" _hover={{ color: 'primary.5' }}>Work With Me</Anchor>
                            <Anchor href="#" c="dimmed" size="sm" underline="never" _hover={{ color: 'primary.5' }}>Newsletter</Anchor>
                        </Stack>
                    </Grid.Col>

                    <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
                        <Text fw={700} mb="md" c={colorScheme === 'dark' ? 'white' : 'var(--text-main)'}>Follow Along</Text>
                        <Group gap="sm">
                            <ActionIcon variant="default" radius="xl" size="lg" shadow="sm" _hover={{ bg: 'primary.5', color: 'white' }}>
                                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>public</span>
                            </ActionIcon>
                            <ActionIcon variant="default" radius="xl" size="lg" shadow="sm" _hover={{ bg: 'primary.5', color: 'white' }}>
                                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>share</span>
                            </ActionIcon>
                        </Group>
                    </Grid.Col>
                </Grid>

                <Group justify="space-between" align="center" mt={64} pt={32} style={{ borderTop: borderTop }} c="dimmed" size="xs">
                    <Text size="xs">© 2024 Roots & Routes. All rights reserved.</Text>
                    <Group gap="lg">
                        <Anchor href="#" c="dimmed" size="xs">Privacy Policy</Anchor>
                        <Anchor href="#" c="dimmed" size="xs">Terms of Service</Anchor>
                    </Group>
                </Group>
            </Container>
        </Box>
    );
}
