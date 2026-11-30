import React, { useRef, useState } from 'react';
import SimpleReactValidator from 'simple-react-validator';
import { db } from './firebase';

function FormularioFirestore() {
    const [nombre, setNombre] = useState('');
    const [correo, setCorreo] = useState('');
    const [mensaje, setMensaje] = useState('');
    const [estadoEnvio, setEstadoEnvio] = useState('');
    const [, forceUpdate] = useState(0);

    const validator = useRef(
        new SimpleReactValidator({
            messages: {
                required: 'Este campo es obligatorio.',
                email: 'Ingresa un correo electronico valido.',
                min: 'Debe tener al menos :min caracteres.'
            }
        })
    );

    const manejarEnvio = (e) => {
        e.preventDefault();
        setEstadoEnvio('');

        if (validator.current.allValid()) {
            // Guarda los datos validados en la coleccion de Firestore
            db.collection('registros')
                .add({
                    nombre: nombre.trim(),
                    correo: correo.trim(),
                    mensaje: mensaje.trim(),
                    fechaCreacion: new Date().toISOString()
                })
                .then(() => {
                    setEstadoEnvio('Registro guardado correctamente en Firestore.');
                    setNombre('');
                    setCorreo('');
                    setMensaje('');
                    validator.current.hideMessages();
                    forceUpdate((n) => n + 1);
                })
                .catch(() => {
                    setEstadoEnvio('Ocurrio un error al guardar en Firestore.');
                });
        } else {
            validator.current.showMessages();
            forceUpdate((n) => n + 1);
        }
    };

    return (
        <div style={{ maxWidth: '480px' }}>
            <h2>Formulario con Validacion y Firestore</h2>

            <form onSubmit={manejarEnvio}>
                <div style={{ marginBottom: '12px' }}>
                    <label>Nombre:</label>
                    <input
                        type="text"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        onBlur={() => {
                            validator.current.showMessageFor('nombre');
                            forceUpdate((n) => n + 1);
                        }}
                        style={{ display: 'block', width: '100%', padding: '8px', marginTop: '4px' }}
                    />
                    <div style={{ color: 'red', fontSize: '13px' }}>
                        {validator.current.message('nombre', nombre, 'required|min:2')}
                    </div>
                </div>

                <div style={{ marginBottom: '12px' }}>
                    <label>Correo electronico:</label>
                    <input
                        type="email"
                        value={correo}
                        onChange={(e) => setCorreo(e.target.value)}
                        onBlur={() => {
                            validator.current.showMessageFor('correo');
                            forceUpdate((n) => n + 1);
                        }}
                        style={{ display: 'block', width: '100%', padding: '8px', marginTop: '4px' }}
                    />
                    <div style={{ color: 'red', fontSize: '13px' }}>
                        {validator.current.message('correo', correo, 'required|email')}
                    </div>
                </div>

                <div style={{ marginBottom: '12px' }}>
                    <label>Mensaje:</label>
                    <textarea
                        value={mensaje}
                        onChange={(e) => setMensaje(e.target.value)}
                        onBlur={() => {
                            validator.current.showMessageFor('mensaje');
                            forceUpdate((n) => n + 1);
                        }}
                        rows="3"
                        style={{ display: 'block', width: '100%', padding: '8px', marginTop: '4px' }}
                    />
                    <div style={{ color: 'red', fontSize: '13px' }}>
                        {validator.current.message('mensaje', mensaje, 'required|min:5')}
                    </div>
                </div>

                <button type="submit">Guardar en Firestore</button>
            </form>

            {estadoEnvio && (
                <p style={{ marginTop: '12px', fontWeight: 'bold' }}>{estadoEnvio}</p>
            )}
        </div>
    );
}

export default FormularioFirestore;