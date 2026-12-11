import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Link, NavLink, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { Activity, CalendarDays, CheckCircle2, ChevronRight, Clock3, HeartPulse, LogOut, Search, ShieldCheck, Stethoscope, UserRound, X } from "lucide-react";

const AuthContext = createContext(null);
const useAuth = () => useContext(AuthContext);

const doctors = [
  { id: 1, name: "Dr. Ananya Rao", specialty: "Cardiologist", experience: "8 years", fee: 600, rating: "4.9", color: "lavender", initials: "AR", about: "Heart health, preventive cardiology and hypertension care." },
  { id: 2, name: "Dr. Rahul Sharma", specialty: "Dermatologist", experience: "6 years", fee: 500, rating: "4.8", color: "mint", initials: "RS", about: "Skin, hair and nail care with evidence-based treatment." },
  { id: 3, name: "Dr. Priya Nair", specialty: "Pediatrician", experience: "10 years", fee: 550, rating: "4.9", color: "peach", initials: "PN", about: "Child wellness, vaccinations and pediatric care." },
  { id: 4, name: "Dr. Kiran Reddy", specialty: "General Physician", experience: "7 years", fee: 400, rating: "4.7", color: "blue", initials: "KR", about: "General health checkups, fever and common illnesses." },
  { id: 5, name: "Dr. Meera Iyer", specialty: "Neurologist", experience: "12 years", fee: 700, rating: "4.9", color: "pink", initials: "MI", about: "Neurological consultation, migraine and headache care." },
  { id: 6, name: "Dr. Arjun Das", specialty: "Orthopedic", experience: "9 years", fee: 650, rating: "4.8", color: "sand", initials: "AD", about: "Bone, joint, muscle and sports injury care." }
];
const slots = ["09:00 AM", "10:00 AM", "11:30 AM", "02:00 PM", "03:30 PM", "05:00 PM"];
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};

function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read("medibookUser", null));
  useEffect(() => { user ? localStorage.setItem("medibookUser", JSON.stringify(user)) : localStorage.removeItem("medibookUser"); }, [user]);
  const value = {
    user,
    register(name, email, password) {
      const users = read("medibookUsers", []);
      if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) return "An account with this email already exists.";
      const newUser = { name, email, password };
      localStorage.setItem("medibookUsers", JSON.stringify([...users, newUser]));
      setUser({ name, email });
      return null;
    },
    login(email, password) {
      const found = read("medibookUsers", []).find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
      if (!found) return "Invalid email or password. Please register first.";
      setUser({ name: found.name, email: found.email });
      return null;
    },
    logout() { setUser(null); }
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

function Protected({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}
function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return <header className="header"><Link to="/" className="brand"><span className="brand-icon"><HeartPulse size={22}/></span><span>Medi<span>Book</span></span></Link>
    <nav><NavLink to="/" end>Home</NavLink><NavLink to="/doctors">Find Doctors</NavLink>{user && <NavLink to="/appointments">My Appointments</NavLink>}</nav>
    <div className="header-actions">{user ? <><span className="welcome">Hi, {user.name.split(" ")[0]}</span><button className="btn btn-light btn-small" onClick={() => { logout(); navigate("/"); }}><LogOut size={15}/> Logout</button></> : <><Link className="login-link" to="/login">Log in</Link><Link className="btn btn-primary btn-small" to="/register">Sign up</Link></>}</div>
  </header>;
}
function Footer() { return <footer><div className="brand"><span className="brand-icon"><HeartPulse size={19}/></span>Medi<span>Book</span></div><p>Making healthcare appointments simpler.</p><small>© 2026 MediBook. Demo frontend project.</small></footer>; }

