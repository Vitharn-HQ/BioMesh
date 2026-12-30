import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Dna, Atom, Users, Zap, Play, Pause, RotateCcw, TrendingUp, Clock, CheckCircle, AlertCircle, Activity } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [isSimulating, setIsSimulating] = useState(false)
  const [foldingData, setFoldingData] = useState([])
  const [projects, setProjects] = useState([])

  useEffect(() => {
    const generateFoldingData = () => {
      const data = []
      for (let i = 0; i < 50; i++) {
        data.push({
          iteration: i,
          energy: Math.random() * -100 - 200,
            rmsd: Math.random() * 5 + 2,
          confidence: Math.random() * 30 + 70
        })
      }
      setFoldingData(data)
    }

    const generateProjects = () => {
      const projectData = [
        { id: 'P001', name: 'AlphaFold Enhancement', protein: 'COVID-19 Spike', status: 'active', contributors: 12, progress: 78 },
        { id: 'P002', name: 'Enzyme Design', protein: 'Carbonic Anhydrase', status: 'completed', contributors: 8, progress: 100 },
        { id: 'P003', name: 'Antibody Optimization', protein: 'IgG Structure', status: 'active', contributors: 15, progress: 45 },
        { id: 'P004', name: 'Membrane Protein', protein: 'GPCR Receptor', status: 'paused', contributors: 6, progress: 23 }
      ]
      setProjects(projectData)
    }

    generateFoldingData()
    generateProjects()
  }, [])

  const glassCard = {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '20px'
  }

  return (
    <div className="min-h-screen p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="flex flex-wrap gap-4 items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600">
              <Dna className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                BioMesh
              </h1>
              <p className="text-gray-400 text-sm">Collaborative Protein Folding Simulation Dashboard</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 min-w-0">{['dashboard', 'projects', 'collaboration'].map(tab => (
              <motion.button
                key={tab}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg capitalize transition-all ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {tab}
              </motion.button>
            ))}
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  { label: 'Active Simulations', value: '24', icon: Atom, color: 'cyan' },
                  { label: 'Contributors', value: '156', icon: Users, color: 'blue' },
                  { label: 'FLOPS/sec', value: '2.4P', icon: Zap, color: 'yellow' },
                  { label: 'Structures Solved', value: '1,247', icon: CheckCircle, color: 'green' }
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ scale: 1.05 }}
                    style={glassCard}
                    className="p-6"
                  >
                    <stat.icon className={`w-6 h-6 text-${stat.color}-400 mb-3`} />
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-gray-400 text-sm">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              <div style={glassCard} className="p-6">
                <div className="flex flex-wrap gap-3 items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold flex items-center gap-2">
                    <Activity className="w-5 h-5 text-cyan-400" />
                    Folding Simulation
                  </h2>
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setIsSimulating(!isSimulating)}
                      className={`p-3 rounded-xl transition-all ${
                        isSimulating
                          ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                          : 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                      }`}
                    >
                      {isSimulating ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-3 rounded-xl bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10"
                    >
                      <RotateCcw className="w-5 h-5" />
                    </motion.button>
                  </div>
                </div>
                
                <div className="aspect-video bg-black/30 rounded-xl flex items-center justify-center relative overflow-hidden mb-6">
                  <AnimatePresence>
                    {isSimulating && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        className="absolute top-4 right-4 flex items-center gap-2 bg-cyan-500/20 px-3 py-1 rounded-full"
                      >
                        <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse" />
                        <span className="text-cyan-400 text-sm">Simulating</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <div className="text-center">
                    <Dna className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-500">
                      {isSimulating ? 'Protein folding in progress...' : 'Start simulation'}
                    </p>
                  </div>
                </div>

                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={foldingData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="iteration" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip
                      contentStyle={{ background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                    />
                    <Area type="monotone" dataKey="energy" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.3} name="Energy (kcal/mol)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div style={glassCard} className="p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-cyan-400" />
                  Recent Discoveries
                </h2>
                <div className="space-y-3">
                  {[
                    { protein: 'Novel Enzyme', discovery: 'Catalytic mechanism identified', impact: 'High' },
                    { protein: 'Membrane Receptor', discovery: 'Binding site mapped', impact: 'Medium' },
                    { protein: 'Antibody Variant', discovery: 'Stability improved 45%', impact: 'High' }
                  ].map((discovery, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-wrap gap-2 items-center justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-2 rounded-lg bg-cyan-500/20">
                          <Atom className="w-5 h-5 text-cyan-400" />
                        </div>
                        <div>
                          <p className="font-semibold">{discovery.protein}</p>
                          <p className="text-gray-400 text-sm">{discovery.discovery}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        discovery.impact === 'High' ? 'bg-green-500/20 text-green-400' :
                        'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {discovery.impact} Impact
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              style={glassCard}
              className="p-6"
            >
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Dna className="w-5 h-5 text-cyan-400" />
                Research Projects
              </h2>
              <div className="space-y-3">
                {projects.map((project, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 rounded-xl bg-white/5 border border-white/10"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <Dna className="w-5 h-5 text-cyan-400" />
                        <span className="font-semibold">{project.name}</span>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        project.status === 'active' ? 'bg-green-500/20 text-green-400' :
                        project.status === 'completed' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-4 text-sm mb-3">
                      <div>
                        <p className="text-gray-400">Protein</p>
                        <p className="font-medium">{project.protein}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Contributors</p>
                        <p className="font-medium">{project.contributors}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Progress</p>
                        <p className="font-medium">{project.progress}%</p>
                      </div>
                      <div>
                        <p className="text-gray-400">ID</p>
                        <p className="font-medium">{project.id}</p>
                      </div>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${
                          project.progress === 100 ? 'bg-green-500' :
                          project.progress > 50 ? 'bg-cyan-500' :
                          'bg-yellow-500'
                        }`}
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'collaboration' && (
            <motion.div
              key="collaboration"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              style={glassCard}
              className="p-6"
            >
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Users className="w-5 h-5 text-cyan-400" />
                Collaborative Network
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: 'Dr. Sarah Chen', institution: 'MIT', contributions: 245, status: 'online' },
                  { name: 'Prof. James Wilson', institution: 'Stanford', contributions: 189, status: 'offline' },
                  { name: 'Dr. Maria Garcia', institution: 'Oxford', contributions: 312, status: 'online' },
                  { name: 'Dr. Alex Kumar', institution: 'Cambridge', contributions: 156, status: 'online' }
                ].map((contributor, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-4"
                  >
                    <div className={`w-3 h-3 rounded-full ${contributor.status === 'online' ? 'bg-green-500' : 'bg-gray-500'}`} />
                    <div className="flex-1">
                      <p className="font-semibold">{contributor.name}</p>
                      <p className="text-gray-400 text-sm">{contributor.institution}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-cyan-400">{contributor.contributions}</p>
                      <p className="text-gray-400 text-xs">contributions</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

export default App
