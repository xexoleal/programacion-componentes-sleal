import React from 'react';

function ProductoItem({ producto, onAgregar }) {
    // Envia el producto seleccionado al componente padre
    const manejarClic = () => {
        onAgregar(producto);
    };

    return (
        <div style={{ border: '1px solid #ccc', padding: '12px', marginBottom: '10px' }}>
            <h3>{producto.nombre}</h3>
            <p>Precio: ${producto.precio}</p>
            <button type="button" onClick={manejarClic}>
                Agregar al carrito
            </button>
        </div>
    );
}

export default ProductoItem;