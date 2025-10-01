
import { Link } from "react-router-dom";
import './layout.css';

function Header(){
    
    return(
        <>
            <header>
                <div className = "header-styles-container">
                    <Link to = '/pages/home' className="logo-styles">
                        Inventory Management
                    </Link>
                    
                </div> 
            </header>
        </>
    )
}

function Navigation(){ 
    return(
        <>
            <nav>
                <Link to= '/pages/home' >Home</Link>
                <Link to= '/pages/items'>Items</Link>
                <Link to= '/pages/settings' >Settings</Link>
            </nav>
        </>
    );
}

export { Header, Navigation };
