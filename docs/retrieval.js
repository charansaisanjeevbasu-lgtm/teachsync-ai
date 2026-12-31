// Local retrieval with extractive answers. No model or network request is required.
const corpus = [
 {title:"Learning outcomes",text:"Define measurable learning outcomes using observable verbs. Map each outcome to an assessment and a relevant skill. Review evidence from assignments before changing curriculum."},
 {title:"Skill gap analysis",text:"Compare the skills demonstrated by learners with the skills required for a target role. Prioritize missing skills by importance and available learning time. Use a practical exercise to validate progress."},
 {title:"Industry mapping",text:"Group role requirements by skill and proficiency level. Review job descriptions and industry feedback before updating the mapping. Keep a record of the source and review date."},
 {title:"Placement readiness",text:"Track evidence from projects, interviews and assessments. A readiness score is a planning signal, not a hiring decision. Offer targeted practice for gaps and reassess after feedback."},
 {title:"Faculty recommendations",text:"When a skill gap is common, consider a focused workshop and a small applied project. Compare assessment evidence before and after the workshop. Ask learners for feedback on the exercise."}
];
const stop=new Set("a an the is are of to in for and or how what why do does with from my i can should by on".split(" "));
const tokens=s=>(s.toLowerCase().match(/[a-z0-9]+/g)||[]).filter(t=>!stop.has(t));
export function mountRetrieval(section,report){
 section.innerHTML='<h2>Curriculum knowledge assistant</h2><p>Search the local teaching library. Answers quote retrieved passages and show their sources.</p><form><label>Ask a curriculum question<input required maxlength="250" placeholder="How can I measure placement readiness?"></label><button>Retrieve answer</button></form><div id="answer" aria-live="polite"></div><details><summary>Manage local knowledge</summary><form id="source"><label>Source title<input required maxlength="80"></label><label>Passage<textarea required maxlength="2000" rows="4"></textarea></label><button>Add source</button></form></details>';
 const docs=structuredClone(corpus), answer=section.querySelector('#answer');
 try{const saved=JSON.parse(localStorage.getItem('teachsync-knowledge')||'[]');if(Array.isArray(saved))docs.push(...saved.filter(d=>typeof d.title==='string'&&typeof d.text==='string'));}catch{}
 function retrieve(q){
  const terms=[...new Set(tokens(q))], bags=docs.map(d=>tokens(d.title+' '+d.text));
  const avg=bags.reduce((a,b)=>a+b.length,0)/bags.length;
  return docs.map((d,i)=>{const bag=bags[i];let score=0;for(const t of terms){const tf=bag.filter(x=>x===t).length;if(!tf)continue;const df=bags.filter(b=>b.includes(t)).length;const idf=Math.log(1+(bags.length-df+.5)/(df+.5));score+=idf*tf*2.2/(tf+1.2*(.25+.75*bag.length/avg));}return {...d,score}}).filter(d=>d.score>0).sort((a,b)=>b.score-a.score).slice(0,3);
 }
 section.querySelector('form').onsubmit=e=>{e.preventDefault();const q=e.target.querySelector('input').value;const hits=retrieve(q);answer.replaceChildren();if(!hits.length){answer.textContent='No matching passage. Try a skill or curriculum term.';return}for(const h of hits){const p=document.createElement('p');const b=document.createElement('strong');b.textContent=h.title+': ';p.append(b,document.createTextNode(h.text));answer.append(p)}};
 section.querySelector('#source').onsubmit=e=>{e.preventDefault();const inputs=e.target.querySelectorAll('input,textarea');const title=inputs[0].value.trim(),text=inputs[1].value.trim();if(!title||!text)return;docs.push({title,text});try{localStorage.setItem('teachsync-knowledge',JSON.stringify(docs.slice(corpus.length)))}catch{}e.target.reset();report('Source added to this browser’s library.')};
}
