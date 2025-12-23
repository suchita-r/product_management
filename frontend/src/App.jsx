import { AppShell, Burger, Group, Text, NavLink, ScrollArea } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { Route, Routes, useLocation, Link } from "react-router-dom";
import {
  IconDashboard,
  IconBox,
  IconPlus,
  IconAlertTriangle,
  IconChartBar,
  IconSettings,
  IconShoppingCart,
} from "@tabler/icons-react";
import DashboardPage from "./pages/DashboardPage";
import CreatePage from "./pages/CreatePage";
import ProductsPage from "./pages/ProductsPage";
import LowStockPage from "./pages/LowStockPage";
import ColorSchemeToggle from "./components/ColorSchemeToggle";

const navItems = [
  { icon: IconDashboard, label: "Dashboard", path: "/" },
  { icon: IconBox, label: "All Products", path: "/products" },
  { icon: IconPlus, label: "Add Product", path: "/create" },
  { icon: IconAlertTriangle, label: "Low Stock Alerts", path: "/low-stock" },
  { icon: IconChartBar, label: "Analytics", path: "/analytics" },
  { icon: IconSettings, label: "Settings", path: "/settings" },
];

function App() {
  const [opened, { toggle }] = useDisclosure();
  const location = useLocation();

  return (
    <AppShell
      header={{ height: 70 }}
      navbar={{
        width: 250,
        breakpoint: "sm",
        collapsed: { mobile: !opened },
      }}
      padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group>
            <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
            <IconShoppingCart size={28} stroke={2} />
            <Text
              size="xl"
              fw={900}
              variant="gradient"
              gradient={{ from: "cyan", to: "blue", deg: 90 }}
            >
              Product Store
            </Text>
          </Group>
          <ColorSchemeToggle />
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <AppShell.Section grow component={ScrollArea}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              component={Link}
              to={item.path}
              label={item.label}
              leftSection={<item.icon size={20} stroke={1.5} />}
              active={location.pathname === item.path}
              mb={5}
            />
          ))}
        </AppShell.Section>
      </AppShell.Navbar>

      <AppShell.Main>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path="/low-stock" element={<LowStockPage />} />
          <Route path="/analytics" element={<DashboardPage />} />
          <Route path="/settings" element={<DashboardPage />} />
        </Routes>
      </AppShell.Main>
    </AppShell>
  );
}

export default App;