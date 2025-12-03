
import React, { useState, useRef, useEffect } from 'react';
import { 
  Shield, Users, Building, FileCheck, Search, X, ChevronRight, 
  Award, Briefcase, UserCheck, Globe, LogOut, Bell, 
  TrendingUp, AlertTriangle, MapPin, 
  BarChart3, CheckCircle2, 
  BookOpen, MessageSquare, Upload, 
  Zap, Chrome, Briefcase as JobIcon,
  Flame, Target, Star, Filter, Plus, Eye, Download, Github, Mail,
  Brain
} from 'lucide-react';

/* Toast Component 
  Handles temporary alerts at the top right
*/
const Toaster = ({ items, remove }) => (
  <div className="fixed top-20 right-4 z-[100] space-y-2">
    {items.map(t => (
      <div key={t.id} className={`flex items-center gap-3 p-4 rounded-lg shadow-xl text-white transform transition-all duration-300 animate-slide-in ${
        t.type === 'success' ? 'bg-green-600' : 
        t.type === 'error' ? 'bg-red-600' : 'bg-blue-600'
      }`}>
        {t.type === 'success' ? <CheckCircle2 size={18} /> : t.type === 'error' ? <AlertTriangle size={18} /> : <Zap size={18} />}
        <p className="text-sm font-medium">{t.message}</p>
        <button onClick={() => remove(t.id)} className="ml-2 hover:bg-white/20 rounded-full p-1"><X size={14} /></button>
      </div>
    ))}
  </div>
);

