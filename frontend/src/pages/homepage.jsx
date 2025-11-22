import { Container, SimpleGrid, Text, Stack, Anchor } from "@mantine/core";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useProductStore } from "../store/product";
import ProductCard from "../components/ProductCard";

const HomePage = () => {
  const { fetchProducts, products } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <Container size="xl" py={40}>
      <Stack gap="xl">
        <Text
          size="xl"
          fw={900}
          ta="center"
          variant="gradient"
          gradient={{ from: 'cyan', to: 'blue', deg: 90 }}
        >
          Current Products 🚀
        </Text>

        <SimpleGrid
          cols={{ base: 1, sm: 2, md: 3 }}
          spacing="lg"
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </SimpleGrid>

        {products.length === 0 && (
          <Text size="xl" ta="center" fw={700} c="dimmed">
            No products found 😢{" "}
            <Anchor component={Link} to="/create" c="blue">
              Create a product
            </Anchor>
          </Text>
        )}
      </Stack>
    </Container>
  );
};

export default HomePage;