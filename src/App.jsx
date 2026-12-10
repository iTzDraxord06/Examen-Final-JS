import { useState, useEffect } from 'react';
import './App.css';
function App() {
  const [universidades, setUniversidades] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const obtenerUniversidades = async () => {
      try {
        setCargando(true);
        setError(null);
        const respuesta = await fetch(
          'https://api.allorigins.win/raw?url=' + encodeURIComponent('http://universities.hipolabs.com/search?country=Peru')
        );
        if (!respuesta.ok) {
          throw new Error('No se pudo obtener la información de la API.');
        }
        const datos = await respuesta.json();
        setUniversidades(datos);
      } catch (err) {
        setError('Error al consultar la API: ' + err.message);
      } finally {
        setCargando(false);
      }
    };
    obtenerUniversidades();
  }, []);
  const universidadesFiltradas = universidades.filter((uni) =>
    uni.name.toLowerCase().includes(busqueda.toLowerCase())
  );
  return (
    <div style={{ maxWidth: '650px', margin: '0 auto', padding: '20px', textAlign: 'left' }}>
      <h1 style={{ lineHeight: '1.2', marginBottom: '20px' }}>Buscador de Universidades del Perú</h1>
      <input
        type="text"
        placeholder="Buscar universidad (ej. Tecnológica, San Marcos, Católica)..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        style={{
          width: '100%',
          padding: '10px',
          fontSize: '16px',
          marginBottom: '20px',
          boxSizing: 'border-box'
        }}
      />
      {cargando && <p>Cargando...</p>}
      {error && <p style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>}
      {!cargando && !error && (
        <ul>
          {universidadesFiltradas.length > 0 ? (
            universidadesFiltradas.map((uni, index) => (
              <li key={`${uni.name}-${index}`} style={{ marginBottom: '15px' }}>
                <div><strong>Nombre:</strong> {uni.name}</div>
                <div><strong>País:</strong> {uni.country}</div>
                <div>
                  <strong>Dominio:</strong>{' '}
                  {uni.domains && uni.domains.length > 0 ? uni.domains.join(', ') : 'No disponible'}
                </div>
                <div>
                  <strong>Página web:</strong>{' '}
                  {uni.web_pages && uni.web_pages[0] ? (
                    <a href={uni.web_pages[0]} target="_blank" rel="noreferrer">
                      {uni.web_pages[0]}
                    </a>
                  ) : (
                    'No disponible'
                  )}
                </div>
              </li>
            ))
          ) : (
            <p>No se encontraron universidades con ese nombre.</p>
          )}
        </ul>
      )}
    </div>
  );
}
export default App;