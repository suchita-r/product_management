import { Paper, Group, Text, ThemeIcon } from "@mantine/core";

const StatsCard = ({ title, value, icon: Icon, color, subtitle }) => {
  return (
    <Paper withBorder p="md" radius="md" shadow="sm">
      <Group justify="space-between">
        <div>
          <Text c="dimmed" tt="uppercase" fw={700} size="xs">
            {title}
          </Text>
          <Text fw={700} size="xl" mt="xs">
            {value}
          </Text>
          {subtitle && (
            <Text c="dimmed" size="sm" mt={5}>
              {subtitle}
            </Text>
          )}
        </div>
        <ThemeIcon color={color} size={60} radius="md" variant="light">
          <Icon size={32} stroke={1.5} />
        </ThemeIcon>
      </Group>
    </Paper>
  );
};

export default StatsCard;