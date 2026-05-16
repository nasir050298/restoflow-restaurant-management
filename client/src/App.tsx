import { useEffect, useMemo, useState } from 'react';
import { io } from 'socket.io-client';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { ChefHat, LayoutDashboard, Utensils, CalendarCheck, ShoppingCart, Receipt, Users, Boxes, LogOut, Mail, Lock, Bell, Table2, ClipboardList, CreditCard, Star, Truck, Search, Menu as MenuIcon } from 'lucide-react';
import { api } from './lib/api';

type User = { id: string; name: string; email: string; role: string };
type DashboardData = any;

const nav = [
  ['Dashboard', LayoutDashboard], ['Menu', Utensils], ['Tables', Table2], ['Orders', ShoppingCart], ['Kitchen', ChefHat],
  ['Billing', Receipt], ['Inventory', Boxes], ['Staff', Users], ['Customers', Star], ['Delivery', Truck], ['Analytics', ClipboardList]
] as const;

function Login({ onLogin }: { onLogin: (u: User) => void }) {
  const [email, setEmail] = useState('admin@restoflow.ai');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const data = await api<{ token: string; user: User }>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
      localStorage.setItem('restoflow_token', data.token);
      localStorage.setItem('restoflow_user', JSON.stringify(data.user));
      onLogin(data.user);
    } catch (err: any) { setError(err.message || 'Login failed'); } finally { setLoading(false); }
  }
  return <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#fed7aa,transparent_35%),linear-gradient(135deg,#fff7ed,#ffffff,#fef3c7)] flex items-center justify-center p-6">
    <div className="grid max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="hidden lg:flex flex-col justify-between rounded-[2rem] bg-gradient-to-br from-orange-600 via-amber-500 to-yellow-400 p-10 text-white shadow-2xl">
        <div><div className="mb-8 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/20 backdrop-blur"><ChefHat size={34}/></div>
          <h1 className="text-5xl font-black leading-tight">RestoFlow Command Center</h1>
          <p className="mt-5 max-w-xl text-lg text-orange-50">Manage live orders, reservations, kitchen operations, billing, inventory, staff, delivery, and restaurant analytics from one professional platform.</p></div>
        <div className="grid grid-cols-3 gap-4 text-sm"><div className="rounded-2xl bg-white/15 p-4"><b>186</b><br/>Today Orders</div><div className="rounded-2xl bg-white/15 p-4"><b>24</b><br/>Active Tables</div><div className="rounded-2xl bg-white/15 p-4"><b>৳82K</b><br/>Daily Sales</div></div>
      </div>
      <form onSubmit={submit} className="card w-full max-w-md justify-self-center p-8">
        <div className="mb-8 text-center"><div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-orange-100 text-orange-600"><ChefHat size={32}/></div><h2 className="text-3xl font-black text-slate-900">Welcome back</h2><p className="mt-2 text-sm text-slate-500">Login to RestoFlow dashboard</p></div>
        <label className="mb-2 block text-sm font-semibold text-slate-700">Email</label><div className="input-group mb-4"><Mail className="h-5 w-5 shrink-0 text-orange-500"/><input className="field-input" value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <label className="mb-2 block text-sm font-semibold text-slate-700">Password</label><div className="input-group mb-4"><Lock className="h-5 w-5 shrink-0 text-orange-500"/><input className="field-input" type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
        {error && <p className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-600">{error}</p>}
        <button disabled={loading} className="btn-primary w-full">{loading ? 'Signing in...' : 'Sign in'}</button>
        <div className="mt-6 rounded-2xl bg-orange-50 p-4 text-xs text-slate-600"><b>Demo:</b> admin@restoflow.ai / password123<br/>manager@restoflow.ai / password123<br/>chef@restoflow.ai / password123<br/>cashier@restoflow.ai / password123</div>
      </form>
    </div>
  </div>
}

