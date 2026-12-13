import React from 'react'
import Header from '../components/estaticos/Header'
import Footer from '../components/estaticos/Footer'

const AcercaDe = () => {
    return (
        <div>
            <Header />
            <main className="home-main">
                <h1>Acerca de Surco Discos</h1>
                <p>
                    Surco Discos es una tienda online de vinilos de rock argentino. Podés recorrer el catálogo,
                    buscar por artista, ver el detalle de cada disco y armar tu carrito.
                </p>
                <p>
                    Es un proyecto de portfolio desarrollado con React: rutas, manejo de estado global con Context,
                    consumo de una API REST y un panel de administración con alta, edición y baja de productos.
                </p>
            </main>
            <Footer/>
        </div>
    )
}

export default AcercaDe
