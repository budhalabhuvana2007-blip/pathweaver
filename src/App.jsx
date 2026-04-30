import { useState, useEffect } from 'react'
import { LayoutDashboard, Dna, Rocket, Target, Settings, BrainCircuit, LogOut, Code, Braces } from 'lucide-react'
import Login from './Login'
import './index.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  
  const [backendStatus, setBackendStatus] = useState('Checking...')
  const [dnaData, setDnaData] = useState(null)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [theme, setTheme] = useState('dark')
  
  // User Profile State
  const [userSkills, setUserSkills] = useState(['React', 'Node.js', 'Python'])
  const [userProjects, setUserProjects] = useState([
    { name: 'PathWeaver AI', desc: 'Premium Career Intelligence Platform', tech: 'React, Node.js', repo: 'https://github.com/explorer/pathweaver' }
  ])

  // Admin / Job System State
  const [isAdminView, setIsAdminView] = useState(false)
  const [studentList, setStudentList] = useState([
    { name: 'Aditya Sharma', id: 'IIT-2024-042', skills: 'Python, ML', offer: '₹18 LPA', email: 'aditya@iit.edu', repo: 'https://github.com/aditya/ai-project' },
    { name: 'Priya Patel', id: 'IIT-2024-043', skills: 'React, Node', offer: 'Pending', email: 'priya@iit.edu', repo: '' },
    { name: 'Rahul Verma', id: 'IIT-2024-044', skills: 'C++, Systems', offer: '₹24 LPA', email: 'rahul@iit.edu', repo: 'https://github.com/rahul/os-kernel' }
  ])
  const [editingStudent, setEditingStudent] = useState(null)

  const [trendingJobs] = useState([
    { title: 'AI Solutions Architect', company: 'Google', salary: '₹45,00,000', trending: true },
    { title: 'Neural Systems Dev', company: 'OpenAI', salary: '₹60,00,000', trending: true },
    { title: 'Backend Lead', company: 'Microsoft', salary: '₹35,00,000', trending: false }
  ])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme])

  useEffect(() => {
    if (!isAuthenticated) return;
    
    fetch('/api/health')
      .then(res => res.json())
      .then(data => setBackendStatus('Connected'))
      .catch(err => setBackendStatus('Offline'));

    fetch('/api/dna-mapping')
      .then(res => res.json())
      .then(data => setDnaData(data))
      .catch(err => console.error(err));
  }, [isAuthenticated])

  // Form handling
  const [newSkill, setNewSkill] = useState('')
  const [newProject, setNewProject] = useState({ name: '', desc: '' })

  const addSkill = () => {
    if (newSkill.trim() && !userSkills.includes(newSkill.trim())) {
      setUserSkills([...userSkills, newSkill.trim()])
      setNewSkill('')
    }
  }

  const addProject = () => {
    if (newProject.name.trim()) {
      setUserProjects([...userProjects, { ...newProject, tech: 'Added by user' }])
      setNewProject({ name: '', desc: '' })
    }
  }

  if (!isAuthenticated) {
    return (
      <>
        <div className="texture-overlay"></div>
        <Login onLogin={(userData) => { setIsAuthenticated(true); setUser(userData); }} />
      </>
    )
  }

  return (
    <>
      <div className="texture-overlay"></div>
      
      <div className="dashboard-layout">
        <aside className="sidebar glass-panel" style={{ padding: 'var(--panel-padding)' }}>
          <div style={{ paddingBottom: 'var(--space-md)', borderBottom: '1px solid var(--glass-border)', marginBottom: 'var(--space-md)' }}>
            <h2 className="gradient-text" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)', fontSize: '1.5rem' }}>
              <BrainCircuit color="#ec4899" size={28} />
              PathWeaver
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: 'var(--space-xs)' }}>Career Intelligence AI</p>
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
            <a href="#" className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('dashboard') }}>
              <LayoutDashboard size={20} /> Dashboard
            </a>
            <a href="#" className={`nav-link ${activeTab === 'dna' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('dna') }}>
              <Dna size={20} /> DNA Mapping
            </a>
            <a href="#" className={`nav-link ${activeTab === 'simulate' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('simulate') }}>
              <Rocket size={20} /> Future Simulations
            </a>
            <a href="#" className={`nav-link ${activeTab === 'quests' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('quests') }}>
              <Target size={20} /> Skill Quests
            </a>
            <a href="#" className={`nav-link ${activeTab === 'profile' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('profile') }}>
              <BrainCircuit size={20} /> My Profile
            </a>
          </nav>

          <div style={{ marginTop: 'auto', paddingTop: 'var(--space-md)', display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            <div style={{ display: 'flex', gap: 'var(--space-xs)' }}>
              <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="pill" style={{ flex: 1, cursor: 'pointer', background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)', border: '1px solid var(--glass-border)', fontSize: '0.75rem' }}>
                {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
              </button>
              <button onClick={() => setIsAdminView(!isAdminView)} className="pill" style={{ flex: 1, cursor: 'pointer', background: isAdminView ? 'var(--accent-purp)' : 'rgba(255,255,255,0.05)', color: 'white', border: 'none', fontSize: '0.75rem' }}>
                {isAdminView ? 'Student View' : 'Admin View'}
              </button>
            </div>

            <a href="#" className={`nav-link ${activeTab === 'settings' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('settings') }}>
              <Settings size={20} /> Settings
            </a>
            
            <div className="identity-badge" style={{ marginTop: 'auto' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--accent-blu)', boxShadow: '0 0 10px var(--accent-blu)' }}></div>
                <span style={{ fontSize: '0.6rem', color: 'var(--accent-blu)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold' }}>Neural Identity</span>
              </div>
              <div style={{ fontWeight: '800', color: 'var(--text-primary)', fontSize: '1.2rem', lineHeight: '1.1' }}>{user?.name || 'Explorer'}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontFamily: 'monospace', opacity: 0.8 }}>ID: {user?.regNo || 'PW-2026-X1'}</div>
              <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                <button onClick={(e) => { e.preventDefault(); setIsAuthenticated(false); }} style={{ flex: 1, padding: '8px', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.1)', color: '#fb7185', border: '1px solid rgba(239, 68, 68, 0.2)', fontSize: '0.65rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
                  <LogOut size={12} /> DISCONNECT
                </button>
              </div>
            </div>
          </div>
        </aside>

        <main className="main-content" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
          <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h1 style={{ fontSize: '2.2rem', marginBottom: 'var(--space-xs)' }}>
                {isAdminView ? 'Administrative Console' : `Welcome back, ${user?.name ? user.name.split(' ')[0] : 'Explorer'}`}
              </h1>
              <p style={{ color: 'var(--text-secondary)' }}>
                {isAdminView ? 'Managing university cohorts and corporate synergies.' : 'Your career trajectory is looking optimal today.'}
              </p>
            </div>
            <div className="status-indicator">
              <div className="status-dot" style={{ background: backendStatus === 'Connected' ? '#10b981' : '#ef4444', boxShadow: `0 0 10px ${backendStatus === 'Connected' ? '#10b981' : '#ef4444'}` }}></div>
              System: {backendStatus}
            </div>
          </header>

          {isAdminView ? (
            <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
              <div className="grid-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-md)' }}>
                <div className="glass-panel">
                  <h3 style={{ fontSize: '0.8rem', color: 'var(--accent-blu)', textTransform: 'uppercase', marginBottom: 'var(--space-md)' }}>Student Enrollment</h3>
                  <div style={{ fontSize: '2rem', fontWeight: '800' }}>1,248</div>
                  <div style={{ color: '#10b981', fontSize: '0.8rem', marginTop: '4px' }}>+12% from last cycle</div>
                </div>
                <div className="glass-panel">
                  <h3 style={{ fontSize: '0.8rem', color: 'var(--accent-purp)', textTransform: 'uppercase', marginBottom: 'var(--space-md)' }}>Corporate Partners</h3>
                  <div style={{ fontSize: '2rem', fontWeight: '800' }}>42</div>
                  <div style={{ color: 'var(--accent-purp)', fontSize: '0.8rem', marginTop: '4px' }}>5 new this month</div>
                </div>
                <div className="glass-panel">
                  <h3 style={{ fontSize: '0.8rem', color: '#10b981', textTransform: 'uppercase', marginBottom: 'var(--space-md)' }}>Total Offers</h3>
                  <div style={{ fontSize: '2rem', fontWeight: '800' }}>856</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '4px' }}>68% placement rate</div>
                </div>
              </div>

              <div className="glass-panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
                  <h2 style={{ fontSize: '1.5rem' }}>Active Student Cohort</h2>
                  <button className="pill" style={{ background: 'var(--accent-blu)', border: 'none', color: 'white' }}>+ Add Student</button>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--glass-border)', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                        <th style={{ padding: '12px' }}>Name</th>
                        <th style={{ padding: '12px' }}>ID</th>
                        <th style={{ padding: '12px' }}>Top Skills</th>
                        <th style={{ padding: '12px' }}>Offer Status</th>
                        <th style={{ padding: '12px' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {studentList.map((s, i) => (
                        <tr key={i} style={{ borderBottom: '1px solid var(--glass-border)', fontSize: '0.9rem' }}>
                          <td style={{ padding: '12px' }}>
                            <div style={{ fontWeight: '600' }}>{s.name}</div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{s.email}</div>
                          </td>
                          <td style={{ padding: '12px', color: 'var(--text-secondary)' }}>{s.id}</td>
                          <td style={{ padding: '12px' }}>{s.skills}</td>
                          <td style={{ padding: '12px' }}>
                            <div style={{ color: s.offer === 'Pending' ? '#f59e0b' : '#10b981', fontWeight: 'bold' }}>{s.offer}</div>
                            {s.repo && <a href={s.repo} target="_blank" rel="noreferrer" style={{ fontSize: '0.7rem', color: 'var(--accent-blu)' }}>Repo →</a>}
                          </td>
                          <td style={{ padding: '12px' }}>
                            <button 
                              onClick={() => setEditingStudent({...s, index: i})} 
                              style={{ background: 'transparent', border: 'none', color: 'var(--accent-blu)', cursor: 'pointer', fontWeight: 'bold' }}
                            >
                              Edit Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {editingStudent && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div className="glass-panel" style={{ width: '400px', background: 'var(--bg-secondary)', padding: 'var(--space-xl)' }}>
                    <h2 style={{ marginBottom: 'var(--space-md)' }}>Edit Student</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
                      <input type="text" value={editingStudent.name} onChange={(e) => setEditingStudent({...editingStudent, name: e.target.value})} placeholder="Name" style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '8px' }} />
                      <input type="text" value={editingStudent.offer} onChange={(e) => setEditingStudent({...editingStudent, offer: e.target.value})} placeholder="Offer Status" style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '8px' }} />
                      <input type="text" value={editingStudent.repo} onChange={(e) => setEditingStudent({...editingStudent, repo: e.target.value})} placeholder="Repo Link" style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '8px' }} />
                    </div>
                    <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-lg)' }}>
                      <button className="pill" style={{ flex: 1, background: 'var(--accent-blu)', border: 'none', color: 'white' }} onClick={() => {
                        const newList = [...studentList];
                        newList[editingStudent.index] = editingStudent;
                        setStudentList(newList);
                        setEditingStudent(null);
                      }}>Save Changes</button>
                      <button className="pill" style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'white' }} onClick={() => setEditingStudent(null)}>Cancel</button>
                    </div>
                  </div>
                </div>
              )}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--space-lg)', marginTop: 'var(--space-lg)' }}>
                <div className="glass-panel">
                  <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--space-lg)', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                    <BrainCircuit color="var(--accent-purp)" /> Corporate Collaborations
                  </h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                    {[
                      { company: 'Google Cloud', type: 'Industrial MOU', status: 'Active', renewal: 'Sept 2026' },
                      { company: 'Microsoft', type: 'Skill Accelerator', status: 'Pending', renewal: 'Dec 2025' },
                      { company: 'TCS Research', type: 'Internship Pipeline', status: 'Active', renewal: 'Aug 2026' }
                    ].map((collab, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid var(--glass-border)' }}>
                        <div>
                          <div style={{ fontWeight: '600' }}>{collab.company}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{collab.type}</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ color: collab.status === 'Active' ? '#10b981' : '#f59e0b', fontSize: '0.8rem', fontWeight: 'bold' }}>{collab.status}</div>
                          <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>Renew: {collab.renewal}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-panel">
                  <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--space-lg)', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                    <Target color="#10b981" /> Offer Intelligence
                  </h2>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                    <div style={{ padding: 'var(--space-md)', background: 'rgba(16, 185, 129, 0.05)', borderRadius: '12px', borderLeft: '4px solid #10b981' }}>
                      <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: '#10b981' }}>Highest Package</div>
                      <div style={{ fontSize: '1.8rem', fontWeight: '800' }}>₹52.5 LPA</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Secured by 4 Students</div>
                    </div>
                    <div style={{ padding: 'var(--space-md)', background: 'rgba(59, 130, 246, 0.05)', borderRadius: '12px', borderLeft: '4px solid var(--accent-blu)' }}>
                      <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--accent-blu)' }}>Average CTC</div>
                      <div style={{ fontSize: '1.8rem', fontWeight: '800' }}>₹14.2 LPA</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Target: ₹16.0 LPA</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>

          {activeTab === 'dashboard' && (
            <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
              {/* Hero Status Bar */}
              <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-sm) var(--space-md)', background: 'linear-gradient(90deg, rgba(59, 130, 246, 0.05), rgba(139, 92, 246, 0.05))', borderLeft: '4px solid var(--accent-blu)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                  <div className="animate-glow" style={{ width: '12px', height: '12px', borderRadius: '50%', background: backendStatus === 'Connected' ? '#10b981' : '#ef4444' }}></div>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Neural Link Status</span>
                    <div style={{ fontWeight: 'bold', fontSize: '1rem' }}>{backendStatus === 'Connected' ? 'SYNCED & OPTIMIZED' : 'LINK OFFLINE'}</div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Next Convergence</span>
                  <div style={{ fontWeight: 'bold', fontSize: '1rem', color: 'var(--accent-purp)' }}>T-MINUS 14:22:05</div>
                </div>
              </div>

              {/* Core Metrics Grid */}
              <div className="grid-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-md)' }}>
                <div className="glass-panel shimmer-bg" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                  <div style={{ padding: 'var(--space-sm)', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '12px', color: 'var(--accent-blu)' }}>
                    <Rocket size={32} />
                  </div>
                  <div>
                    <h3 className="stat-label" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '4px' }}>Salary Projection</h3>
                    <div className="stat-value gradient-text" style={{ fontSize: '2rem', fontWeight: '800' }}>+85%</div>
                  </div>
                </div>
                
                <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                  <div style={{ padding: 'var(--space-sm)', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '12px', color: 'var(--accent-purp)' }}>
                    <BrainCircuit size={32} />
                  </div>
                  <div>
                    <h3 className="stat-label" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '4px' }}>Project Count</h3>
                    <div className="stat-value" style={{ fontSize: '2rem', fontWeight: '800' }}>{userProjects.length}<span style={{ fontSize: '1rem', color: 'var(--text-secondary)', fontWeight: '400' }}> LIVE</span></div>
                  </div>
                </div>

                <div className="glass-panel" style={{ background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.08), rgba(139, 92, 246, 0.08))', gridColumn: 'span 1' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-md)' }}>
                    <div>
                      <h3 style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '4px' }}>Latest Registered Project</h3>
                      <div style={{ fontWeight: '600', fontSize: '1.1rem' }}>{userProjects[userProjects.length - 1]?.name || 'No projects yet'}</div>
                    </div>
                    <Target size={24} color="#8b5cf6" className="animate-glow" />
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', minHeight: '2.5rem' }}>
                    {userProjects[userProjects.length - 1]?.desc || 'Start by adding a project in your profile.'}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    <span>{userProjects.length} Total Projects</span>
                    <span onClick={() => setActiveTab('profile')} style={{ cursor: 'pointer', color: 'var(--accent-purp)' }}>Manage →</span>
                  </div>
                </div>
              </div>

              {/* Cognitive DNA Snippet */}
              <div className="glass-panel" style={{ position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
                  <h3 style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                    <Dna size={22} color="#3b82f6" /> 
                    Neural DNA Profile
                  </h3>
                  <button className="pill" style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent-blu)', border: '1px solid var(--accent-blu-glow)', cursor: 'pointer' }} onClick={() => setActiveTab('dna')}>Full Report →</button>
                </div>
                
                {dnaData ? (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-lg)' }}>
                    <div>
                      <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', marginBottom: 'var(--space-sm)', textTransform: 'uppercase' }}>Dominant Traits</h4>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)' }}>
                        {dnaData.strengths.slice(0, 3).map((str, i) => (
                          <span key={i} className="pill" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', fontSize: '0.8rem' }}>{str}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 style={{ color: 'var(--text-secondary)', fontSize: '0.75rem', marginBottom: 'var(--space-sm)', textTransform: 'uppercase' }}>Optimized Roles</h4>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-xs)' }}>
                        {dnaData.recommendedPaths.slice(0, 2).map((path, i) => (
                          <span key={i} className="pill" style={{ borderColor: 'var(--accent-blu-glow)', color: '#93c5fd', background: 'rgba(59, 130, 246, 0.1)', fontSize: '0.8rem' }}>{path}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="shimmer-bg" style={{ height: '80px', borderRadius: '12px' }}></div>
                )}
              </div>

              {/* Job Recommendation Engine */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--space-lg)' }}>
                <div className="glass-panel">
                  <h3 style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-lg)' }}>
                    <Target size={20} color="var(--accent-purp)" /> Recommended For You
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
                    {trendingJobs.filter((j, idx) => userSkills.some(s => j.title.includes(s) || j.company.includes(s)) || idx < 2).map((job, i) => (
                      <div key={i} className="identity-badge" style={{ padding: 'var(--space-sm)', background: 'rgba(255,255,255,0.02)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontWeight: 'bold' }}>{job.title}</span>
                          <span style={{ color: '#10b981', fontWeight: 'bold', fontSize: '0.8rem' }}>{job.salary}</span>
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{job.company} • 98% Match</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-panel">
                  <h3 style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-lg)' }}>
                    <BrainCircuit size={20} color="var(--accent-blu)" /> Market Trends
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
                    {trendingJobs.map((job, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', borderBottom: '1px solid var(--glass-border)' }}>
                        <div>
                          <div style={{ fontWeight: '600' }}>{job.title}</div>
                          <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{job.company}</div>
                        </div>
                        {job.trending && <span className="pill" style={{ fontSize: '0.6rem', background: 'rgba(59,130,246,0.1)', color: 'var(--accent-blu)' }}>TRENDING</span>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}


          {activeTab === 'dna' && (
            <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
              <div className="glass-panel" style={{ position: 'relative', overflow: 'hidden' }}>
                <Dna size={400} style={{ position: 'absolute', right: '-10% ', top: '-10%', opacity: 0.05, transform: 'rotate(-15deg)', color: 'var(--accent-blu)' }} className="animate-glow" />
                
                <div style={{ position: 'relative' }}>
                  <h2 style={{ fontSize: '2.4rem', marginBottom: 'var(--space-sm)' }}>Neural DNA Profile</h2>
                  <p style={{ color: 'var(--text-secondary)', maxWidth: '700px', marginBottom: 'var(--space-xl)', fontSize: '1.1rem' }}>Your cognitive architecture has been mapped via neural link. We've decoded your primary intellectual vectors to optimize your career evolution.</p>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: 'var(--space-xl)' }}>
                    <div className="glass-panel" style={{ padding: 'var(--space-lg)', background: 'rgba(59, 130, 246, 0.02)' }}>
                      <h3 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--accent-blu)', marginBottom: 'var(--space-xl)' }}>Cognitive Vectors</h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                        {[
                          { name: 'Algorithmic Precision', score: 95, color: '#3b82f6' },
                          { name: 'Creative Synthesis', score: 88, color: '#ec4899' },
                          { name: 'Neural Adaptability', score: 92, color: '#10b981' },
                          { name: 'Convergent Leadership', score: 82, color: '#f59e0b' }
                        ].map((v, i) => (
                          <div key={i}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.95rem' }}>
                              <span style={{ fontWeight: '500' }}>{v.name}</span>
                              <span style={{ fontWeight: '700', color: v.color }}>{v.score}%</span>
                            </div>
                            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                              <div style={{ width: `${v.score}%`, height: '100%', background: v.color, boxShadow: `0 0 15px ${v.color}60` }}></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                      <div className="glass-panel" style={{ background: 'rgba(139, 92, 246, 0.05)', borderLeft: '4px solid var(--accent-purp)' }}>
                        <h3 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--accent-purp)', marginBottom: 'var(--space-md)' }}>Optimal Archetype</h3>
                        <div style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: 'var(--space-sm)' }}>AI Systems Architect</div>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>High resonance (98.2%) with distributed neural network design and ethical AI frameworks.</p>
                      </div>

                      <div className="glass-panel" style={{ background: 'rgba(16, 185, 129, 0.05)', borderLeft: '4px solid #10b981' }}>
                        <h3 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px', color: '#10b981', marginBottom: 'var(--space-md)' }}>Recommended Evolution</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)' }}>
                          {['LLM Optimization', 'Neural Bio-Linkage', 'Quantum Logic'].map((s, i) => (
                            <span key={i} className="pill" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#34d399', border: '1px solid rgba(16, 185, 129, 0.2)' }}>{s}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'simulate' && (
            <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
              <div className="glass-panel" style={{ position: 'relative' }}>
                <Rocket size={400} style={{ position: 'absolute', right: '-50px', bottom: '-50px', opacity: 0.05, transform: 'rotate(-45deg)', color: 'var(--accent-purp)' }} />
                
                <h2 style={{ fontSize: '2.4rem', marginBottom: 'var(--space-md)' }}>Future Simulation</h2>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '700px', marginBottom: 'var(--space-xl)' }}>Quantum-pathway simulations projecting your trajectory based on current skill velocity and market entropy.</p>

                <div style={{ position: 'relative', paddingLeft: '48px', display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}>
                  {/* Timeline Glow Line */}
                  <div style={{ position: 'absolute', left: '20px', top: '0', bottom: '0', width: '3px', background: 'linear-gradient(to bottom, var(--accent-purp), var(--accent-blu), transparent)', opacity: 0.4 }}></div>

                  {[
                    { node: 'ENTRY', year: 'Year 0-2', title: 'Neural Systems Eng', comp: '₹12,00,000', desc: 'Initialize core development of autonomous agent infrastructures.' },
                    { node: 'NEXUS', year: 'Year 3-5', title: 'Senior AI Architect', comp: '₹28,00,000', desc: 'Orchestrating large-scale neural convergence and ethical guardrails.' },
                    { node: 'ZENITH', year: 'Year 10+', title: 'Cognitive Strategist', comp: '₹50,00,000+', desc: 'Designing human-AI synergy paradigms for global-scale impact.' }
                  ].map((p, i) => (
                    <div key={i} className="glass-panel" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.05)' }}>
                      <div className="animate-glow" style={{ position: 'absolute', left: '-38.5px', top: '30px', width: '12px', height: '12px', borderRadius: '50%', background: 'var(--accent-purp)', border: '3px solid white' }}></div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--accent-purp)', letterSpacing: '2px' }}>{p.node}</span>
                        <span style={{ color: '#10b981', fontWeight: 'bold' }}>{p.comp} PROJECTED</span>
                      </div>
                      <div style={{ fontSize: '1.4rem', fontWeight: 'bold', marginBottom: '8px' }}>{p.title}</div>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5' }}>{p.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'quests' && (
            <div className="fade-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-lg)' }}>
              {[
                { title: 'Parallel Brain Integration', xp: 500, type: 'CORE', status: 'IN PROGRESS', progress: 65, color: '#3b82f6', desc: 'Syncing disparate neural nodes for collective reasoning.' },
                { title: 'Neural Architecture Design', xp: 800, type: 'ELITE', status: 'LOCKED', progress: 0, color: '#8b5cf6', desc: 'Synthesizing high-density cognitive infrastructures.' },
                { title: 'Language Model Synthesis', xp: 300, type: 'BASIC', status: 'READY', progress: 0, color: '#10b981', desc: 'Optimizing semantic convergence in local nodes.' }
              ].map((q, idx) => (
                <div key={idx} className="glass-panel" style={{ opacity: q.status === 'LOCKED' ? 0.6 : 1, display: 'flex', flexDirection: 'column', padding: 'var(--space-lg)', position: 'relative' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-md)', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.7rem', background: `${q.color}20`, color: q.color, padding: '4px 10px', borderRadius: '20px', fontWeight: 'bold', letterSpacing: '1px' }}>{q.type} MISSION</span>
                    <span style={{ fontWeight: 'bold', color: 'white', fontSize: '0.85rem' }}>{q.xp} XP</span>
                  </div>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: 'var(--space-sm)', minHeight: '3rem' }}>{q.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: 'var(--space-lg)', flex: 1 }}>{q.desc}</p>
                  
                  <div style={{ marginTop: 'auto' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.8rem' }}>
                      <span style={{ color: q.status === 'IN PROGRESS' ? q.color : 'var(--text-secondary)' }}>{q.status}</span>
                      <span style={{ fontWeight: 'bold' }}>{q.progress}%</span>
                    </div>
                    <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
                      <div style={{ width: `${q.progress}%`, height: '100%', background: q.color, boxShadow: `0 0 10px ${q.color}80` }}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="fade-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--space-lg)' }}>
              {/* Skills section */}
              <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                <h2 style={{ fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                  <BrainCircuit color="var(--accent-blu)" /> Manage Skills
                </h2>
                <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                  <input 
                    type="text" 
                    placeholder="Enter new skill (e.g. GraphQL)..." 
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                    style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: 'var(--border-radius-md)', color: 'white', padding: '12px' }} 
                  />
                  <button onClick={addSkill} className="pill" style={{ background: 'var(--accent-blu)', color: 'white', border: 'none', cursor: 'pointer', padding: '0 24px' }}>Add</button>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)', marginTop: 'var(--space-sm)' }}>
                  {userSkills.map((s, i) => (
                    <div key={i} className="pill" style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#93c5fd', border: '1px solid rgba(59, 130, 246, 0.2)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {s}
                      <span onClick={() => setUserSkills(userSkills.filter(sk => sk !== s))} style={{ cursor: 'pointer', opacity: 0.6 }}>×</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects section */}
              <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                <h2 style={{ fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                  <Rocket color="var(--accent-purp)" /> Project Registry
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
                  <input 
                    type="text" 
                    placeholder="Project Name..." 
                    value={newProject.name}
                    onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: 'var(--border-radius-md)', color: 'white', padding: '12px' }} 
                  />
                  <textarea 
                    placeholder="Brief description..." 
                    value={newProject.desc}
                    onChange={(e) => setNewProject({...newProject, desc: e.target.value})}
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: 'var(--border-radius-md)', color: 'white', padding: '12px', minHeight: '80px', fontFamily: 'inherit' }} 
                  ></textarea>
                  <button onClick={addProject} className="pill" style={{ background: 'var(--accent-purp)', color: 'white', border: 'none', cursor: 'pointer', padding: '12px', fontWeight: 'bold' }}>Register Project</button>
                </div>

                <div style={{ marginTop: 'var(--space-md)', display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
                  {userProjects.map((p, i) => (
                    <div key={i} className="glass-panel" style={{ background: 'rgba(255,255,255,0.02)', padding: 'var(--space-sm)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <strong style={{ color: 'var(--accent-purp)' }}>{p.name}</strong>
                        <span onClick={() => setUserProjects(userProjects.filter((_, idx) => idx !== i))} style={{ cursor: 'pointer', opacity: 0.6 }}>×</span>
                      </div>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{p.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
              <div className="glass-panel" style={{ padding: 'var(--space-xl)', textAlign: 'center' }}>
                <div style={{ width: '80px', height: '80px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-lg) auto' }}>
                  <Settings size={40} color="var(--accent-blu)" className="animate-glow" />
                </div>
                <h2 style={{ fontSize: '2rem', marginBottom: 'var(--space-sm)' }}>Neural Preferences</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-xl)' }}>Configure your cognitive link parameters and system synchronization.</p>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-lg)', textAlign: 'left' }}>
                  <div className="glass-panel" style={{ background: 'rgba(255,255,255,0.01)' }}>
                    <h3 style={{ fontSize: '0.9rem', marginBottom: 'var(--space-md)', color: 'var(--accent-blu)' }}>Appearance</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span>System Theme</span>
                      <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="pill" style={{ cursor: 'pointer', background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)', border: '1px solid var(--glass-border)', fontSize: '0.75rem' }}>
                        {theme === 'dark' ? '🌙 Dark Mode' : '☀️ Light Mode'}
                      </button>
                    </div>
                  </div>
                  <div className="glass-panel" style={{ background: 'rgba(255,255,255,0.01)' }}>
                    <h3 style={{ fontSize: '0.9rem', marginBottom: 'var(--space-md)', color: 'var(--accent-purp)' }}>Access Level</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span>Administrative Mode</span>
                      <button onClick={() => setIsAdminView(!isAdminView)} className="pill" style={{ cursor: 'pointer', background: isAdminView ? 'var(--accent-purp)' : 'rgba(255,255,255,0.05)', color: 'white', border: 'none', fontSize: '0.75rem' }}>
                        {isAdminView ? 'ACTIVE' : 'INACTIVE'}
                      </button>
                    </div>
                  </div>
                </div>
                
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: 'var(--space-xl)', borderTop: '1px solid var(--glass-border)', paddingTop: 'var(--space-md)' }}>PathWeaver Control Interface v2.0.4-beta</p>
              </div>
            </div>
          )}
        </>
      )}
          
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes spin { 
              0% { transform: rotate(0deg); } 
              100% { transform: rotate(360deg); } 
            }
          `}} />
        </main>
      </div>
    </>
  )
}

export default App
