import React, {useState} from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Download, Github, Linkedin, Mail, Menu, X, Code2, Brain, Database, Cloud, ExternalLink } from 'lucide-react';
import './styles.css';

const resume = '/Shivam_Singh_Negi_Resume.docx';

const skills = [
  {icon: Code2, title:'Languages', items:['Python','C','C++','SQL','JavaScript','HTML','CSS']},
  {icon: Brain, title:'AI / Computer Vision', items:['OpenCV','MediaPipe','Machine Learning']},
  {icon: Database, title:'Data & Databases', items:['SQL','Modern Database Systems','Data Visualization']},
  {icon: Cloud, title:'Tools & Engineering', items:['Jupyter Notebooks','Excel','Arduino IDE','System Architecture','Technical Documentation']}
];

const projects = [
 {n:'01', title:'Community Cybersecurity Initiative', date:'June 2026 — July 2026', desc:'A structured community development project focused on increasing digital safety awareness and establishing practical security education strategies.', tags:['Technical Documentation','Cybersecurity Principles'], result:'Delivered actionable security protocols for WNS Care.'},
 {n:'02', title:'Software System Architecture', date:'February 2026 — April 2026', desc:'Designed the architecture and requirements foundation for a Vendor Management System using software engineering modeling techniques.', tags:['SDLC','System Architecture','DFD','SRS'], result:'Produced comprehensive system blueprints and design justifications.'},
 {n:'03', title:'Gesture-Controlled Automation', date:'September 2025 — December 2025', desc:'Built a smart-lighting controller using hand-gesture recognition and environmental inputs with real-time hardware integration.', tags:['Python','OpenCV','MediaPipe','Arduino','C++'], result:'Reached 90% accuracy across 5 distinct gestures with millisecond response times.'}
];

const certs = [
 ['February 2026','Introduction to Modern Database Systems (CS403)','Saylor Academy'],
 ['January 2026 — May 2026','Computer Programming in C language','iamneo'],
 ['November 2025','Machine Learning Essentials for Business and Technical Decision Makers','AWS Training & Certification']
];

