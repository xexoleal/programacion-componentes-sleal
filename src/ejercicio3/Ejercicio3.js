import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { auth } from './firebaseAuthStorage';
import AuthPanel from './AuthPanel';
import UploadSection from './UploadSection';

function Ejercicio3() {
    const [user, setUser] = useState(null);
    const [cargandoAuth, setCargandoAuth] = useState(true);

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged((currentUser) => {
            setUser(currentUser);
            setCargandoAuth(false);
        });

        return () => unsubscribe();
    }, []);

    return (
        <section className="container py-4">
            <h1 className="text-center mb-2">Ejercicio 3: Auth, Storage y Bootstrap</h1>
            <p className="text-center text-muted mb-4">
                Proyecto Firebase: <strong>examen-sleal</strong>
            </p>

            {cargandoAuth ? (
                <div className="text-center mt-4">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Cargando...</span>
                    </div>
                </div>
            ) : user ? (
                <UploadSection userEmail={user.email} />
            ) : (
                <AuthPanel />
            )}
        </section>
    );
}

export default Ejercicio3;