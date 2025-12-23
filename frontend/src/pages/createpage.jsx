import {
  Container,
  Title,
  Paper,
  TextInput,
  NumberInput,
  Button,
  Stack,
  Group,
  Select,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconCheck, IconX, IconArrowLeft } from "@tabler/icons-react";
import { useState } from "react";
import { useProductStore } from "../store/product";
import { useNavigate } from "react-router-dom";

const CreatePage = () => {
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: "",
    quantity: 0,
    sku: "",
    category: "",
    low_stock_threshold: 10,
  });
  const navigate = useNavigate();

  const { createProduct } = useProductStore();

  const handleAddProduct = async () => {
    const { success, message } = await createProduct(newProduct);
    if (!success) {
      notifications.show({
        title: "Error",
        message: message,
        color: "red",
        icon: <IconX size={18} />,
      });
    } else {
      notifications.show({
        title: "Success",
        message: message,
        color: "green",
        icon: <IconCheck size={18} />,
      });
      setNewProduct({ 
        name: "", 
        price: "", 
        image: "", 
        quantity: 0, 
        sku: "", 
        category: "",
        low_stock_threshold: 10 
      });
      setTimeout(() => navigate("/"), 1500);
    }
  };

  return (
    <Container size="sm" py={40}>
      <Stack gap="xl">
        <Group>
          <Button
            variant="subtle"
            leftSection={<IconArrowLeft size={18} />}
            onClick={() => navigate("/")}
          >
            Back to Dashboard
          </Button>
        </Group>

        <Title
          order={1}
          ta="center"
          variant="gradient"
          gradient={{ from: "cyan", to: "blue", deg: 90 }}
        >
          Create New Product
        </Title>

        <Paper shadow="md" p="xl" radius="md" withBorder>
          <Stack gap="md">
            <TextInput
              label="Product Name"
              placeholder="Enter product name"
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({ ...newProduct, name: e.target.value })
              }
              required
              withAsterisk
            />

            <TextInput
              label="SKU"
              placeholder="Enter product SKU (e.g., LAP-001)"
              value={newProduct.sku}
              onChange={(e) =>
                setNewProduct({ ...newProduct, sku: e.target.value })
              }
              description="Unique product identifier"
            />

            <Select
              label="Category"
              placeholder="Select category"
              value={newProduct.category}
              onChange={(value) =>
                setNewProduct({ ...newProduct, category: value })
              }
              data={[
                { value: "Electronics", label: "Electronics" },
                { value: "Furniture", label: "Furniture" },
                { value: "Clothing", label: "Clothing" },
                { value: "Books", label: "Books" },
                { value: "Food", label: "Food" },
                { value: "Toys", label: "Toys" },
                { value: "Sports", label: "Sports" },
                { value: "Other", label: "Other" },
              ]}
              searchable
              clearable
            />

            <NumberInput
              label="Price"
              placeholder="Enter price"
              value={newProduct.price}
              onChange={(value) =>
                setNewProduct({ ...newProduct, price: value })
              }
              min={0}
              step={0.01}
              decimalScale={2}
              prefix="$"
              required
              withAsterisk
            />

            <NumberInput
              label="Quantity"
              placeholder="Enter stock quantity"
              value={newProduct.quantity}
              onChange={(value) =>
                setNewProduct({ ...newProduct, quantity: value })
              }
              min={0}
              required
              withAsterisk
              description="Current stock level"
            />

            <NumberInput
              label="Low Stock Threshold"
              placeholder="Enter threshold"
              value={newProduct.low_stock_threshold}
              onChange={(value) =>
                setNewProduct({ ...newProduct, low_stock_threshold: value })
              }
              min={0}
              description="Alert when quantity falls below this number"
            />

            <TextInput
              label="Image URL"
              placeholder="Enter image URL"
              value={newProduct.image}
              onChange={(e) =>
                setNewProduct({ ...newProduct, image: e.target.value })
              }
              required
              withAsterisk
              description="URL of product image"
            />

            <Button
              fullWidth
              color="blue"
              size="md"
              mt="md"
              onClick={handleAddProduct}
            >
              Add Product
            </Button>
          </Stack>
        </Paper>
      </Stack>
    </Container>
  );
};

export default CreatePage;