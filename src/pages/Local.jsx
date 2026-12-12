import {useLang} from '../lang';import ResourceCard from '../components/ResourceCard';
export default function Local(){
  const {pick}=useLang();
  return(<><h2>{pick({en:'Bhopal and Madhya Pradesh',hi:'भोपाल और मध्य प्रदेश'})}</h2>
    <p className="mu">{pick({en:'Local support. State legal aid details were checked on the official MPSLSA site on 12 Dec 2026. Bhopal One Stop Centre details come from an undated list, so please call to confirm.',hi:'स्थानीय सहायता। राज्य की कानूनी सहायता का विवरण 12 दिसंबर 2026 को MPSLSA की आधिकारिक साइट से जाँचा गया। भोपाल वन स्टॉप सेंटर का विवरण बिना तारीख़ की सूची से है, इसलिए कॉल कर पुष्टि करें।'})}</p>
    {['mpslsa','dlsabhopal','bhopalosc','15100','181'].map(k=><ResourceCard key={k} id={k}/>)}
    <p><a href="https://mpslsa.gov.in/directory.php" target="_blank" rel="noopener noreferrer">{pick({en:'Other districts: official DLSA directory',hi:'अन्य ज़िले: आधिकारिक DLSA निर्देशिका'})}</a></p></>);
}
