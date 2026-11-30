import React from 'react';
import ProductoItem from './ProductoItem';

class ListaProductos extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            productos: [
                { id: 1, nombre: 'Multimetro Digital', precio: 45 },
                { id: 2, nombre: 'Cautin Electronico', precio: 30 },
                { id: 3, nombre: 'Kit Destornilladores Precision', precio: 25 }
            ],
            carrito: []
        };

        // Vincula el contexto del metodo al componente
        this.agregarAlCarrito = this.agregarAlCarrito.bind(this);
    }

    agregarAlCarrito(producto) {
        // Agrega el producto seleccionado al estado del carrito
        this.setState((prevState) => ({
            carrito: [...prevState.carrito, producto]
        }));
    }

    calcularTotal() {
        return this.state.carrito.reduce((total, item) => total + item.precio, 0);
    }

    render() {
        return (
            <div>
                <h2>Catalogo de Productos</h2>
                {this.state.productos.map((producto) => (
                    <ProductoItem
                        key={producto.id}
                        producto={producto}
                        onAgregar={this.agregarAlCarrito}
                    />
                ))}

                <hr />
                <h3>Carrito de Compras ({this.state.carrito.length})</h3>
                {this.state.carrito.length === 0 ? (
                    <p>El carrito esta vacio.</p>
                ) : (
                    <div>
                        <ul>
                            {this.state.carrito.map((item, index) => (
                                <li key={`${item.id}-${index}`}>
                                    {item.nombre} - ${item.precio}
                                </li>
                            ))}
                        </ul>
                        <p>
                            <strong>Total: ${this.calcularTotal()}</strong>
                        </p>
                    </div>
                )}
            </div>
        );
    }
}

export default ListaProductos;