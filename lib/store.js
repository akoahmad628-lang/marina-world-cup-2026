'use client';
const KEY='marina_wc_state_v6';
export const defaultState={
  matches:[{id:'tonight-mexico-sa',home:'Mexico',away:'South Africa',homeKu:'مەکسیک',awayKu:'ئەفریقای باشوور',homeFlag:'🇲🇽',awayFlag:'🇿🇦',kickoff:'2026-06-11T22:00',closeAt:'2026-06-11T21:30',homeScore:'',awayScore:'',winner:null}],
  predictions:[],
  winnerHistory:[],
  socials:{instagram:'#',facebook:'#',tiktok:'#'}
};
export function load(){if(typeof window==='undefined')return defaultState;try{const s=JSON.parse(localStorage.getItem(KEY));return s?{...defaultState,...s,socials:{...defaultState.socials,...(s.socials||{})}}:defaultState}catch{return defaultState}}
export function save(s){if(typeof window!=='undefined')localStorage.setItem(KEY,JSON.stringify(s))}
export function closed(m){return new Date()>new Date(m.closeAt)}
export function correctPredictions(state,match){return state.predictions.filter(p=>p.matchId===match.id&&String(p.homeScore)===String(match.homeScore)&&String(p.awayScore)===String(match.awayScore))}
export const t={ku:{admin:'بەشی ئێدمین',heroBadge:'Marina City × World Cup 2026',heroTitle:'پێشبینی بکە و دەرفەتی بردنەوەت هەبێت',heroText:'بەشداری بکە، ئەنجامی یاری پێشبینی بکە، ئەگەر پێشبینییەکەت دروست بوو، ناوت دەچێتە لیستی براوەکان.',tonight:'یاریی ئەم شەو',kickoff:'دەستپێکی یاری',close:'پێشبینی وەردەگیرێت تا',predict:'پێشبینی خۆت بنێرە',name:'ناوی تەواو',phone:'ژمارەی مۆبایل',apt:'ژمارەی شوقە',send:'پێشبینی بنێرە',closed:'پێشبینی بۆ ئەم یارییە داخراوە',sent:'پێشبینییەکەت تۆمارکرا',duplicate:'تۆ پێشتر بۆ ئەم یارییە پێشبینیت کردووە',results:'ئەنجام و براوەکان',score:'ئەنجامی کۆتایی',right:'پێشبینییە دروستەکان',winner:'براوە',noWinner:'هێشتا براوە هەڵنەبژێردراوە',public:'بینینی یارییەکان',goals:'گۆڵ',follow:'پەیوەندیمان پێوە بکەن'},en:{admin:'Admin',heroBadge:'Marina City × World Cup 2026',heroTitle:'Predict the match and get a chance to win',heroText:'Join, predict the final score, and if your prediction is correct, your name enters the winner list.',tonight:'Tonight’s Match',kickoff:'Kickoff',close:'Predictions accepted until',predict:'Submit your prediction',name:'Full name',phone:'Phone number',apt:'Apartment number',send:'Submit Prediction',closed:'Predictions are closed for this match',sent:'Your prediction was saved',duplicate:'You already predicted this match',results:'Results and winners',score:'Final score',right:'Correct predictions',winner:'Winner',noWinner:'No winner selected yet',public:'View matches',goals:'Goals',follow:'Follow us'}};
