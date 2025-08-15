import styles from "./Menu.module.css";
import Inicio from "../../paginas/Inicio";
import { Link, useLocation } from "react-router-dom";
import MenuLink from "../MenuLink";

function Menu() {
  return (
    <header>
      <nav className={styles.navegacao}>
        <MenuLink to ='/' children = 'Inicio'/>
    
        <MenuLink to = '/sobremim' children = 'Sobre Mim' />
            
      </nav>
    </header>
  );
}
export default Menu;
