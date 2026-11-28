import React, { useState } from 'react';
import './App.css';

const github = 'https://github.com/sardarMrashed';
const email = 'sardarmohamad96@gmail.com';
const work = [
  { name: 'Full-Stack Blog', type: 'Publishing', description: 'Write a post in React, save it through an Express API, and read it again after a refresh. MongoDB Atlas keeps the published content.', stack: 'React · Express · MongoDB', repo: 'fullstack-blog', demo: 'https://sardarmrashed.github.io/fullstack-blog/' },
  { name: 'Resume Analyzer', type: 'Document tools', description: 'Upload a PDF résumé to extract its text with PDF.js and request structured feedback through the Groq API.', stack: 'React · PDF.js · Groq API', repo: 'resume-analyzer', demo: 'https://resume-analyzer-flax-one.vercel.app' },
  { name: 'Mobile Shop', type: 'Mobile · In development', description: 'Browse products, open a detail screen, and manage a cart in an Expo app connected to a local Express API.', stack: 'React Native · Expo · Express', repo: 'mobile-shop' }
];
const jobs = [
  ['Jan 2023 – present', 'Freelance', 'Web developer', 'Translate Figma designs into responsive React pages. Expanded into backend development with Node.js, Express, and MongoDB in October 2026.'],
  ['Jul – Oct 2026', 'OnWay', 'Frontend development placement', 'Debugged React interfaces, improved mobile layouts, and worked with the team on reusable components.'],
  ['Feb 2024 – Oct 2026', 'Diamond Zone Company', 'Full-stack development placement', 'Connected React interfaces to APIs, tested features, and helped troubleshoot problems across the application.']
];

function Navigation() {
  const [open, setOpen] = useState(false);
  return <header><div className="shell top">
    <a className="brand" href="#home" onClick={() => setOpen(false)}>Sardar Rashid<span>.</span></a>
    <button className="menu" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-controls="links" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
    <nav id="links" className={open ? 'expanded' : ''} aria-label="Primary">
      {['Work', 'Experience', 'About', 'Contact'].map(label => <a key={label} href={'#' + label.toLowerCase()} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
  </div></header>;
}

function CartExample() {
  const [units, setUnits] = useState(1);
  const unitPrice = 24;
  return <aside className="example" aria-label="Interactive ShopZone cart example">
    <div className="example-head"><span>SHOPZONE</span><span>Cart example</span></div>
    <div className="cart-body">
      <p className="label">Sample order</p>
      <h3>Canvas tote</h3>
      <p className="price">$24.00 each</p>
      <div className="cart-row"><span>Quantity</span><div className="stepper">
        <button aria-label="Decrease quantity" disabled={units === 1} onClick={() => setUnits(value => Math.max(1, value - 1))}>−</button>
        <span>{units}</span>
        <button aria-label="Increase quantity" onClick={() => setUnits(value => value + 1)}>+</button>
      </div></div>
      <div className="total"><span>Subtotal</span><output aria-live="polite" aria-label="Subtotal">${(units * unitPrice).toFixed(2)}</output></div>
    </div>
    <a className="example-foot" href={github + '/shopzone-ecommerce/blob/main/frontend/src/context/CartContext.jsx'}>Read the cart implementation ↗</a>
  </aside>;
}

export default function App() {
  return <>
    <a href="#main" className="skip">Skip to content</a><Navigation/>
    <main id="main" className="shell">
      <section id="home" className="hero">
        <div><p className="label accent">Full-stack developer</p>
          <h1>Sardar Mohammed <em>Rashid.</em></h1>
          <p className="intro">I build web applications in Sulaymaniyah, Iraq, from the first screen in React to the API that saves your work.</p>
          <div className="actions"><a className="primary" href="#work">Explore my work ↓</a><a href={'mailto:' + email}>Get in touch ↗</a></div>
        </div>
        <div className="hero-note"><span className="status"/>Open to remote roles</div>
      </section>
      <section id="work" className="section">
        <h2>Selected work</h2>
        <article className="feature">
          <div className="feature-copy"><p className="label accent">Featured project · E-commerce</p><h3>ShopZone</h3>
            <p>A storefront where shoppers can search products, build a cart, and review their orders.</p>
            <p>React Context keeps item quantities and the subtotal in sync. An Express API connects accounts and orders to MongoDB Atlas. Try changing the quantity in the sample cart.</p>
            <p className="stack">React · Node.js · Express · MongoDB</p>
            <div className="actions"><a className="primary" href="https://shopzone-ecommerce-fawn.vercel.app">Visit ShopZone ↗</a><a aria-label="Open ShopZone source code" href={github + '/shopzone-ecommerce'}>Source code ↗</a></div>
          </div><CartExample/>
        </article>
        <div className="work-list">{work.map(p => <article className="work-row" key={p.repo}>
          <div><p className="label">{p.type}</p><h3>{p.name}</h3></div>
          <div><p>{p.description}</p><small>{p.stack}</small></div>
          <div className="project-links">{p.demo && <a href={p.demo} aria-label={'Open ' + p.name + ' demo'}>Live demo ↗</a>}<a href={github + '/' + p.repo} aria-label={'Open ' + p.name + ' source code'}>Code ↗</a></div>
        </article>)}</div>
      </section>
      <section id="experience" className="section split"><h2>Experience</h2><div>{jobs.map(([date, company, role, detail]) => <article className="job" key={company}><p className="label">{date}</p><h3>{company}</h3><strong>{role}</strong><p>{detail}</p></article>)}</div></section>
      <section id="about" className="section split"><h2>About me</h2><div><p className="lead">One of my favorite projects started with a simple idea: could a child hold up three fingers and hear the number in Kurdish?</p><p>I built a Python prototype with MediaPipe that counts fingers and plays Kurdish audio for numbers one through ten. I’m also studying computer science and networking at United Skills Institute in Kalar.</p>
      <div id="expertise"><h3>Tools I work with</h3><p>React and JavaScript for web interfaces, Node.js and Express for APIs, MongoDB for storage, and Expo for mobile projects.</p></div></div></section>
      <section id="contact" className="section split"><h2>Get in touch</h2><div><p className="lead">Have a full-stack role or a project in mind?</p><p>I’m available for remote opportunities from the Kurdistan Region of Iraq.</p><div className="actions"><a className="primary" href={'mailto:' + email}>{email} ↗</a></div></div></section>
    </main>
    <footer className="shell"><span>© {new Date().getFullYear()} Sardar Mohammed Rashid</span><div><a href={github}>GitHub ↗</a><a href="https://www.linkedin.com/in/sardar-mohammed-rashid/">LinkedIn ↗</a><a href="#home">Back to top ↑</a></div></footer>
  </>;
}
