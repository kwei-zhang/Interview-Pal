"use client";

import { appPath } from "@/lib/paths";

import { useEffect, useState } from "react";
import { Check, Download, Info, LogOut, Settings2, ShieldCheck } from "lucide-react";
import { accentPresets, accentTokens, applyAccent, DEFAULT_ACCENT, readAccentChoice, type AccentChoice } from "@/lib/accent";
import { announceAuthChange } from "@/lib/auth";
import { downloadText } from "@/lib/download";
import { useWorkspace } from "./workspace-provider";
import { Badge, PageHeading } from "./ui";

function swatchStyle(light: string, dark: string, adjust: boolean) {
  const l = accentTokens(light, "light"), d = accentTokens(dark, "dark");
  return {"--swatch-light": adjust ? l.main : light, "--swatch-light-on": l.on, "--swatch-dark": adjust ? d.main : dark, "--swatch-dark-on": d.on} as React.CSSProperties;
}

function AccentPicker() {
  const [choice, setChoice] = useState<AccentChoice>({id: DEFAULT_ACCENT});
  const [custom, setCustom] = useState(accentPresets[0].light);
  useEffect(() => {const stored = readAccentChoice(); setChoice(stored); if (stored.color) setCustom(stored.color);}, []);
  const choose = (next: AccentChoice) => {setChoice(next); if (next.color) setCustom(next.color); applyAccent(next, true);};
  const customSelected = choice.id === "custom";
  return <section className="card settings-card"><h2>Appearance</h2><p>Pick the accent color used for buttons, tabs, tags, and highlights.</p>
    <fieldset className="accent-options"><legend>Theme color</legend><div className="accent-swatches">
      {accentPresets.map(preset => <label key={preset.id} className="accent-option"><input type="radio" name="accent" value={preset.id} checked={choice.id === preset.id} onChange={() => choose({id: preset.id})}/><span className="accent-swatch" style={swatchStyle(preset.light, preset.dark, preset.id !== DEFAULT_ACCENT)} aria-hidden="true">{choice.id === preset.id && <Check size={15}/>}</span><span>{preset.label}</span></label>)}
      <label className="accent-option"><input type="radio" name="accent" value="custom" checked={customSelected} onChange={() => choose({id: "custom", color: custom})}/><span className={`accent-swatch ${customSelected ? "" : "accent-swatch-custom"}`} style={customSelected ? swatchStyle(custom, custom, true) : undefined} aria-hidden="true">{customSelected && <Check size={15}/>}</span><span>Custom</span></label>
    </div></fieldset>
    <div className="accent-custom-row"><label htmlFor="custom-accent">Custom color</label><input id="custom-accent" type="color" value={custom} onChange={e => choose({id: "custom", color: e.target.value})}/></div>
    <p className="field-hint" style={{margin: "12px 0 0"}}>Custom colors are adjusted automatically so text stays readable in light and dark themes. Saved in this browser.</p>
  </section>;
}

