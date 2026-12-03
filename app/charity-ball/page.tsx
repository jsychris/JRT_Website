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
  {name:'Les Amis',tag:'More independence. More opportunity.',text:'Founded in 1975, Les Amis supports around 100 adult Islanders with learning disabilities and associated conditions, such as Down’s syndrome, autism and cerebral palsy, to live independent, fulfilling lives through accommodation, care and community work.',href:'https://www.lesamis.org.je/'},
  {name:'Sanctuary Trust',tag:'A safe place to start again.',text:'Since 2011, Sanctuary Trust has provided safe housing, counselling and tailored support to help men facing homelessness in Jersey rebuild their lives. It houses 24 men at Sanctuary House in St Aubin and Sanctuary Lodge in Beaumont, and supports former residents as they move into independent homes.',href:'https://www.sanctuarytrust.org.je/'},
  {name:'Jersey Stroke Support',tag:'Life after stroke, supported.',text:'Set up to fill a gap in post-stroke care on the Island, Jersey Stroke Support helps survivors and their families through recovery check-ins, emotional support and health service referrals, and raises awareness of stroke and how to prevent it.',href:'https://www.jerseystroke.org.je/'},
];
// From the 2026 Ball brochure.
const cast=[
  ['Marcu Kriegler','Donald Trump'],['Christian Spurr','Lyndon Farnham / Willy Wonka'],['Mark Le Lay','Melania Trump'],['Chris Bester','Count Binet Face'],
  ['Tom Harris','Liz Truss'],['Nick Collins','Sam Mézec / ICE Agent'],['Alan Ainsworth','Minister 1'],['Yianno Kyriacou','Oompa Loompa / Local Yokel'],
  ['Tom de la Haye','Oompa Loompa'],['Josh Soby','Oompa Loompa'],['Dean Soby','Oompa Loompa / Frog'],['Stephen O’Sullivan','Oompa Loompa'],
  ['Robbie Synge','ICE Agent / Cletus'],['James Millington','ICE Agent'],['Adam Stevenson','ICE Agent'],['Frank Walker','Himself'],['Graham Kybett','Himself'],
];
const partners=['Gama Aviation','The Party Crew','United Club','Normans','Marquee Solutions','Fancy Dress Box','Delta Events','Events Workshop','Harpers Catering','Bar Technics','St Michael’s Preparatory School'];
const majorDonors=['United Club','Quilter Cheviot','Eyesite','Jersey Sports & Spinal Clinic','Mark Le Lay Engineering','Golf Brands','ITHSCI'];
const raffleDonors=['Alex Farrow','Andreea Gabriela','Apex Group','ATF','Brenwal','BWCI','Channel Islands Co-op','Christian Spurr','Dan McAlister','Dandy','Derek Warwick Honda','Dolan Hotels','Eyesite','Field Farm','French Market','Golf Brands','HLG','IT Hardware Services','Itchy Feet Recruitment','Jersey Party Booth','Jersey Sports & Spinal Clinic','Levels PT','Maison Restorative','Marcu Kriegler','Mark Le Lay','Merton Hotel','Pomme d’Or Hotel','PwC','Quilter Cheviot','Radisson Blu Waterfront Hotel','Ransoms Garden Centre','Roberts Garage','Rozel Shipping','Stephen O’Sullivan','Strive Health Club','The Party Crew','Tillyards','Titan Wealth','TLC','United Club','Westward Productions'];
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
      <p>To everyone who joined us at the Royal Jersey Showground for the 2026 Charity Ball and <em>Willy Wonka and the Chocolate Factory</em>: thank you. It was an amazing night, and every ticket, raffle entry and drink at the bar helps three local charities.</p>
      <div className="ball-hero-ticket"><strong>Total raised</strong><span>Still being counted. We’ll share it here soon.</span></div>
      <a className="btn ball-button" href="#interest">Get involved in 2027<ArrowUpRight size={19} aria-hidden="true"/></a>
    </div>
    <figure className="ball-hero-photo"><video className="ball-hero-video" controls playsInline preload="none" poster="/assets/photos/cb26/cb26-highlights-poster.jpg" aria-label="Highlights from the 2026 Charity Ball"><source src="/assets/photos/cb26/cb26-highlights.mp4" type="video/mp4"/></video><figcaption>Sixty seconds of the 2026 Ball Show.<span>Press play for the highlights</span></figcaption></figure>
  </section>

  <section className="section ball-thanks"><div className="wrap ball-intro"><div><span className="eyebrow">With thanks</span><h2>It takes<br/>a whole island.</h2></div><div><p className="ball-lead">A night like this does not just fall into place. It takes 20 or so hard-working, semi-talented Tablers giving up their time, and a lot of people saying yes.</p><ul className="ball-thanks-list">
    <li><strong>Our guests,</strong> for buying tickets, bringing your friends and giving so generously on the raffle and at the bar.</li>
    <li><strong>Our sponsors, warm and BWCI,</strong> without whom the night would not be possible.</li>
    <li><strong>Charity Ball Chairman Marcu Kriegler and Co-Chairman Axel Nixon,</strong> for leading the Ball Committee, and <strong>Round Table Chairman Chris Bester</strong> for trusting them with it.</li>
    <li><strong>Christian Spurr,</strong> the mastermind behind the show, and <strong>our choreographers SJ and Cecily,</strong> who somehow made the cast not look bad.</li>
    <li><strong>Inside Job,</strong> our band, for keeping the dance floor full.</li>
    <li><strong>Our trusty 41 Club, the Jersey RFC Women</strong> for selling raffle tickets, our partners and suppliers, everyone who donated a raffle prize, and the Royal Jersey Showground team.</li>
  </ul></div></div></section>

  <section className="section ball-photos" aria-labelledby="ball-photos-title"><div className="wrap"><div className="ball-section-heading"><span className="eyebrow">Photos from the night</span><h2 id="ball-photos-title">Golden tickets,<br/><em>tin cans and Oompa Loompas.</em></h2></div></div><PhotoStrip photos={photos}/></section>

  <section className="section ball-cast" aria-labelledby="ball-cast-title"><div className="wrap ball-intro"><div><span className="eyebrow">The cast</span><h2 id="ball-cast-title">Starring<br/><em>your Tablers.</em></h2><p>Written, rehearsed and performed by members of Jersey Round Table, with a cast list that reads like an official ballot paper.</p></div><div><table className="ball-cast-table"><thead><tr><th scope="col">Cast member</th><th scope="col">Role</th></tr></thead><tbody>{cast.map(([name,role])=><tr key={name}><th scope="row">{name}</th><td>{role}</td></tr>)}</tbody></table></div></div></section>

  <section id="charities" className="section ball-charities"><div className="wrap"><div className="ball-section-heading"><span className="eyebrow">Who you supported</span><h2>One night.<br/>Three local charities.</h2><p>Money raised at the 2026 Ball goes to three charities doing vital work for people in Jersey. Thank you for helping them.</p></div><div className="ball-charity-grid">{charities.map((c,i)=><article key={c.name}><span className="ball-number">0{i+1}</span><h3>{c.name}</h3><h4>{c.tag}</h4><p>{c.text}</p><a href={c.href} className="textlink" target="_blank" rel="noopener noreferrer">Meet {c.name} <ArrowUpRight size={16} aria-hidden="true"/></a></article>)}</div></div></section>

  <section className="section ball-sponsors" aria-labelledby="ball-sponsors-title"><div className="wrap"><div className="ball-section-heading"><span className="eyebrow">Our 2026 sponsors</span><h2 id="ball-sponsors-title">Good things happen<br/>when Jersey gets behind them.</h2></div><div className="ball-sponsor-cards">
    <article className="ball-platinum"><span className="ball-number">Platinum sponsor</span><a className="ball-warm" href="https://warm.je/" target="_blank" rel="noopener noreferrer" aria-label="Visit warm, our platinum sponsor">warm<span>↗</span></a><p>A Jersey-based team of IT consultancy professionals, combining deep industry expertise with software development to deliver outcome-driven solutions across Trust and Funds, Life Insurance, Structured Products, Bonds and the Public Sector.</p></article>
    <article className="ball-gold"><span className="ball-number">Gold sponsor</span><a className="ball-warm ball-bwci" href="https://www.bwcigroup.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit BWCI, our gold sponsor">BWCI<span>↗</span></a><p>An independent Channel Islands firm offering actuarial consulting, pension administration, insurance management, investment advice and market research.</p></article>
  </div>
  <div className="ball-credits"><div><h3>With thanks to our partners and suppliers</h3><ul className="ball-name-list">{partners.map(n=><li key={n}>{n}</li>)}</ul></div></div></div></section>

  <section className="section ball-raffle" aria-labelledby="ball-raffle-title"><div className="wrap ball-intro"><div><span className="eyebrow">The Golden Ticket Raffle</span><h2 id="ball-raffle-title">51 prizes.<br/><em>Every one donated.</em></h2><p>“The only contest where you’ve won, even when you lost.” From a table for the Siam Cup rugby to a 6m flagpole, every prize was given for free, and every ticket helped Les Amis, Sanctuary Trust and Jersey Stroke Support.</p><p>Would you like to donate a prize in 2027? Tick raffle prizes in the form below, or <a className="textlink" href={`${email}?subject=Charity%20Ball%202027%20%E2%80%94%20raffle%20prize`}>email the Ball team</a>.</p></div><div><h3>Major prize donors</h3><ul className="ball-name-list major">{majorDonors.map(n=><li key={n}>{n}</li>)}</ul><h3>Thank you to every donor</h3><ul className="ball-name-list">{raffleDonors.map(n=><li key={n}>{n}</li>)}<li>and our anonymous donors</li></ul></div></div></section>

  <section id="interest" className="ball-booking section ball-interest" aria-labelledby="interest-title"><div className="wrap ball-interest-grid"><div><span className="eyebrow">Charity Ball 2027</span><h2 id="interest-title">Be part of<br/><em>next year.</em></h2><p>Planning for 2027 starts now. Whether you want first dibs on tickets, to put your business in front of the room, to donate a raffle prize or to lend a hand, tell us and the Ball Committee will be in touch.</p><p className="ball-small">No commitment, just an expression of interest. Your details go to the Ball team by email and aren’t stored on this website.</p></div><InterestForm/></div></section>
</main>}
