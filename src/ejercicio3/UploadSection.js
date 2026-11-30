import React, { useRef, useState } from 'react';
import { auth, storage } from './firebaseAuthStorage';

function UploadSection({ userEmail }) {
    const [file, setFile] = useState(null);
    const [progreso, setProgreso] = useState(0);
    const [subiendo, setSubiendo] = useState(false);
    const [mensaje, setMensaje] = useState('');
    const [urlDescarga, setUrlDescarga] = useState('');
    const [esError, setEsError] = useState(false);
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0] || null;
        setFile(selectedFile);
        setMensaje('');
        setUrlDescarga('');
        setEsError(false);
        setProgreso(0);
    };

    const uploadFile = () => {
        setMensaje('');
        setUrlDescarga('');
        setEsError(false);

        if (!file) {
            setEsError(true);
            setMensaje('Selecciona un archivo antes de subirlo.');
            return;
        }

        setSubiendo(true);
        setProgreso(0);

        const storageRef = storage.ref('uploads/' + file.name);
        const uploadTask = storageRef.put(file);

        uploadTask.on(
            'state_changed',
            (snapshot) => {
                const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                setProgreso(Math.round(progress));
            },
            (error) => {
                setSubiendo(false);
                setEsError(true);
                setMensaje(error.message);
            },
            () => {
                uploadTask.snapshot.ref
                    .getDownloadURL()
                    .then((downloadURL) => {
                        setSubiendo(false);
                        setEsError(false);
                        setUrlDescarga(downloadURL);
                        setMensaje('Archivo subido correctamente.');
                        setFile(null);
                        if (fileInputRef.current) {
                            fileInputRef.current.value = '';
                        }
                    })
                    .catch((error) => {
                        setSubiendo(false);
                        setEsError(true);
                        setMensaje(error.message);
                    });
            }
        );
    };

    const handleLogout = () => {
        auth.signOut();
    };

    return (
        <div className="card shadow-sm mt-4">
            <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h3 className="card-title mb-0">Subida de Archivos</h3>
                    <button type="button" className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
                        Cerrar sesion
                    </button>
                </div>

                <p className="text-muted mb-3">
                    Usuario autenticado: <strong>{userEmail}</strong>
                </p>

                <div className="mb-3">
                    <label htmlFor="fileInput" className="form-label">
                        Seleccionar archivo
                    </label>
                    <input
                        ref={fileInputRef}
                        id="fileInput"
                        type="file"
                        className="form-control"
                        onChange={handleFileChange}
                    />
                </div>

                <button
                    type="button"
                    className="btn btn-success"
                    onClick={uploadFile}
                    disabled={subiendo}
                >
                    {subiendo ? 'Subiendo...' : 'Upload'}
                </button>

                {(subiendo || progreso > 0) && (
                    <div className="progress mt-3" style={{ height: '22px' }}>
                        <div
                            className="progress-bar progress-bar-striped progress-bar-animated"
                            role="progressbar"
                            style={{ width: `${progreso}%` }}
                            aria-valuenow={progreso}
                            aria-valuemin="0"
                            aria-valuemax="100"
                        >
                            {progreso}%
                        </div>
                    </div>
                )}

                {mensaje && (
                    <div
                        className={`alert mt-3 mb-0 ${esError ? 'alert-danger' : 'alert-success'}`}
                        role="alert"
                    >
                        <div>{mensaje}</div>
                        {urlDescarga && (
                            <div className="mt-2 small text-break">
                                <strong>URL:</strong>{' '}
                                <a href={urlDescarga} target="_blank" rel="noreferrer">
                                    {urlDescarga}
                                </a>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default UploadSection;