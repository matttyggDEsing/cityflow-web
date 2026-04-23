import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [cargando, setCargando] = useState(false)
    const { login } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setCargando(true)

        setTimeout(() => {
            const resultado = login(email, password)
            if (resultado.ok) {
                navigate('/dashboard')
            } else {
                setError(resultado.error)
                setCargando(false)
            }
        }, 800)
    }

    return (
        <div style={s.shell}>
            <div style={s.left}>
                <div style={s.grid} />
                <div style={s.glow} />
                <div style={s.content}>

                    <div style={s.logo}>
                        <div style={s.logoIcon}>CF</div>
                        <div style={s.logoText}>
                            City<span style={{ color: '#3b82f6' }}>Flow</span>
                        </div>
                    </div>

                    <div style={s.title}>Bienvenido de vuelta</div>
                    <div style={s.subtitle}>
                        Ingresá a tu panel de control urbano.<br />
                        Todos los datos de tu ciudad en un solo lugar.
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div style={s.field}>
                            <label style={s.label}>Correo electrónico</label>
                            <input
                                style={s.input}
                                type="email"
                                placeholder="admin@municipio.gob.ar"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div style={s.field}>
                            <label style={s.label}>Contraseña</label>
                            <input
                                style={s.input}
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        {error && (
                            <div style={s.errorBox}>
                                {error}
                            </div>
                        )}

                        <button style={s.btn} type="submit" disabled={cargando}>
                            {cargando ? 'Ingresando...' : 'Ingresar al panel'}
                        </button>
                    </form>

                    <div style={s.footer}>
                        ¿No tenés cuenta?{' '}
                        <span style={{ color: '#3b82f6', cursor: 'pointer' }}>
              Contactar ventas
            </span>
                    </div>

                    <div style={s.hintBox}>
                        <div style={s.hintTitle}>Usuarios de prueba</div>
                        <div style={s.hintItem}>
                            <span style={{ color: '#f87171' }}>Super Admin:</span>
                            {' '}superadmin@cityflow.io / admin123
                        </div>
                        <div style={s.hintItem}>
                            <span style={{ color: '#60a5fa' }}>Admin:</span>
                            {' '}admin@municipio.gob.ar / admin123
                        </div>
                        <div style={s.hintItem}>
                            <span style={{ color: '#4ade80' }}>Operador:</span>
                            {' '}operador@municipio.gob.ar / op123
                        </div>
                    </div>
                </div>
            </div>

            <div style={s.right}>
                <div style={s.rolesTitle}>Roles del sistema</div>
                <div style={s.rolesSub}>
                    Cada usuario tiene acceso según su rol asignado
                </div>

                {ROLES.map(rol => (
                    <div key={rol.id} style={s.roleCard}>
                        <div style={{ ...s.roleAccent, background: rol.color }} />
                        <div style={s.roleHeader}>
                            <div style={{ ...s.roleIcon, background: rol.bg, color: rol.color }}>
                                {rol.sigla}
                            </div>
                            <div style={s.roleName}>{rol.nombre}</div>
                            <div style={{ ...s.roleTag, background: rol.bg, color: rol.color }}>
                                {rol.tag}
                            </div>
                        </div>
                        <div style={s.roleDesc}>{rol.desc}</div>
                        <div style={s.rolePerms}>
                            {rol.perms.map(p => (
                                <div key={p} style={s.perm}>{p}</div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

const ROLES = [
    {
        id: 1,
        sigla: 'SA',
        nombre: 'Super Admin',
        tag: 'Solo vos',
        desc: 'Acceso total. Ve todos los clientes, facturación y configuración global.',
        color: '#f87171',
        bg: '#450a0a',
        perms: ['Todos los clientes', 'Facturación', 'Config global', 'API master']
    },
    {
        id: 2,
        sigla: 'AD',
        nombre: 'Admin de cuenta',
        tag: 'Cliente',
        desc: 'Gestiona zonas, usuarios, notificaciones y API keys de su organización.',
        color: '#60a5fa',
        bg: '#1e3a5f',
        perms: ['Sus zonas', 'Sus usuarios', 'API keys', 'Notificaciones']
    },
    {
        id: 3,
        sigla: 'OP',
        nombre: 'Operador',
        tag: 'Cliente',
        desc: 'Ve el dashboard y alertas en tiempo real. Puede responder incidentes.',
        color: '#4ade80',
        bg: '#052e16',
        perms: ['Dashboard', 'Alertas', 'Historial', 'Solo lectura']
    },
    {
        id: 4,
        sigla: 'AP',
        nombre: 'API Client',
        tag: 'Técnico',
        desc: 'Para Uber, apps de logística. Solo acceso vía API Key. Sin panel visual.',
        color: '#a78bfa',
        bg: '#2e1065',
        perms: ['Solo API', 'Webhooks', 'Rate limited']
    }
]

const s = {
    shell: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        minHeight: '100vh',
        background: '#0a0e1a',
    },
    left: {
        background: '#080c16',
        padding: '48px 40px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        borderRight: '0.5px solid #1e2540',
    },
    grid: {
        position: 'absolute',
        inset: 0,
        backgroundImage: `
      linear-gradient(#1e254008 1px, transparent 1px),
      linear-gradient(90deg, #1e254008 1px, transparent 1px)
    `,
        backgroundSize: '28px 28px',
        pointerEvents: 'none',
    },
    glow: {
        position: 'absolute',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, #3b82f610 0%, transparent 70%)',
        top: '-100px',
        left: '-100px',
        pointerEvents: 'none',
    },
    content: {
        position: 'relative',
        zIndex: 1,
        maxWidth: '380px',
    },
    logo: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '48px',
    },
    logoIcon: {
        width: '36px',
        height: '36px',
        background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
        borderRadius: '10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '16px',
        color: 'white',
        fontWeight: '500',
    },
    logoText: {
        fontSize: '20px',
        fontWeight: '500',
        color: '#e2e8f0',
    },
    title: {
        fontSize: '22px',
        fontWeight: '500',
        color: '#e2e8f0',
        marginBottom: '8px',
    },
    subtitle: {
        fontSize: '13px',
        color: '#4a5568',
        marginBottom: '32px',
        lineHeight: '1.6',
    },
    field: {
        marginBottom: '16px',
    },
    label: {
        display: 'block',
        fontSize: '12px',
        color: '#64748b',
        marginBottom: '6px',
    },
    input: {
        width: '100%',
        background: '#0d1220',
        border: '0.5px solid #1e2540',
        borderRadius: '8px',
        padding: '10px 14px',
        fontSize: '13px',
        color: '#e2e8f0',
        outline: 'none',
    },
    errorBox: {
        background: '#450a0a',
        border: '0.5px solid #f8717140',
        borderRadius: '8px',
        padding: '10px 14px',
        fontSize: '12px',
        color: '#f87171',
        marginBottom: '12px',
    },
    btn: {
        width: '100%',
        background: '#3b82f6',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        padding: '11px',
        fontSize: '13px',
        fontWeight: '500',
        cursor: 'pointer',
        marginTop: '8px',
    },
    footer: {
        marginTop: '24px',
        textAlign: 'center',
        fontSize: '12px',
        color: '#4a5568',
    },
    hintBox: {
        marginTop: '24px',
        background: '#0d1220',
        border: '0.5px solid #1e2540',
        borderRadius: '8px',
        padding: '12px 14px',
    },
    hintTitle: {
        fontSize: '11px',
        color: '#4a5568',
        marginBottom: '8px',
        fontWeight: '500',
    },
    hintItem: {
        fontSize: '11px',
        color: '#64748b',
        marginBottom: '4px',
    },
    right: {
        padding: '48px 40px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: '12px',
    },
    rolesTitle: {
        fontSize: '13px',
        fontWeight: '500',
        color: '#64748b',
        marginBottom: '2px',
    },
    rolesSub: {
        fontSize: '11px',
        color: '#334155',
        marginBottom: '8px',
    },
    roleCard: {
        background: '#0d1220',
        border: '0.5px solid #1e2540',
        borderRadius: '10px',
        padding: '14px 16px',
        position: 'relative',
        overflow: 'hidden',
    },
    roleAccent: {
        position: 'absolute',
        left: 0, top: 0, bottom: 0,
        width: '3px',
        borderRadius: '10px 0 0 10px',
    },
    roleHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '6px',
    },
    roleIcon: {
        width: '28px',
        height: '28px',
        borderRadius: '7px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '11px',
        fontWeight: '500',
        flexShrink: 0,
    },
    roleName: {
        fontSize: '13px',
        fontWeight: '500',
        color: '#e2e8f0',
    },
    roleTag: {
        marginLeft: 'auto',
        fontSize: '9px',
        padding: '2px 7px',
        borderRadius: '4px',
        fontWeight: '500',
    },
    roleDesc: {
        fontSize: '11px',
        color: '#4a5568',
        lineHeight: '1.5',
        paddingLeft: '38px',
        marginBottom: '8px',
    },
    rolePerms: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '4px',
        paddingLeft: '38px',
    },
    perm: {
        fontSize: '9px',
        padding: '2px 6px',
        borderRadius: '3px',
        background: '#1e2540',
        color: '#4a5568',
    },
}