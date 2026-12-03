import type {Metadata} from 'next';
import {ArrowUpRight} from 'lucide-react';
import {PhotoStrip, type BallPhoto} from './photo-strip';
import {InterestForm} from './interest-form';
import './ball.css';

const email='mailto:charityball@jerseyroundtable.com';
export const metadata:Metadata={
  title:'Charity Ball 2026 · Thank you',
  description:'Thank you to everyone who joined Jersey Round Table at the 2026 Charity Ball. See photos and highlights from the night, and register your interest in the 2027 Ball.',
  alternates:{canonical:'https://jerseyroundtable.com/charity-ball'},
  openGraph:{title:'Jersey Round Table Charity Ball 2026: thank you',description:'What a night. Photos and highlights from the 2026 Charity Ball, and how to get involved in 2027.',url:'https://jerseyroundtable.com/charity-ball',type:'website',images:[{url:'https://jerseyroundtable.com/assets/photos/cb26/cb26-04.jpg',width:1600,height:900}]},
};
const charities=[
  {name:'Les Amis',tag:'More independence. More opportunity.',text:'Helping people with learning disabilities and associated conditions reach their potential, with residential care, support for independent living and respite services.',href:'https://www.lesamis.org.je/'},
  {name:'Jersey Stroke Support',tag:'Life after stroke, supported.',text:'Supporting stroke survivors and their families on the island, with post-stroke reviews and awareness of stroke and stroke prevention.',href:'https://www.jerseystroke.org.je/'},
  {name:'Sanctuary Trust',tag:'A safe place to start again.',text:'Accommodation and tailored support for men in Jersey experiencing, or at risk of, homelessness, helping them rebuild their lives and reconnect.',href:'https://www.sanctuarytrust.org.je/'},
];
const photos:BallPhoto[]=[
  {src:'cb26-01.jpg',w:1200,h:1600,alt:'The show title screen: Jersey Round Table presents Willy Wonka and the Chocolate Factory'},
  {src:'cb26-02.jpg',w:1600,h:747,alt:'The dining hall at the Royal Jersey Showground, set for the Ball'},
  {src:'cb26-03.jpg',w:1200,h:1600,alt:'The stage lit up, seen from beside the dance floor'},
  {src:'cb26-04.jpg',w:1600,h:900,alt:'The full cast on stage under the lights'},
  {src:'cb26-05.jpg',w:960,h:1280,alt:'Willy Wonka makes his entrance'},
  {src:'cb26-06.jpg',w:900,h:1600,alt:'Willy Wonka in top hat and checked trousers'},
  {src:'cb26-07.jpg',w:1200,h:1600,alt:'An Oompa Loompa on stage'},
  {src:'cb26-08.jpg',w:1200,h:1600,alt:'A performer in a beret and string of onions'},
  {src:'cb26-09.jpg',w:1200,h:1600,alt:'A performer in a tin-can costume beside the drum kit'},
  {src:'cb26-10.jpg',w:1200,h:1600,alt:'The tin can strikes a pose'},
  {src:'cb26-11.jpg',w:900,h:1600,alt:'Performers in a gold stage set with chandeliers'},
  {src:'cb26-12.jpg',w:1600,h:900,alt:'Glow sticks in the air for the finale'},
  {src:'cb26-13.jpg',w:1600,h:1200,alt:'A scene set at Jersey Airport'},
  {src:'cb26-14.jpg',w:1200,h:1600,alt:'Inside the chocolate factory set'},
  {src:'cb26-15.jpg',w:1600,h:1200,alt:'The Oompa Loompas backstage'},
  {src:'cb26-16.jpg',w:1024,h:576,alt:'Cast and crew together after the show'},
  {src:'cb26-17.jpg',w:747,h:1600,alt:'Guests in black tie with a golden ticket prop'},
];

