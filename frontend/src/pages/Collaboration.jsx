import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Users,
  MessageSquare,
  Calendar,
  FileText,
  Video,
  BookOpen,
  Award,
  GraduationCap,
  Building2,
  Mail,
  ExternalLink,
  Plus,
  Search
} from 'lucide-react'

const teamMembers = [
  {
    id: 1,
    name: 'Dr. Wei Chen',
    role: 'Principal Investigator',
    institution: 'SingHealth',
    email: 'wei.chen@singhealth.com',
    avatar: 'WC',
    projects: 4,
    publications: 12,
    status: 'online'
  },
  {
    id: 2,
    name: 'Dr. Sarah Tan',
    role: 'Senior Researcher',
    institution: 'NUS',
    email: 'sarah.tan@nus.edu.sg',
    avatar: 'ST',
    projects: 3,
    publications: 8,
    status: 'online'
  },
  {
    id: 3,
    name: 'Michael Wong',
    role: 'Bioinformatician',
    institution: 'Duke-NUS',
    email: 'michael.wong@duke-nus.edu.sg',
    avatar: 'MW',
    projects: 2,
    publications: 5,
    status: 'away'
  },
  {
    id: 4,
    name: 'Lisa Kumar',
    role: 'PhD Student',
    institution: 'A*STAR',
    email: 'lisa.kumar@a-star.edu.sg',
    avatar: 'LK',
    projects: 1,
    publications: 2,
    status: 'online'
  },
  {
    id: 5,
    name: 'Dr. James Lee',
    role: 'Clinician Scientist',
    institution: 'NCCS',
    email: 'james.lee@nccs.com.sg',
    avatar: 'JL',
    projects: 2,
    publications: 15,
    status: 'offline'
  },
  {
    id: 6,
    name: 'Rachel Ng',
    role: 'Research Associate',
    institution: 'SingHealth',
    email: 'rachel.ng@singhealth.com',
    avatar: 'RN',
    projects: 2,
    publications: 3,
    status: 'online'
  }
]

const meetings = [
  { id: 1, title: 'Weekly Lab Meeting', date: 'Today, 2:00 PM', type: 'recurring', attendees: 8 },
  { id: 2, title: 'BRCA Project Review', date: 'Tomorrow, 10:00 AM', type: 'project', attendees: 5 },
  { id: 3, title: 'Journal Club', date: 'Wed, 3:00 PM', type: 'education', attendees: 12 },
  { id: 4, title: 'Collaborator Meeting - NCCS', date: 'Thu, 11:00 AM', type: 'external', attendees: 4 }
]

const publications = [
  {
    id: 1,
    title: 'Single-cell atlas reveals immune cell dynamics in breast cancer microenvironment',
    journal: 'Nature Cancer',
    status: 'Published',
    year: 2024,
    citations: 45
  },
  {
    id: 2,
    title: 'Spatial transcriptomics identifies novel therapeutic targets in NSCLC',
    journal: 'Cell',
    status: 'Under Review',
    year: 2024,
    citations: 0
  },
  {
    id: 3,
    title: 'Multi-modal profiling of colorectal cancer evolution',
    journal: 'Cancer Discovery',
    status: 'In Preparation',
    year: 2024,
    citations: 0
  }
]

const resources = [
  { id: 1, title: 'Scanpy Tutorial', type: 'Documentation', icon: BookOpen },
  { id: 2, title: 'Cell Type Annotation Guide', type: 'Protocol', icon: FileText },
  { id: 3, title: 'Spatial Analysis Workshop', type: 'Video', icon: Video },
  { id: 4, title: 'scRNA-seq Best Practices', type: 'Publication', icon: Award }
]

const statusColors = {
  online: 'bg-cell-500',
  away: 'bg-amber-500',
  offline: 'bg-slate-500'
}

