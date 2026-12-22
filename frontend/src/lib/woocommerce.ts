import axios from 'axios';

const WOOCOMMERCE_BASE_URL =
  process.env.WOOCOMMERCE_BASE_URL ?? 'http://nginx';

export const wooCommerceApi = axios.create({
  baseURL: `${WOOCOMMERCE_BASE_URL}/wp-json/wc/store/v1`,
  headers: {
    Host: 'cms.shop.local',
  },
  timeout: 10000,
});

export async function getProducts() {
  const response = await wooCommerceApi.get('/products');

  return response.data;
}

export async function getProductBySlug(slug: string) {
  const response = await wooCommerceApi.get('/products', {
    params: { slug },
  });

  return response.data[0] ?? null;
}
