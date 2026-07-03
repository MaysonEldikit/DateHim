import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const makeIcon = (symbol) => function Icon({size=22}){ return <span className="ico" style={{fontSize:size}}>{symbol}</span> };
const Bell=makeIcon('🔔');
const Menu=makeIcon('☰');
const Heart=makeIcon('♡');
const X=makeIcon('×');
const ChevronLeft=makeIcon('‹');
const ChevronRight=makeIcon('›');
const Send=makeIcon('➤');
const ImagePlus=makeIcon('⊞');
const Puzzle=makeIcon('▧');
const MessageCircle=makeIcon('☵');
const UserRound=makeIcon('☻');
const Inbox=makeIcon('▱');
const Star=makeIcon('☆');
const Pencil=makeIcon('✎');

const people = [
  { name: 'Mike', age: 24, img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80' },
  { name: 'James', age: 27, img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80' },
  { name: 'Greg', age: 29, img: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=160&q=80' },
];
const heroImg = 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=500&q=80&sat=-100';
const profileImg = 'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=320&q=80';

function Logo(){return <h1 className="logo">date<span>him</span></h1>}
function Hero({big=false}){return <section className="hero"><Logo/><img className={big?'hero-img big':'hero-img'} src={heroImg}/><p>Safe. Real. Connected.</p></section>}
function Phone({children, className=''}){return <main className={`phone ${className}`}>{children}</main>}
function Header(){return <header className="topbar"><Bell size={18}/><span>Edit Profile</span><Menu size={21}/></header>}
function CTA({title='Discover', sub='Find new people based on your preferences', small=false}){return <div className={`cta ${small?'small':''}`}><div><b>{title}</b><span>{sub}</span></div><Send/></div>}
function FloatingJ(){return <div className="float-j">J</div>}
function Input({placeholder,label}){return <label className="field">{label&&<span>{label}</span>}<input placeholder={placeholder}/></label>}

function FirstPage(){return <Phone className="first"><div className="first-card"><Hero/><button>Create account</button><button className="ghost">Sign in</button></div></Phone>}
function SignIn(){return <Phone><Hero/><FloatingJ/><form className="auth"><Input label="username"/><Input label="password"/><button>Sign in</button></form><CTA title="Create an account" sub="And we'll do the work for you"/></Phone>}
function Register(){return <Phone><Hero/><FloatingJ/><form className="auth compact"><Input placeholder="username"/><Input placeholder="e-mail"/><Input placeholder="password"/><Input placeholder="password check"/><button>Start building your profile</button></form><CTA title="Sign in" sub="If you already have an account"/></Phone>}
function Home(){return <Phone><Hero big/><h2 className="welcome">Welcome back!</h2><CTA/><Info title="Messages" badge="3" text="You have new messages from 3 people!"/><Info title="Matches" badge="8" text="8 new profile matches that match your preferences"/><Info title="Events" badge="2" text="8 new profile matches that match your preferences"/><div className="spacer"/><CTA title="No results?" sub="Try editing your profile"/></Phone>}
function Info({title,badge,text}){return <div className="info"><h3>{title} <em>{badge}</em></h3><p>{text}</p></div>}
function EditProfile(){return <Phone><Header/><div className="photos">{[0,1,2].map(i=><img key={i} src={profileImg}/>)}</div><div className="arrows"><button><ChevronLeft/></button><button><ChevronRight/></button></div><button className="dark-wide">Change or add pictures <ImagePlus size={18}/></button><h2 className="section"><Pencil size={16}/>About me</h2><dl className="about"><dt>Name</dt><dd>Will</dd><dt>Birthday</dt><dd>09/06/2005</dd><dt>Pronouns</dt><dd>he/him</dd><dt>Current Job</dt><dd>Waiter</dd><dt>Religious beliefs</dt><dd>Atheist</dd><dt>Sexuality / romantic attraction</dt><dd>Gay</dd><dt>Region</dt><dd>Utrecht</dd><dt>Description</dt><dd>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla consequat vehicula metus.</dd></dl><Prefs/><h2 className="section">Safety</h2><Toggle text="Show region"/><Toggle text="Show profile picture"/></Phone>}
function Prefs(){return <><h2 className="section">Preferences</h2>{[['Smoker','No preference','non-smoker'],['Wants kids','No preference','No kids'],['Has pets','No preference','No pets']].map((r,i)=><div className="pref" key={i}>{r.map((x,j)=><span className={j===2-i%2?'sel':''} key={x}>{x}</span>)}</div>)}</>}
function Toggle({text}){return <div className="toggle"><span>{text}</span><i/></div>}
function Messenger(){return <div className="messenger"><aside><nav><Inbox/><Heart/><MessageCircle/><UserRound/></nav><div className="list">{people.map((p,i)=><div className="contact"><img src={p.img}/><div><b>{p.name}</b><span>Lorem ipsum dolor sit amet...</span></div>{i? <Star/>:<Star/>}</div>)}<CTA/></div></aside><Chat/></div>}
function Chat(){let msgs=[['r','Lorem ipsum dolor sit amet, consectetur adipiscing elit'],['l','Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla consequat vehicula metus, dapibus volutpat se😊'],['r','Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla consequat vehicula metus']];return <section className="chat"><div className="chat-head"><img src={people[0].img}/>Mike</div>{msgs.map((m,i)=><div className={`bubble ${m[0]}`}>{m[1]}<small>10:{12+i*3} AM</small></div>)}<div className="composer"><input placeholder="New Message..."/><button><Send/></button></div></section>}
function Matches({empty=false}){return <Phone><Header/>{empty?<NoMatches/>:<YesMatches/>}</Phone>}
function YesMatches(){return <><h1 className="match-title">Matches</h1><p className="center">new matches (x)</p><small className="center">View all</small><div className="match-card"><label>New</label><img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=180&q=80"/><b>Daan, 27</b><span>Lives in Utrecht</span><div><button><X/></button><button><Heart/></button></div></div><div className="arrows"><button><ChevronLeft/></button><button><ChevronRight/></button></div><small className="center">Swipe or use the buttons to match</small><p className="center">Your Matches</p>{[1,2,3,4].map(i=><div className="match-row"><img src={people[0].img}/><b>Mike, 24<span>12:30</span></b><small>Hey! How was your weekend?</small><ChevronRight/></div>)}</>}
function NoMatches(){return <><h1 className="match-title">No matches yet</h1><p className="empty-text">Keep swiping and liking profiles that interest you. As soon as someone likes you back, your matches will appear here.</p>{[[Heart,'Like profiles','Show who you like'],[Puzzle,'Wait for a match',"If you like each other, it's a match!"],[MessageCircle,'Start a conversation','Meet new people and make wonderful memories']].map(([I,t,s])=><div className="empty-step"><i><I/></i><div><b>{t}</b><span>{s}</span></div></div>)}<hr/><CTA/></>}
function App(){let p=location.pathname; if(p.includes('signin'))return <SignIn/>; if(p.includes('register'))return <Register/>; if(p.includes('home'))return <Home/>; if(p.includes('profile'))return <EditProfile/>; if(p.includes('messenger'))return <Messenger/>; if(p.includes('matches-geen'))return <Matches empty/>; if(p.includes('matches'))return <Matches/>; return <FirstPage/>}
createRoot(document.getElementById('root')).render(<App/>);
