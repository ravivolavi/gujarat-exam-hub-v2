"use client";

import { useEffect, useMemo, useState } from "react";
import { Clock3, Flag, ChevronLeft, ChevronRight, Send, RotateCcw, CheckCircle2, XCircle, CircleHelp } from "lucide-react";

type Question = { id: number; topic: string; q: string; options: string[]; answer: number; explanation: string };
const QUESTIONS: Question[] = [
  { id:1, topic:"સામાન્ય જ્ઞાન", q:"ભારતનું બંધારણ કઈ તારીખથી અમલમાં આવ્યું?", options:["15 ઓગસ્ટ 1947","26 જાન્યુઆરી 1950","26 નવેમ્બર 1949","2 ઓક્ટોબર 1950"], answer:1, explanation:"ભારતનું બંધારણ 26 જાન્યુઆરી 1950થી અમલમાં આવ્યું." },
  { id:2, topic:"ગુજરાત GK", q:"ગુજરાત રાજ્યની સ્થાપના કઈ તારીખે થઈ?", options:["1 મે 1960","1 મે 1956","15 ઓગસ્ટ 1947","26 જાન્યુઆરી 1960"], answer:0, explanation:"ગુજરાત રાજ્યની સ્થાપના 1 મે 1960ના રોજ થઈ." },
  { id:3, topic:"આરોગ્ય", q:"લોહીમાંથી કચરાપદાર્થો ગાળી મૂત્ર બનાવવાનું મુખ્ય કાર્ય કયું અંગ કરે છે?", options:["હૃદય","ફેફસાં","વૃક્ક (Kidney)","સ્વાદુપિંડ"], answer:2, explanation:"વૃક્ક લોહી ગાળીને કચરાપદાર્થો મૂત્ર દ્વારા બહાર કાઢે છે." },
  { id:4, topic:"પર્યાવરણ", q:"પીવાના પાણીના જીવાણુનાશ માટે સામાન્ય રીતે કઈ પ્રક્રિયા વપરાય છે?", options:["વાયુમિશ્રણ","ક્લોરીનેશન","અવસાદન","રંગ ઉમેરવો"], answer:1, explanation:"ક્લોરીનેશન પાણીમાં રહેલા અનેક રોગકારક સૂક્ષ્મજીવોને નિષ્ક્રિય કરવા વપરાય છે." },
  { id:5, topic:"સામાન્ય વિજ્ઞાન", q:"માનવ શરીરમાં સામાન્ય રીતે પુખ્ત વ્યક્તિના દાંતની કુલ સંખ્યા કેટલી હોય છે?", options:["28","30","32","34"], answer:2, explanation:"સામાન્ય પુખ્ત વ્યક્તિમાં ત્રીજા દાઢ સહિત 32 કાયમી દાંત હોય છે." },
  { id:6, topic:"ગુજરાત GK", q:"ગીર રાષ્ટ્રીય ઉદ્યાન મુખ્યત્વે કયા પ્રાણીના સંરક્ષણ માટે જાણીતું છે?", options:["વાઘ","એશિયાઈ સિંહ","એકશિંગી ગેંડો","હિમ ચિત્તો"], answer:1, explanation:"ગીર એશિયાઈ સિંહોના મુખ્ય કુદરતી નિવાસસ્થાન તરીકે જાણીતું છે." },
  { id:7, topic:"બંધારણ", q:"ભારતીય બંધારણની પ્રસ્તાવનામાં ભારતને કયા સ્વરૂપનું ગણરાજ્ય કહેવામાં આવ્યું છે?", options:["રાજાશાહી","સૈન્ય ગણરાજ્ય","સર્વભૌમ સમાજવાદી ધર્મનિરપેક્ષ લોકશાહી ગણરાજ્ય","સંઘીય રાજાશાહી"], answer:2, explanation:"પ્રસ્તાવનામાં ભારતને Sovereign Socialist Secular Democratic Republic તરીકે વર્ણવ્યું છે." },
  { id:8, topic:"આરોગ્ય", q:"ORS નો મુખ્ય ઉપયોગ કઈ સ્થિતિમાં થાય છે?", options:["ડિહાઇડ્રેશનમાં પ્રવાહી અને ક્ષારની ઊણપ પૂરી કરવા","તાવ તરત ઉતારવા","બેક્ટેરિયલ ચેપ મટાડવા","ઉધરસ રોકવા"], answer:0, explanation:"ORS ઝાડા જેવી સ્થિતિમાં શરીરમાંથી ઘટેલા પાણી અને ઇલેક્ટ્રોલાઇટ્સની પૂર્તિ કરે છે." },
  { id:9, topic:"ગણિત", q:"એક વસ્તુની કિંમત ₹800 છે. તેના પર 10% છૂટ મળે તો વેચાણ કિંમત કેટલી થશે?", options:["₹700","₹710","₹720","₹740"], answer:2, explanation:"10% of ₹800 = ₹80; વેચાણ કિંમત ₹800 − ₹80 = ₹720." },
  { id:10, topic:"સામાન્ય વિજ્ઞાન", q:"સામાન્ય દબાણે પાણીનું ઉત્કલન બિંદુ કેટલું છે?", options:["_zero_","50°C","100°C","150°C"], answer:2, explanation:"સમુદ્ર સપાટી નજીક સામાન્ય વાતાવરણીય દબાણે પાણી 100°C પર ઊકળે છે." }
];

