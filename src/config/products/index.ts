import { ProductConfig } from '@/types/product-config';
import { aetherConfig } from './aether';
import { veilConfig } from './veil';

// We can add other product configs here as we build them.
// For now, if a product doesn't have a config, we'll return undefined.
const productConfigs: Record<string, ProductConfig> = {
  aether: aetherConfig,
  veil: veilConfig,
};

export function getProductConfig(slug: string): ProductConfig | undefined {
  return productConfigs[slug];
}
