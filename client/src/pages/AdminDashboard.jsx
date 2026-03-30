import React, { useState, useEffect } from 'react';
import { LayoutDashboard, FileText, Send, Settings, LogOut, CheckCircle, ShieldCheck, Trash2, Edit3, Plus, Database } from 'lucide-react';
import { allNews } from '../data/newsData';

// Simple toggle switch component
function Toggle({ isOn, onToggle, color = 'bg-brand-gold' }) {
    return (
        <div
            onClick={onToggle}
            className={`w-12 h-6 rounded-full cursor-pointer relative transition-all duration-300 ${isOn ? color : 'bg-gray-200'}`}
        >
            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${isOn ? 'left-7' : 'left-1'}`} />
        </div>
    );
}

export function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('overview');
    const [isPublishing, setIsPublishing] = useState(false);
    const [publishSuccess, setPublishSuccess] = useState(false);
    const [inquiries, setInquiries] = useState([]);
    const [stats, setStats] = useState({ total: 0, pending: 0, approved: 0 });
    const [siteSettings, setSiteSettings] = useState({
        maintenanceMode: false,
        alertBanner: { active: false, text: '', color: 'bg-red-600' },
        newsletterSyndication: false,
        staffEntryKey: ''
    });
    const [loading, setLoading] = useState(true);
    const [news, setNews] = useState([]);
    const [currentArticle, setCurrentArticle] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [newsLoading, setNewsLoading] = useState(false);
    const [settingsSaving, setSettingsSaving] = useState(false);

    const fetchData = async () => {
        try {
            const [inqRes, statsRes, settingsRes, newsRes] = await Promise.all([
                fetch('http://localhost:5000/api/inquiries'),
                fetch('http://localhost:5000/api/inquiries/stats'),
                fetch('http://localhost:5000/api/inquiries/settings'),
                fetch('http://localhost:5000/api/news')
            ]);

            const inqData = await inqRes.json();
            const statsData = await statsRes.json();
            const settingsData = await settingsRes.json();
            const newsData = await newsRes.json();

            if (inqData.success) setInquiries(inqData.data || []);
            if (statsData.success) setStats(statsData.data || { total: 0, pending: 0, approved: 0 });
            if (settingsData.success && settingsData.data) {
                const s = settingsData.data;
                setSiteSettings({
                    maintenanceMode: s.maintenanceMode || false,
                    newsletterSyndication: s.newsletterSyndication || false,
                    staffEntryKey: s.staffEntryKey || '',
                    alertBanner: {
                        active: s.alertBanner?.active || false,
                        text: s.alertBanner?.text || '',
                        color: s.alertBanner?.color || 'bg-red-600'
                    }
                });
            }
            if (newsData.success) setNews(newsData.data || []);
        } catch (err) {
            console.error('Error fetching admin data:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 30000);
        return () => clearInterval(interval);
    }, []);

    const handleUpdateStatus = async (id, newStatus) => {
        try {
            const res = await fetch(`http://localhost:5000/api/inquiries/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus })
            });
            const data = await res.json();
            if (data.success) fetchData();
        } catch (err) {
            console.error('Error updating status:', err);
        }
    };

    const handleUpdateSettings = async (updates) => {
        setSettingsSaving(true);
        try {
            const res = await fetch('http://localhost:5000/api/inquiries/settings', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updates)
            });
            const data = await res.json();
            if (data.success && data.data) {
                const s = data.data;
                setSiteSettings({
                    maintenanceMode: s.maintenanceMode || false,
                    newsletterSyndication: s.newsletterSyndication || false,
                    staffEntryKey: s.staffEntryKey || '',
                    alertBanner: {
                        active: s.alertBanner?.active || false,
                        text: s.alertBanner?.text || '',
                        color: s.alertBanner?.color || 'bg-red-600'
                    }
                });
            }
        } catch (err) {
            console.error('Error updating settings:', err);
        } finally {
            setSettingsSaving(false);
        }
    };

    const handleManualSocialPost = () => {
        setIsPublishing(true);
        setPublishSuccess(false);
        setTimeout(() => {
            setIsPublishing(false);
            setPublishSuccess(true);
            setTimeout(() => setPublishSuccess(false), 3000);
        }, 1500);
    };

    const handleSeedNews = async () => {
        if (!confirm('This will migrate all existing news data to the database. Proceed?')) return;
        setNewsLoading(true);
        try {
            const res = await fetch('http://localhost:5000/api/news/seed', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(allNews)
            });
            const data = await res.json();
            if (data.success) {
                alert('Database seeded successfully!');
                fetchData();
            }
        } catch (err) {
            console.error('Error seeding news:', err);
        } finally {
            setNewsLoading(false);
        }
    };

    const handleDeleteNews = async (id) => {
        if (!confirm('Are you sure you want to delete this article?')) return;
        try {
            const res = await fetch(`http://localhost:5000/api/news/${id}`, { method: 'DELETE' });
            const data = await res.json();
            if (data.success) fetchData();
        } catch (err) {
            console.error('Error deleting news:', err);
        }
    };

    const handleSaveNews = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const articleData = {
            title: formData.get('title'),
            category: formData.get('category'),
            date: formData.get('date'),
            image: formData.get('image'),
            excerpt: formData.get('excerpt'),
            content: formData.get('content')
        };

        try {
            const url = isEditing && currentArticle?._id
                ? `http://localhost:5000/api/news/${currentArticle._id}`
                : 'http://localhost:5000/api/news';
            const method = isEditing ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(articleData)
            });
            const data = await res.json();
            if (data.success) {
                setCurrentArticle(null);
                setIsEditing(false);
                fetchData();
                alert('Article saved successfully!');
            }
        } catch (err) {
            console.error('Error saving news:', err);
        }
    };

    const navItems = [
        { id: 'overview', icon: <LayoutDashboard size={20} />, label: 'Overview' },
        { id: 'content', icon: <FileText size={20} />, label: 'Content Management' },
        { id: 'news', icon: <Database size={20} />, label: 'News Management' },
        { id: 'socials', icon: <Send size={20} />, label: 'Social Automation' },
        { id: 'settings', icon: <Settings size={20} />, label: 'Settings' }
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex font-inter">
            {/* Sidebar */}
            <aside className="w-64 bg-brand-navy text-white flex flex-col pt-8 shrink-0">
                <div className="px-6 mb-12">
                    <div className="text-2xl font-outfit font-bold flex items-center gap-2">
                        <div className="w-8 h-8 bg-brand-gold rounded-sm flex items-center justify-center text-brand-navy text-xs">GU</div>
                        <span>Admin</span>
                    </div>
                </div>

                <nav className="flex-grow">
                    <ul className="space-y-1">
                        {navItems.map(item => (
                            <li key={item.id}>
                                <button
                                    onClick={() => setActiveTab(item.id)}
                                    className={`w-full flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors border-l-4 ${
                                        activeTab === item.id
                                            ? 'bg-brand-gold text-brand-navy border-white'
                                            : 'text-gray-300 hover:bg-white/5 border-transparent'
                                    }`}
                                >
                                    {item.icon}
                                    {item.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="p-6 border-t border-white/10">
                    <button
                        onClick={() => window.location.href = '/'}
                        className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors w-full text-sm"
                    >
                        <LogOut size={18} /> Back to Site
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow p-10 overflow-y-auto">
                <header className="mb-10 flex justify-between items-center">
                    <h1 className="text-3xl font-outfit font-bold text-brand-navy capitalize">
                        {navItems.find(n => n.id === activeTab)?.label || activeTab}
                    </h1>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={fetchData}
                            className="text-xs font-bold text-brand-gold uppercase tracking-widest hover:text-brand-navy transition-colors bg-white px-3 py-1.5 rounded-md border border-brand-gold/30"
                        >
                            ↻ Refresh
                        </button>
                        <div className="text-sm font-medium text-gray-500">Super Admin</div>
                        <div className="w-10 h-10 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold text-sm">SA</div>
                    </div>
                </header>

                {/* ── OVERVIEW ── */}
                {activeTab === 'overview' && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                            <div className="text-gray-500 text-sm font-medium mb-2">Total Inquiries</div>
                            <div className="text-3xl font-bold text-brand-navy">{stats.total}</div>
                            <div className="text-green-500 text-sm font-medium mt-2">All time</div>
                        </div>
                        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                            <div className="text-gray-500 text-sm font-medium mb-2">News Articles</div>
                            <div className="text-3xl font-bold text-brand-navy">{news.length}</div>
                            <div className="text-gray-400 text-xs mt-2">In database</div>
                        </div>
                        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                            <div className="text-gray-500 text-sm font-medium mb-2">Pending Admissions</div>
                            <div className="text-3xl font-bold text-brand-navy">{stats.pending}</div>
                            <div className="text-brand-gold text-sm font-medium mt-2">Requires review</div>
                        </div>
                    </div>
                )}

                {/* ── SOCIAL AUTOMATION ── */}
                {activeTab === 'socials' && (
                    <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm max-w-3xl">
                        <h2 className="text-xl font-bold text-brand-navy mb-2">Social Media Cross-Posting</h2>
                        <p className="text-gray-500 mb-8">Manage automated syndication of news articles to social platforms.</p>
                        <div className="border border-gray-100 rounded-lg p-6 mb-8 bg-gray-50">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-bold text-brand-navy">Cron Job Status</h3>
                                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase">Active</span>
                            </div>
                            <p className="text-sm text-gray-600">The automation service checks for new articles daily at 09:00 AM.</p>
                        </div>
                        <div className="border border-gray-200 rounded-lg p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                            <div>
                                <h4 className="font-bold text-brand-navy mb-1">Manual Trigger</h4>
                                <p className="text-sm text-gray-500">Force publish the latest article to all connected channels.</p>
                            </div>
                            <button
                                onClick={handleManualSocialPost}
                                disabled={isPublishing}
                                className={`shrink-0 px-6 py-3 rounded-md text-white font-medium transition-colors flex items-center gap-2 ${
                                    publishSuccess ? 'bg-green-600' : 'bg-brand-navy hover:bg-[#152a4f]'
                                } disabled:opacity-70`}
                            >
                                {isPublishing ? (
                                    <><span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" /> Publishing...</>
                                ) : publishSuccess ? (
                                    <><CheckCircle size={18} /> Published!</>
                                ) : (
                                    <><Send size={18} /> Force Publish</>
                                )}
                            </button>
                        </div>
                    </div>
                )}

                {/* ── NEWS MANAGEMENT ── */}
                {activeTab === 'news' && (
                    <div className="space-y-10">
                        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                            <div className="p-8 border-b border-gray-100 flex justify-between items-center">
                                <div>
                                    <h2 className="text-xl font-bold text-brand-navy">Published Articles</h2>
                                    <p className="text-gray-500 text-sm">Manage all news published on the site.</p>
                                </div>
                                <div className="flex gap-3">
                                    <button
                                        onClick={handleSeedNews}
                                        disabled={newsLoading}
                                        className="flex items-center gap-2 bg-gray-100 text-gray-600 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors disabled:opacity-50"
                                    >
                                        <Database size={14} /> {newsLoading ? 'Seeding...' : 'Seed Data'}
                                    </button>
                                    <button
                                        onClick={() => {
                                            setIsEditing(false);
                                            setCurrentArticle({ title: '', category: 'Events', date: '', image: '', excerpt: '', content: '' });
                                        }}
                                        className="flex items-center gap-2 bg-brand-gold text-brand-navy px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-brand-navy hover:text-white transition-colors"
                                    >
                                        <Plus size={14} /> Add Article
                                    </button>
                                </div>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider">
                                        <tr>
                                            <th className="px-8 py-4 w-1/3">Title</th>
                                            <th className="px-8 py-4">Category</th>
                                            <th className="px-8 py-4">Date</th>
                                            <th className="px-8 py-4 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {loading || newsLoading ? (
                                            <tr><td colSpan="4" className="text-center py-10 text-gray-400">Loading...</td></tr>
                                        ) : news.length === 0 ? (
                                            <tr>
                                                <td colSpan="4" className="px-8 py-10 text-center text-gray-400 italic">
                                                    No articles in database. Click "Seed Data" to migrate.
                                                </td>
                                            </tr>
                                        ) : news.map((item) => (
                                            <tr key={item._id} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-8 py-4 font-medium text-brand-navy text-sm">{item.title}</td>
                                                <td className="px-8 py-4">
                                                    <span className="text-[10px] bg-gray-100 px-2 py-1 rounded font-bold uppercase">{item.category}</span>
                                                </td>
                                                <td className="px-8 py-4 text-xs text-gray-500">{item.date}</td>
                                                <td className="px-8 py-4 text-right">
                                                    <div className="flex justify-end gap-3">
                                                        <button
                                                            onClick={() => { setIsEditing(true); setCurrentArticle(item); }}
                                                            className="text-blue-600 hover:text-blue-800 transition-colors"
                                                        >
                                                            <Edit3 size={16} />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDeleteNews(item._id)}
                                                            className="text-red-500 hover:text-red-700 transition-colors"
                                                        >
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {currentArticle && (
                            <form onSubmit={handleSaveNews} className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm max-w-4xl">
                                <h3 className="text-lg font-bold text-brand-navy mb-6">
                                    {isEditing ? 'Update Article' : 'Create New Article'}
                                </h3>
                                <div className="grid grid-cols-2 gap-6 mb-8">
                                    <div className="col-span-2">
                                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-2">Title</label>
                                        <input name="title" type="text" required defaultValue={currentArticle.title || ''} placeholder="Article title..." className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-gold transition-colors" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-2">Category</label>
                                        <select name="category" defaultValue={currentArticle.category || 'Events'} className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-gold transition-colors">
                                            <option>Events</option>
                                            <option>Partnership</option>
                                            <option>Research</option>
                                            <option>Campus Life</option>
                                            <option>Media</option>
                                            <option>Industry</option>
                                            <option>Institutional</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-2">Display Date</label>
                                        <input name="date" type="text" defaultValue={currentArticle.date || ''} placeholder="Jan 1, 2024" className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-gold transition-colors" />
                                    </div>
                                    <div className="col-span-2">
                                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-2">Image URL</label>
                                        <input name="image" type="text" defaultValue={currentArticle.image || ''} placeholder="https://images.unsplash.com/..." className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 text-sm font-mono outline-none focus:border-brand-gold transition-colors" />
                                    </div>
                                    <div className="col-span-2">
                                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-2">Excerpt</label>
                                        <textarea name="excerpt" rows="3" defaultValue={currentArticle.excerpt || ''} className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-gold transition-colors resize-none" />
                                    </div>
                                    <div className="col-span-2">
                                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-2">Content (HTML Supported)</label>
                                        <textarea name="content" rows="10" defaultValue={currentArticle.content || ''} className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 text-sm font-mono outline-none focus:border-brand-gold transition-colors resize-none" />
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <button type="submit" className="px-8 py-3 bg-brand-navy text-white text-xs font-black uppercase tracking-widest rounded-lg hover:bg-[#1a3564] transition-colors">
                                        {isEditing ? 'Update Article' : 'Create Article'}
                                    </button>
                                    <button type="button" onClick={() => setCurrentArticle(null)} className="px-8 py-3 bg-gray-100 text-gray-600 text-xs font-black uppercase tracking-widest rounded-lg hover:bg-gray-200 transition-colors">
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                )}

                {/* ── CONTENT MANAGEMENT (Inquiries) ── */}
                {activeTab === 'content' && (
                    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                        <div className="p-8 border-b border-gray-100">
                            <h2 className="text-xl font-bold text-brand-navy">Admission Inquiries</h2>
                            <p className="text-gray-500 text-sm">Real-time applications from the front-end portal.</p>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider">
                                    <tr>
                                        <th className="px-8 py-4">Student</th>
                                        <th className="px-8 py-4">Program</th>
                                        <th className="px-8 py-4">Date</th>
                                        <th className="px-8 py-4">Status</th>
                                        <th className="px-8 py-4">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {loading ? (
                                        <tr><td colSpan="5" className="text-center py-10 text-gray-400">Loading...</td></tr>
                                    ) : inquiries.length === 0 ? (
                                        <tr><td colSpan="5" className="text-center py-10 text-gray-400">No inquiries yet.</td></tr>
                                    ) : inquiries.map((row) => (
                                        <tr key={row._id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-8 py-4">
                                                <div className="font-medium text-brand-navy text-sm">{row.firstName} {row.lastName}</div>
                                                <div className="text-[10px] text-gray-400">{row.email}</div>
                                            </td>
                                            <td className="px-8 py-4 text-gray-600 text-sm">{row.inquiryType}</td>
                                            <td className="px-8 py-4 text-gray-500 text-xs">{new Date(row.createdAt).toLocaleDateString()}</td>
                                            <td className="px-8 py-4">
                                                <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                                                    row.status === 'Pending' ? 'bg-orange-100 text-orange-600' :
                                                    row.status === 'Reviewed' ? 'bg-blue-100 text-blue-600' :
                                                    'bg-green-100 text-green-600'
                                                }`}>
                                                    {row.status}
                                                </span>
                                            </td>
                                            <td className="px-8 py-4">
                                                <div className="flex gap-3">
                                                    {row.status !== 'Approved' && (
                                                        <button onClick={() => handleUpdateStatus(row._id, 'Approved')} className="text-green-600 hover:text-green-800 font-bold text-[10px] uppercase tracking-wider">
                                                            Approve
                                                        </button>
                                                    )}
                                                    {row.status === 'Pending' && (
                                                        <button onClick={() => handleUpdateStatus(row._id, 'Reviewed')} className="text-blue-600 hover:text-blue-800 font-bold text-[10px] uppercase tracking-wider">
                                                            Review
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* ── SETTINGS ── */}
                {activeTab === 'settings' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl">

                        {/* Profile */}
                        <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
                            <h3 className="text-lg font-bold text-brand-navy mb-6 flex items-center gap-2">
                                <Settings size={18} className="text-brand-gold" /> Profile
                            </h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5">Admin Display Name</label>
                                    <input type="text" defaultValue="Super Admin" className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-brand-gold transition-colors" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5">Contact Email</label>
                                    <input type="email" defaultValue="admin@gutech.edu.pk" className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-brand-gold transition-colors" />
                                </div>
                                <button className="px-4 py-2 bg-brand-navy text-white text-xs font-bold rounded-lg hover:bg-[#1a3564] transition-colors">
                                    Update Profile
                                </button>
                            </div>
                        </div>

                        {/* Security */}
                        <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
                            <h3 className="text-lg font-bold text-brand-navy mb-6 flex items-center gap-2">
                                <ShieldCheck size={18} className="text-brand-gold" /> Security
                            </h3>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1.5">Staff Portal Entry Key</label>
                                <input
                                    type="text"
                                    key={siteSettings.staffEntryKey}
                                    defaultValue={siteSettings.staffEntryKey}
                                    onBlur={(e) => handleUpdateSettings({ staffEntryKey: e.target.value })}
                                    className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-gold transition-colors font-mono"
                                />
                                <p className="text-[10px] text-gray-400 mt-2 italic">Required to login to admin dashboard.</p>
                            </div>
                        </div>

                        {/* System Controls */}
                        <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm col-span-1 lg:col-span-2">
                            <h3 className="text-lg font-bold text-brand-navy mb-6 flex items-center gap-2">
                                <Settings size={18} className="text-brand-gold" /> System Controls
                                {settingsSaving && <span className="text-xs text-gray-400 font-normal ml-2">Saving...</span>}
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    {/* Maintenance Toggle */}
                                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                                        <div>
                                            <h4 className="font-bold text-sm text-brand-navy">Maintenance Mode</h4>
                                            <p className="text-xs text-gray-500 mt-0.5">Put the site in offline mode.</p>
                                        </div>
                                        <Toggle
                                            isOn={siteSettings.maintenanceMode}
                                            onToggle={() => handleUpdateSettings({ maintenanceMode: !siteSettings.maintenanceMode })}
                                            color="bg-brand-gold"
                                        />
                                    </div>

                                    {/* Newsletter Toggle */}
                                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                                        <div>
                                            <h4 className="font-bold text-sm text-brand-navy">Newsletter Auto-Syndication</h4>
                                            <p className="text-xs text-gray-500 mt-0.5">Automatic cross-posting to channels.</p>
                                        </div>
                                        <Toggle
                                            isOn={siteSettings.newsletterSyndication}
                                            onToggle={() => handleUpdateSettings({ newsletterSyndication: !siteSettings.newsletterSyndication })}
                                            color="bg-green-500"
                                        />
                                    </div>
                                </div>

                                {/* Alert Banner */}
                                <div className="p-6 bg-gray-50 rounded-xl border border-gray-200">
                                    <div className="flex items-center justify-between mb-4">
                                        <h4 className="font-bold text-sm text-brand-navy">Campus Alert Banner</h4>
                                        <Toggle
                                            isOn={siteSettings.alertBanner.active}
                                            onToggle={() => handleUpdateSettings({
                                                alertBanner: {
                                                    ...siteSettings.alertBanner,
                                                    active: !siteSettings.alertBanner.active
                                                }
                                            })}
                                            color="bg-red-500"
                                        />
                                    </div>
                                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Banner Text</label>
                                    <textarea
                                        rows="3"
                                        key={siteSettings.alertBanner.text}
                                        defaultValue={siteSettings.alertBanner.text}
                                        onBlur={(e) => handleUpdateSettings({
                                            alertBanner: {
                                                ...siteSettings.alertBanner,
                                                text: e.target.value
                                            }
                                        })}
                                        className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-gold transition-colors resize-none mb-2"
                                    />
                                    <p className="text-[10px] text-gray-400 italic">Scrolls at the top of every page when active.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