const DURATION = 10 * 60;
const NEGATIVE = 0.25;

function timeText(seconds:number) {
  const m = Math.floor(seconds / 60).toString().padStart(2,"0");
  const s = (seconds % 60).toString().padStart(2,"0");
  return `${m}:${s}`;
}

export default function MockTest() {
  const [current,setCurrent] = useState(0);
  const [answers,setAnswers] = useState<Record<number,number>>({});
  const [marked,setMarked] = useState<Record<number,boolean>>({});
  const [seconds,setSeconds] = useState(DURATION);
  const [submitted,setSubmitted] = useState(false);

  useEffect(() => {
    if (submitted) return;
    const timer = window.setInterval(() => setSeconds(v => Math.max(0,v-1)),1000);
    return () => window.clearInterval(timer);
  },[submitted]);

  useEffect(() => {
    if (seconds === 0 && !submitted) setSubmitted(true);
  },[seconds,submitted]);

  const stats = useMemo(() => {
    let correct=0, wrong=0, unanswered=0;
    QUESTIONS.forEach((q,i) => {
      if (answers[i] === undefined) unanswered++;
      else if (answers[i] === q.answer) correct++;
      else wrong++;
    });
    const attempted = correct + wrong;
    return {correct,wrong,unanswered,attempted,score:correct - wrong*NEGATIVE,accuracy:attempted ? correct/attempted*100 : 0};
  },[answers]);

  const q = QUESTIONS[current];
  const choose = (option:number) => setAnswers(prev => ({...prev,[current]:option}));
  const toggleMark = () => setMarked(prev => ({...prev,[current]:!prev[current]}));
  const finish = () => setSubmitted(true);
  const restart = () => { setCurrent(0); setAnswers({}); setMarked({}); setSeconds(DURATION); setSubmitted(false); };

  if (submitted) {
    return <div className="cb-container">
      <div className="cb-result-head"><span className="cb-kicker">TEST COMPLETED</span><h1>તમારું પરિણામ</h1><p>તમારી પ્રેક્ટિસનું વિગતવાર વિશ્લેષણ નીચે આપ્યું છે.</p></div>
      <section className="cb-score-card"><div className="cb-score-ring"><strong>{stats.score.toFixed(2)}</strong><small> / {QUESTIONS.length}</small></div><div><h2>{stats.score >= 7 ? "ખૂબ સારું પ્રદર્શન!" : stats.score >= 4 ? "સારો પ્રયાસ!" : "વધુ પ્રેક્ટિસ કરો"}</h2><p>કુલ ગુણ: દરેક સાચા જવાબ માટે +1 અને ખોટા જવાબ માટે −0.25</p></div></section>
      <div className="cb-stat-grid">
        <div><CheckCircle2/><strong>{stats.correct}</strong><span>સાચા જવાબ</span></div>
        <div><XCircle/><strong>{stats.wrong}</strong><span>ખોટા જવાબ</span></div>
        <div><CircleHelp/><strong>{stats.unanswered}</strong><span>જવાબ વગર</span></div>
        <div><TargetIcon/><strong>{stats.accuracy.toFixed(1)}%</strong><span>Accuracy</span></div>
      </div>
      <section className="cb-analysis"><h2>પ્રશ્નવાર વિશ્લેષણ</h2>{QUESTIONS.map((item,i)=>{const a=answers[i];const ok=a===item.answer;return <article className="cb-review" key={item.id}><div className="cb-review-top"><b>પ્રશ્ન {i+1}. {item.q}</b><span className={a===undefined?"cb-unanswered":ok?"cb-correct":"cb-wrong"}>{a===undefined?"જવાબ નથી":ok?"સાચો":"ખોટો"}</span></div><p>તમારો જવાબ: {a===undefined?"—":item.options[a]}</p><p>સાચો જવાબ: <b>{item.options[item.answer]}</b></p><small>{item.topic} • {item.explanation}</small></article>})}</section>
      <button className="cb-primary" onClick={restart}><RotateCcw size={17}/> ફરીથી ટેસ્ટ આપો</button>
    </div>;
  }

  return <div className="cb-container">
    <div className="cb-test-heading"><div><span className="cb-kicker">CBRT PRACTICE MODE</span><h1>Online Mock Test</h1><p>10 પ્રશ્નો • 10 મિનિટ • +1 / −0.25 ગુણ</p></div><div className={`cb-timer ${seconds<60?"urgent":""}`}><Clock3/><span><small>બાકી સમય</small><b>{timeText(seconds)}</b></span></div></div>
    <div className="cb-progress"><span style={{width:`${Object.keys(answers).length/QUESTIONS.length*100}%`}}/></div>
    <div className="cb-layout">
      <main className="cb-question-area">
        <div className="cb-question-meta"><span>પ્રશ્ન {current+1} / {QUESTIONS.length}</span><span>{q.topic}</span></div>
        <h2>{q.q}</h2>
        <div className="cb-options">{q.options.map((option,i)=><button key={i} className={`cb-option ${answers[current]===i?"chosen":""}`} onClick={()=>choose(i)}><span>{String.fromCharCode(65+i)}</span>{option}</button>)}</div>
        <div className="cb-question-actions"><button className="cb-secondary" onClick={()=>setAnswers(prev=>{const n={...prev};delete n[current];return n;})}>જવાબ દૂર કરો</button><button className={`cb-mark ${marked[current]?"active":""}`} onClick={toggleMark}><Flag size={16}/>{marked[current]?"Review દૂર કરો":"Mark for Review"}</button></div>
        <div className="cb-navigation"><button className="cb-secondary" disabled={current===0} onClick={()=>setCurrent(v=>v-1)}><ChevronLeft size={17}/> અગાઉનો</button><button className="cb-primary" onClick={()=>setCurrent(v=>Math.min(QUESTIONS.length-1,v+1))} disabled={current===QUESTIONS.length-1}>આગળનો <ChevronRight size={17}/></button></div>
      </main>
      <aside className="cb-sidebar">
        <section className="cb-palette"><h3>Question Palette</h3><div className="cb-legend"><span><i className="answered"/> જવાબ આપ્યો</span><span><i className="review"/> Review</span><span><i className="not-answered"/> બાકી</span></div><div className="cb-number-grid">{QUESTIONS.map((item,i)=><button key={item.id} onClick={()=>setCurrent(i)} className={`${current===i?"active":""} ${answers[i]!==undefined?"answered":""} ${marked[i]?"review":""}`} aria-label={`Question ${i+1}`}>{i+1}</button>)}</div><div className="cb-palette-count"><span>જવાબ આપ્યા <b>{stats.attempted}</b></span><span>બાકી <b>{stats.unanswered}</b></span><span>Review <b>{Object.values(marked).filter(Boolean).length}</b></span></div><button className="cb-submit" onClick={finish}><Send size={16}/> ટેસ્ટ Submit કરો</button><small className="cb-submit-note">Submit કર્યા પછી જવાબો બદલી શકાશે નહીં.</small></section>
      </aside>
    </div>
  </div>;
}

function TargetIcon(){return <span className="cb-target-icon">%</span>}