// Main Navigation
const TopNav = ({ showLogin, navigate, user, logout, role }) => (
  <header className="w-full bg-white shadow-sm sticky top-0 z-50 font-sans">
    <div className="bg-white border-b border-gray-100 py-3 px-4 md:px-8 flex justify-between items-center">
        {/* Logo area */}
        <div onClick={() => navigate('landing')} className="flex items-center gap-3 cursor-pointer">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">S</div>
            <div>
                <h1 className="text-xl font-bold text-gray-900 leading-none">Skill Sphere</h1>
                {user && role && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase font-bold ml-2 ${
                        role === 'Government' ? 'bg-purple-100 text-purple-700' :
                        role === 'Employer' ? 'bg-green-100 text-green-700' :
                        role === 'Provider' ? 'bg-pink-100 text-pink-700' : 'bg-blue-100 text-blue-700'
                    }`}>{role}</span>
                )}
            </div>
        </div>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            {!user ? (
                <>
                    <button onClick={() => navigate('landing')} className="hover:text-blue-600">Home</button>
                    <button className="hover:text-blue-600">About</button>
                    <button className="hover:text-blue-600">Contact</button>
                    <button 
                        onClick={showLogin}
                        className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition shadow-sm"
                    >
                        Login
                    </button>
                </>
            ) : (
                <div className="flex items-center gap-4">
                    <button className="p-2 text-gray-400 hover:text-gray-600"><MessageSquare size={20}/></button>
                    <button className="p-2 text-gray-400 hover:text-gray-600 relative">
                        <Bell size={20}/>
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>
                    <div className="flex items-center gap-2 pl-4 border-l">
                         <div className="w-8 h-8 bg-gray-200 rounded-full overflow-hidden">
                             <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="User" />
                         </div>
                         <button onClick={logout} className="text-gray-500 hover:text-red-600"><LogOut size={16}/></button>
                    </div>
                </div>
            )}
        </div>
    </div>
  </header>
);

// Layout wrapper for standard pages
const PageLayout = ({ title, icon: Icon, children }) => (
  <div className="max-w-7xl mx-auto animate-fade-in">
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6 flex justify-between items-center">
      <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center text-gray-600">
             {Icon && <Icon size={20} />}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
            <p className="text-sm text-gray-500">Manage your {title.toLowerCase()} and preferences</p>
          </div>
      </div>
      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-blue-700">Actions</button>
    </div>
    {children}
  </div>
);

/* Role Components */

const LearnerView = ({ tab, toast }) => {
    const uploadRef = useRef(null);

    const onFileSelect = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            toast(`Selected ${file.name}. Uploading...`, 'info');
            // mock api call
            setTimeout(() => {
                toast('Certificate uploaded successfully!', 'success');
            }, 2000);
        }
    };

    if (tab === 'Gov Exams') {
        return (
            <PageLayout title="Government Exams" icon={FileCheck}>
                <div className="grid gap-4">
                      {[1,2,3].map(i => (
                          <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col md:flex-row justify-between items-center">
                              <div className="mb-4 md:mb-0">
                                  <div className="flex gap-2 mb-2">
                                      <span className="bg-red-100 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded">Expiring Soon</span>
                                      <span className="bg-blue-50 text-blue-600 text-[10px] font-bold px-2 py-0.5 rounded">Group A</span>
                                  </div>
                                  <h3 className="font-bold text-lg text-gray-900">Combined Graduate Level Examination {2024+i}</h3>
                                  <p className="text-gray-500 text-sm">Staff Selection Commission • Central Govt</p>
                              </div>
                              <div className="flex items-center gap-4">
                                  <div className="text-right hidden md:block">
                                      <p className="font-bold text-gray-900">7,500+</p>
                                      <p className="text-xs text-gray-500">Vacancies</p>
                                  </div>
                                  <button onClick={() => toast('Application Started', 'success')} className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700">Apply Now</button>
                              </div>
                          </div>
                      ))}
                </div>
            </PageLayout>
        )
    }
    
    if (tab === 'Certificates') {
        return (
            <PageLayout title="My Certificates" icon={Award}>
                <input 
                    type="file" 
                    ref={uploadRef} 
                    className="hidden" 
                    accept=".pdf,.jpg,.jpeg,.png" 
                    onChange={onFileSelect}
                />

                <div 
                    onClick={() => uploadRef.current?.click()}
                    className="mb-8 border-2 border-dashed border-blue-300 bg-blue-50/50 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-blue-50 transition group"
                >
                    <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
                        <Upload size={32} />
                    </div>
                    <h3 className="text-lg font-bold text-blue-900 mb-1">Upload New Certificate</h3>
                    <p className="text-sm text-blue-600/80 mb-2">Drag and drop your PDF/JPG here or click to browse local files</p>
                    <p className="text-xs text-gray-400">Max file size: 5MB • Supported: PDF, JPG, PNG</p>
                </div>

                <h3 className="font-bold text-gray-800 mb-4 text-lg">Verified Certificates</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {['Python Mastery', 'Digital Marketing', 'Data Science Basics'].map((cert, i) => (
                        <div key={i} className="bg-white border border-gray-200 rounded-xl p-2 shadow-sm hover:shadow-md transition">
                             <div className="bg-gray-100 h-40 rounded-lg flex items-center justify-center mb-4 relative overflow-hidden group">
                                 <Award size={48} className="text-gray-300"/>
                                 <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                                     <button className="bg-white text-gray-900 px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2"><Download size={14}/> Download</button>
                                 </div>
                             </div>
                             <div className="px-2 pb-2">
                                 <h4 className="font-bold text-gray-900">{cert}</h4>
                                 <p className="text-xs text-gray-500">Issued by Skill India • {2023+i}</p>
                                 <div className="flex gap-2 mt-3">
                                     <span className="text-[10px] bg-green-50 text-green-700 px-2 py-0.5 rounded border border-green-100 flex items-center gap-1"><CheckCircle2 size={10}/> Verified</span>
                                     <span className="text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded border border-blue-100">NSQF L{4+i}</span>
                                 </div>
                             </div>
                        </div>
                    ))}
                </div>
            </PageLayout>
        )
    }

    if (tab === 'Jobs') {
        return (
            <PageLayout title="Recommended Jobs" icon={Briefcase}>
                <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                    {[1,2,3,4].map(i => (
                        <div key={i} className="p-6 border-b border-gray-100 hover:bg-gray-50 flex flex-col md:flex-row justify-between items-center transition">
                            <div className="flex items-center gap-4 mb-4 md:mb-0 w-full md:w-auto">
                                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 font-bold text-xl">
                                    {i % 2 === 0 ? 'G' : 'T'}
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">{i % 2 === 0 ? 'Frontend Developer' : 'Data Analyst'}</h4>
                                    <p className="text-sm text-gray-500">{i % 2 === 0 ? 'Google India' : 'Tata Consultancy Services'} • Bangalore</p>
                                    <div className="flex gap-2 mt-1">
                                        <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded text-gray-600">Full-time</span>
                                        <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded text-gray-600">Remote</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                                <div className="text-right">
                                    <p className="font-bold text-gray-900">₹{12 + i}L - ₹{18+i}L</p>
                                    <p className="text-xs text-green-600">9{i}% Skill Match</p>
                                </div>
                                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700">Apply</button>
                            </div>
                        </div>
                    ))}
                </div>
            </PageLayout>
        )
    }

    if (tab === 'Career Path') {
        return (
             <PageLayout title="Career Roadmap" icon={TrendingUp}>
                 <div className="bg-white p-8 rounded-xl border border-gray-100 relative">
                     <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-gray-200"></div>
                     <div className="space-y-12 relative">
                         <div className="flex gap-6 relative">
                             <div className="w-4 h-4 rounded-full bg-green-500 border-4 border-white shadow absolute left-[-9px] top-1"></div>
                             <div className="pl-8">
                                 <h4 className="font-bold text-gray-900">Junior Developer</h4>
                                 <p className="text-sm text-gray-500">Current Level • Achieved 2023</p>
                                 <div className="mt-3 p-4 bg-green-50 rounded-lg border border-green-100 text-sm text-green-800">
                                     You have mastered the basics! 8/8 Skills verified.
                                 </div>
                             </div>
                         </div>
                         <div className="flex gap-6 relative">
                             <div className="w-4 h-4 rounded-full bg-blue-500 border-4 border-white shadow absolute left-[-9px] top-1"></div>
                             <div className="pl-8">
                                 <h4 className="font-bold text-gray-900">Senior Developer</h4>
                                 <p className="text-sm text-blue-600 font-bold">In Progress • Target 2025</p>
                                 <div className="mt-3 grid grid-cols-2 gap-3">
                                     <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                         <div className="flex justify-between text-xs font-bold mb-1"><span>System Design</span><span>40%</span></div>
                                         <div className="w-full bg-gray-200 h-1.5 rounded-full"><div className="bg-blue-500 w-[40%] h-full rounded-full"></div></div>
                                     </div>
                                     <div className="bg-gray-50 p-3 rounded border border-gray-200">
                                         <div className="flex justify-between text-xs font-bold mb-1"><span>Cloud Arch</span><span>10%</span></div>
                                         <div className="w-full bg-gray-200 h-1.5 rounded-full"><div className="bg-blue-500 w-[10%] h-full rounded-full"></div></div>
                                     </div>
                                 </div>
                             </div>
                         </div>
                         <div className="flex gap-6 relative">
                             <div className="w-4 h-4 rounded-full bg-gray-300 border-4 border-white shadow absolute left-[-9px] top-1"></div>
                             <div className="pl-8 opacity-60">
                                 <h4 className="font-bold text-gray-900">Tech Lead</h4>
                                 <p className="text-sm text-gray-500">Future Goal • 2027</p>
                             </div>
                         </div>
                     </div>
                 </div>
             </PageLayout>
        )
    }

    return (
    <div className="space-y-8 animate-fade-in max-w-7xl mx-auto">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-orange-500 text-white p-6 rounded-xl shadow-lg relative overflow-hidden group hover:scale-[1.02] transition">
                <div className="relative z-10 text-center">
                    <div className="flex justify-center mb-2"><Flame size={32} className="text-orange-200" /></div>
                    <h3 className="text-4xl font-bold">7</h3>
                    <p className="text-sm font-medium opacity-90">Day Streak</p>
                    <p className="text-[10px] opacity-75 mt-1">Click for details</p>
                </div>
            </div>
            <div className="bg-blue-600 text-white p-6 rounded-xl shadow-lg relative overflow-hidden group hover:scale-[1.02] transition">
                <div className="relative z-10 text-center">
                    <div className="flex justify-center mb-2"><Target size={32} className="text-blue-300" /></div>
                    <h3 className="text-4xl font-bold">75%</h3>
                    <p className="text-sm font-medium opacity-90">Level 6 Progress</p>
                    <div className="w-full bg-blue-900/30 h-1.5 rounded-full mt-2"><div className="bg-white h-full w-3/4 rounded-full"></div></div>
                </div>
            </div>
            <div className="bg-green-500 text-white p-6 rounded-xl shadow-lg relative overflow-hidden group hover:scale-[1.02] transition">
                <div className="relative z-10 text-center">
                    <div className="flex justify-center mb-2"><BookOpen size={32} className="text-green-200" /></div>
                    <h3 className="text-4xl font-bold">8</h3>
                    <p className="text-sm font-medium opacity-90">Completed Courses</p>
                </div>
            </div>
            <div className="bg-purple-600 text-white p-6 rounded-xl shadow-lg relative overflow-hidden group hover:scale-[1.02] transition">
                <div className="relative z-10 text-center">
                    <div className="flex justify-center mb-2"><Star size={32} className="text-purple-300" /></div>
                    <h3 className="text-4xl font-bold">1500</h3>
                    <p className="text-sm font-medium opacity-90">Points Earned</p>
                </div>
            </div>
        </div>

        {/* Profile Card */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
            <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-blue-100">
                    <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80" alt="Profile" />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-gray-900">Welcome back, Shekhar!</h2>
                    <p className="text-sm text-gray-500">Skill Learner • shekhar@example.com</p>
                    <div className="flex gap-2 mt-2">
                        <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded font-bold">NSQF Level 5</span>
                        <span className="text-[10px] bg-green-50 text-green-600 px-2 py-0.5 rounded font-bold">8 Skills Verified</span>
                        <span className="text-[10px] bg-purple-50 text-purple-600 px-2 py-0.5 rounded font-bold">12 Badges</span>
                    </div>
                </div>
            </div>
            <div className="text-right">
                <p className="text-3xl font-bold text-gray-900">20</p>
                <p className="text-xs text-gray-500">Hours This Week</p>
            </div>
        </div>

        {/* Exams Alert */}
        <div className="bg-orange-50 border border-orange-100 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
                 <h3 className="font-bold text-orange-800">Government Exams - Action Required</h3>
                 <span className="text-[10px] bg-red-600 text-white px-2 py-0.5 rounded font-bold">Closing Soon</span>
            </div>
            <div className="space-y-3">
                <div className="bg-white p-4 rounded-lg border border-orange-100 flex justify-between items-center shadow-sm">
                    <div>
                        <h4 className="font-bold text-gray-800">UPSC Civil Services Examination 2024</h4>
                        <p className="text-xs text-gray-500">Union Public Service Commission</p>
                        <p className="text-[10px] text-red-500 mt-1 font-bold">Last Date: 2024-11-25 • 712 positions • Level 7+</p>
                    </div>
                    <button className="bg-red-600 text-white px-6 py-2 rounded-lg text-sm font-bold hover:bg-red-700">Apply Now →</button>
                </div>
            </div>
        </div>

        {/* Learning */}
        <div>
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2"><BookOpen size={20} className="text-blue-600"/> Continue Learning</h3>
                <span className="text-sm text-gray-500">Recent Progress ▼</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden group cursor-pointer hover:shadow-md transition">
                     <div className="h-32 bg-gray-200 relative">
                         <img src="https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover" alt="Course" />
                         <div className="absolute top-2 right-2 bg-white/90 text-[10px] font-bold px-2 py-1 rounded">70% Complete</div>
                     </div>
                     <div className="p-4">
                         <div className="flex gap-2 mb-2"><span className="text-[10px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded">Level 6</span><span className="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">Technical</span></div>
                         <h4 className="font-bold text-sm mb-1">Advanced Python Programming</h4>
                         <p className="text-xs text-gray-500 mb-3">IIT Delhi</p>
                         <div className="w-full bg-gray-100 h-1.5 rounded-full mb-3"><div className="bg-blue-600 h-full w-[70%] rounded-full"></div></div>
                         <button className="w-full bg-blue-600 text-white py-2 rounded-lg text-xs font-bold hover:bg-blue-700">Continue Learning →</button>
                     </div>
                 </div>
            </div>
        </div>
    </div>
)};

const EmployerView = ({ tab, toast }) => {
    if (tab === 'Jobs') {
        return (
            <PageLayout title="Job Postings" icon={Briefcase}>
                <div className="space-y-4">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex justify-between items-center">
                             <div>
                                 <div className="flex gap-2 items-center mb-1">
                                    <h3 className="font-bold text-gray-900 text-lg">Senior React Developer</h3>
                                    <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded font-bold">Active</span>
                                 </div>
                                 <p className="text-sm text-gray-500">Posted 2 days ago • Bangalore • Full-time</p>
                                 <div className="flex gap-4 mt-3 text-sm">
                                     <span className="flex items-center gap-1 text-gray-600"><Users size={14}/> 45 Applicants</span>
                                     <span className="flex items-center gap-1 text-gray-600"><Eye size={14}/> 128 Views</span>
                                 </div>
                             </div>
                             <div className="flex gap-3">
                                 <button className="border border-gray-300 px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-50">Edit</button>
                                 <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700">View Applicants</button>
                             </div>
                        </div>
                    ))}
                </div>
            </PageLayout>
        )
    }
    if (tab === 'Candidates') {
        return (
            <PageLayout title="Candidate Search" icon={Users}>
                <div className="bg-white p-4 rounded-xl border border-gray-100 mb-6 flex gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-2.5 text-gray-400" size={18}/>
                        <input className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Search by skill, name, or role..." />
                    </div>
                    <button className="bg-gray-100 px-4 py-2 rounded-lg font-bold text-gray-700 flex items-center gap-2"><Filter size={18}/> Filters</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[1,2,3,4].map(i => (
                        <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition">
                             <div className="flex items-center gap-4 mb-4">
                                 <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                                     <img src={`https://randomuser.me/api/portraits/men/${20+i}.jpg`} alt="Candidate" />
                                 </div>
                                 <div>
                                     <h4 className="font-bold text-gray-900">Rahul Sharma</h4>
                                     <p className="text-sm text-gray-500">Full Stack Developer</p>
                                 </div>
                                 <div className="ml-auto">
                                     <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded font-bold">95% Match</span>
                                 </div>
                             </div>
                             <div className="flex flex-wrap gap-2 mb-4">
                                 <span className="bg-gray-100 text-xs px-2 py-1 rounded">React</span>
                                 <span className="bg-gray-100 text-xs px-2 py-1 rounded">Node.js</span>
                                 <span className="bg-gray-100 text-xs px-2 py-1 rounded">Python</span>
                             </div>
                             <button className="w-full border border-blue-600 text-blue-600 py-2 rounded-lg font-bold hover:bg-blue-50">View Profile</button>
                        </div>
                    ))}
                </div>
            </PageLayout>
        )
    }

    return (
    <div className="space-y-8 animate-fade-in max-w-7xl mx-auto">
        {/* Profile */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-green-100">
                    <img src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80" alt="Company" />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">TechCorp India</h2>
                    <p className="text-sm text-gray-500">Technology • Bangalore, India</p>
                    <div className="flex gap-2 mt-2">
                        <span className="text-[10px] bg-green-50 text-green-700 px-2 py-0.5 rounded font-bold">Verified Employer</span>
                        <span className="text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-bold">Premium Account</span>
                    </div>
                </div>
            </div>
            <div className="flex gap-3">
                 <button className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold shadow-sm hover:bg-green-700 flex items-center gap-2"><Plus size={16}/> Post New Job</button>
                 <div className="relative">
                     <Search className="absolute left-3 top-2.5 text-gray-400" size={16}/>
                     <input className="pl-9 pr-4 py-2 border rounded-lg text-sm w-64 focus:outline-none focus:ring-2 focus:ring-green-500" placeholder="Search Candidates" />
                 </div>
            </div>
        </div>

        {/* Dash Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
                <div className="bg-blue-100 w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-3 text-blue-600"><Briefcase size={20}/></div>
                <h3 className="text-2xl font-bold text-gray-900">8</h3>
                <p className="text-xs text-gray-500 font-bold uppercase mt-1">Active Jobs</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
                <div className="bg-green-100 w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-3 text-green-600"><Users size={20}/></div>
                <h3 className="text-2xl font-bold text-gray-900">247</h3>
                <p className="text-xs text-gray-500 font-bold uppercase mt-1">Applications</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
                <div className="bg-purple-100 w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-3 text-purple-600"><UserCheck size={20}/></div>
                <h3 className="text-2xl font-bold text-gray-900">32</h3>
                <p className="text-xs text-gray-500 font-bold uppercase mt-1">Shortlisted</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
                <div className="bg-red-100 w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-3 text-red-600"><Shield size={20}/></div>
                <h3 className="text-2xl font-bold text-gray-900">2</h3>
                <p className="text-xs text-gray-500 font-bold uppercase mt-1">Fraud Alerts</p>
            </div>
        </div>

        {/* Alert Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
             <div className="p-4 border-b border-gray-100 flex items-center gap-2">
                 <AlertTriangle size={18} className="text-red-500"/>
                 <h3 className="font-bold text-red-600">Fraud Detection Alerts</h3>
             </div>
             <div className="p-4 space-y-3 bg-red-50/30">
                 <div className="bg-red-50 p-4 rounded-lg flex justify-between items-center border border-red-100">
                     <div className="flex items-center gap-3">
                         <div className="w-2 h-2 rounded-full bg-red-500"></div>
                         <div>
                             <h4 className="font-bold text-gray-800 text-sm">Duplicate Profile</h4>
                             <p className="text-xs text-gray-500">Candidate: John Doe</p>
                         </div>
                     </div>
                     <button className="bg-white text-gray-700 px-4 py-1.5 rounded border text-xs font-bold hover:bg-gray-50">Review</button>
                 </div>
                 <div className="bg-red-50 p-4 rounded-lg flex justify-between items-center border border-red-100">
                     <div className="flex items-center gap-3">
                         <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                         <div>
                             <h4 className="font-bold text-gray-800 text-sm">Fake Certificate</h4>
                             <p className="text-xs text-gray-500">Candidate: Jane Smith</p>
                         </div>
                     </div>
                     <button className="bg-white text-gray-700 px-4 py-1.5 rounded border text-xs font-bold hover:bg-gray-50">Review</button>
                 </div>
             </div>
        </div>
    </div>
)};

const ProviderView = ({ tab, toast }) => {
    if (tab === 'Certificates') {
        return (
            <PageLayout title="Issued Certificates" icon={Award}>
                 <div className="bg-white rounded-xl border border-gray-100">
                     <div className="p-4 border-b bg-gray-50 flex justify-between font-bold text-xs text-gray-500 uppercase">
                         <span className="w-1/3">Student Name</span>
                         <span className="w-1/3">Course</span>
                         <span className="w-1/3 text-right">Date Issued</span>
                     </div>
                     {[1,2,3,4,5].map(i => (
                         <div key={i} className="p-4 border-b flex justify-between items-center hover:bg-gray-50">
                             <span className="w-1/3 font-bold text-gray-800">Student {i}</span>
                             <span className="w-1/3 text-sm text-gray-600">Advanced Java Programming</span>
                             <span className="w-1/3 text-right text-sm text-gray-500">Nov {i}, 2024</span>
                         </div>
                     ))}
                 </div>
            </PageLayout>
        )
    }
    if (tab === 'Courses') {
        return (
            <PageLayout title="Manage Courses" icon={BookOpen}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[1,2,3,4].map(i => (
                        <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                             <div className="flex justify-between items-start mb-4">
                                 <h3 className="font-bold text-lg text-gray-900">Full Stack Web Development</h3>
                                 <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded font-bold">Active</span>
                             </div>
                             <p className="text-sm text-gray-500 mb-4">Duration: 6 Months • NSQF Level 5</p>
                             <div className="w-full bg-gray-100 h-2 rounded-full mb-2 overflow-hidden">
                                 <div className="bg-blue-600 h-full" style={{width: `${60+i*5}%`}}></div>
                             </div>
                             <p className="text-xs text-gray-500 mb-4">{120+i} Students Enrolled</p>
                             <div className="flex gap-2">
                                 <button className="flex-1 border border-gray-300 py-2 rounded-lg font-bold text-sm hover:bg-gray-50">Edit</button>
                                 <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-bold text-sm hover:bg-blue-700">View Batch</button>
                             </div>
                        </div>
                    ))}
                </div>
            </PageLayout>
        )
    }

    return (
    <div className="space-y-8 animate-fade-in max-w-7xl mx-auto">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-purple-100">
                    <img src="https://images.unsplash.com/photo-1544717305-2782549b5136?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80" alt="Provider" />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Skill Academy India</h2>
                    <p className="text-sm text-gray-500">Accredited Training Provider • Est. 2018</p>
                    <div className="flex gap-2 mt-2">
                        <span className="text-[10px] bg-green-50 text-green-700 px-2 py-0.5 rounded font-bold">NSQF Approved</span>
                        <span className="text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-bold">ISO 9001:2015</span>
                        <span className="text-[10px] flex items-center gap-1 font-bold text-yellow-600"><Star size={10} fill="currentColor"/> 4.6 (1,247 reviews)</span>
                    </div>
                </div>
            </div>
            <div className="flex gap-3">
                 <div className="text-right mr-4">
                     <p className="text-xs text-gray-400 font-bold uppercase">Credibility Score</p>
                     <div className="flex items-center gap-2 justify-end">
                         <div className="w-24 bg-gray-100 h-2 rounded-full overflow-hidden"><div className="bg-blue-600 w-[92%] h-full"></div></div>
                         <span className="text-lg font-bold text-blue-600">92%</span>
                     </div>
                 </div>
                 <button className="bg-purple-600 text-white px-6 py-2 rounded-lg font-bold shadow-sm hover:bg-purple-700 flex items-center gap-2"><Plus size={16}/> Issue Certificate</button>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
                <div className="bg-blue-100 w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-3 text-blue-600"><Award size={20}/></div>
                <h3 className="text-2xl font-bold text-gray-900">1250</h3>
                <p className="text-xs text-gray-500 font-bold uppercase mt-1">Certificates Issued</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
                <div className="bg-green-100 w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-3 text-green-600"><Users size={20}/></div>
                <h3 className="text-2xl font-bold text-gray-900">3400</h3>
                <p className="text-xs text-gray-500 font-bold uppercase mt-1">Active Learners</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
                <div className="bg-purple-100 w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-3 text-purple-600"><TrendingUp size={20}/></div>
                <h3 className="text-2xl font-bold text-gray-900">8.7</h3>
                <p className="text-xs text-gray-500 font-bold uppercase mt-1">Relevance Score</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
                <div className="bg-yellow-100 w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-3 text-yellow-600"><Star size={20}/></div>
                <h3 className="text-2xl font-bold text-gray-900">4.6</h3>
                <p className="text-xs text-gray-500 font-bold uppercase mt-1">Avg Rating</p>
            </div>
        </div>
    </div>
)};

const GovernmentView = ({ tab, toast }) => {
    if (tab === 'Analytics') {
        return (
            <PageLayout title="National Analytics" icon={BarChart3}>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                         <h3 className="font-bold text-gray-900 mb-4">Skill Demand by Sector</h3>
                         <div className="space-y-4">
                             {[
                                 {l:'IT & Software', v: 85},
                                 {l:'Healthcare', v: 65},
                                 {l:'Automotive', v: 45},
                                 {l:'Construction', v: 30}
                             ].map(item => (
                                 <div key={item.l}>
                                     <div className="flex justify-between text-sm mb-1"><span>{item.l}</span><span>{item.v}%</span></div>
                                     <div className="w-full bg-gray-100 h-2 rounded-full"><div className="bg-blue-600 h-full rounded-full" style={{width: `${item.v}%`}}></div></div>
                                 </div>
                             ))}
                         </div>
                     </div>
                     <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                         <h3 className="font-bold text-gray-900 mb-4">Regional Employment Rates</h3>
                         <div className="h-48 bg-gray-50 rounded flex items-center justify-center text-gray-400">
                             Interactive Map Placeholder
                         </div>
                     </div>
                 </div>
            </PageLayout>
        )
    }

    return (
    <div className="space-y-8 animate-fade-in max-w-7xl mx-auto">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-6 relative overflow-hidden">
             <div className="w-24 h-24 bg-gray-900 rounded-full flex items-center justify-center text-white font-bold text-2xl relative z-10 border-4 border-white shadow-lg">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" className="w-16 h-16 invert opacity-80" alt="Emblem"/>
             </div>
             <div className="relative z-10 flex-1">
                 <h2 className="text-2xl font-bold text-gray-900">National Skill Development Dashboard</h2>
                 <p className="text-sm text-gray-500 mb-3">Ministry of Skill Development & Entrepreneurship</p>
                 <div className="flex gap-2">
                     <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded font-bold">System Operational</span>
                     <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-bold">Real-time Data</span>
                     <span className="text-[10px] bg-gray-100 text-gray-700 px-2 py-0.5 rounded font-bold flex items-center gap-1"><Globe size={10}/> Pan-India Coverage</span>
                 </div>
             </div>
             <div className="text-right relative z-10">
                 <p className="text-xs text-gray-500 mb-1">National Skill Gap Index</p>
                 <div className="w-48 bg-gray-200 h-2 rounded-full mb-1 overflow-hidden"><div className="bg-blue-700 w-[23%] h-full"></div></div>
                 <p className="text-2xl font-bold text-orange-600">23.5%</p>
                 <p className="text-[10px] text-gray-400">Lower is better</p>
             </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
                 <div className="bg-blue-50 w-10 h-10 rounded-lg mx-auto mb-3 flex items-center justify-center text-blue-600"><Users size={20}/></div>
                 <h3 className="text-2xl font-bold text-gray-900">2.4M</h3>
                 <p className="text-xs text-gray-500 font-medium">Total Skill Registrations</p>
                 <p className="text-[10px] text-green-600 mt-1 font-bold">↗️ +12.5%</p>
             </div>
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
                 <div className="bg-purple-50 w-10 h-10 rounded-lg mx-auto mb-3 flex items-center justify-center text-purple-600"><Award size={20}/></div>
                 <h3 className="text-2xl font-bold text-gray-900">1.85M</h3>
                 <p className="text-xs text-gray-500 font-medium">Verified Credentials</p>
                 <p className="text-[10px] text-green-600 mt-1 font-bold">↗️ +18.2%</p>
             </div>
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
                 <div className="bg-indigo-50 w-10 h-10 rounded-lg mx-auto mb-3 flex items-center justify-center text-indigo-600"><Building size={20}/></div>
                 <h3 className="text-2xl font-bold text-gray-900">12.5K</h3>
                 <p className="text-xs text-gray-500 font-medium">Active Training Providers</p>
                 <p className="text-[10px] text-green-600 mt-1 font-bold">↗️ +8.7%</p>
             </div>
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
                 <div className="bg-blue-50 w-10 h-10 rounded-lg mx-auto mb-3 flex items-center justify-center text-blue-600"><TrendingUp size={20}/></div>
                 <h3 className="text-2xl font-bold text-gray-900">23.8%</h3>
                 <p className="text-xs text-gray-500 font-medium">Employment Rate Increase</p>
                 <p className="text-[10px] text-green-600 mt-1 font-bold">↗️ +4.1%</p>
             </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-700 mb-6 flex items-center gap-2"><MapPin size={18}/> National Skill Map - State-wise Gap Analysis</h3>
            <div className="space-y-4">
                {[
                    {s:'Karnataka', g:'18.2%', t:'down', p:'medium', color:'bg-yellow-100 text-yellow-800', dot:'bg-yellow-400'},
                    {s:'Maharashtra', g:'22.1%', t:'up', p:'high', color:'bg-orange-100 text-orange-800', dot:'bg-orange-500'},
                    {s:'Tamil Nadu', g:'15.8%', t:'down', p:'low', color:'bg-green-100 text-green-800', dot:'bg-green-500'},
                    {s:'Gujarat', g:'28.5%', t:'up', p:'high', color:'bg-orange-100 text-orange-800', dot:'bg-orange-500'},
                    {s:'Uttar Pradesh', g:'35.2%', t:'stable', p:'critical', color:'bg-red-100 text-red-800', dot:'bg-red-500'}
                ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:shadow-sm transition bg-white">
                        <div className="flex items-center gap-4">
                            <div className={`w-3 h-3 rounded-full ${item.dot}`}></div>
                            <div>
                                <h4 className="font-bold text-gray-800 text-sm">{item.s}</h4>
                                <p className="text-xs text-gray-500">Skill Gap: {item.g} • {item.t === 'down' ? <span className="text-green-600">Trending down</span> : item.t === 'up' ? <span className="text-red-500">Trending up</span> : 'Stable'}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className={`text-[10px] px-3 py-1 rounded-full uppercase font-bold ${item.color}`}>{item.p} Priority</span>
                            <button className="text-xs border px-3 py-1 rounded hover:bg-gray-50 flex items-center gap-1"><Eye size={12}/> View Details</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
)};

/* Landing Page */

const LandingPage = ({ setRole, navigate }) => (
    <div className="min-h-screen bg-gray-50 font-sans">
        <section className="bg-[#1a237e] text-white relative overflow-hidden">
             {/* BG Elements */}
             <div className="absolute inset-0 bg-gradient-to-br from-[#1a237e] to-[#0d47a1] z-0"></div>
             <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-500/10 skew-x-12 z-0"></div>
             
             <div className="max-w-7xl mx-auto px-4 py-20 relative z-10 text-center">
                 <div className="inline-block px-4 py-1 bg-white/10 rounded-full border border-white/20 text-xs font-bold mb-6 tracking-wide backdrop-blur-sm">India's Official Skill Development Platform</div>
                 <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight">
                     Your Skills, <span className="text-green-400">Verified.</span><br/>
                     Your Future, <span className="text-blue-300">Secured.</span>
                 </h1>
                 <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-10 leading-relaxed">
                     India's premier digital skill ecosystem connecting learners, employers, training providers, and government agencies. Powered by AI, secured by blockchain.
                 </p>

                 <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 max-w-3xl mx-auto mb-12">
                      <p className="text-xs uppercase tracking-widest text-blue-300 mb-4 font-bold">Officially Endorsed By</p>
                      <div className="flex justify-center gap-8 items-center opacity-80">
                           <div className="flex flex-col items-center"><Shield size={24}/><span className="text-[10px] font-bold mt-1">MSDE</span></div>
                           <div className="h-8 w-px bg-white/20"></div>
                           <div className="flex flex-col items-center"><Award size={24}/><span className="text-[10px] font-bold mt-1">NCVET</span></div>
                           <div className="h-8 w-px bg-white/20"></div>
                           <div className="flex flex-col items-center"><CheckCircle2 size={24}/><span className="text-[10px] font-bold mt-1">NSQF</span></div>
                           <div className="h-8 w-px bg-white/20"></div>
                           <div className="flex flex-col items-center"><Globe size={24}/><span className="text-[10px] font-bold mt-1">NSDC</span></div>
                      </div>
                 </div>

                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                      <div className="bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-sm">
                          <h3 className="text-2xl font-bold">2.5M+</h3>
                          <p className="text-[10px] text-blue-200 uppercase tracking-wider">Registered Learners</p>
                      </div>
                      <div className="bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-sm">
                          <h3 className="text-2xl font-bold">10,000+</h3>
                          <p className="text-[10px] text-blue-200 uppercase tracking-wider">Training Partners</p>
                      </div>
                      <div className="bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-sm">
                          <h3 className="text-2xl font-bold">500K+</h3>
                          <p className="text-[10px] text-blue-200 uppercase tracking-wider">Job Placements</p>
                      </div>
                      <div className="bg-white/5 border border-white/10 p-4 rounded-xl backdrop-blur-sm">
                          <h3 className="text-2xl font-bold">1M+</h3>
                          <p className="text-[10px] text-blue-200 uppercase tracking-wider">Skill Certificates</p>
                      </div>
                 </div>
             </div>
        </section>

        <section className="py-20 bg-gray-50">
             <div className="max-w-7xl mx-auto px-4 text-center">
                 <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded text-xs font-bold mb-4">Platform Excellence</div>
                 <h2 className="text-3xl font-bold text-gray-900 mb-12">Transforming India's Skill Landscape</h2>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                     <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:-translate-y-1 transition duration-300">
                         <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white mx-auto mb-6"><Award size={24}/></div>
                         <h3 className="text-lg font-bold mb-2">NSQF Level 1-10 Integration</h3>
                         <p className="text-sm text-gray-500 leading-relaxed">Complete framework alignment with national standards for authentic skill development.</p>
                     </div>
                     <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:-translate-y-1 transition duration-300">
                         <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white mx-auto mb-6"><Brain size={24}/></div>
                         <h3 className="text-lg font-bold mb-2">AI-Powered Skill Matching</h3>
                         <p className="text-sm text-gray-500 leading-relaxed">Advanced algorithms for precise job-skill alignment and personalized career paths.</p>
                     </div>
                     <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:-translate-y-1 transition duration-300">
                         <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white mx-auto mb-6"><BarChart3 size={24}/></div>
                         <h3 className="text-lg font-bold mb-2">Real-time Analytics</h3>
                         <p className="text-sm text-gray-500 leading-relaxed">Live tracking of skill gaps and market demands across all states and sectors.</p>
                     </div>
                 </div>
             </div>
        </section>

        <section className="py-20 bg-white">
             <div className="max-w-7xl mx-auto px-4">
                 <div className="text-center mb-16">
                     <div className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded text-xs font-bold mb-4">Choose Your Portal</div>
                     <h2 className="text-3xl font-bold text-gray-900 mb-4">Access Your Dedicated Dashboard</h2>
                     <p className="text-gray-500">Experience personalized features designed specifically for your role.</p>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                     <div onClick={() => {setRole('Learner'); navigate('dashboard');}} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-xl hover:border-blue-500 transition cursor-pointer group text-center">
                         <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-4 group-hover:bg-blue-600 group-hover:text-white transition"><UserCheck size={28}/></div>
                         <h3 className="font-bold text-lg mb-2">I am a Learner</h3>
                         <p className="text-xs text-gray-500 mb-6">Showcase your skills, get verified, and find your dream job.</p>
                         <button className="text-xs font-bold text-blue-600 flex items-center justify-center gap-1">Access Portal <ChevronRight size={12}/></button>
                     </div>
                     <div onClick={() => {setRole('Employer'); navigate('dashboard');}} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-xl hover:border-green-500 transition cursor-pointer group text-center">
                         <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-green-600 mx-auto mb-4 group-hover:bg-green-600 group-hover:text-white transition"><Briefcase size={28}/></div>
                         <h3 className="font-bold text-lg mb-2">I am an Employer</h3>
                         <p className="text-xs text-gray-500 mb-6">Find verified talent and hire with confidence.</p>
                         <button className="text-xs font-bold text-green-600 flex items-center justify-center gap-1">Access Portal <ChevronRight size={12}/></button>
                     </div>
                     <div onClick={() => {setRole('Provider'); navigate('dashboard');}} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-xl hover:border-purple-500 transition cursor-pointer group text-center">
                         <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center text-purple-600 mx-auto mb-4 group-hover:bg-purple-600 group-hover:text-white transition"><Building size={28}/></div>
                         <h3 className="font-bold text-lg mb-2">I am a Provider</h3>
                         <p className="text-xs text-gray-500 mb-6">Issue verified certificates and track learner outcomes.</p>
                         <button className="text-xs font-bold text-purple-600 flex items-center justify-center gap-1">Access Portal <ChevronRight size={12}/></button>
                     </div>
                     <div onClick={() => {setRole('Government'); navigate('dashboard');}} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-xl hover:border-gray-500 transition cursor-pointer group text-center">
                         <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-600 mx-auto mb-4 group-hover:bg-gray-600 group-hover:text-white transition"><Shield size={28}/></div>
                         <h3 className="font-bold text-lg mb-2">I am Government</h3>
                         <p className="text-xs text-gray-500 mb-6">Monitor skill ecosystem and shape policy decisions.</p>
                         <button className="text-xs font-bold text-gray-600 flex items-center justify-center gap-1">Access Portal <ChevronRight size={12}/></button>
                     </div>
                 </div>
             </div>
        </section>

        <section className="py-24 bg-[#0d1b2a] text-white text-center">
            <div className="max-w-4xl mx-auto px-4">
                 <div className="inline-block px-4 py-1 bg-white/10 rounded border border-white/20 text-[10px] font-bold mb-6">Join the Digital India Revolution</div>
                 <h2 className="text-4xl font-bold mb-6">Transform India's Future<br/>One Skill at a Time</h2>
                 <p className="text-gray-400 mb-10 max-w-2xl mx-auto">Be part of India's largest skill development initiative. Join millions of learners, thousands of employers, and hundreds of training providers in building a skilled India.</p>
                 <div className="flex justify-center gap-4">
                     <button onClick={() => {setRole('Learner'); navigate('dashboard');}} className="bg-orange-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-orange-600 transition shadow-lg shadow-orange-500/30">Start Learning Today</button>
                     <button className="bg-white text-gray-900 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition">Contact Sales</button>
                 </div>
                 <p className="mt-8 text-xs text-gray-500">Trusted by 2.5M+ Indians • Government Certified • Completely Free</p>
            </div>
        </section>
    </div>
);

const AuthModal = ({ show, close, setRole, onLogin }) => {
    const [authMode, setAuthMode] = useState('login');
    const [userRole, setUserRole] = useState('Learner');

    if (!show) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        setRole(userRole);
        onLogin('User Name'); 
        close();
    }

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-[400px] overflow-hidden relative shadow-2xl animate-scale-up p-8">
                 <div className="text-center mb-6">
                     <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                         <div className="w-4 h-4 bg-white rounded-full"></div>
                     </div>
                     <h2 className="text-2xl font-bold text-gray-900">Portal Login</h2>
                     <p className="text-xs text-gray-500 mt-1">Access your secure dashboard</p>
                     <div className="flex justify-center gap-2 mt-3">
                         <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded border border-blue-100">Secure</span>
                         <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded border border-blue-100">Verified</span>
                         <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded border border-blue-100">Trusted</span>
                     </div>
                 </div>

                 <div className="bg-gray-50 p-1 rounded-lg flex mb-6">
                     <button onClick={() => setAuthMode('login')} className={`flex-1 py-1.5 text-xs font-bold rounded-md transition ${authMode === 'login' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}>Login</button>
                     <button onClick={() => setAuthMode('register')} className={`flex-1 py-1.5 text-xs font-bold rounded-md transition ${authMode === 'register' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}>Register</button>
                 </div>

                 <form className="space-y-4" onSubmit={handleSubmit}>
                     <div>
                         <label className="block text-xs font-medium text-gray-700 mb-1">Email Address</label>
                         <div className="relative">
                             <Mail className="absolute left-3 top-2.5 text-gray-400" size={14}/>
                             <input type="email" placeholder="Enter your email" className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                         </div>
                     </div>
                     <div>
                         <label className="block text-xs font-medium text-gray-700 mb-1">Password</label>
                         <input type="password" placeholder="Enter your password" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                     </div>
                     
                     <div>
                        <label className="block text-xs font-medium text-gray-700 mb-1">Select Role</label>
                        <select 
                            className="w-full text-sm p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
                            value={userRole} 
                            onChange={e => setUserRole(e.target.value)}
                        >
                            <option value="Learner">Learner</option>
                            <option value="Employer">Employer</option>
                            <option value="Provider">Provider</option>
                            <option value="Government">Government</option>
                        </select>
                     </div>

                     <button type="submit" className="w-full bg-[#008080] text-white py-2.5 rounded-lg font-bold text-sm hover:bg-[#006666] transition shadow-md shadow-teal-500/20">Sign In</button>
                 </form>

                 <div className="flex items-center gap-2 my-4">
                     <div className="h-px bg-gray-200 flex-1"></div>
                     <span className="text-[10px] text-gray-400 uppercase">Or continue with</span>
                     <div className="h-px bg-gray-200 flex-1"></div>
                 </div>

                 <div className="grid grid-cols-2 gap-3 mb-4">
                     <button className="flex items-center justify-center gap-2 border border-gray-200 py-2 rounded-lg text-xs font-medium hover:bg-gray-50"><Chrome size={14}/> Google</button>
                     <button className="flex items-center justify-center gap-2 border border-gray-200 py-2 rounded-lg text-xs font-medium hover:bg-gray-50"><Github size={14}/> GitHub</button>
                 </div>

                 <div className="text-center">
                     <button type="button" className="text-xs text-blue-600 font-medium hover:underline">Login with OTP instead</button>
                 </div>
                 
                 <button onClick={close} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"><X size={20}/></button>
            </div>
        </div>
    );
}

const DASHBOARD_TABS = {
  Learner: ['Dashboard', 'Gov Exams', 'Certificates', 'Jobs', 'Career Path'],
  Employer: ['Dashboard', 'Jobs', 'Candidates', 'Analytics'],
  Provider: ['Dashboard', 'Certificates', 'Courses', 'Analytics'],
  Government: ['Dashboard', 'Credentials', 'Analytics', 'NSQF', 'Audit']
};

const App = () => {
  const [view, setView] = useState('landing');
  const [role, setRole] = useState(null);
  const [tab, setTab] = useState('Dashboard');
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState(null);
  const [toasts, setToasts] = useState([]);

  const login = (u) => { 
      setUser(u); 
      setShowLogin(false);
      setView('dashboard'); 
      setTab('Dashboard');
  };
  
  const logout = () => { 
      setUser(null); 
      setRole(null);
      setView('landing'); 
      setTab('Dashboard');
  };
  
  const navigate = (v) => { 
      window.scrollTo(0,0); 
      setView(v); 
  };

  const addToast = (msg, type = 'info') => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message: msg, type }]);
        setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  return (
    <div className="font-sans text-gray-800 antialiased bg-gray-50 min-h-screen">
        <Toaster items={toasts} remove={(id) => setToasts(prev => prev.filter(t => t.id !== id))} />
        
        {view === 'landing' && <TopNav showLogin={() => setShowLogin(true)} navigate={navigate} user={user} logout={logout} role={role} />}
        
        {view === 'dashboard' && (
             <div className="min-h-screen bg-gray-50">
                 <header className="bg-white shadow-sm sticky top-0 z-40 px-6 py-3 flex justify-between items-center border-b border-gray-100">
                      <div className="flex items-center gap-4">
                           <div onClick={() => setTab('Dashboard')} className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold cursor-pointer transition-colors ${role === 'Government' ? 'bg-purple-600' : role === 'Employer' ? 'bg-green-600' : role === 'Provider' ? 'bg-pink-600' : 'bg-blue-600'}`}>S</div>
                           <h1 className="text-lg font-bold text-gray-900 hidden md:block">Skill Sphere <span className={`text-xs px-2 py-0.5 rounded-full ml-2 ${role === 'Government' ? 'bg-purple-100 text-purple-700' : role === 'Employer' ? 'bg-green-100 text-green-700' : role === 'Provider' ? 'bg-pink-100 text-pink-700' : 'bg-blue-100 text-blue-700'}`}>{role}</span></h1>
                      </div>
                      <div className="flex items-center gap-2 md:gap-4 text-sm font-medium text-gray-500 overflow-x-auto no-scrollbar">
                           {DASHBOARD_TABS[role]?.map(t => (
                               <button 
                                key={t}
                                onClick={() => setTab(t)}
                                className={`px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap ${tab === t ? 'bg-gray-100 text-gray-900 font-bold' : 'hover:bg-gray-50 hover:text-gray-700'}`}
                               >
                                {t}
                               </button>
                           ))}
                           
                           <div className="h-6 w-px bg-gray-200 mx-2 hidden md:block"></div>
                           <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden cursor-pointer flex-shrink-0">
                               <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" alt="User" />
                           </div>
                           <button onClick={logout} className="p-1 hover:bg-gray-100 rounded text-gray-500 hover:text-red-600 transition"><LogOut size={16}/></button>
                      </div>
                 </header>
                 
                 <div className="p-6 md:p-8">
                      {role === 'Learner' && <LearnerView tab={tab} toast={addToast} />}
                      {role === 'Employer' && <EmployerView tab={tab} toast={addToast} />}
                      {role === 'Provider' && <ProviderView tab={tab} toast={addToast} />}
                      {role === 'Government' && <GovernmentView tab={tab} toast={addToast} />}
                 </div>
             </div>
        )}
        
        {view === 'landing' && <LandingPage setRole={setRole} navigate={navigate} />}
        
        <AuthModal show={showLogin} close={() => setShowLogin(false)} setRole={setRole} onLogin={login} />
    </div>
  );
};

export default App;
