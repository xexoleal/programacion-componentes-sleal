import React, { useState } from 'react';
import { auth } from './firebaseAuthStorage';

function AuthPanel({ onAuthSuccess }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [mensaje, setMensaje] = useState('');
    const [esError, setEsError] = useState(false);

    const register = () => {
        setMensaje('');
        setEsError(false);

        auth
            .createUserWithEmailAndPassword(email.trim(), password)
            .then(() => {
                setEsError(false);
                setMensaje('Usuario registrado e iniciado sesion correctamente.');
                setEmail('');
                setPassword('');
                if (onAuthSuccess) {
                    onAuthSuccess();
                }
            })
            .catch((error) => {
                setEsError(true);
                setMensaje(error.message);
            });
    };

    const login = () => {
        setMensaje('');
        setEsError(false);

        auth
            .signInWithEmailAndPassword(email.trim(), password)
            .then(() => {
                setEsError(false);
                setMensaje('Inicio de sesion exitoso.');
                setEmail('');
                setPassword('');
                if (onAuthSuccess) {
                    onAuthSuccess();
                }
            })
            .catch((error) => {
                setEsError(true);
                setMensaje(error.message);
            });
    };

    return (
        <div className="card shadow-sm mt-4">
            <div className="card-body">
                <h3 className="card-title mb-3">Registro / Inicio de Sesion</h3>

                <form onSubmit={(e) => e.preventDefault()}>
                    <div className="mb-3">
                        <label htmlFor="authEmail" className="form-label">
                            Correo electronico
                        </label>
                        <input
                            id="authEmail"
                            type="email"
                            className="form-control"
                            placeholder="correo@ejemplo.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="authPassword" className="form-label">
                            Contrasena
                        </label>
                        <input
                            id="authPassword"
                            type="password"
                            className="form-control"
                            placeholder="Ingresa tu contrasena"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <div className="d-flex gap-2">
                        <button type="button" className="btn btn-primary" onClick={register}>
                            Registrarse
                        </button>
                        <button type="button" className="btn btn-secondary" onClick={login}>
                            Iniciar sesion
                        </button>
                    </div>
                </form>

                {mensaje && (
                    <div
                        className={`alert mt-3 mb-0 ${esError ? 'alert-danger' : 'alert-success'}`}
                        role="alert"
                    >
                        {mensaje}
                    </div>
                )}
            </div>
        </div>
    );
}

export default AuthPanel;