export function Settings() {
  const {data, mode, mutate, flush, notify, accountFetch} = useWorkspace();
  const [profile, setProfile] = useState(data.profile);
  const [verificationConfigured, setVerificationConfigured] = useState(false);
  const [agentConfigured, setAgentConfigured] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {accountFetch("/api/config").then(r => r.json()).then(body => {setVerificationConfigured(Boolean(body.verificationConfigured)); setAgentConfigured(Boolean(body.agentConfigured));}).catch(() => {});}, [accountFetch]);
  const save = (event: React.FormEvent) => {event.preventDefault(); mutate({kind: "profile", value: profile}); notify("Practice preferences saved");};
  const signOut = async () => {
    if (!await flush()) {setError("Save your pending changes before signing out."); return;}
    const response = await accountFetch("/api/auth/logout", {method: "POST"});
    if (!response.ok) {setError("Could not sign out. Please retry."); return;}
    announceAuthChange(); window.location.assign(appPath("/login"));
  };
  return <><PageHeading eyebrow="MAKE THIS SPACE YOURS" title="Your workspace, your pace." description="Set your practice preferences and see how your private workspace is connected."/><div className="settings-grid"><div><section className="card settings-card"><h2>Practice preferences</h2><p>A few details to make your workspace feel like yours.</p><form onSubmit={save}><div className="form-grid"><div><label htmlFor="display-name">Your name</label><input id="display-name" maxLength={200} placeholder="What should we call you?" value={profile.displayName} onChange={e => setProfile({...profile, displayName: e.target.value})}/></div><div><label htmlFor="target-role">Target role</label><input id="target-role" maxLength={200} value={profile.targetRole} onChange={e => setProfile({...profile, targetRole: e.target.value})}/></div></div><button className="button button-primary" style={{marginTop: 22}} type="submit"><Check size={14}/>Save preferences</button></form></section><AccentPicker/><section className="card settings-card"><h2>Your data</h2><p>Export your resume bullet points, stories, progress, drafts, sessions, and recent attempts as a JSON backup.</p><button className="button button-secondary" onClick={() => downloadText(`interview-pal-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify({version: 1, exportedAt: new Date().toISOString(), workspace: data}, null, 2), "application/json")}><Download size={14}/>Export workspace</button><p className="field-hint" style={{margin: "14px 0 0"}}>{mode === "demo" ? "Local preview data is stored in this browser. Export it before clearing browser storage." : "Cloud data belongs to your signed-in account. Your export includes the most recent 200 execution attempts."}</p></section>{mode === "cloud" && <section className="card settings-card"><h2>Account</h2><p>Your account has its own private workspace. New members need an email-bound invitation.</p><button className="button button-secondary" onClick={() => void signOut()}><LogOut size={14}/>Sign out</button>{error && <p className="form-error" role="alert">{error}</p>}</section>}</div><div><section className="card settings-card"><h2>Workspace connections</h2><p>The foundation is ready for your services.</p><div className="connection-item"><div><strong>Private storage</strong><p>{mode === "cloud" ? "Neon account and PostgreSQL" : "Local preview in this browser"}</p></div><Badge tone={mode === "cloud" ? "green" : "amber"}>{mode === "cloud" ? "Connected" : "Local demo"}</Badge></div><div className="connection-item"><div><strong>Interview code judging</strong><p>OpenAI judge · Python execution and code review</p></div><Badge tone={verificationConfigured ? "green" : "neutral"}>{verificationConfigured ? "Configured" : "Not connected"}</Badge></div><div className="connection-item"><div><strong>Interview agent</strong><p>{agentConfigured ? "OpenAI · chat and live WebRTC voice" : "OpenAI not configured"}</p></div><Badge tone={agentConfigured ? "green" : "neutral"}>{agentConfigured ? "Configured" : "Not connected"}</Badge></div></section><section className="card settings-card"><h2><Settings2 size={17} style={{display: "inline", marginRight: 7, color: "var(--purple)"}}/>Connect the services</h2><p>Follow the project README to configure your local environment or Vercel deployment.</p><ol className="step-list"><li><span className="step-number">1</span><div><strong>Create your Neon project</strong><p>Apply the migrations and seed, designate your admin account, and configure invitation-only signup.</p></div></li><li><span className="step-number">2</span><div><strong>Add your connection values</strong><p>Set the Neon URL and public key. Practice code on LeetCode.</p></div></li><li><span className="step-number">3</span><div><strong>Connect OpenAI</strong><p>Add your OpenAI API key on the server and apply the interviewer migration. Interviews and code assessments use OpenAI.</p></div></li></ol><div className="info-box" style={{marginTop: 15}}><Info size={15}/><span>Local preview is available only in development on localhost. A deployed site requires private login.</span></div></section><p className="field-hint" style={{display: "flex", gap: 7, padding: "0 5px"}}><ShieldCheck size={13}/>Transcripts are saved. Voice interviews are recorded automatically, including your microphone and interviewer audio, with private cloud storage and downloads.</p></div></div></>;
}