export default function Collaboration() {
  const [activeTab, setActiveTab] = useState('team')
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold">Collaboration Hub</h1>
          <p className="text-slate-400 mt-1">Team management, meetings, and resources</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus size={18} />
          Invite Member
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-white/10 pb-2">
        {[
          { id: 'team', label: 'Team', icon: Users },
          { id: 'meetings', label: 'Meetings', icon: Calendar },
          { id: 'publications', label: 'Publications', icon: FileText },
          { id: 'resources', label: 'Resources', icon: BookOpen }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              activeTab === tab.id
                ? 'bg-cell-500/20 text-cell-400'
                : 'hover:bg-white/5'
            }`}
          >
            <tab.icon size={18} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Team Tab */}
      {activeTab === 'team' && (
        <div className="space-y-6">
          {/* Search */}
          <div className="relative max-w-md">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search team members..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-cell-500/50"
            />
          </div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {teamMembers
              .filter(m => m.name.toLowerCase().includes(searchTerm.toLowerCase()))
              .map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="stat-card"
              >
                <div className="flex items-start gap-4">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cell-500 to-bio-500 flex items-center justify-center text-lg font-bold">
                      {member.avatar}
                    </div>
                    <span
                      className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-dark-800 ${statusColors[member.status]}`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold truncate">{member.name}</h4>
                    <p className="text-sm text-cell-400">{member.role}</p>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                      <Building2 size={12} />
                      {member.institution}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-4">
                  <div className="text-center p-2 rounded-lg bg-white/5">
                    <p className="text-lg font-bold">{member.projects}</p>
                    <p className="text-xs text-slate-500">Projects</p>
                  </div>
                  <div className="text-center p-2 rounded-lg bg-white/5">
                    <p className="text-lg font-bold">{member.publications}</p>
                    <p className="text-xs text-slate-500">Papers</p>
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  <button className="flex-1 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm flex items-center justify-center gap-1">
                    <Mail size={14} />
                    Email
                  </button>
                  <button className="flex-1 px-3 py-2 rounded-lg bg-cell-500/20 text-cell-400 hover:bg-cell-500/30 text-sm flex items-center justify-center gap-1">
                    <MessageSquare size={14} />
                    Message
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Institution Summary */}
          <div className="chart-container">
            <h3 className="font-semibold mb-4">Collaborating Institutions</h3>
            <div className="flex flex-wrap gap-3">
              {['SingHealth', 'NUS', 'Duke-NUS', 'A*STAR', 'NCCS'].map((inst) => (
                <div
                  key={inst}
                  className="px-4 py-2 rounded-xl bg-white/5 flex items-center gap-2"
                >
                  <Building2 size={16} className="text-bio-400" />
                  <span>{inst}</span>
                  <span className="text-xs text-slate-500">
                    ({teamMembers.filter(m => m.institution === inst).length})
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Meetings Tab */}
      {activeTab === 'meetings' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Upcoming Meetings</h3>
              <button className="btn-secondary text-sm flex items-center gap-2">
                <Plus size={16} />
                Schedule Meeting
              </button>
            </div>

            {meetings.map((meeting, index) => (
              <motion.div
                key={meeting.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p-4 rounded-xl bg-white/5 hover:bg-white/8 transition-colors cursor-pointer border border-white/5"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-semibold">{meeting.title}</h4>
                    <p className="text-sm text-slate-400 mt-1">{meeting.date}</p>
                  </div>
                  <span className={`badge ${
                    meeting.type === 'recurring' ? 'badge-info' :
                    meeting.type === 'project' ? 'badge-success' :
                    meeting.type === 'education' ? 'bg-dna-500/20 text-dna-400' :
                    'bg-amber-500/20 text-amber-400'
                  }`}>
                    {meeting.type}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex -space-x-2">
                    {Array.from({ length: Math.min(4, meeting.attendees) }).map((_, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full bg-gradient-to-br from-cell-500 to-bio-500 border-2 border-dark-800 flex items-center justify-center text-xs font-bold"
                      />
                    ))}
                    {meeting.attendees > 4 && (
                      <div className="w-8 h-8 rounded-full bg-white/10 border-2 border-dark-800 flex items-center justify-center text-xs">
                        +{meeting.attendees - 4}
                      </div>
                    )}
                  </div>
                  <button className="px-3 py-1.5 rounded-lg bg-cell-500/20 text-cell-400 text-sm hover:bg-cell-500/30 flex items-center gap-1">
                    <Video size={14} />
                    Join
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="chart-container">
            <h3 className="font-semibold mb-4">This Week</h3>
            <div className="space-y-2">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) => (
                <div key={day} className="flex items-center gap-3">
                  <span className="text-sm text-slate-500 w-10">{day}</span>
                  <div className="flex-1 h-8 bg-white/5 rounded-lg overflow-hidden flex">
                    {i === 0 && (
                      <div className="h-full bg-cell-500/30 w-1/3" title="Lab Meeting" />
                    )}
                    {i === 1 && (
                      <div className="h-full bg-bio-500/30 w-1/4 ml-1/4" title="Project Review" />
                    )}
                    {i === 2 && (
                      <div className="h-full bg-dna-500/30 w-1/4 ml-1/2" title="Journal Club" />
                    )}
                    {i === 3 && (
                      <div className="h-full bg-amber-500/30 w-1/4 ml-1/3" title="NCCS Meeting" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Publications Tab */}
      {activeTab === 'publications' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="stat-card">
              <div className="flex items-center gap-3">
                <Award className="text-cell-400" size={24} />
                <div>
                  <p className="text-2xl font-bold">18</p>
                  <p className="text-sm text-slate-400">Total Publications</p>
                </div>
              </div>
            </div>
            <div className="stat-card">
              <div className="flex items-center gap-3">
                <FileText className="text-bio-400" size={24} />
                <div>
                  <p className="text-2xl font-bold">3</p>
                  <p className="text-sm text-slate-400">In Progress</p>
                </div>
              </div>
            </div>
            <div className="stat-card">
              <div className="flex items-center gap-3">
                <TrendingUp className="text-dna-400" size={24} />
                <div>
                  <p className="text-2xl font-bold">847</p>
                  <p className="text-sm text-slate-400">Total Citations</p>
                </div>
              </div>
            </div>
          </div>

          <div className="chart-container">
            <h3 className="font-semibold mb-4">Recent Publications</h3>
            <div className="space-y-4">
              {publications.map((pub, index) => (
                <motion.div
                  key={pub.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 rounded-xl bg-white/5 hover:bg-white/8 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-medium leading-tight">{pub.title}</h4>
                      <p className="text-sm text-slate-400 mt-1">{pub.journal} • {pub.year}</p>
                    </div>
                    <span className={`badge ${
                      pub.status === 'Published' ? 'badge-success' :
                      pub.status === 'Under Review' ? 'badge-warning' : 'badge-info'
                    }`}>
                      {pub.status}
                    </span>
                  </div>
                  {pub.citations > 0 && (
                    <p className="text-sm text-slate-500 mt-2">
                      {pub.citations} citations
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Resources Tab */}
      {activeTab === 'resources' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="chart-container">
            <h3 className="font-semibold mb-4">Training Materials</h3>
            <div className="space-y-3">
              {resources.map((resource) => (
                <div
                  key={resource.id}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/8 transition-colors cursor-pointer group"
                >
                  <div className="w-10 h-10 rounded-xl bg-cell-500/20 flex items-center justify-center">
                    <resource.icon className="text-cell-400" size={20} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium group-hover:text-cell-400 transition-colors">{resource.title}</h4>
                    <p className="text-sm text-slate-400">{resource.type}</p>
                  </div>
                  <ExternalLink size={16} className="text-slate-500" />
                </div>
              ))}
            </div>
          </div>

          <div className="chart-container">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <GraduationCap size={18} className="text-dna-400" />
              Mentorship Program
            </h3>
            <p className="text-sm text-slate-400 mb-4">
              Supporting junior members through guided learning and collaboration
            </p>
            <div className="space-y-3">
              {[
                { mentor: 'Dr. Wei Chen', mentee: 'Lisa Kumar', topic: 'scRNA-seq Analysis' },
                { mentor: 'Dr. Sarah Tan', mentee: 'Rachel Ng', topic: 'Spatial Methods' },
                { mentor: 'Michael Wong', mentee: 'New Student', topic: 'Pipeline Development' }
              ].map((pair, i) => (
                <div key={i} className="p-3 rounded-lg bg-white/5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-medium">{pair.mentor}</span>
                    <span className="text-slate-500">→</span>
                    <span className="text-sm text-cell-400">{pair.mentee}</span>
                  </div>
                  <p className="text-xs text-slate-500">{pair.topic}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </motion.div>
  )
}

