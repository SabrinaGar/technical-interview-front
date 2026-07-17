import { Link } from 'react-router'
import type { Product } from '../types'
import './ProductItem.css'

export default function ProductItem({ product }: { product: Product }) {
  return (
    <Link to={`/product/${product.id}`} className="product-item">
      <img
        className="product-item__image"
        src={product.imgUrl}
        alt={`${product.brand} ${product.model}`}
        loading="lazy"
      />
      <p className="product-item__brand">{product.brand}</p>
      <h2 className="product-item__model">{product.model}</h2>
      <p className="product-item__price">{product.price ? `${product.price} €` : 'Precio no disponible'}</p>
    </Link>
  )
}
