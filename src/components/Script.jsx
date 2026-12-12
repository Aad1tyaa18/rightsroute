import {useLang} from '../lang';
const S={en:['Hello, I would like information about [your situation, in general words].','Which office or service is right for this, and does it cover my district?','What details do you need from me? What can I do if I have no documents?','Is this conversation confidential, and how will my information be used?','Can someone I trust come with me?'],
hi:['नमस्ते, मुझे [अपनी स्थिति, सामान्य शब्दों में] के बारे में जानकारी चाहिए।','इसके लिए कौन-सा कार्यालय या सेवा सही है, और क्या वह मेरे ज़िले में है?','आपको मुझसे कौन-सी जानकारी चाहिए? कागज़ात न हों तो मैं क्या कर सकती हूँ?','क्या यह बातचीत गोपनीय है, और मेरी जानकारी का उपयोग कैसे होगा?','क्या कोई भरोसेमंद व्यक्ति मेरे साथ आ सकता है?']};
export default function Script(){
  const {lang,pick}=useLang();
  return(<details className="card"><summary>{pick({en:'What to say when you call',hi:'कॉल पर क्या कहें'})}</summary><ol>{S[lang].map((x,i)=><li key={i}>{x}</li>)}</ol>
    <p className="mu">{pick({en:'You never have to share more than you are comfortable with. You can end the call at any time.',hi:'आपको अपनी सहजता से अधिक कुछ बताने की ज़रूरत नहीं। आप कॉल कभी भी समाप्त कर सकती हैं।'})}</p></details>);
}
