import React, { useContext } from 'react';
import Header from '../components/estaticos/Header';
import Footer from '../components/estaticos/Footer';
import ProductList from '../components/ProductList';
import { CartContext } from '../context/CartContext';

const Home = () => {
  const { productos, cargando } = useContext(CartContext);

  // Selecciono las 20 ofertas más baratas
  const ofertas = [...productos]
    .sort((a, b) => a.precio - b.precio)
    .slice(0, 20);

  return (
    <>
      <Header />

      <main className="home-main">
        <h1>Surco Discos</h1>
        <h2>Vinilos de rock argentino, de los clásicos a lo nuevo</h2>

        <p>
          Spinetta, Charly García, Soda Stereo, Los Gatos y mucho más en <strong>vinilo</strong>.
          Elegí tus discos, sumalos al carrito y armá tu colección.
        </p>

        <h3>Ofertas destacadas</h3>

        {cargando ? (
          <p>Cargando productos...</p>
        ) : (
          <ProductList productos={ofertas} />
        )}
      </main>

      <Footer />
    </>
  );
};

export default Home;