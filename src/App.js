import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

import Ejercicio1 from './ejercicio1/Ejercicio1';
import Ejercicio2 from './ejercicio2/Ejercicio2';
import Ejercicio3 from './ejercicio3/Ejercicio3';

function App() {
  const [pestanaActiva, setPestanaActiva] = useState('ej1');

  return (
    <div className="container mt-4">
      <h2 className="mb-3 text-center">Examen - Sergio Leal</h2>

      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${pestanaActiva === 'ej1' ? 'active' : ''}`}
            onClick={() => setPestanaActiva('ej1')}
          >
            Ejercicio 1
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${pestanaActiva === 'ej2' ? 'active' : ''}`}
            onClick={() => setPestanaActiva('ej2')}
          >
            Ejercicio 2
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${pestanaActiva === 'ej3' ? 'active' : ''}`}
            onClick={() => setPestanaActiva('ej3')}
          >
            Ejercicio 3
          </button>
        </li>
      </ul>

      <div className="tab-content">
        {pestanaActiva === 'ej1' && <Ejercicio1 />}
        {pestanaActiva === 'ej2' && <Ejercicio2 />}
        {pestanaActiva === 'ej3' && <Ejercicio3 />}
      </div>
    </div>
  );
}

export default App;