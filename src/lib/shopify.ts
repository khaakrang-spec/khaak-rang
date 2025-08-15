// lib/shopify.ts
interface ShopifyClientConfig {
  storeDomain: string;
  publicAccessToken: string;
  apiVersion: string;
}

export const createShopifyClient = (config: ShopifyClientConfig) => {
  return {
    fetch: async <T = any>(query: string, variables?: Record<string, unknown>): Promise<T> => {
      const response = await fetch(
        `https://${config.storeDomain}/api/${config.apiVersion}/graphql.json`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Shopify-Storefront-Access-Token': config.publicAccessToken,
          },
          body: JSON.stringify({ query, variables }),
        }
      );
      return response.json();
    },
  };
};

export const shopifyClient = createShopifyClient({
  storeDomain: process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN!,
  publicAccessToken: process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN!,
  apiVersion: '2024-01',
});