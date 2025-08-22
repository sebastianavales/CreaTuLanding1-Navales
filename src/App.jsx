import "./App.css";
import NavBar from "./components/NavBar";
import ItemListContainer from "./components/ItemListContainer";

function App() {
  return (
    <>
      <NavBar />
      <ItemListContainer bienvenida="¡Bienvenido a Juincanat!" />
    </>
  );
}

export default App;