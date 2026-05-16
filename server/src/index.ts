import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import { createServer } from 'http';
import { Server } from 'socket.io';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: '*' } });
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'restoflow_demo_secret';
app.use(cors()); app.use(express.json());

const users = [
  { id:'1', name:'Ariyan Rahman', email:'admin@restoflow.ai', password:'password123', role:'Admin' },
  { id:'2', name:'Maya Chowdhury', email:'manager@restoflow.ai', password:'password123', role:'Manager' },
  { id:'3', name:'Chef Karim', email:'chef@restoflow.ai', password:'password123', role:'Chef' },
  { id:'4', name:'Nadia Islam', email:'cashier@restoflow.ai', password:'password123', role:'Cashier' },
];
const dashboard = {
  kpis:{ sales:'৳82.4K', orders:186, tables:24, rating:'4.8/5' },
  revenue:[{day:'Mon',sales:42000},{day:'Tue',sales:51000},{day:'Wed',sales:47000},{day:'Thu',sales:62000},{day:'Fri',sales:76000},{day:'Sat',sales:92400},{day:'Sun',sales:82400}],
  orderTypes:[{name:'Dine-in',value:48},{name:'Takeaway',value:22},{name:'Delivery',value:24},{name:'Reservation',value:6}],
  bestSellers:[{name:'Burger',qty:86},{name:'Biryani',qty:74},{name:'Pizza',qty:68},{name:'Pasta',qty:52},{name:'Coffee',qty:91}],
  orders:[{id:'#ORD-1041',table:'Table 08',items:'Chicken Biryani, Mango Lassi',status:'Preparing'},{id:'#ORD-1042',table:'Delivery',items:'Beef Burger Combo',status:'Out for delivery'},{id:'#ORD-1043',table:'Table 12',items:'Pasta Alfredo, Coffee',status:'Served'},{id:'#ORD-1044',table:'Takeaway',items:'Margherita Pizza',status:'Ready'}],
  menu:[{name:'Chicken Biryani',category:'Main Course',desc:'Popular rice item with spice blend and chicken'},{name:'Beef Burger Combo',category:'Fast Food',desc:'Burger, fries, and soft drink combo'},{name:'Pasta Alfredo',category:'Italian',desc:'Creamy pasta with parmesan and herbs'},{name:'Mango Lassi',category:'Beverage',desc:'Fresh yogurt-based mango drink'}],
  tables:[{table:'Table 01',status:'Available',note:'4 seats near window'},{table:'Table 08',status:'Occupied',note:'Current order #ORD-1041'},{table:'Table 12',status:'Billing',note:'Waiting for payment'},{table:'VIP Room',status:'Reserved',note:'Booking at 8:30 PM'}],
  kitchen:[{id:'KDS-11',status:'Preparing',items:'Chicken Biryani x2'},{id:'KDS-12',status:'Plating',items:'Pasta Alfredo x1'},{id:'KDS-13',status:'Ready',items:'Pizza x1'}],
  bills:[{id:'BILL-501',amount:'৳2,450',status:'Paid'},{id:'BILL-502',amount:'৳1,280',status:'Pending'},{id:'BILL-503',amount:'৳3,120',status:'Paid'}],
  inventory:[{name:'Chicken',stock:'32 kg',status:'Healthy'},{name:'Rice',stock:'85 kg',status:'Healthy'},{name:'Mozzarella Cheese',stock:'8 kg',status:'Low Stock'},{name:'Coffee Beans',stock:'14 kg',status:'Healthy'}],
  staff:[{name:'Chef Karim',role:'Head Chef',email:'chef@restoflow.ai'},{name:'Maya Chowdhury',role:'Manager',email:'manager@restoflow.ai'},{name:'Nadia Islam',role:'Cashier',email:'cashier@restoflow.ai'}],
  customers:[{name:'Rafi Ahmed',status:'Gold Member',note:'42 visits • 1,280 points'},{name:'Sadia Khan',status:'Regular',note:'12 visits • 240 points'},{name:'Tanvir Hossain',status:'VIP',note:'88 visits • 3,900 points'}],
  delivery:[{id:'DEL-901',status:'Assigned',note:'Rider: Imran • 3.2 km'},{id:'DEL-902',status:'Delivered',note:'Rider: Shuvo • 18 min'},{id:'DEL-903',status:'Preparing',note:'Waiting for kitchen'}]
};
function auth(req:any,res:any,next:any){ const header=req.headers.authorization; if(!header) return res.status(401).json({message:'Missing token'}); try{ req.user=jwt.verify(header.replace('Bearer ',''),JWT_SECRET); next(); }catch{return res.status(401).json({message:'Invalid token'});} }
app.post('/api/auth/login',(req,res)=>{ const {email,password}=req.body; const user=users.find(u=>u.email===email && u.password===password); if(!user) return res.status(401).json({message:'Invalid email or password'}); const safe={id:user.id,name:user.name,email:user.email,role:user.role}; const token=jwt.sign(safe,JWT_SECRET,{expiresIn:'7d'}); res.json({token,user:safe}); });
app.get('/api/dashboard', auth, (_req,res)=>res.json(dashboard));
app.get('/api/health', (_req,res)=>res.json({status:'ok', name:'RestoFlow API'}));
io.on('connection',(socket)=>{ console.log('Client connected',socket.id); });
setInterval(()=>{ io.emit('order:update',{message:`New kitchen update received at ${new Date().toLocaleTimeString()}`}); },15000);
httpServer.listen(PORT,()=>console.log(`RestoFlow server running at http://localhost:${PORT}`));
