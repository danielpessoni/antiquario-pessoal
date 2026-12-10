import type { StoreConfig } from '../types/catalog'
import rawStoreConfig from '../config/store.json?raw'
import { parseJsonWithComments } from './jsonc'

export function getStoreConfig(): StoreConfig {
  return parseJsonWithComments<StoreConfig>(rawStoreConfig)
}
