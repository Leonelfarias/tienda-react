import React , {useState, useContext}from 'react'
import './styleProductos.css'
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const Productos = ({producto}) => {

  const {handleAddToCart } = useContext(CartContext)
  const [cantidad, setCantidad] = useState(producto.cantidad);

  const increase = () => setCantidad(prev => (prev < producto.stock ? prev + 1 : prev));
  const decrease = () => setCantidad(prev => (prev > 1 ? prev - 1 : 1));
 
 
    return (
      <section className="product-card">
          <picture className='imgContainer'>
              <img src={producto.imagen || '/sin-imagen.svg'} alt={`${producto.nombre} - ${producto.disco || ''}`} className="product-img" />
          </picture>

          <h3 className="product-name">{producto.nombre}</h3>
          {producto.disco && <p className="product-desc">{producto.disco}</p>}
          <p className="product-marca">{[producto.formato, producto.categoria].filter(Boolean).join(' · ')}</p>
          <p className="product-price">${Number(producto.precio).toLocaleString('es-AR')}</p>
          <p className="product-stock">Stock: {producto.stock}</p>
          <div className='cantidadContainer'>
              <button className='qtyButton' onClick={decrease}>-</button>
              <span>{cantidad}</span>
              <button className='qtyButton' onClick={increase}>+</button>
          </div>

          <button style={{display: cantidad == 0 ? 'none' : 'block'}} onClick={()=> handleAddToCart({...producto, cantidad:cantidad})}>Agregar al carrito</button>

          <Link to={`/productos/${producto.id}`}>Ver más</Link>
      </section>
      
      
  )
}

export default Productos