function Home() {
  return <><section className="hero"><div className="hero-copy"><div className="eyebrow"><span className="pulse-dot"/> YOUR HEALTH, OUR PRIORITY</div><h1>Healthcare that fits <em>your life.</em></h1><p>Find trusted doctors, book appointments in minutes, and keep your healthcare journey organized in one place.</p><div className="hero-buttons"><Link className="btn btn-primary" to="/doctors">Find a doctor <ChevronRight size={17}/></Link><Link className="btn btn-outline" to="/register">Create free account</Link></div><div className="trust-row"><span><ShieldCheck size={17}/> Simple booking</span><span><Clock3 size={17}/> Flexible slots</span></div></div><div className="hero-art"><div className="hero-circle"><div className="doctor-illustration"><div className="doctor-head">☺</div><div className="doctor-body"><HeartPulse size={48}/></div></div></div><div className="floating-card float-top"><span className="float-icon"><CheckCircle2 size={18}/></span><div><b>Appointment booked</b><small>Your health comes first</small></div></div><div className="floating-card float-bottom"><span className="rating-star">★</span><div><b>Trusted care</b><small>Doctors across specialties</small></div></div></div></section>
  <section className="section"><div className="section-heading"><div><div className="eyebrow">HOW IT WORKS</div><h2>Care in three simple steps</h2></div><p>Less time searching, more time focusing on your health.</p></div><div className="steps-grid"><Step n="01" icon={<Search/>} title="Find your doctor" desc="Browse doctors by name or medical specialty."/><Step n="02" icon={<CalendarDays/>} title="Choose a time" desc="Select a convenient date and available time slot."/><Step n="03" icon={<CheckCircle2/>} title="You're all set" desc="View and manage your appointment from your account."/></div></section>
  <section className="specialty-band"><div><div className="eyebrow">CARE FOR EVERY NEED</div><h2>Explore our specialties</h2></div><div className="specialty-pills">{["Cardiologist","Dermatologist","Pediatrician","General Physician","Neurologist","Orthopedic"].map(s=><Link to="/doctors" key={s}>{s}<ChevronRight size={14}/></Link>)}</div></section>
  <section className="cta"><div><h2>Your health deserves attention.</h2><p>Take the first step. Find the right doctor today.</p></div><Link to="/doctors" className="btn btn-white">Book an appointment <ChevronRight size={17}/></Link></section></>;
}
function Step({ n, icon, title, desc }) { return <article className="step-card"><div className="step-top"><span>{n}</span><div className="step-icon">{icon}</div></div><h3>{title}</h3><p>{desc}</p></article>; }

function Doctors() {
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const list = useMemo(() => doctors.filter(d => (specialty === "All" || d.specialty === specialty) && `${d.name} ${d.specialty}`.toLowerCase().includes(search.toLowerCase())), [search, specialty]);
  return <main className="page"><div className="page-heading"><div className="eyebrow">OUR MEDICAL TEAM</div><h1>Find your doctor</h1><p>Choose from experienced specialists and book a convenient appointment.</p></div><div className="search-row"><label className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search doctor or specialty..."/></label><select value={specialty} onChange={e=>setSpecialty(e.target.value)}><option>All</option>{doctors.map(d=><option key={d.id}>{d.specialty}</option>)}</select></div><div className="results-line">{list.length} doctor{list.length!==1?"s":""} found</div><div className="doctor-grid">{list.map(d=><DoctorCard doctor={d} key={d.id}/>)}{list.length===0&&<div className="empty-state">No doctors match your search. Try another name or specialty.</div>}</div></main>;
}
function DoctorCard({ doctor:d }) { const { user } = useAuth(); return <article className="doctor-card"><div className={`avatar ${d.color}`}>{d.initials}</div><div className="doctor-info"><div className="rating">★ {d.rating} <span>· {d.experience} experience</span></div><h3>{d.name}</h3><div className="specialty">{d.specialty}</div><p>{d.about}</p><div className="doctor-card-bottom"><div><small>Consultation fee</small><b>₹{d.fee}</b></div><Link className="btn btn-primary btn-small" to={user?`/book/${d.id}`:"/login"}>Book now <ChevronRight size={15}/></Link></div></div></article>; }

