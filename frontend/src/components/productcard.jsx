import {
  Card,
  Image,
  Text,
  Group,
  ActionIcon,
  Modal,
  TextInput,
  NumberInput,
  Button,
  Stack,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { notifications } from "@mantine/notifications";
import { IconEdit, IconTrash, IconCheck, IconX } from "@tabler/icons-react";
import { useProductStore } from "../store/product";
import { useState } from "react";

const ProductCard = ({ product }) => {
  const [opened, { open, close }] = useDisclosure(false);
  const [updatedProduct, setUpdatedProduct] = useState(product);

  const { deleteProduct, updateProduct } = useProductStore();

  const handleDeleteProduct = async (pid) => {
    const { success, message } = await deleteProduct(pid);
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
    }
  };

  const handleUpdateProduct = async (pid, updatedProduct) => {
    const { success, message } = await updateProduct(pid, updatedProduct);
    close();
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
        message: "Product updated successfully",
        color: "green",
        icon: <IconCheck size={18} />,
      });
    }
  };

  return (
    <>
      <Card
        shadow="md"
        padding="lg"
        radius="md"
        withBorder
        style={{ 
          transition: 'transform 0.3s, box-shadow 0.3s',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-5px)';
          e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '';
        }}
      >
        <Card.Section>
          <Image
            src={product.image}
            height={200}
            alt={product.name}
            fit="cover"
          />
        </Card.Section>

        <Stack gap="xs" mt="md">
          <Text fw={600} size="lg">
            {product.name}
          </Text>

          <Text fw={700} size="xl" c="blue">
            ${product.price}
          </Text>

          <Group gap="xs">
            <ActionIcon 
              variant="filled" 
              color="blue" 
              size="lg"
              onClick={open}
            >
              <IconEdit size={18} />
            </ActionIcon>
            <ActionIcon
              variant="filled"
              color="red"
              size="lg"
              onClick={() => handleDeleteProduct(product.id)}
            >
              <IconTrash size={18} />
            </ActionIcon>
          </Group>
        </Stack>
      </Card>

      <Modal opened={opened} onClose={close} title="Update Product" centered>
        <Stack gap="md">
          <TextInput
            label="Product Name"
            placeholder="Product Name"
            value={updatedProduct.name}
            onChange={(e) =>
              setUpdatedProduct({ ...updatedProduct, name: e.target.value })
            }
          />
          <NumberInput
            label="Price"
            placeholder="Price"
            value={updatedProduct.price}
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
            value={updatedProduct.image}
            onChange={(e) =>
              setUpdatedProduct({ ...updatedProduct, image: e.target.value })
            }
          />

          <Group justify="flex-end" mt="md">
            <Button variant="default" onClick={close}>
              Cancel
            </Button>
            <Button
              color="blue"
              onClick={() => handleUpdateProduct(product.id, updatedProduct)}
            >
              Update
            </Button>
          </Group>
        </Stack>
      </Modal>
    </>
  );
};

export default ProductCard;