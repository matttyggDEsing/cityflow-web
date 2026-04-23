import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

// Usuarios de prueba con sus roles
// Cuando conectemos el backend real, esto viene de la API Java
const MOCK_USERS = [
    {
        id: 1,
        email: 'superadmin@cityflow.io',
        password: 'admin123',
        nombre: 'Super Admin',
        rol: 'SUPER_ADMIN',
        organizacion: 'CityFlow'
    },
    {
        id: 2,
        email: 'admin@municipio.gob.ar',
        password: 'admin123',
        nombre: 'María González',
        rol: 'ADMIN',
        organizacion: 'Municipio de Córdoba'
    },
    {
        id: 3,
        email: 'operador@municipio.gob.ar',
        password: 'op123',
        nombre: 'Carlos Pérez',
        rol: 'OPERADOR',
        organizacion: 'Municipio de Córdoba'
    }
]

export function AuthProvider({ children }) {
    const [usuario, setUsuario] = useState(null)
    const [cargando, setCargando] = useState(true)

    // Al cargar la app verificamos si hay sesión guardada
    useEffect(() => {
        const sesionGuardada = localStorage.getItem('cityflow_usuario')
        if (sesionGuardada) {
            setUsuario(JSON.parse(sesionGuardada))
        }
        setCargando(false)
    }, [])

    const login = (email, password) => {
        const user = MOCK_USERS.find(
            u => u.email === email && u.password === password
        )
        if (user) {
            const { password: _, ...userSinPassword } = user
            setUsuario(userSinPassword)
            localStorage.setItem('cityflow_usuario', JSON.stringify(userSinPassword))
            return { ok: true }
        }
        return { ok: false, error: 'Email o contraseña incorrectos' }
    }

    const logout = () => {
        setUsuario(null)
        localStorage.removeItem('cityflow_usuario')
    }

    const esAdmin = () => ['SUPER_ADMIN', 'ADMIN'].includes(usuario?.rol)
    const esSuperAdmin = () => usuario?.rol === 'SUPER_ADMIN'

    return (
        <AuthContext.Provider value={{
            usuario,
            cargando,
            login,
            logout,
            esAdmin,
            esSuperAdmin
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}