function Register() {
  const { register } = useAuth(); const navigate = useNavigate();
  const [form,setForm]=useState({name:"",email:"",password:"",confirm:""}); const [error,setError]=useState("");
  function submit(e){e.preventDefault();setError("");if(form.password.length<6)return setError("Password must contain at least 6 characters.");if(form.password!==form.confirm)return setError("Passwords do not match.");const err=register(form.name.trim(),form.email.trim(),form.password);if(err)setError(err);else navigate("/doctors");}
  return <AuthLayout title="Create your account" subtitle="Join MediBook and make managing appointments easier."><form onSubmit={submit} className="form"><Field label="Full name"><input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Enter your full name"/></Field><Field label="Email address"><input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></Field><Field label="Password"><input type="password" minLength="6" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="At least 6 characters"/></Field><Field label="Confirm password"><input type="password" required value={form.confirm} onChange={e=>setForm({...form,confirm:e.target.value})} placeholder="Re-enter password"/></Field>{error&&<div className="error">{error}</div>}<button className="btn btn-primary btn-full">Create account</button><p className="form-foot">Already registered? <Link to="/login">Log in</Link></p></form></AuthLayout>;
}
function Login() {
  const { login }=useAuth();const navigate=useNavigate();const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [error,setError]=useState("");
  function submit(e){e.preventDefault();const err=login(email.trim(),password);if(err)setError(err);else navigate("/doctors");}
  return <AuthLayout title="Welcome back" subtitle="Log in to view and manage your appointments."><form onSubmit={submit} className="form"><Field label="Email address"><input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></Field><Field label="Password"><input type="password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Your password"/></Field>{error&&<div className="error">{error}</div>}<button className="btn btn-primary btn-full">Log in</button><p className="form-foot">New to MediBook? <Link to="/register">Create an account</Link></p></form></AuthLayout>;
}
function Field({label,children}){return <label className="field"><span>{label}</span>{children}</label>;}
function AuthLayout({title,subtitle,children}){return <main className="auth-page"><div className="auth-aside"><div className="auth-symbol"><HeartPulse size={46}/></div><h2>Better care starts with a simple step.</h2><p>Find the right specialist and keep your appointments organized with MediBook.</p><div className="auth-aside-note"><ShieldCheck/> Your health information stays in this demo browser.</div></div><div className="auth-panel"><div className="auth-card"><div className="eyebrow">MEDIBOOK ACCOUNT</div><h1>{title}</h1><p>{subtitle}</p>{children}</div></div></main>;}

