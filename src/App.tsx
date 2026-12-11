import {useState} from "react";import {PasswordStrength} from "./components/PasswordStrength";import {DEFAULT_RULES,type PasswordRule} from "./lib/passwordRules";
const extended:PasswordRule[]=[
{id:"length",label:"At least 10 characters",test:v=>v.length>=10},
{id:"mixed",label:"Uppercase and lowercase letters",test:v=>/[a-z]/.test(v)&&/[A-Z]/.test(v)},
{id:"number",label:"Contains a number",test:v=>/\d/.test(v)},
{id:"symbol",label:"Contains a symbol",test:v=>/[^A-Za-z0-9]/.test(v)},
{id:"no-space",label:"No spaces",test:v=>v.length>0&&!/\s/.test(v)}
];
export default function App(){const [dataset,setDataset]=useState<"standard"|"extended">("standard");
return <main className="shell"><nav className="nav"><a className="brand" href="/"><span>C</span>Check Password</a><small>● Local demo · No account needed</small></nav>
<header className="hero"><p className="eyebrow">PASSWORD SECURITY TOOL</p><h1>Make your password<br/><em>hard to guess.</em></h1><p>A quick, private check of your password habits. See what works, what needs attention, and improve it in real time.</p></header>
<section className="panel"><div className="panel-head"><div><small className="eyebrow">YOUR PASSWORD</small><h2>Strength checker</h2></div><span className="privacy">◆ Private by design</span></div>
<div className="dataset"><label htmlFor="dataset">Rule set</label><select id="dataset" value={dataset} onChange={e=>setDataset(e.target.value as "standard"|"extended")}><option value="standard">Standard security</option><option value="extended">Extended security (second dataset)</option></select></div>
<PasswordStrength key={dataset} rules={dataset==="standard"?DEFAULT_RULES:extended} title={dataset==="standard"?"Password requirements":"Extended requirements"}/>
<div className="privacy-note"><b>⌑</b><p><strong>Your password stays on this device.</strong><br/>This prototype checks your input in the browser. It does not send, save, or log passwords.</p></div></section>
<footer>Check Password / FRONTEND ASSESSMENT PROTOTYPE <span>Built with React + TypeScript</span></footer></main>}