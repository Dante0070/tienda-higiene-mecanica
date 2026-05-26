import './App.css';
import Navbar from './components/Navbar';
import Productos from './components/Productos';
import Carrito from './components/Carrito';
import Carrusel from './components/Carrusel';


function App() {
  return (
    <div>
      <Navbar />
        <Carrusel />
      
      <h1>Tienda de Higiene Mecánica</h1>
      <Productos />
      <Carrito />
    </div>
  );
}

export default App;
