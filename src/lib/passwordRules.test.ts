import {describe,it,expect} from "vitest";import {DEFAULT_RULES,evaluatePassword,getStrength,type PasswordRule} from "./passwordRules";
describe("password rule engine",()=>{it("keeps all checks unmet for empty input",()=>expect(evaluatePassword("").every(r=>!r.passed)).toBe(true));
it("passes a compliant sample",()=>expect(evaluatePassword("StrongPass9!").every(r=>r.passed)).toBe(true));
it("flags partial input",()=>{const r=evaluatePassword("hello");expect(r.find(x=>x.id==="lowercase")?.passed).toBe(true);expect(r.find(x=>x.id==="length")?.passed).toBe(false)});
it("supports a second dataset",()=>{const custom:PasswordRule[]=[{id:"long",label:"10 chars",test:v=>v.length>=10}];expect(evaluatePassword("tenletters",custom)[0].passed).toBe(true)});
it("does not mutate original rules",()=>{const ids=DEFAULT_RULES.map(r=>r.id);evaluatePassword("StrongPass9!");expect(DEFAULT_RULES.map(r=>r.id)).toEqual(ids)});
it("handles strength boundaries",()=>{expect(getStrength(0,0).label).toBe("Not started");expect(getStrength(5,5).label).toBe("Strong")})});