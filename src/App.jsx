import {AnimatePresence,motion} from 'framer-motion';
import {AppProvider,useApp} from './context/AppContext';
import Navbar from './components/Navbar';import AnimalPage from './pages/AnimalPage';
import HomePage from './pages/HomePage';import CatalogPage from './pages/CatalogPage';import FavoritesPage from './pages/FavoritesPage';import CartPage from './pages/CartPage';import TomodachiPage from './pages/TomodachiPage';
const pages={home:HomePage,catalog:CatalogPage,favorites:FavoritesPage,cart:CartPage,tomodachi:TomodachiPage,animal:AnimalPage};
function Shell(){const {page}=useApp();const P=pages[page]||HomePage;
return <><Navbar/><AnimatePresence mode="wait"><motion.main key={page} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-20}} transition={{duration:.35}} className="mx-auto max-w-7xl px-4 pt-32 md:pt-28 pb-20"><P/></motion.main></AnimatePresence></>}
export default function App(){return <AppProvider><Shell/></AppProvider>}
