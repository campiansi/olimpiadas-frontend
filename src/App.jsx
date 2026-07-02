import { BrowserRouter } from 'react-router-dom';
import Myapp from './pages/MyApp';
import { ModalProvider } from './context/ModalContext'; // Importante
import './App.css';

function App() {
  return (
    <BrowserRouter>
    
      <ModalProvider>
        <Myapp />
      </ModalProvider>
    </BrowserRouter>
  );
}

export default App;