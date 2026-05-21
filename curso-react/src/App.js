import './App.css';
import HelloWorld from './components/HelloWorld';

function App() {
  function soma(a, b) {
    return a + b;
  }
  return (
    <div className="App">
      <p>função soma: {soma(5, 3)}</p>
      <HelloWorld />
    </div>
  );
}

export default App;
