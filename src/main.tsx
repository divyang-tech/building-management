import './theme/font.css';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

import { createRoot } from 'react-dom/client';

import App from './app/index.tsx';

createRoot(document.getElementById('root')!).render(<App />);