function App(){
 const [open,setOpen]=useState(false);
 const nav=['Home','About','Skills','Projects','Education','Certifications','Contact'];
 const go=id=>{document.getElementById(id.toLowerCase())?.scrollIntoView({behavior:'smooth'});setOpen(false)};
 return <div className="site">
  <header className="nav"><a className="brand" href="#home" onClick={()=>go('Home')}><span className="brandMark">S</span> Shivam Singh Negi</a><button className="menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><nav className={open?'open':''}>{nav.map((x,i)=><a key={x} href={'#'+x.toLowerCase()} onClick={()=>go(x)}><span>{String(i+1).padStart(2,'0')}</span>{x}</a>)}<a className="resumeBtn" href={resume} download><Download size={16}/> Resume</a></nav></header>

  <main>
   <section id="home" className="hero section">
    <div className="heroCopy"><div className="eyebrow">COMPUTER SCIENCE ENGINEERING · MACHINE LEARNING</div><h1>Hi, I'm <em>Shivam.</em><br/><span>I build with curiosity.<br/>I solve with logic.</span></h1><p>I'm a B.Tech Computer Science Engineering student at Lovely Professional University, building practical systems across machine learning, computer vision, software architecture, and programming.</p><div className="actions"><button onClick={()=>go('Projects')} className="primary">View Projects <ArrowUpRight size={18}/></button><a className="secondary" href={resume} download>Download Resume <Download size={17}/></a></div></div>
    <div className="heroCard"><div className="cardTop"><span>SHIVAM / ML ENGINEER</span><span>01</span></div><div className="terminal"><div className="dots"><i/><i/><i/></div><pre>{`while (learning) {\n  keep_building();\n  keep_solving();\n  keep_growing();\n}`}</pre></div><div className="orbit"><div className="orbitCore">ML</div><div className="orbitLabel l1">PYTHON</div><div className="orbitLabel l2">CV</div><div className="orbitLabel l3">SQL</div><div className="orbitLabel l4">C++</div></div></div>
   </section>

   <section id="about" className="section split"><div className="sectionNo">01 / ABOUT</div><div><h2>Curious about<br/><span>how systems work.</span></h2><p className="lead">I enjoy learning by building: turning requirements into structured systems, experimenting with computer vision, and strengthening the programming fundamentals that support machine learning engineering.</p><div className="focus"><div><small>CURRENTLY FOCUSED ON</small><p>Machine Learning · Computer Vision · Python · C++ · SQL · System Architecture</p></div><div><small>APPROACH</small><p>Analytical thinking · Logical reasoning · Persistence · Continuous learning</p></div></div></div></section>

   <section id="skills" className="section"><div className="sectionNo">02 / SKILLS</div><h2>Tools I use<br/><span>to turn ideas into systems.</span></h2><div className="skillGrid">{skills.map(({icon:Icon,title,items})=><article className="skillCard" key={title}><Icon size={24}/><h3>{title}</h3><div className="chips">{items.map(i=><span key={i}>{i}</span>)}</div></article>)}</div></section>

   <section id="projects" className="section"><div className="sectionNo">03 / SELECTED PROJECTS</div><div className="sectionHead"><h2>Things I've<br/><span>built.</span></h2><p>Projects grounded in practical problem solving, documentation, automation, and real-time computer vision.</p></div><div className="projectList">{projects.map(p=><article className="project" key={p.n}><div className="projectNo">{p.n}</div><div className="projectBody"><div className="projectMeta">{p.date}</div><h3>{p.title}</h3><p>{p.desc}</p><div className="result"><b>RESULT</b> {p.result}</div><div className="chips">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div><ArrowUpRight className="projectArrow"/></article>)}</div></section>

   <section id="education" className="section"><div className="sectionNo">04 / EDUCATION</div><h2>Where I<br/><span>started building.</span></h2><div className="timeline"><div className="edu"><div className="year">2025 — PRESENT</div><div><div className="badge">B.TECH</div><h3>Bachelor of Technology — Computer Science Engineering</h3><p>Lovely Professional University · Phagwara, Punjab</p><strong>CGPA: 7.78</strong></div></div><div className="edu"><div className="year">2024 — 2025</div><div><div className="badge">CLASS XII</div><h3>Senior Secondary</h3><p>S. G. R. R. Public School · Kotdwar, Uttarakhand</p><strong>77%</strong></div></div></div></section>

   <section id="certifications" className="section"><div className="sectionNo">05 / CERTIFICATIONS</div><h2>Learning beyond<br/><span>the classroom.</span></h2><div className="certList">{certs.map(c=><div className="cert" key={c[1]}><div className="certDate">{c[0]}</div><div><h3>{c[1]}</h3><p>{c[2]}</p></div><span className="certIcon"><ExternalLink size={18}/></span></div>)}</div></section>

   <section id="contact" className="contact section"><div className="sectionNo">06 / CONTACT</div><h2>Let's build something<br/><span>meaningful together.</span></h2><p>I'm open to learning opportunities, technical collaborations, and conversations around software, machine learning, and computer vision.</p><a className="email" href="mailto:shivamsinghnegi@example.com"><Mail size={20}/> shivamsinghnegi@example.com <ArrowUpRight size={18}/></a><div className="socials"><a href="https://github.com/username" target="_blank"><Github/> GitHub</a><a href="https://linkedin.com/in/username" target="_blank"><Linkedin/> LinkedIn</a></div></section>
  </main>
  <footer><div><span className="brandMark">S</span> Shivam Singh Negi</div><span>© 2026 · Built with React</span><a href="#home">Back to top ↑</a></footer>
 </div>
}

createRoot(document.getElementById('root')).render(<App/>);
