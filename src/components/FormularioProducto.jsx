import React, { useState } from 'react';

const FormularioProducto = ({ onAgregar, onCancel }) => {
    const [nombre, setNombre] = useState('');
    const [precio, setPrecio] = useState('');
    const [imagen, setImagen] = useState(null);
    const [preview, setPreview] = useState('');
    const [categoria, setCategoria] = useState('Rock Argentino');
    const [disco, setDisco] = useState('');
    const [formato, setFormato] = useState('Vinil');
    const [stock, setStock] = useState('');

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImagen(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Crear objeto FormData para enviar la imagen
        const formData = new FormData();
        formData.append('nombre', nombre);
        formData.append('precio', precio);
        formData.append('categoria', categoria);
        formData.append('disco', disco);
        if (imagen) {
            formData.append('imagen', imagen);
        }

        // Simulamos la creación del producto
        const nuevoProducto = {
            id: Date.now(),
            nombre,
            precio: parseFloat(precio),
            imagen: preview || '/sin-imagen.svg',
            categoria,
            disco,
            formato,
            stock: parseInt(stock, 10),
            cantidad: 1
        };

        onAgregar(nuevoProducto);
    };

    return (
        <form onSubmit={handleSubmit} className="product-form">
            <h2>Agregar disco</h2>
            
            <div className="form-group">
                <label>Artista</label>
                <input
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    required
                />
            </div>
            
            <div className="form-group">
                <label>Disco</label>
                <input
                    type="text"
                    value={disco}
                    onChange={(e) => setDisco(e.target.value)}
                    required
                />
            </div>

            <div className="form-group">
                <label>Formato</label>
                <select value={formato} onChange={(e) => setFormato(e.target.value)}>
                    <option value="Vinil">Vinilo</option>
                    <option value="CD">CD</option>
                    <option value="Cassette">Cassette</option>
                </select>
            </div>

            <div className="form-group">
                <label>Stock</label>
                <input
                    type="number"
                    min="0"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    required
                />
            </div>

            <div className="form-group">
                <label>Precio</label>
                <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={precio}
                    onChange={(e) => setPrecio(e.target.value)}
                    required
                />
            </div>
            
            <div className="form-group">
                <label>Imagen del Producto</label>
                <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                />
                {preview && (
                    <div className="image-preview">
                        <img src={preview} alt="Vista previa" style={{ maxWidth: '200px', maxHeight: '200px' }} />
                    </div>
                )}
            </div>
            
            <div className="form-group">
                <label>Categoría</label>
                <input
                    type="text"
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}
                />
            </div>
            
            <div className="form-actions">
                <button type="button" className="cancel-button" onClick={onCancel}>
                    Cancelar
                </button>
                <button type="submit" className="submit-button">
                    Guardar Producto
                </button>
            </div>
        </form>
    );
};

export default FormularioProducto;