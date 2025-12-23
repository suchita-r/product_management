import { useEffect } from "react";
import {
  Container,
  Title,
  Table,
  Badge,
  Avatar,
  Text,
  Group,
  Paper,
  Alert,
  Stack,
} from "@mantine/core";
import { IconAlertTriangle } from "@tabler/icons-react";
import { useProductStore } from "../store/product";

const LowStockPage = () => {
  const { products, fetchProducts } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Filter products with price < 30 (simulating low stock)
  const lowStockProducts = products.filter((product) => product.price < 30);

  return (
    <Container size="xl">
      <Stack gap="lg">
        <Title order={2}>Low Stock Alerts</Title>

        {lowStockProducts.length > 0 && (
          <Alert
            icon={<IconAlertTriangle size={20} />}
            title="Attention Required"
            color="orange"
            variant="light"
          >
            You have {lowStockProducts.length} product(s) with low stock levels
          </Alert>
        )}

        <Paper withBorder p="md" radius="md">
          <Table striped highlightOnHover withTableBorder>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Product</Table.Th>
                <Table.Th>Price</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Priority</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {lowStockProducts.length > 0 ? (
                lowStockProducts.map((product) => (
                  <Table.Tr key={product.id}>
                    <Table.Td>
                      <Group gap="sm">
                        <Avatar src={product.image} size={40} radius="md" />
                        <div>
                          <Text fw={500}>{product.name}</Text>
                          <Text size="xs" c="dimmed">
                            ID: {product.id}
                          </Text>
                        </div>
                      </Group>
                    </Table.Td>
                    <Table.Td>
                      <Text fw={700} c="blue">
                        ${product.price}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <Badge color="red" variant="light">
                        Low Stock
                      </Badge>
                    </Table.Td>
                    <Table.Td>
                      <Badge
                        color={product.price < 20 ? "red" : "orange"}
                        variant="filled"
                      >
                        {product.price < 20 ? "Critical" : "Warning"}
                      </Badge>
                    </Table.Td>
                  </Table.Tr>
                ))
              ) : (
                <Table.Tr>
                  <Table.Td colSpan={4}>
                    <Text ta="center" c="dimmed" py={30}>
                      No low stock items! 🎉
                    </Text>
                  </Table.Td>
                </Table.Tr>
              )}
            </Table.Tbody>
          </Table>
        </Paper>
      </Stack>
    </Container>
  );
};

export default LowStockPage;