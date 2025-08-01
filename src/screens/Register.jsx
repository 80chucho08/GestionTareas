import { Link } from 'react-router-dom';
import './Register.css';


function Register() {
    return (
        <div className="register-container">
            <h2>Crear Cuenta</h2>
            <form>
                <input type="text" placeholder="Nombre completo" required />
                <input type="email" placeholder="Correo electrónico" required />
                <input type="password" placeholder="Contraseña" required />
                <button type="submit">Registrarse</button>
            </form>
            <p>¿Ya tienes cuenta? <Link to="/">Inicia sesión</Link></p>
        </div>
    );
}

export default Register;