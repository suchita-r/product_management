import { useEffect, useState } from "react";
import {
  Container,
  Title,
  Table,
  ActionIcon,
  Group,
  TextInput,
  Badge,
  Avatar,
  Text,
  Modal,
  Stack,
  NumberInput,
  Button,
  Paper,
  Select,
} from "@mantine/core";
import {
  IconSearch,
  IconEdit,
  IconTrash,
  IconCheck,
  IconX,
} from "@tabler/icons-react";
import { useDisclosure } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import { useProductStore } from "../store/product";

const ProductsPage = () => {
  const { products, fetchProducts, deleteProduct, updateProduct } = useProductStore();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [opened, { open, close }] = useDisclosure(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [updatedProduct, setUpdatedProduct] = useState({});

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleDelete = async (id) => {
    const { success, message } = await deleteProduct(id);
    notifications.show({
      title: success ? "Success" : "Error",
      message: message,
      color: success ? "green" : "red",
      icon: success ? <IconCheck size={18} /> : <IconX size={18} />,
    });
  };

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setUpdatedProduct(product);
    open();
  };

  const handleUpdate = async () => {
    const { success, message } = await updateProduct(
      selectedProduct.id,
      updatedProduct
    );
    close();
    notifications.show({
      title: success ? "Success" : "Error",
      message: message,
      color: success ? "green" : "red",
      icon: success ? <IconCheck size={18} /> : <IconX size={18} />,
    });
  };

  const getStatusBadge = (price) => {
    if (price < 30) return { color: "red", label: "Low Stock" };
    if (price < 60) return { color: "yellow", label: "Medium" };
    return { color: "green", label: "In Stock" };
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === "all" ||
      (filter === "low" && product.price < 30) ||
      (filter === "medium" && product.price >= 30 && product.price < 60) ||
      (filter === "high" && product.price >= 60);
    return matchesSearch && matchesFilter;
  });

  return (
    <Container size="xl">
      <Stack gap="lg">
        <Title order={2}>All Products</Title>

        <Paper withBorder p="md" radius="md">
          <Group mb="md">
            <TextInput
              placeholder="Search products..."
              leftSection={<IconSearch size={18} />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ flex: 1 }}
            />
            <Select
              placeholder="Filter by status"
              data={[
                { value: "all", label: "All Products" },
                { value: "low", label: "Low Stock" },
                { value: "medium", label: "Medium Stock" },
                { value: "high", label: "In Stock" },
              ]}
              value={filter}
              onChange={setFilter}
              w={200}
            />
          </Group>

          <Table striped highlightOnHover withTableBorder>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Product</Table.Th>
                <Table.Th>Price</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => {
                  const status = getStatusBadge(product.price);
                  return (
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
                        <Badge color={status.color} variant="light">
                          {status.label}
                        </Badge>
                      </Table.Td>
                      <Table.Td>
                        <Group gap="xs">
                          <ActionIcon
                            variant="light"
                            color="blue"
                            onClick={() => handleEdit(product)}
                          >
                            <IconEdit size={18} />
                          </ActionIcon>
                          <ActionIcon
                            variant="light"
                            color="red"
                            onClick={() => handleDelete(product.id)}
                          >
                            <IconTrash size={18} />
                          </ActionIcon>
                        </Group>
                      </Table.Td>
                    </Table.Tr>
                  );
                })
              ) : (
                <Table.Tr>
                  <Table.Td colSpan={4}>
                    <Text ta="center" c="dimmed" py={30}>
                      No products found
                    </Text>
                  </Table.Td>
                </Table.Tr>
              )}
            </Table.Tbody>
          </Table>
        </Paper>
      </Stack>

      {/* Edit Modal */}
      <Modal opened={opened} onClose={close} title="Edit Product" centered>
        <Stack gap="md">
          <TextInput
            label="Product Name"
            placeholder="Product Name"
            value={updatedProduct.name || ""}
            onChange={(e) =>
              setUpdatedProduct({ ...updatedProduct, name: e.target.value })
            }
          />
          <NumberInput
            label="Price"
            placeholder="Price"
            value={updatedProduct.price || ""}
            onChange={(value) =>
              setUpdatedProduct({ ...updatedProduct, price: value })
            }
            min={0}
            step={0.01}
            decimalScale={2}
          />
          <TextInput
            label="Image URL"
            placeholder="Image URL"
            value={updatedProduct.image || ""}
            onChange={(e) =>
              setUpdatedProduct({ ...updatedProduct, image: e.target.value })
            }
          />

          <Group justify="flex-end" mt="md">
            <Button variant="default" onClick={close}>
              Cancel
            </Button>
            <Button color="blue" onClick={handleUpdate}>
              Update
            </Button>
          </Group>
        </Stack>
      </Modal>
    </Container>
  );
};

export default ProductsPage;