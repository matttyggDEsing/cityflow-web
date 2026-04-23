import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useState } from 'react'

export default function Layout() {
    const { usuario, logout, esAdmin, esSuperAdmin } = useAuth()
    const navigate = useNavigate()
    const [notifCount] = useState(3)

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    return (
        <div style={s.shell}>

            {/* TOPBAR */}
            <div style={s.topbar}>
                <div style={s.logo}>
                    <div style={s.logoIcon}>CF</div>
                    <div style={s.logoText}>
                        City<span style={{ color: '#3b82f6' }}>Flow</span>
                    </div>
                </div>

                <div style={s.topbarRight}>
                    <div style={s.pulse}>
                        <div style={s.pulseDot} />
                        Sistema activo
                    </div>

                    <div style={s.orgBadge}>
                        {usuario?.organizacion}
                    </div>

                    <div style={s.roleBadge(usuario?.rol)}>
                        {ROLE_LABELS[usuario?.rol]}
                    </div>

                    <div style={s.avatar} title={usuario?.nombre}>
                        {usuario?.nombre?.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>

                    <button style={s.logoutBtn} onClick={handleLogout}>
                        Salir
                    </button>
                </div>
            </div>

            {/* SIDEBAR */}
            <div style={s.sidebar}>

                <div style={s.navSection}>
                    <div style={s.navLabel}>Principal</div>
                    <NavItem to="/dashboard" icon={<IconDashboard />} label="Dashboard" />
                    <NavItem to="/alertas" icon={<IconAlertas />} label="Alertas en vivo" badge={notifCount} badgeColor="#ef4444" />
                </div>

                <div style={s.navSection}>
                    <div style={s.navLabel}>Ciudad</div>
                    <NavItem to="/zonas" icon={<IconZonas />} label="Zonas" />
                    {esAdmin() && (
                        <NavItem to="/configuracion" icon={<IconConfig />} label="Configuración" />
                    )}
                </div>

                {esSuperAdmin() && (
                    <div style={s.navSection}>
                        <div style={s.navLabel}>Super Admin</div>
                        <NavItem to="/clientes" icon={<IconClientes />} label="Clientes" badge="NEW" badgeColor="#3b82f6" />
                    </div>
                )}

                <div style={s.navSection}>
                    <div style={s.navLabel}>Cuenta</div>
                    <NavItem to="/cuenta" icon={<IconCuenta />} label="Mi cuenta" />
                </div>

                {/* Plan info */}
                <div style={s.planBox}>
                    <div style={s.planLabel}>Plan activo</div>
                    <div style={s.planName}>Enterprise</div>
                    <div style={s.planZones}>12 zonas · API habilitada</div>
                    <div style={s.miniChart}>
                        {[40, 65, 80, 55, 90, 70, 45].map((h, i) => (
                            <div key={i} style={s.bar}>
                                <div style={{
                                    ...s.barFill,
                                    height: `${h}%`,
                                    background: h > 80 ? '#ef4444' : h > 60 ? '#f59e0b' : '#3b82f6'
                                }} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CONTENIDO PRINCIPAL */}
            <div style={s.main}>
                <Outlet />
            </div>

        </div>
    )
}

function NavItem({ to, icon, label, badge, badgeColor }) {
    return (
        <NavLink to={to} style={({ isActive }) => ({
            ...s.navItem,
            ...(isActive ? s.navItemActive : {})
        })}>
            <span style={s.navIcon}>{icon}</span>
            {label}
            {badge && (
                <div style={{ ...s.badge, background: badgeColor }}>
                    {badge}
                </div>
            )}
        </NavLink>
    )
}

const ROLE_LABELS = {
    SUPER_ADMIN: 'Super Admin',
    ADMIN: 'Admin',
    OPERADOR: 'Operador',
    API_CLIENT: 'API Client'
}

// Íconos SVG simples
const IconDashboard = () => (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
        <rect x="1" y="1" width="6" height="6" rx="1.5" fill="currentColor" opacity="0.9"/>
        <rect x="9" y="1" width="6" height="6" rx="1.5" fill="currentColor" opacity="0.5"/>
        <rect x="1" y="9" width="6" height="6" rx="1.5" fill="currentColor" opacity="0.5"/>
        <rect x="9" y="9" width="6" height="6" rx="1.5" fill="currentColor" opacity="0.5"/>
    </svg>
)

const IconAlertas = () => (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M8 4v4l2.5 2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
)

const IconZonas = () => (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
        <path d="M8 1.5C5.5 1.5 3.5 3.5 3.5 6c0 3.5 4.5 8.5 4.5 8.5s4.5-5 4.5-8.5c0-2.5-2-4.5-4.5-4.5z" stroke="currentColor" strokeWidth="1.2"/>
        <circle cx="8" cy="6" r="1.5" fill="currentColor"/>
    </svg>
)

const IconConfig = () => (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.1 3.1l1.4 1.4M11.5 11.5l1.4 1.4M3.1 12.9l1.4-1.4M11.5 4.5l1.4-1.4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
)

const IconCuenta = () => (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="5" r="3" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M2 14c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
)

const IconClientes = () => (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
        <circle cx="6" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M1 13c0-2.8 2.2-5 5-5s5 2.2 5 5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M11 3c1.4 0 2.5 1.1 2.5 2.5S12.4 8 11 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M13 11c1.1.5 2 1.6 2 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
)

const s = {
    shell: {
        display: 'grid',
        gridTemplateColumns: '220px 1fr',
        gridTemplateRows: '56px 1fr',
        height: '100vh',
        background: '#0a0e1a',
        overflow: 'hidden',
    },
    topbar: {
        gridColumn: '1 / -1',
        background: '#0d1220',
        borderBottom: '0.5px solid #1e2540',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
    },
    logo: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
    },
    logoIcon: {
        width: '28px',
        height: '28px',
        background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
        borderRadius: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '13px',
        color: 'white',
        fontWeight: '500',
    },
    logoText: {
        fontSize: '15px',
        fontWeight: '500',
        color: '#e2e8f0',
    },
    topbarRight: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
    },
    pulse: {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        fontSize: '11px',
        color: '#4ade80',
    },
    pulseDot: {
        width: '6px',
        height: '6px',
        borderRadius: '50%',
        background: '#4ade80',
        animation: 'pulse 2s infinite',
    },
    orgBadge: {
        background: '#1e3a5f',
        color: '#60a5fa',
        fontSize: '11px',
        padding: '3px 10px',
        borderRadius: '20px',
        border: '0.5px solid #2563eb44',
    },
    roleBadge: (rol) => ({
        background: ROL_COLORS[rol]?.bg || '#1e2540',
        color: ROL_COLORS[rol]?.text || '#94a3b8',
        fontSize: '10px',
        padding: '3px 8px',
        borderRadius: '4px',
        fontWeight: '500',
    }),
    avatar: {
        width: '30px',
        height: '30px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '11px',
        color: 'white',
        fontWeight: '500',
        cursor: 'pointer',
    },
    logoutBtn: {
        background: 'transparent',
        border: '0.5px solid #1e2540',
        borderRadius: '6px',
        color: '#4a5568',
        fontSize: '12px',
        padding: '4px 12px',
        cursor: 'pointer',
    },
    sidebar: {
        background: '#0d1220',
        borderRight: '0.5px solid #1e2540',
        padding: '16px 0',
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        overflowY: 'auto',
    },
    navSection: {
        padding: '0 12px',
        marginBottom: '8px',
    },
    navLabel: {
        fontSize: '10px',
        color: '#4a5568',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        marginBottom: '4px',
        padding: '0 8px',
    },
    navItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '8px 12px',
        borderRadius: '8px',
        fontSize: '13px',
        color: '#64748b',
        cursor: 'pointer',
        textDecoration: 'none',
        transition: 'all 0.15s',
        marginBottom: '2px',
    },
    navItemActive: {
        background: '#1e3a5f',
        color: '#60a5fa',
    },
    navIcon: {
        display: 'flex',
        alignItems: 'center',
        opacity: 0.8,
    },
    badge: {
        marginLeft: 'auto',
        color: 'white',
        fontSize: '10px',
        padding: '1px 6px',
        borderRadius: '10px',
        minWidth: '18px',
        textAlign: 'center',
    },
    planBox: {
        margin: 'auto 12px 12px',
        background: '#080c16',
        border: '0.5px solid #1e2540',
        borderRadius: '8px',
        padding: '12px',
    },
    planLabel: {
        fontSize: '10px',
        color: '#4a5568',
        marginBottom: '2px',
    },
    planName: {
        fontSize: '12px',
        color: '#60a5fa',
        fontWeight: '500',
    },
    planZones: {
        fontSize: '10px',
        color: '#4a5568',
        marginTop: '2px',
        marginBottom: '8px',
    },
    miniChart: {
        display: 'flex',
        alignItems: 'flex-end',
        gap: '3px',
        height: '24px',
    },
    bar: {
        flex: 1,
        height: '100%',
        background: '#1e2540',
        borderRadius: '2px',
        position: 'relative',
        overflow: 'hidden',
    },
    barFill: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        borderRadius: '2px',
        transition: 'height 0.3s',
    },
    main: {
        overflow: 'auto',
        background: '#0a0e1a',
    },
}

const ROL_COLORS = {
    SUPER_ADMIN: { bg: '#450a0a', text: '#f87171' },
    ADMIN: { bg: '#1e3a5f', text: '#60a5fa' },
    OPERADOR: { bg: '#052e16', text: '#4ade80' },
    API_CLIENT: { bg: '#2e1065', text: '#a78bfa' },
}