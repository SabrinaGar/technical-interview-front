import type { Product, ProductDetail } from '../types'

export const productListFixture: Product[] = [
  { id: '1', brand: 'Acer', model: 'Iconia Talk S', price: '170', imgUrl: 'img1.jpg' },
  { id: '2', brand: 'Samsung', model: 'Galaxy S8', price: '750', imgUrl: 'img2.jpg' },
]

export const productDetailFixture: ProductDetail = {
  id: 'abc123',
  brand: 'Acer',
  model: 'Iconia Talk S',
  price: '170',
  imgUrl: 'https://example.com/img.jpg',
  cpu: 'Quad-core 1.3 GHz Cortex-A53',
  ram: '2 GB RAM',
  os: 'Android 6.0 (Marshmallow)',
  displayResolution: '7.0 inches',
  displaySize: '720 x 1280 pixels',
  battery: 'Non-removable Li-Ion 3400 mAh battery',
  primaryCamera: ['13 MP', 'autofocus'],
  secondaryCmera: '2 MP',
  dimentions: '191.7 x 101 x 9.4 mm',
  weight: '260',
  options: {
    colors: [{ code: 1000, name: 'Black' }],
    storages: [
      { code: 2000, name: '16 GB' },
      { code: 2001, name: '32 GB' },
    ],
  },
}
