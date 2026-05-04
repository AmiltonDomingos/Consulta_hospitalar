import { useState } from 'react'
import './App.css'

const BASE_URL = `${window.location.protocol}//${window.location.hostname}${window.location.port ? ':3000' : ''}`

const endpoints = [
  {
    tag: 'Especialidades',
    color: '#2563eb',
    routes: [
      { method: 'GET', path: '/api/specialties', desc: 'Listar todas as especialidades' },
      { method: 'GET', path: '/api/specialties/:id', desc: 'Buscar especialidade por ID' },
      { method: 'POST', path: '/api/specialties', desc: 'Criar especialidade' },
      { method: 'PATCH', path: '/api/specialties/:id', desc: 'Atualizar especialidade' },
      { method: 'DELETE', path: '/api/specialties/:id', desc: 'Remover especialidade' },
    ],
  },
  {
    tag: 'Pacientes',
    color: '#16a34a',
    routes: [
      { method: 'GET', path: '/api/patients', desc: 'Listar todos os pacientes' },
      { method: 'GET', path: '/api/patients/:id', desc: 'Buscar paciente por ID' },
      { method: 'POST', path: '/api/patients', desc: 'Registar paciente' },
      { method: 'PATCH', path: '/api/patients/:id', desc: 'Atualizar dados do paciente' },
      { method: 'DELETE', path: '/api/patients/:id', desc: 'Remover paciente' },
    ],
  },
  {
    tag: 'Médicos',
    color: '#7c3aed',
    routes: [
      { method: 'GET', path: '/api/doctors', desc: 'Listar todos os médicos' },
      { method: 'GET', path: '/api/doctors/:id', desc: 'Buscar médico por ID' },
      { method: 'POST', path: '/api/doctors', desc: 'Registar médico' },
      { method: 'PATCH', path: '/api/doctors/:id', desc: 'Atualizar dados do médico' },
      { method: 'DELETE', path: '/api/doctors/:id', desc: 'Remover médico' },
    ],
  },
  {
    tag: 'Consultas',
    color: '#dc2626',
    routes: [
      { method: 'GET', path: '/api/appointments', desc: 'Listar consultas (filtrável por paciente, médico e data)' },
      { method: 'GET', path: '/api/appointments/:id', desc: 'Buscar consulta por ID' },
      { method: 'POST', path: '/api/appointments', desc: 'Agendar consulta' },
      { method: 'PATCH', path: '/api/appointments/:id/status', desc: 'Atualizar status da consulta' },
      { method: 'DELETE', path: '/api/appointments/:id', desc: 'Remover consulta' },
    ],
  },
]

const METHOD_COLOR: Record<string, string> = {
  GET: '#16a34a',
  POST: '#2563eb',
  PATCH: '#d97706',
  DELETE: '#dc2626',
}

type HealthStatus = 'idle' | 'checking' | 'ok' | 'error'

export default function App() {
  const [health, setHealth] = useState<HealthStatus>('idle')

  async function checkHealth() {
    setHealth('checking')
    try {
      const res = await fetch(`${BASE_URL}/health`)
      setHealth(res.ok ? 'ok' : 'error')
    } catch {
      setHealth('error')
    }
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">🏥</span>
            <div>
              <h1>Hospital API</h1>
              <p>Agendamento de Consultas</p>
            </div>
          </div>
          <div className="stack-badges">
            <span className="badge bun">Bun.js</span>
            <span className="badge elysia">Elysia.js</span>
            <span className="badge drizzle">Drizzle ORM</span>
            <span className="badge pg">PostgreSQL</span>
          </div>
        </div>
      </header>

      <main className="main">
        <section className="status-section">
          <h2>Estado da API</h2>
          <div className="status-row">
            <button className="btn" onClick={checkHealth} disabled={health === 'checking'}>
              {health === 'checking' ? 'A verificar...' : 'Verificar /health'}
            </button>
            {health === 'ok' && <span className="status-ok">✅ API Online</span>}
            {health === 'error' && <span className="status-err">❌ API Offline</span>}
            <a href={`${BASE_URL}/docs`} target="_blank" rel="noreferrer" className="btn btn-outline">
              📄 Swagger UI
            </a>
          </div>
        </section>

        <section className="arch-section">
          <h2>Arquitetura</h2>
          <div className="arch-grid">
            <div className="arch-card">
              <div className="arch-icon">🗂️</div>
              <strong>Routes</strong>
              <p>Definição de endpoints com validação de schema via <code>t.*</code> do Elysia</p>
            </div>
            <div className="arch-card">
              <div className="arch-icon">🎮</div>
              <strong>Controllers</strong>
              <p>Recebem o request, delegam à service e retornam resposta padronizada</p>
            </div>
            <div className="arch-card">
              <div className="arch-icon">⚙️</div>
              <strong>Services</strong>
              <p>Lógica de negócio: validações, verificação de conflitos, queries Drizzle</p>
            </div>
            <div className="arch-card">
              <div className="arch-icon">🗄️</div>
              <strong>Schema / ORM</strong>
              <p>Tabelas modeladas com relações FK, enums e timestamps geridos pelo Drizzle</p>
            </div>
          </div>
        </section>

        <section className="endpoints-section">
          <h2>Endpoints</h2>
          {endpoints.map((group) => (
            <div key={group.tag} className="group">
              <h3 style={{ color: group.color }}>{group.tag}</h3>
              <table className="route-table">
                <tbody>
                  {group.routes.map((r) => (
                    <tr key={r.method + r.path}>
                      <td>
                        <span
                          className="method-badge"
                          style={{ background: METHOD_COLOR[r.method] }}
                        >
                          {r.method}
                        </span>
                      </td>
                      <td><code>{r.path}</code></td>
                      <td className="desc">{r.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </section>

        <section className="error-section">
          <h2>Respostas de Erro Padronizadas</h2>
          <div className="error-grid">
            {[
              { code: '400', label: 'Bad Request', desc: 'Validação de input falhada' },
              { code: '404', label: 'Not Found', desc: 'Recurso não encontrado' },
              { code: '409', label: 'Conflict', desc: 'CPF, e-mail, CRM ou horário duplicado' },
              { code: '500', label: 'Server Error', desc: 'Erro interno não esperado' },
            ].map((e) => (
              <div key={e.code} className="error-card">
                <span className="error-code">{e.code}</span>
                <strong>{e.label}</strong>
                <p>{e.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
