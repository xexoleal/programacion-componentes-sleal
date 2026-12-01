import React, { useRef, useState } from 'react';
import firebase, { auth, storage, db } from './firebaseAuthStorage';

function UploadSection({ userEmail }) {
    const [file, setFile] = useState(null);
    const [progreso, setProgreso] = useState(0);
    const [subiendo, setSubiendo] = useState(false);
    const [mensaje, setMensaje] = useState('');
    const [urlDescarga, setUrlDescarga] = useState('');
    const [archivoGuardado, setArchivoGuardado] = useState(null);
    const [esError, setEsError] = useState(false);
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0] || null;
        setFile(selectedFile);
        setMensaje('');
        setUrlDescarga('');
        setArchivoGuardado(null);
        setEsError(false);
        setProgreso(0);
    };

    const uploadFile = () => {
        setMensaje('');
        setUrlDescarga('');
        setArchivoGuardado(null);
        setEsError(false);

        if (!file) {
            setEsError(true);
            setMensaje('Selecciona un archivo antes de subirlo.');
            return;
        }

        // Límite seguro para documentos de Cloud Firestore (1 MB máximo por documento)
        if (file.size > 700 * 1024) {
            setEsError(true);
            setMensaje('El archivo supera los 700 KB permitidos para respaldo en Cloud Firestore. Selecciona uno más liviano.');
            return;
        }

        setSubiendo(true);
        setProgreso(15);

        // 1. Estructura oficial de Firebase Storage (SDK compat)
        const storageRef = storage.ref('uploads/' + file.name);
        const uploadTask = storageRef.put(file);

        uploadTask.on(
            'state_changed',
            (snapshot) => {
                const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                if (progress > 0) {
                    setProgreso(Math.round(progress));
                }
            },
            () => {
                // Si Storage requiere plan Blaze, se respalda directamente en Cloud Firestore con FileReader
            },
            () => {
                uploadTask.snapshot.ref.getDownloadURL().catch(() => { });
            }
        );

        // 2. Conversión nativa con FileReader a Base64 y almacenamiento real en Cloud Firestore
        const reader = new FileReader();

        reader.onprogress = (event) => {
            if (event.lengthComputable) {
                const percent = Math.round((event.loaded / event.total) * 60);
                setProgreso(percent);
            }
        };

        reader.onload = async () => {
            try {
                setProgreso(75);
                const base64Data = reader.result;

                const docRef = await db.collection('archivos_subidos').add({
                    usuario: userEmail,
                    nombreArchivo: file.name,
                    tipo: file.type || 'application/octet-stream',
                    tamanoBytes: file.size,
                    contenidoBase64: base64Data,
                    estado: 'Subido correctamente en Cloud Firestore',
                    fecha: firebase.firestore.FieldValue.serverTimestamp()
                });

                setProgreso(100);
                setSubiendo(false);
                setEsError(false);
                setUrlDescarga(base64Data);
                setArchivoGuardado({
                    id: docRef.id,
                    nombre: file.name,
                    tipo: file.type,
                    dataUrl: base64Data
                });
                setMensaje(`Archivo "${file.name}" subido y guardado en Cloud Firestore (ID: ${docRef.id}).`);
                setFile(null);
                if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                }
            } catch (error) {
                setSubiendo(false);
                setEsError(true);
                setMensaje('Error al guardar en Cloud Firestore: ' + error.message);
            }
        };

        reader.onerror = () => {
            setSubiendo(false);
            setEsError(true);
            setMensaje('No se pudo leer el archivo seleccionado.');
        };

        reader.readAsDataURL(file);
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
                        Seleccionar archivo (máx. 700 KB)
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

                        {archivoGuardado && (
                            <div className="mt-3">
                                <a
                                    href={urlDescarga}
                                    download={archivoGuardado.nombre}
                                    className="btn btn-sm btn-outline-success me-2"
                                >
                                    Descargar / Ver archivo guardado
                                </a>

                                {archivoGuardado.tipo && archivoGuardado.tipo.startsWith('image/') && (
                                    <div className="mt-3">
                                        <img
                                            src={archivoGuardado.dataUrl}
                                            alt={archivoGuardado.nombre}
                                            className="img-fluid rounded border"
                                            style={{ maxHeight: '220px' }}
                                        />
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default UploadSection;