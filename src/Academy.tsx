import {useRef,useState} from 'react'
import {Link} from 'react-router-dom'
import type {CourseState} from './courseState'
import {currentStage,nextPath,points,stages} from './courseState'
import {challenge,forms} from './content'
import type {CourseProps} from './CourseFlow'

export const goals=[
'Beschreibe den Ablauf der Schulung und kläre, welche Konten und Rechte du brauchst.',
'Erkläre an einer Änderung, was Git speichert und wie GitHub die Zusammenarbeit ermöglicht.',
'Richte ein Konto mit Zwei-Faktor-Authentifizierung ein und sichere deine Wiederherstellungscodes.',
'Finde Dateien, Aufgaben und Einstellungen in einem Repository.',
'Erstelle ein privates Repository mit README und prüfe die Sichtbarkeit.',
'Teste Suche und Erfassung im Mini-CRM und erkläre, was beim Neuladen passiert.',
'Lade index.html auf den richtigen Branch und prüfe den Dateipfad.',
'Beschreibe eine Änderung in einer Commit-Nachricht und finde den Unterschied zur Vorversion.',
'Erstelle einen Feature-Branch und wechsle zum Vergleich zurück zu main.',
'Prüfe Quell- und Zielbranch, lies den Diff und führe eine geprüfte Änderung zusammen.',
'Formuliere einen präzisen Prompt und teste den Vorschlag mit fiktiven Daten.',
'Konfiguriere die Quelle für GitHub Pages und prüfe die veröffentlichte Seite.',
'Wähle den richtigen Veröffentlichungsordner und prüfe nach dem Merge die Live-Version.',
'Erkenne sensible Daten und teile Änderungen in nachvollziehbare Commits auf.',
'Grenze anhand von Branch, Pfad und Protokoll die Ursache eines Fehlers ein.',
'Ordne die Begriffe Commit, Branch, Issue und Pull Request konkreten Aufgaben zu.',
'Erkläre den Weg vom Repository bis zur getesteten Website in eigenen Worten.'
]
export const pdf=import.meta.env.BASE_URL+'GitHub-Spickzettel.pdf'
export function Diagram(){
 return <svg className="mapArt" viewBox="0 0 350 240" role="img" aria-label="Ein Feature zweigt von main ab. Zwei Commits werden geprüft und zurück in main übernommen.">
 <defs><pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1" fill="#ffffff" opacity=".22"/></pattern></defs>
 <rect width="350" height="240" fill="url(#dots)"/>
 <g fill="none" strokeWidth="5" strokeLinecap="round"><path d="M22 80H328" stroke="#bbf66c"/><path d="M74 80C120 80 86 166 143 166H212C272 166 234 80 292 80" stroke="#bba2ff"/></g>
 {[[34,80],[74,80],[292,80],[143,166],[212,166]].map(([x,y])=><circle key={x} cx={x} cy={y} r="10" stroke={y===80?'#bbf66c':'#bba2ff'} strokeWidth="5" fill="#17253a"/>)}
 <g fontFamily="monospace" fontWeight="bold" fontSize="14" fill="#e8f1ff"><text x="20" y="51">main</text><text x="260" y="51">Merge</text><text x="110" y="206">feature/crm</text><text x="146" y="133">Review</text></g>
 </svg>
}
const demoUrl='https://www.youtube.com/watch?v=wJG9k1EmD24&t=222s'
function Demo(){
 const modal=useRef<HTMLDialogElement>(null)
 const [playing,setPlaying]=useState(false)
 const label='▶ YouTube · GitHub in 2 Min.'
 if(window.location.protocol==='file:'){
  return <a className="demoStart" href={demoUrl} target="_blank" rel="noopener noreferrer">{label} ↗</a>
 }
 return <>
  <button className="demoStart" type="button" aria-haspopup="dialog" onClick={()=>{setPlaying(true);modal.current?.showModal()}}>{label}</button>
  <dialog className="demoWindow" ref={modal} aria-labelledby="demoTitle" onClose={()=>setPlaying(false)}>
   <div className="split"><h2 id="demoTitle">Dein erstes Git-Repo auf GitHub</h2><button className="secondary" onClick={()=>modal.current?.close()}>Schliessen ×</button></div>
   {playing&&<iframe title="YouTube – Repository auf GitHub erstellen und Code hochladen" src="https://www.youtube-nocookie.com/embed/wJG9k1EmD24?start=222&autoplay=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/>}
   <div className="split"><span>Deutsch · ab 3:42 · Ein lokales Git-Projekt ist bereits vorbereitet.</span><a href={demoUrl} target="_blank" rel="noopener noreferrer">Direkt auf YouTube ansehen ↗</a></div>
  </dialog>
 </>
}
export function Banner({state}:{state:CourseState}){
 return <section className="banner"><div><p className="kicker">MODUL 219　 /　 2 × 45 MIN.</p><h1>GitHub in der Praxis</h1>
 <p>Vom ersten Commit bis zur Website. Baue mit deinem Team ein Mini-CRM und teste es im Browser.</p>
 <div className="demoActions"><Demo/>{state.assessment?<Link className="primary" to={nextPath(state)}>{currentStage(state)?'Weiterlernen':'Zur Auswertung'} →</Link>:<button className="primary" onClick={()=>document.getElementById('quickcheck')?.scrollIntoView()}>Quick-Check starten →</button>}</div></div><Diagram/></section>
}
export function Badges({state}:{state:CourseState}){
 return <section className="panel trophies"><div className="split"><h2>Deine Abzeichen</h2><strong>{points(state)} / 400 Punkte</strong></div>
 <div className="awards">{['Startklar','Git-Profi','Wegfinder','Entwickler','Navigator'].map((name,i)=>{
 const won=state.passed.includes(stages[i])
 return <div key={name} className={won?'won':''}><b aria-hidden="true">{won?'✓':i+1}</b><span>{name}<small>{won?'Verdient':['Quick-Check','Grundlagen','Navigation','Praxis','Abschlusstest'][i]}</small></span></div>})}</div></section>
}
const tasks:[string,string,string[],number,string][]=[
 ['Datei hochladen','Dein privates Repository mini-crm hat eine README. Du willst eine Änderung getrennt vorbereiten.',['index.html direkt auf main ersetzen','feature/crm von main erstellen und dort über Add file → Upload files die index.html hochladen','Nur einen Link auf deinen Desktop in die README setzen'],1,'Auf dem Feature-Branch kannst du die Datei prüfen, bevor sie main verändert. Schliesse den Upload mit einem Commit ab.'],
 ['Copilot beauftragen','Die Suche soll auch „alpen“ finden. Welcher Auftrag lässt sich ohne Kundendaten überprüfen?',['Erweitere die lokale Suche nach Firma und Kontakt. Ignoriere Gross- und Kleinschreibung. Teste ALPEN, alpen und ein leeres Feld.','Analysiere die echte Kundenliste aus dem Betrieb.','Mach die App besser.'],0,'Ein klarer Auftrag nennt Eingabe, Verhalten und Testfälle. Nutze ausschliesslich fiktive Beispiele.'],
 ['Vorschlag prüfen','Copilot schlägt company.toLowerCase().includes(query) vor. Bei „ALPEN“ fehlt Alpen Demo AG. Was korrigierst du?',['Die Firma grossschreiben','Die Suche deaktivieren','Firma, Kontakt und Suchbegriff vor dem Vergleich kleinschreiben'],2,'Beide Seiten brauchen dieselbe Schreibweise. Prüfe auch die Kontaktsuche und ob das Leeren wieder alle Einträge zeigt.'],
 ['Commit und Pull Request','Die Tests sind grün. Wie kommt die Suche nachvollziehbar nach main?',['Commit „CRM-Suche ignoriert Gross- und Kleinschreibung“, dann Pull Request mit base main und compare feature/crm, Diff prüfen und mergen','Branch vor dem Commit löschen','Pull Request mit base feature/crm und compare main'],0,'Die Basis ist das Ziel. Kontrolliere unter Files changed die Änderungen und hole vor dem Merge das Review ein.']
]
const crm=import.meta.env.BASE_URL+'mini-crm/index.html'
export function Workshop(){
 const [step,advance]=useState(0),[choice,choose]=useState(-1),[branch,B]=useState(''),[dir,D]=useState(''),[build,C]=useState(''),[error,E]=useState('')
 const task=tasks[step]
 return <section className="panel lab"><p className="eyebrow">SIMULATION · KEINE EXTERNEN ÄNDERUNGEN</p><h2>Mini-CRM veröffentlichen</h2>
 <div className="pipeline">{['Upload','Prompt','Test','Review','Netlify','Live-Test'].map((s,i)=><span key={s} aria-current={i===step?'step':undefined}>{i<step?'✓ ':''}{s}</span>)}</div>
 {task?<><h3>{step+1}. {task[0]}</h3><p>{task[1]}</p>{task[2].map((t,i)=><button key={t} className="option" aria-pressed={choice===i} onClick={()=>choose(i)}>{t}</button>)}
 <div role="status">{choice>=0&&(choice===task[3]?<p>✓ Richtig. {task[4]}</p>:<p>Versuche es nochmals. {task[4]}</p>)}</div>
 <button className="primary" disabled={choice!==task[3]} onClick={()=>{advance(step+1);choose(-1)}}>Weiter →</button></>:step===4?
 <form onSubmit={e=>{e.preventDefault();if(branch!=='main'||build.trim()||dir.trim()!=='.')E(branch!=='main'?'Wähle den Branch mit der zusammengeführten Version.':build.trim()?'Die HTML-Datei ist bereits fertig. Entferne den Build-Befehl.':'Die index.html liegt im Hauptordner. Trage einen Punkt ein.');else{E('');advance(5)}}}>
 <h3>5. Netlify konfigurieren</h3><p>Importiere in der Übung das GitHub-Projekt mini-crm. Die fertige index.html liegt direkt im Hauptordner. Veröffentliche die geprüfte Version.</p>
 <label>Production branch<select required value={branch} onChange={e=>B(e.target.value)}><option value="">Branch wählen</option><option>feature/crm</option><option>main</option></select></label>
 <label>Build command (optional)<input value={build} onChange={e=>C(e.target.value)} placeholder="z. B. npm run build"/></label>
 <label>Publish directory<input required value={dir} onChange={e=>D(e.target.value)} placeholder="Ordnerpfad"/></label>
 <p role="alert">{error}</p><button className="primary">Deployment simulieren</button></form>:
 <><h3>6. Lokale Vorschau prüfen</h3><p>Suche nach ALPEN, leere die Suche und erfasse einen erfundenen Kontakt. Lade die Demo neu. Was bleibt erhalten?</p>
 <iframe className="crmFrame" title="Deployment-Vorschau" src={crm} sandbox="allow-scripts"/>
 <button className="secondary" onClick={()=>{advance(0);choose(-1);B('');C('');D('')}}>Simulation wiederholen</button>
 <details><summary>Ergebnis prüfen</summary>Alpen Demo AG erscheint auch bei Grossbuchstaben. Nach dem Neuladen bleiben nur die Beispieldaten. Für einen echten Deploy kontrollierst du zusätzlich die URL und den Commit in Netlify.</details></>}
 <p className="muted">Für dein eigenes Projekt gibt es die <a href={crm} download="index.html">index.html</a> und die <Link to="/handbuch/13">Netlify-Anleitung</Link>. Eine veröffentlichte Seite kann auch bei einem privaten Repository öffentlich sein.</p></section>
}
const questions:[string,string,string[],string][]=[
 ...challenge.map(([q,a,why],i):[string,string,string[],string]=>[q,a,[['Code','Issues','Actions'],['Settings','Projects','Code'],['Issues','Actions','Code'],['Actions','Pull requests','Settings'],['Actions','Code','Issues']][i],why]),
 ['Was ist der Unterschied zwischen Git und GitHub?','Git versioniert, GitHub unterstützt die Zusammenarbeit.',['Git ist ein Browser.','GitHub ist ein einzelner Commit.','Git versioniert, GitHub unterstützt die Zusammenarbeit.'],'Git führt eine Versionsgeschichte auch lokal. GitHub hostet Repositories und bietet Reviews.'],
 ['Du möchtest die neue CRM-Suche isoliert testen. Was erstellst du?','Einen Feature-Branch',['Ein zweites Konto','Einen Feature-Branch','Ein neues Team'],'Der Branch lässt main bis zum Merge unverändert.'],
 ['Welche Commit-Nachricht beschreibt die Änderung am besten?','CRM-Suche ignoriert Gross- und Kleinschreibung',['Update','Fertig','CRM-Suche ignoriert Gross- und Kleinschreibung'],'Eine konkrete Nachricht erklärt die Änderung auch später.'],
 ['Copilot hat die Suche geändert. Was folgt vor dem Merge?','Diff lesen und Testfälle ausführen',['Diff lesen und Testfälle ausführen','Ungeprüft übernehmen','Echte Kundendaten in den Chat kopieren'],'Du bleibst für Datenschutz und Funktion verantwortlich.'],
 ['Nur eine fertige index.html liegt im Hauptordner. Welche Netlify-Einstellung passt?','Kein Build, Ordner .',['Build npm start, Ordner src','Kein Build, Ordner .','Kein Build, Ordner dist'],'Der Veröffentlichungsordner muss die fertige Startdatei enthalten.']
]
export function Exam({onPass}:CourseProps){
 const [answers,set]=useState<Record<number,string>>({}),[done,submit]=useState(false)
 const score=questions.filter((q,i)=>answers[i]===q[1]).length*10
 return <><p className="eyebrow">ABSCHLUSSTEST · 10 MINUTEN</p><h1>Navigator Challenge</h1>
 <p>10 Fragen · 10 Punkte pro Treffer · bestanden ab 80 Punkten. Die Auswertung bleibt in diesem Browser.</p>
 {forms.final&&<a href={forms.final}>Zum externen Forms-Quiz</a>}
 <section className="panel" id="result" tabIndex={-1}><h2>{done?score+' / 100 Punkten':Object.keys(answers).length+' von 10 beantwortet'}</h2><progress aria-label="Testfortschritt" value={done?score:Object.keys(answers).length*10} max={100}/>
 {done&&<><p>{score>=80?'Bestanden!':'Noch nicht bestanden. Lies die Erklärungen bei den markierten Fragen.'}</p>{score>=80&&<Link className="primary" to="/abschluss">Zum Zertifikat →</Link>} <button className="secondary" onClick={()=>{set({});submit(false)}}>Erneut versuchen</button></>}</section>
 {questions.map(([q,a,options,why],i)=><section className="panel" key={q}><p className="eyebrow">FRAGE {i+1} / 10</p><h2>{q}</h2>{options.map(o=><button disabled={done} className="option" key={o} aria-pressed={answers[i]===o} onClick={()=>set({...answers,[i]:o})}>{o}</button>)}{done&&<p><strong>{answers[i]===a?'✓ Richtig.':'Korrektur: '+a+'.'}</strong> {why}</p>}</section>)}
 {!done&&<button className="primary" disabled={Object.keys(answers).length!==10} onClick={()=>{submit(true);if(score>=80)onPass('challenge',score);document.getElementById('result')?.focus();window.scrollTo(0,0)}}>Test auswerten ({Object.keys(answers).length}/10)</button>}</>
}
export function Certificate({state}:{state:CourseState}){
 const [name,set]=useState('')
 return <section className="panel proof"><label>Name für den Ausdruck (optional)<input maxLength={65} value={name} onChange={e=>set(e.target.value)}/></label>
 <div className="certificate"><p className="eyebrow">MODUL 219 · 2 LEKTIONEN</p><h2>Kurszertifikat</h2><h3>{name.trim()||'Teilnehmer:in'}</h3>
 <p>hat die Schulung «GitHub in der Praxis» erfolgreich abgeschlossen.</p><p>Versionsverwaltung · Zusammenarbeit · Mini-CRM</p><strong>Abschlusstest {state.scores.challenge} / 100　·　{points(state)} / 400 Lernpunkte</strong><p>Ausgestellt am {new Date().toLocaleDateString('de-CH')}</p><small>Lokaler Lernnachweis für Modul 219 · keine offizielle GitHub-Zertifizierung</small></div>
 <button className="primary" onClick={()=>window.print()}>Zertifikat drucken / als PDF speichern</button></section>
}