function BookAppointment() {
  const {user}=useAuth();const navigate=useNavigate();const id=Number(window.location.pathname.split("/").pop());const doctor=doctors.find(d=>d.id===id);
  const [date,setDate]=useState("");const [slot,setSlot]=useState("");const [reason,setReason]=useState("");const [error,setError]=useState("");
  if(!doctor)return <Navigate to="/doctors"/>;
  const today=new Date().toISOString().split("T")[0];
  function book(e){e.preventDefault();setError("");if(!date||!slot)return setError("Please select a date and time slot.");const appointments=read("medibookAppointments",[]);const duplicate=appointments.some(a=>a.doctorId===doctor.id&&a.date===date&&a.slot===slot&&a.status!=="Cancelled");if(duplicate)return setError("This slot is already booked in the demo. Please choose another.");const appointment={id:Date.now(),doctorId:doctor.id,doctorName:doctor.name,specialty:doctor.specialty,fee:doctor.fee,date,slot,reason,status:"Confirmed",email:user.email};localStorage.setItem("medibookAppointments",JSON.stringify([appointment,...appointments]));navigate("/appointments");}
  return <main className="page narrow"><Link to="/doctors" className="back-link">← Back to doctors</Link><div className="page-heading left"><div className="eyebrow">BOOK A VISIT</div><h1>Schedule appointment</h1><p>Choose a date and time that works for you.</p></div><div className="booking-layout"><div className="booking-doctor"><div className={`avatar large ${doctor.color}`}>{doctor.initials}</div><div><h3>{doctor.name}</h3><span className="specialty">{doctor.specialty}</span><p>{doctor.experience} experience</p></div><div className="fee"><small>Consultation fee</small><b>₹{doctor.fee}</b></div></div><form className="booking-form" onSubmit={book}><Field label="Appointment date"><input type="date" min={today} required value={date} onChange={e=>setDate(e.target.value)}/></Field><div className="field"><span>Available time slots</span><div className="slot-grid">{slots.map(s=><button type="button" key={s} className={`slot ${slot===s?"selected":""}`} onClick={()=>setSlot(s)}>{s}</button>)}</div></div><Field label="Reason for visit (optional)"><textarea rows="3" maxLength="180" value={reason} onChange={e=>setReason(e.target.value)} placeholder="Briefly describe your concern..."/></Field>{error&&<div className="error">{error}</div>}<button className="btn btn-primary btn-full">Confirm appointment <ChevronRight size={17}/></button><small className="demo-note">Demo only: this does not contact a real clinic or doctor.</small></form></div></main>;
}
function Appointments() {
  const {user}=useAuth();const [items,setItems]=useState(()=>read("medibookAppointments",[]).filter(a=>a.email===user.email));
  function cancel(id){const all=read("medibookAppointments",[]).map(a=>a.id===id?{...a,status:"Cancelled"}:a);localStorage.setItem("medibookAppointments",JSON.stringify(all));setItems(all.filter(a=>a.email===user.email));}
  const active=items.filter(a=>a.status!=="Cancelled").length;
  return <main className="page"><div className="page-heading"><div className="eyebrow">YOUR HEALTH AT A GLANCE</div><h1>My appointments</h1><p>Review your upcoming visits and appointment history.</p></div><div className="stats-row"><div className="stat-card"><CalendarDays/><div><b>{items.length}</b><span>Total appointments</span></div></div><div className="stat-card"><CheckCircle2/><div><b>{active}</b><span>Active bookings</span></div></div><div className="stat-card"><UserRound/><div><b>{user.name}</b><span>Patient account</span></div></div></div><div className="list-heading"><h2>Appointment history</h2><Link className="btn btn-primary btn-small" to="/doctors">+ Book new</Link></div>{items.length===0?<div className="empty-panel"><div className="empty-icon"><CalendarDays/></div><h3>No appointments yet</h3><p>Once you book a doctor, your appointments will appear here.</p><Link className="btn btn-primary" to="/doctors">Find a doctor</Link></div>:<div className="appointment-list">{items.sort((a,b)=>b.id-a.id).map(a=><article className="appointment-card" key={a.id}><div className="appointment-date"><b>{new Date(a.date+"T00:00:00").toLocaleDateString("en-IN",{day:"2-digit"})}</b><span>{new Date(a.date+"T00:00:00").toLocaleDateString("en-IN",{month:"short",year:"numeric"})}</span></div><div className="appointment-details"><h3>{a.doctorName}</h3><span className="specialty">{a.specialty}</span><p><Clock3 size={15}/> {a.slot} <span>·</span> ₹{a.fee}</p>{a.reason&&<small>Reason: {a.reason}</small>}</div><div className="appointment-actions"><span className={`status ${a.status.toLowerCase()}`}>{a.status}</span>{a.status!=="Cancelled"&&<button className="cancel-btn" onClick={()=>cancel(a.id)}>Cancel</button>}</div></article>)}</div>}</main>;
}
function NotFound(){return <main className="page empty-panel"><h1>Page not found</h1><Link to="/" className="btn btn-primary">Go home</Link></main>;}

export default function App(){
  return <AuthProvider><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/doctors" element={<Doctors/>}/><Route path="/register" element={<Register/>}/><Route path="/login" element={<Login/>}/><Route path="/book/:id" element={<Protected><BookAppointment/></Protected>}/><Route path="/appointments" element={<Protected><Appointments/></Protected>}/><Route path="*" element={<NotFound/>}/></Routes><Footer/></AuthProvider>;
}