export default function CharityBall(){return <main id="main" className="ball-page">
  <section className="ball-hero" aria-labelledby="ball-title">
    <div className="ball-hero-copy">
      <a className="ball-back" href="/">Jersey Round Table / Charity Ball</a>
      <span className="eyebrow">Charity Ball 2026 · Saturday 28 November</span>
      <h1 id="ball-title">Thank you.<br/><em>What a night.</em></h1>
      <p className="ball-strapline">You dressed up. You dug deep. You filled the dance floor.</p>
      <p>To everyone who joined us at the Royal Jersey Showground for the 2026 Charity Ball: thank you. It was an amazing night, and every ticket and raffle entry helps three local charities.</p>
      <div className="ball-hero-ticket"><strong>Total raised</strong><span>Still being counted. We’ll share it here soon.</span></div>
      <a className="btn ball-button" href="#interest">Get involved in 2027<ArrowUpRight size={19} aria-hidden="true"/></a>
    </div>
    <figure className="ball-hero-photo"><video className="ball-hero-video" controls playsInline preload="none" poster="/assets/photos/cb26/cb26-highlights-poster.jpg" aria-label="Highlights from the 2026 Charity Ball"><source src="/assets/photos/cb26/cb26-highlights.mp4" type="video/mp4"/></video><figcaption>Sixty seconds of the 2026 Ball Show.<span>Press play for the highlights</span></figcaption></figure>
  </section>

  <section className="section ball-thanks"><div className="wrap ball-intro"><div><span className="eyebrow">With thanks</span><h2>It takes<br/>a whole island.</h2></div><div><p className="ball-lead">A night like this only happens because a lot of people say yes.</p><ul className="ball-thanks-list">
    <li><strong>Our guests,</strong> for buying tickets, bringing your friends and giving so generously on the night.</li>
    <li><strong>warm,</strong> our platinum sponsor, for backing the Ball again this year.</li>
    <li><strong>Everyone who donated a raffle prize,</strong> and the businesses and individuals who helped bring the evening to life.</li>
    <li><strong>The Royal Jersey Showground team, the band and the crew,</strong> for making the room, the sound and the night work.</li>
    <li><strong>The Ball Committee and the cast,</strong> for months of planning, and for giving us <em>Willy Wonka and the Chocolate Factory</em>.</li>
  </ul></div></div></section>

  <section className="section ball-photos" aria-labelledby="ball-photos-title"><div className="wrap"><div className="ball-section-heading"><span className="eyebrow">Photos from the night</span><h2 id="ball-photos-title">Golden tickets,<br/><em>tin cans and Oompa Loompas.</em></h2></div></div><PhotoStrip photos={photos}/></section>

  <section id="charities" className="section ball-charities"><div className="wrap"><div className="ball-section-heading"><span className="eyebrow">Who you supported</span><h2>One night.<br/>Three local charities.</h2><p>Money raised at the 2026 Ball goes to three charities doing vital work for people in Jersey. Thank you for helping them.</p></div><div className="ball-charity-grid">{charities.map((c,i)=><article key={c.name}><span className="ball-number">0{i+1}</span><h3>{c.name}</h3><h4>{c.tag}</h4><p>{c.text}</p><a href={c.href} className="textlink" target="_blank" rel="noopener noreferrer">Meet {c.name} <ArrowUpRight size={16} aria-hidden="true"/></a></article>)}</div></div></section>

  <section className="section"><div className="wrap ball-sponsor"><div><span className="eyebrow">Thank you to our 2026 platinum sponsor</span><a className="ball-warm" href="https://warm.je/" target="_blank" rel="noopener noreferrer" aria-label="Visit warm, our platinum sponsor">warm<span>↗</span></a></div><div><h2>Good things happen<br/>when Jersey gets behind them.</h2><p>Thank you to warm for supporting this year’s Ball, and to every business and individual who helped make the night happen.</p><p>Would your business like to be part of the 2027 Ball? Tick sponsorship or raffle prizes in the form below, or email the Ball team.</p><a href={`${email}?subject=Charity%20Ball%202027%20%E2%80%94%20sponsorship`} className="textlink">Email the Ball team <ArrowUpRight size={17}/></a></div></div></section>

  <section id="interest" className="ball-booking section ball-interest" aria-labelledby="interest-title"><div className="wrap ball-interest-grid"><div><span className="eyebrow">Charity Ball 2027</span><h2 id="interest-title">Be part of<br/><em>next year.</em></h2><p>Planning for 2027 starts now. Whether you want first dibs on tickets, to put your business in front of the room, to donate a raffle prize or to lend a hand, tell us and the Ball Committee will be in touch.</p><p className="ball-small">No commitment, just an expression of interest. Your details go to the Ball team by email and aren’t stored on this website.</p></div><InterestForm/></div></section>
</main>}
