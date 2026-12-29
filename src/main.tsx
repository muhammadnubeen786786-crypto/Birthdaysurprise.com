import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/base.css';
import './styles/opening.css';
import './styles/universe.css';
import './styles/worlds.css';
import './styles/archive.css';
import './styles/reveal.css';
import './styles/films.css';

const container = document.getElementById('root');
if (!container) throw new Error('Root element missing');

createRoot(container).render(<App />);
