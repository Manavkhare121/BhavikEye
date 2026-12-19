import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const links = [
  ['Google', import.meta.env.VITE_GOOGLE_URL || 'https://search.google.com/local/writereview?placeid=ChIJh2sDCoFDfDkRl0T6vni9ph4'],
  ['Instagram', import.meta.env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/bhavikeyeplus1?evlk=eW5wMnB5ZHB3eXQ2'],
  ['WhatsApp', import.meta.env.VITE_WHATSAPP_URL || 'Follow this link to join my WhatsApp group: https://chat.whatsapp.com/LoaHl9B2GBR5n3P0SKq2oN?s=sw&p=a&iam=2']
];

function Shades() {
  return <svg viewBox="0 0 100 42" aria-hidden="true" fill="currentColor">
    <path d="M1 5Q20 0 43 6Q50 9 57 6Q80 0 99 5V12L95 15Q92 39 76 39Q57 41 54 18Q50 13 46 18Q43 41 24 39Q8 39 5 15L1 12Z"/>
    <path d="M13 12L26 10M64 12L77 10" stroke="white" strokeWidth="3" strokeLinecap="round"/>
  </svg>;
}

function Home() {
  return <main className="home">
    <div className="rain" aria-hidden="true">
      {Array.from({length: 32}, (_, i) => (
        <div className="drop" key={i} style={{
          left: (i + .5) * 100 / 32 + '%',
          width: 31 + (i * 13) % 37,
          animationDelay: -(i * 2.73) + 's',
          animationDuration: 8 + i % 6 + 's'
        }}><Shades/></div>
      ))}
    </div>
    <section>
      <div className="symbol"><Shades/></div>
      <h1>Bhavik <em>Eye</em></h1>
      <nav aria-label="Bhavik Eye links">
        {links.map(([name,url]) => <a href={url} key={name} target="_blank" rel="noreferrer">
          <ServiceIcon name={name}/>{name}
        </a>)}
      </nav>
    </section>
  </main>;
}

function App() {
  const [ready, setReady] = useState(false);
  const [intro, setIntro] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  return <>
    {intro ? <main className="intro">
      <div className={ready ? 'portrait ready' : 'portrait'} role="img" aria-label="A woman and a man alternate between four sunglasses styles and expressions"
        onAnimationEnd={event => {
          if (event.animationName === 'looks') setIntro(false);
        }}>
        <img src="/looks.png" alt="" onLoad={() => setReady(true)} onError={() => setIntro(false)}/>
      </div>
    </main> : <Home/>}
    <a className="credit" href="https://adversecreation.in/" target="_blank" rel="noreferrer">
      <img src="/adverse-creation.svg" alt="Adverse Creation"/>
    </a>
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
function ServiceIcon({ name }) {
  const shapes = {
    Google: <path fill="currentColor" d="M21.6 12.2c0-.7-.1-1.4-.2-2.1H12v3.9h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.8 3-4.3 3-7.3ZM12 22c2.7 0 5-.9 6.6-2.5L15.4 17c-.9.6-2 .9-3.4.9a6 6 0 0 1-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22ZM6.4 13.8a6 6 0 0 1 0-3.6V7.6H3.1a10 10 0 0 0 0 8.8l3.3-2.6ZM12 6.1c1.5 0 2.8.5 3.8 1.5l2.9-2.9A9.7 9.7 0 0 0 12 2a10 10 0 0 0-8.9 5.6l3.3 2.6A6 6 0 0 1 12 6.1Z"/>,
    Instagram: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></g>,
    WhatsApp: <><path fill="none" stroke="currentColor" strokeWidth="1.8" d="M3 21l1.3-4.7A9 9 0 1 1 8 20Z"/><path fill="currentColor" d="M8.2 6.7c-.6 0-1.4.9-1.4 2.1 0 2.7 4.1 7.5 7.8 8.1 1.3.2 2.8-.6 3-1.7l.1-.8-3-1.5-1.1 1.3c-1.5-.6-3.1-2-3.9-3.5l1-1.3-1.3-2.7z"/></>
  };
  return <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">{shapes[name]}</svg>;
}




