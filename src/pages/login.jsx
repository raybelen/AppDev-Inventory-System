import {useState} from "react";
import { useNavigate } from "react-router-dom";

function Login(){
                
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    const handleLogin = () => {
        navigate('pages/dashboard');
    }
    
    return (
        <div className = "login" >
            
            <label>Email:</label>
            <input type="email" 
                value={email}
                required
                onChange={(e) => setEmail(e.target.value)}
            />

            <label>Password:</label>
            <input type="password"
                value={password}
                required
                onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={handleLogin} >Login</button>

            
        </div>
    )
}

export default Login;