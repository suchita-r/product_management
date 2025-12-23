import { useEffect, useState } from "react";
import {
  Container,
  Title,
  SimpleGrid,
  Paper,
  Text,
  Group,
  Button,
  Badge,
  Stack,
  Table,
} from "@mantine/core";
import { BarChart, PieChart } from "@mantine/charts";
import {
  IconBox,
  IconAlertTriangle,
  IconCurrencyDollar,
  IconTrendingUp,
  IconPlus,
  IconList,
  IconChartBar,
} from "@tabler/icons-react";
import { useProductStore } from "../store/product";
import { Link } from "react-router-dom";
import StatsCard from "../components/StatsCard";

const DashboardPage = () => {
  const { products, fetchProducts } = useProductStore();
  const [stats, setStats] = useState({
    total: 0,
    lowStock: 0,
    totalValue: 0,
    avgPrice: 0,
  });

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    if (products.length > 0) {
      const total = products.length;
      const lowStock = products.filter((p) => p.price < 30).length; // Simulating low stock
      const totalValue = products.reduce((sum, p) => sum + parseFloat(p.price), 0);
      const avgPrice = totalValue / total;

      setStats({
        total,
        lowStock,
        totalValue: totalValue.toFixed(2),
        avgPrice: avgPrice.toFixed(2),
      });
    }
  }, [products]);

  // Chart data
  const barData = products.slice(0, 6).map((p) => ({
    product: p.name.substring(0, 10),
    price: parseFloat(p.price),
  }));

  const pieData = [
    { name: "Low Price", value: products.filter((p) => p.price < 30).length, color: "red.6" },
    { name: "Medium Price", value: products.filter((p) => p.price >= 30 && p.price < 60).length, color: "yellow.6" },
    { name: "High Price", value: products.filter((p) => p.price >= 60).length, color: "green.6" },
  ];

  const recentProducts = products.slice(0, 5);

  return (
    <Container size="xl">
      <Stack gap="xl">
        <Group justify="space-between" align="center">
          <Title order={2}>Dashboard Overview</Title>
          <Group>
            <Button component={Link} to="/create" leftSection={<IconPlus size={18} />}>
              Add Product
            </Button>
            <Button variant="light" component={Link} to="/products" leftSection={<IconList size={18} />}>
              View All
            </Button>
          </Group>
        </Group>

        {/* Stats Cards */}
        <SimpleGrid cols={{ base: 1, xs: 2, md: 4 }} spacing="lg">
          <StatsCard
            title="Total Products"
            value={stats.total}
            icon={IconBox}
            color="blue"
            subtitle="In inventory"
          />
          <StatsCard
            title="Low Stock Items"
            value={stats.lowStock}
            icon={IconAlertTriangle}
            color="orange"
            subtitle="Needs attention"
          />
          <StatsCard
            title="Total Value"
            value={`$${stats.totalValue}`}
            icon={IconCurrencyDollar}
            color="green"
            subtitle="Inventory worth"
          />
          <StatsCard
            title="Average Price"
            value={`$${stats.avgPrice}`}
            icon={IconTrendingUp}
            color="violet"
            subtitle="Per product"
          />
        </SimpleGrid>

        {/* Charts */}
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
          <Paper withBorder p="md" radius="md" shadow="sm">
            <Title order={4} mb="md">
              Product Prices
            </Title>
            {barData.length > 0 ? (
              <BarChart
                h={300}
                data={barData}
                dataKey="product"
                series={[{ name: "price", color: "blue.6" }]}
                tickLine="y"
              />
            ) : (
              <Text c="dimmed" ta="center" py={50}>
                No data available
              </Text>
            )}
          </Paper>

          <Paper withBorder p="md" radius="md" shadow="sm">
            <Title order={4} mb="md">
              Price Distribution
            </Title>
            {pieData.some((d) => d.value > 0) ? (
              <PieChart
                h={300}
                data={pieData}
                withLabelsLine
                labelsPosition="outside"
                labelsType="value"
                withLabels
              />
            ) : (
              <Text c="dimmed" ta="center" py={50}>
                No data available
              </Text>
            )}
          </Paper>
        </SimpleGrid>

        {/* Recent Activity */}
        <Paper withBorder p="md" radius="md" shadow="sm">
          <Group justify="space-between" mb="md">
            <Title order={4}>Recent Products</Title>
            <Button variant="subtle" component={Link} to="/products" size="xs">
              View All
            </Button>
          </Group>
          {recentProducts.length > 0 ? (
            <Table striped highlightOnHover>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th>Product Name</Table.Th>
                  <Table.Th>Price</Table.Th>
                  <Table.Th>Status</Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {recentProducts.map((product) => (
                  <Table.Tr key={product.id}>
                    <Table.Td>
                      <Group gap="xs">
                        <Text fw={500}>{product.name}</Text>
                      </Group>
                    </Table.Td>
                    <Table.Td>
                      <Text fw={700}>${product.price}</Text>
                    </Table.Td>
                    <Table.Td>
                      <Badge
                        color={
                          product.price < 30
                            ? "red"
                            : product.price < 60
                            ? "yellow"
                            : "green"
                        }
                        variant="light"
                      >
                        {product.price < 30
                          ? "Low Stock"
                          : product.price < 60
                          ? "Medium"
                          : "In Stock"}
                      </Badge>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          ) : (
            <Text c="dimmed" ta="center" py={30}>
              No products yet
            </Text>
          )}
        </Paper>
      </Stack>
    </Container>
  );
};

export default DashboardPage;