import {
  Container,
  Title,
  Paper,
  TextInput,
  NumberInput,
  Button,
  Stack,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconCheck, IconX } from "@tabler/icons-react";
import { useState } from "react";
import { useProductStore } from "../store/product";

const CreatePage = () => {
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: "",
  });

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
      setNewProduct({ name: "", price: "", image: "" });
    }
  };

  return (
    <Container size="sm" py={40}>
      <Stack gap="xl">
        <Title
          order={1}
          ta="center"
          variant="gradient"
          gradient={{ from: 'cyan', to: 'blue', deg: 90 }}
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
              required
            />
            <TextInput
              label="Image URL"
              placeholder="Enter image URL"
              value={newProduct.image}
              onChange={(e) =>
                setNewProduct({ ...newProduct, image: e.target.value })
              }
              required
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