import React from "react";
import { Link } from "react-router-dom";
import './layout.css';

function Header(){
    
    return(
        <>
            <header>
                <div className = "header-styles-container">
                    <h1>Inventory Management</h1>

                    <Link to= '/' className= "login-link-style">
                        Log In
                    </Link>
                </div> 
            </header>
        </>
    )
}

function Navigation(){ 
    return(
        <>
        <main>
            <nav>
                <Link to= '/pages/dashboard' >Dashboard</Link>
                <Link to= '/pages/inventory'>Inventory</Link>
                <Link to= '/pages/settings' >Settings</Link>
            </nav>
        </main>

        </>
    );
}

export { Header, Navigation };
