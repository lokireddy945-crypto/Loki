import { useEffect, useState } from 'react';
import { Link, Route, Routes, useNavigate } from 'react-router-dom';
import { Activity, ArrowRight, Brain, Camera, ClipboardList, HeartPulse, LogIn, ShieldCheck, Stethoscope } from 'lucide-react';
import { supabase, supabaseConfigured } from './lib/supabase';

function Header() {
  const [email, setEmail] = useState<string | null>(null);
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setEmail(data.session?.user.email ?? null));
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setEmail(session?.user.email ?? null));
    return () => data.subscription.unsubscribe();
  }, []);
  async function logout() { if (supabase) await supabase.auth.signOut(); }
  return <header className="header"><Link className="brand" to="/"><span className="brand-mark"><Activity /></span>HealthNova <b>AI</b></Link>
    <nav><a href="#services">Services</a><a href="#how">How it works</a><a href="#safety">Safety</a></nav>
    <div className="header-actions">{email ? <><span className="user-email">{email}</span><button className="button secondary small" onClick={logout}>Sign out</button></> : <Link className="button secondary small" to="/login"><LogIn size={16}/> Sign in</Link>}</div>
  </header>;
}
function Home() {
  return <><section className="hero"><div className="hero-copy"><div className="eyebrow"><span/> HEALTHCARE TECHNOLOGY, BUILT RESPONSIBLY</div><h1>Understand your health.<br/><em>Make informed</em> next steps.</h1><p>HealthNova AI brings health education, image-based documentation and doctor-connected workflows together in one secure platform.</p><div className="hero-actions"><Link className="button primary" to="/register">Get started <ArrowRight size={17}/></Link><a className="button secondary" href="#services">Explore services</a></div><div className="trust"><ShieldCheck size={17}/> Privacy-focused architecture · Clear medical limitations</div></div><div className="hero-visual"><div className="orb"><HeartPulse size={88}/></div><div className="floating-card top"><span className="dot green"/> Patient-first design</div><div className="floating-card bottom"><Activity size={18}/> Connected care workflows</div></div></section>
  <section id="services" className="section"><div className="section-heading"><div className="eyebrow">OUR PLATFORM</div><h2>Healthcare tools in one place</h2><p>Modular services designed for patients and healthcare professionals.</p></div><div className="cards">
    <Feature icon={<Camera/>} title="Skin & hair documentation" text="Capture or upload images and keep organized assessment records."/>
    <Feature icon={<HeartPulse/>} title="Body health assessment" text="Select a body region, document visible changes and record symptoms."/>
    <Feature icon={<Brain/>} title="Medical imaging workflows" text="Prepare secure workflows for DICOM and NIfTI files and future validated models."/>
    <Feature icon={<Stethoscope/>} title="Doctor-connected care" text="Support case review, comments and appointment workflows as they are configured."/>
  </div></section>
  <section id="how" className="section tinted"><div className="section-heading"><div className="eyebrow">HOW IT WORKS</div><h2>A transparent workflow</h2></div><div className="steps"><div><b>01</b><h3>Create an account</h3><p>Register through configured authentication.</p></div><div><b>02</b><h3>Document an assessment</h3><p>Choose an assessment type and securely submit information.</p></div><div><b>03</b><h3>Review next steps</h3><p>See actual processing status or request professional review.</p></div></div></section>
  <section id="safety" className="safety"><ShieldCheck/><div><h3>Designed with medical safety in mind</h3><p>HealthNova AI is an educational and research platform. It does not provide a confirmed diagnosis. Unconfigured or unvalidated models never generate medical findings.</p></div></section>
  <footer><Link className="brand" to="/">HealthNova <b>AI</b></Link><span>© {new Date().getFullYear()} HealthNova AI · Educational and research platform</span></footer></>;
}
function Feature({icon,title,text}:{icon:React.ReactNode,title:string,text:string}) { return <article className="feature"><div className="feature-icon">{icon}</div><h3>{title}</h3><p>{text}</p></article>; }
function Auth({mode}:{mode:'login'|'register'}) {
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [name,setName]=useState(''); const [role,setRole]=useState('patient'); const [message,setMessage]=useState(''); const [busy,setBusy]=useState(false); const nav=useNavigate();
  async function submit(e:React.FormEvent) {
    e.preventDefault(); setMessage('');
    if(!supabase){setMessage('Authentication is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to frontend environment variables.');return;}
    setBusy(true);
    try {
      if(mode==='register') {
        const {error}=await supabase.auth.signUp({email,password,options:{data:{full_name:name,requested_role:role}}});
        if(error) throw error;
        setMessage('Account request submitted. Check your email for the verification link. Doctor accounts require administrator verification.');
      } else {
        const {data,error}=await supabase.auth.signInWithPassword({email,password});
        if(error) throw error;
        if(!data.session) setMessage('Sign-in completed, but no active session was returned. Check email verification settings.');
        else nav('/');
      }
    } catch(err) { setMessage(err instanceof Error ? err.message : 'Authentication failed.'); }
    finally {setBusy(false);}
  }
  return <main className="auth-wrap"><form className="auth-card" onSubmit={submit}><div className="feature-icon"><ShieldCheck/></div><h1>{mode==='login'?'Welcome back':'Create your account'}</h1><p>{mode==='login'?'Sign in to your HealthNova AI account.':'Register for the HealthNova AI platform.'}</p>
    {mode==='register'&&<><label>Full name<input required value={name} onChange={e=>setName(e.target.value)} /></label><label>Account type<select value={role} onChange={e=>setRole(e.target.value)}><option value="patient">Patient</option><option value="doctor">Doctor (requires approval)</option></select></label></>}
    <label>Email<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} /></label><label>Password<input type="password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)} /></label>
    <button className="button primary full" disabled={busy}>{busy?'Please wait…':mode==='login'?'Sign in':'Create account'}</button>
    {message&&<div className="message" role="status">{message}</div>}
    {!supabaseConfigured&&<div className="message warning">Supabase credentials are missing. Authentication will not work until configured.</div>}
    <p className="switch">{mode==='login'?<>New here? <Link to="/register">Create an account</Link></>:<>Already registered? <Link to="/login">Sign in</Link></>}</p>
  </form></main>;
}
function App(){return <><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/login" element={<Auth mode="login"/>}/><Route path="/register" element={<Auth mode="register"/>}/><Route path="*" element={<main className="auth-wrap"><div className="auth-card"><h1>Page not found</h1><Link to="/">Return home</Link></div></main>}/></Routes></>}
export default App;
