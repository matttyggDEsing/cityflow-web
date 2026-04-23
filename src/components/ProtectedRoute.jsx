import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Si el usuario no está logueado, lo manda al login
// Si está logueado, muestra el contenido protegido
export default function ProtectedRoute({ children }) {
    const { usuario, cargando } = useAuth()

    if (cargando) {
        return (
            <div style={{
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'var(--bg-primary)',
                color: 'var(--text-muted)',
                fontSize: '13px'
            }}>
                Cargando...
            </div>
        )
    }

    if (!usuario) {
        return <Navigate to="/login" replace />
    }

    return children
}