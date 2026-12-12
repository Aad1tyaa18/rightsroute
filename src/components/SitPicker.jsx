import {SIT} from '../data/content';import {useLang} from '../lang';
export default function SitPicker({value,onChange}){
  const {pick}=useLang();
  return(<div className="row" role="group">{Object.keys(SIT).map(k=><button key={k} className={'btn '+(k===value?'':'g')} aria-pressed={k===value} onClick={()=>onChange(k)}>{pick(SIT[k])}</button>)}</div>);
}
