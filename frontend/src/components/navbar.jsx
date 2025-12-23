import { 
  Container, 
  Group, 
  Text, 
  import { 
  Container, 
  Group, 
  Text, 
  ActionIcon, 
  useMantineColorScheme,
  Gradient,
  Button
} from "@mantine/core";
import { Link } from "react-router-dom";
import { IconPlus, IconMoon, IconSun } from "@tabler/icons-react";

const Navbar = () => {
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();

  return (
    <Container size="lg" h="100%" style={{ display: 'flex', alignItems: 'center' }}>
      <Group justify="space-between" style={{ width: '100%' }}>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <Text
            size="xl"
            fw={900}
            variant="gradient"
            gradient={{ from: 'cyan', to: 'blue', deg: 90 }}
            tt="uppercase"
          >
            Product Store 🛒
          </Text>
        </Link>

        <Group gap="xs">
          <Link to="/create">
            <ActionIcon variant="filled" size="lg" color="blue">
              <IconPlus size={20} />
            </ActionIcon>
          </Link>
          <ActionIcon 
            variant="default" 
            size="lg" 
            onClick={toggleColorScheme}
          >
            {colorScheme === "dark" ? (
              <IconSun size={20} />
            ) : (
              <IconMoon size={20} />
            )}
          </ActionIcon>
        </Group>
      </Group>
    </Container>
  );
};

export default Navbar;ActionIcon, 
  useMantineColorScheme,
  Button
} from "@mantine/core";
import { Link } from "react-router-dom";
import { IconPlus, IconMoon, IconSun } from "@tabler/icons-react";

const Navbar = () => {
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();

  return (
    <Container size="lg" h="100%" style={{ display: 'flex', alignItems: 'center' }}>
      <Group justify="space-between" style={{ width: '100%' }}>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <Text
            size="xl"
            fw={900}
            variant="gradient"
            gradient={{ from: 'cyan', to: 'blue', deg: 90 }}
            tt="uppercase"
          >
            Product Store 🛒
          </Text>
        </Link>

        <Group gap="xs">
          <Link to="/create">
            <ActionIcon variant="filled" size="lg" color="blue">
              <IconPlus size={20} />
            </ActionIcon>
          </Link>
          <ActionIcon 
            variant="default" 
            size="lg" 
            onClick={toggleColorScheme}
          >
            {colorScheme === "dark" ? (
              <IconSun size={20} />
            ) : (
              <IconMoon size={20} />
            )}
          </ActionIcon>
        </Group>
      </Group>
    </Container>
  );
};

export default Navbar;