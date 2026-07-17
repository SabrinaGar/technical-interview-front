export interface Product {
  id: string
  brand: string
  model: string
  price: string
  imgUrl: string
}

export interface ProductOption {
  code: number
  name: string
}

// Los nombres de campo reproducen el API real, typos incluidos
// (`secondaryCmera`, `dimentions`). Ojo: el API trae `displayResolution` y
// `displaySize` INTERCAMBIADOS — displayResolution = pulgadas ("7.0 inches"),
// displaySize = píxeles ("720 x 1280 pixels") — de forma consistente en todos
// los productos. Varios specs pueden llegar como string o como array.
export interface ProductDetail extends Product {
  cpu: string | string[]
  ram: string | string[]
  os: string | string[]
  displayResolution: string
  displaySize: string
  battery: string | string[]
  primaryCamera: string | string[]
  secondaryCmera: string | string[]
  dimentions: string
  weight: string
  options: {
    colors: ProductOption[]
    storages: ProductOption[]
  }
}

export interface CartItem {
  id: string
  colorCode: number
  storageCode: number
}

export interface CartResponse {
  count: number
}
