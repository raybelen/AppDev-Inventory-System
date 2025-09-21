
import { Link } from "react-router-dom";
import './layout.css';

function Header(){
    
    return(
        <>
            <header>
                <div className = "header-styles-container">
                    <Link to = '/pages/dashboard' className="logo-styles">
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
                <Link to= '/pages/dashboard' >Dashboard</Link>
                <Link to= '/pages/inventory'>Inventory</Link>
                <Link to= '/pages/settings' >Settings</Link>
            </nav>
        </>
    );
}

export { Header, Navigation };
