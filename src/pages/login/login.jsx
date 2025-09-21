import {useState} from "react";
import { useNavigate } from "react-router-dom";
import './login.css'
import { Header } from "../../components/layout";

function Login(){
                
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    const handleLogin = () => {
        navigate('pages/dashboard');
    }
    
    return (
        <>
            <Header/>
            <div className="login-container">   
                <div className="login-form">
                    <h2>Log In</h2>
                    <form action="">
                        <input type="email" 
                        value={email} 
                        placeholder="Email"
                        onChange={(e) => setEmail(e.target.value)} 
                        required 
                        />

                        <input type="password" 
                        value={password} 
                        placeholder="Password"
                        onChange={(e) => setPassword(e.target.value)} 
                        required 
                        />
                        
                        <button type="submit" onClick={handleLogin}>Log In</button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Login;