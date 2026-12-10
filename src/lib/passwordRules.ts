export type PasswordRule={id:string;label:string;test:(password:string)=>boolean};
export type RuleResult=PasswordRule&{passed:boolean};
export const DEFAULT_RULES:PasswordRule[]=[
{id:"length",label:"At least 8 characters",test:v=>v.length>=8},
{id:"uppercase",label:"One uppercase letter (A–Z)",test:v=>/[A-Z]/.test(v)},
{id:"lowercase",label:"One lowercase letter (a–z)",test:v=>/[a-z]/.test(v)},
{id:"number",label:"One number (0–9)",test:v=>/\d/.test(v)},
{id:"special",label:"One special character (!@#$…)",test:v=>/[^A-Za-z0-9]/.test(v)}
];
export function evaluatePassword(password:string,rules:PasswordRule[]=DEFAULT_RULES):RuleResult[]{
return rules.map(rule=>({...rule,passed:password.length>0&&rule.test(password)}));
}
export function getStrength(passed:number,total:number){
if(total<=0||passed<=0)return {label:"Not started",level:0,percent:0};
const percent=Math.round(passed/total*100);
if(passed===total)return {label:"Strong",level:4,percent};
if(passed>=Math.ceil(total*.6))return {label:"Good",level:3,percent};
if(passed>=Math.ceil(total*.4))return {label:"Fair",level:2,percent};
return {label:"Weak",level:1,percent};
}