import {currentAccount} from '@/lib/auth';
import {redirect} from 'next/navigation';
import InterestList from './interest-list';
export const dynamic='force-dynamic';
export const metadata={title:'Charity Ball interest',robots:{index:false,follow:false}};
export default async function Page(){const m=await currentAccount();if(!m)redirect('/login');if(m.role!=='admin')redirect('/members');return <main id="main" className="section wrap"><a className="textlink" href="/members">← Members’ area</a><h1 style={{fontSize:44,margin:'24px 0 10px'}}>Charity Ball interest</h1><p className="subtle" style={{maxWidth:720,marginBottom:28}}>Expressions of interest sent from the Charity Ball page. Only administrators can see this page. Use these details only to contact people about the Ball. Entries are deleted automatically after two years; delete any you no longer need sooner.</p><InterestList/></main>}