function Stat({ title, value, icon: Icon, tone }: any) { return <div className="card"><div className="flex items-center justify-between"><div><p className="text-sm font-medium text-slate-500">{title}</p><h3 className="mt-2 text-3xl font-black text-slate-900">{value}</h3></div><div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${tone}`}><Icon size={26}/></div></div></div> }

function App() {
  const [user, setUser] = useState<User | null>(() => { const u = localStorage.getItem('restoflow_user'); return u ? JSON.parse(u) : null; });
  const [active, setActive] = useState('Dashboard');
  const [data, setData] = useState<DashboardData | null>(null);
  const [notice, setNotice] = useState('');
  useEffect(() => { if (user) api<DashboardData>('/dashboard').then(setData).catch(console.error); }, [user]);
  useEffect(() => { if (!user) return; const s = io('http://localhost:5000'); s.on('order:update', (msg) => setNotice(msg.message)); return () => { s.disconnect(); }; }, [user]);
  if (!user) return <Login onLogin={setUser}/>;
  const logout = () => { localStorage.removeItem('restoflow_token'); localStorage.removeItem('restoflow_user'); setUser(null); };
  return <div className="min-h-screen bg-orange-50/60">
    <aside className="fixed inset-y-0 left-0 hidden w-72 flex-col bg-slate-950 p-5 text-white lg:flex"><div className="mb-8 flex items-center gap-3"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500"><ChefHat/></div><div><h1 className="text-xl font-black">RestoFlow</h1><p className="text-xs text-slate-400">Restaurant Command Center</p></div></div>
      <nav className="space-y-2">{nav.map(([n, Icon])=><button key={n} onClick={()=>setActive(n)} className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${active===n?'bg-orange-500 text-white shadow-lg shadow-orange-900/30':'text-slate-300 hover:bg-white/10'}`}><Icon size={19}/>{n}</button>)}</nav>
      <button onClick={logout} className="mt-auto flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-300 hover:bg-white/10"><LogOut size={18}/>Logout</button></aside>
    <main className="lg:ml-72"><header className="sticky top-0 z-20 border-b border-orange-100 bg-white/85 px-6 py-4 backdrop-blur"><div className="flex items-center justify-between"><div><h2 className="text-2xl font-black text-slate-900">{active}</h2><p className="text-sm text-slate-500">Hello {user.name}, manage your restaurant operations.</p></div><div className="flex items-center gap-3"><div className="hidden items-center gap-2 rounded-2xl border border-orange-100 bg-white px-4 py-2 md:flex"><Search size={17} className="text-slate-400"/><span className="text-sm text-slate-400">Search orders, tables...</span></div><div className="relative rounded-2xl bg-orange-100 p-3 text-orange-600"><Bell size={20}/>{notice && <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-red-500"/>}</div><div className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-bold text-white">{user.role}</div></div></div>{notice && <div className="mt-3 rounded-2xl bg-amber-50 px-4 py-2 text-sm text-amber-700">Realtime: {notice}</div>}</header>
      <section className="p-6">{active==='Dashboard' && data && <Dashboard data={data}/>} {active!=='Dashboard' && data && <Module name={active} data={data}/>}</section></main>
  </div>
}

function Dashboard({data}: any){return <div className="space-y-6"><div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4"><Stat title="Today Sales" value={data.kpis.sales} icon={CreditCard} tone="bg-orange-100 text-orange-600"/><Stat title="Live Orders" value={data.kpis.orders} icon={ShoppingCart} tone="bg-amber-100 text-amber-600"/><Stat title="Reserved Tables" value={data.kpis.tables} icon={Table2} tone="bg-rose-100 text-rose-600"/><Stat title="Customer Rating" value={data.kpis.rating} icon={Star} tone="bg-yellow-100 text-yellow-600"/></div>
<div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]"><div className="card"><h3 className="mb-4 text-lg font-black">Weekly Revenue</h3><div className="h-80"><ResponsiveContainer width="100%" height="100%"><AreaChart data={data.revenue}><XAxis dataKey="day"/><YAxis/><Tooltip/><Area type="monotone" dataKey="sales" stroke="#f97316" fill="#fed7aa"/></AreaChart></ResponsiveContainer></div></div><div className="card"><h3 className="mb-4 text-lg font-black">Order Types</h3><div className="h-80"><ResponsiveContainer><PieChart><Pie data={data.orderTypes} dataKey="value" outerRadius={105} label>{data.orderTypes.map((_: any,i:number)=><Cell key={i} fill={['#f97316','#f59e0b','#ef4444','#14b8a6'][i%4]}/>)}</Pie></PieChart></ResponsiveContainer></div></div></div>
<div className="grid gap-6 xl:grid-cols-2"><div className="card"><h3 className="mb-4 text-lg font-black">Live Orders</h3><div className="space-y-3">{data.orders.map((o:any)=><div key={o.id} className="flex items-center justify-between rounded-2xl border border-orange-100 p-4"><div><b>{o.id}</b><p className="text-sm text-slate-500">{o.table} • {o.items}</p></div><span className="badge bg-orange-100 text-orange-700">{o.status}</span></div>)}</div></div><div className="card"><h3 className="mb-4 text-lg font-black">Best Selling Items</h3><div className="h-72"><ResponsiveContainer><BarChart data={data.bestSellers}><XAxis dataKey="name"/><YAxis/><Tooltip/><Bar dataKey="qty" fill="#f97316" radius={[10,10,0,0]}/></BarChart></ResponsiveContainer></div></div></div></div>}
function Module({name,data}: any){ const lists:any={Menu:data.menu,Tables:data.tables,Orders:data.orders,Kitchen:data.kitchen,Billing:data.bills,Inventory:data.inventory,Staff:data.staff,Customers:data.customers,Delivery:data.delivery,Analytics:data.bestSellers}; const items=lists[name]||data.orders; return <div className="card"><div className="mb-5 flex items-center justify-between"><div><h3 className="text-xl font-black">{name} Management</h3><p className="text-sm text-slate-500">Demo records for {name.toLowerCase()} module.</p></div><button className="btn-primary">Add New</button></div><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{items.map((it:any,i:number)=><div key={i} className="rounded-3xl border border-orange-100 bg-orange-50/40 p-5"><div className="mb-3 flex items-center justify-between"><b className="text-slate-900">{it.name||it.id||it.table}</b><span className="badge bg-white text-orange-700">{it.status||it.role||it.category||'Active'}</span></div><p className="text-sm text-slate-600">{it.desc||it.items||it.note||it.email||it.stock||it.amount||'Operational record with demo data for this restaurant module.'}</p></div>)}</div></div> }
export default App;
