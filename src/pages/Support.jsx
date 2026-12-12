import {RES} from '../data/content';import {useLang} from '../lang';import ResourceCard from '../components/ResourceCard';
export default function Support(){
  const {t,pick,saved}=useLang();
  return(<><h2>{t.nav.sup}</h2>{Object.keys(RES).map(k=><ResourceCard key={k} id={k}/>)}
    <h3>{t.savedl}</h3>{saved.length?saved.map(k=><p key={k}>{pick(RES[k].n)}{RES[k].tel?' – '+RES[k].tel:''}</p>):<p className="mu">{t.none}</p>}</>);
}
