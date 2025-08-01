import { Link } from 'react-router-dom';
import './Login.css';


function Login() {
    return (
        <div className="login-container">
            <div className='Login left'>

            </div>
            <div className='Login right'>
                <h2>Iniciar Sesión</h2>
                    <form>
                         <div className='form-container'>

                        <input className='input' type="email" placeholder="Correo electrónico" required />
                        <input className='input' type="password" placeholder="Contraseña" required />
                        </div>
                        <button type="submit">Entrar</button>
                    </form>
                
                <p>¿No tienes cuenta? <Link to="/Register">Regístrate aquí</Link></p>
            </div>
        </div>
    );
}

export default Login;