"use client";
import { FormEvent, useEffect, useState } from "react";
type Track = { id: string; title: string; artist: string; genre: string };
async function readResponse(response: Response) {
  const text = await response.text();
  try { return text ? JSON.parse(text) : {}; }
  catch { throw new Error(text || "Request failed (HTTP " + response.status + ")."); }
}
export default function MusicAdminPage() {
  const [token, setToken] = useState("");
  const [tracks, setTracks] = useState<Track[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function refresh() {
    const response = await fetch("/api/music/tracks", { cache: "no-store" });
    if (response.ok) setTracks(await response.json());
  }
  useEffect(() => { void refresh(); }, []);
  async function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget, form = new FormData(formElement);
    const audio = form.get("audio"), artwork = form.get("artwork");
    if (!(audio instanceof File) || !audio.size) { setMessage("Choose an audio file first."); return; }
    setBusy(true); setMessage("Preparing secure upload…");
    try {
      const headers = { "Content-Type": "application/json", "x-music-admin-token": token };
      const prepResponse = await fetch("/api/music/tracks", { method: "POST", headers, body: JSON.stringify({ action: "presign", audioName: audio.name, audioType: audio.type, audioSize: audio.size, artworkName: artwork instanceof File && artwork.size ? artwork.name : "", artworkType: artwork instanceof File ? artwork.type : "", artworkSize: artwork instanceof File ? artwork.size : 0 }) });
      const prepared = await readResponse(prepResponse);
      if (!prepResponse.ok) throw new Error(prepared.error || "Could not prepare upload.");
      setMessage("Uploading audio directly to Cloudflare…");
      const audioResponse = await fetch(prepared.audioUploadUrl, { method: "PUT", headers: { "Content-Type": audio.type }, body: audio });
      if (!audioResponse.ok) throw new Error("Audio upload failed (HTTP " + audioResponse.status + "). Check the R2 bucket CORS settings.");
      if (prepared.artworkUploadUrl && artwork instanceof File && artwork.size) {
        setMessage("Uploading artwork…");
        const artResponse = await fetch(prepared.artworkUploadUrl, { method: "PUT", headers: { "Content-Type": artwork.type }, body: artwork });
        if (!artResponse.ok) throw new Error("Artwork upload failed (HTTP " + artResponse.status + "). Check the R2 bucket CORS settings.");
      }
      setMessage("Saving track details…");
      const publishResponse = await fetch("/api/music/tracks", { method: "POST", headers, body: JSON.stringify({ action: "publish", id: prepared.id, title: String(form.get("title") || ""), artist: String(form.get("artist") || ""), genre: String(form.get("genre") || ""), audioKey: prepared.audioKey, artworkKey: prepared.artworkKey }) });
      const published = await readResponse(publishResponse);
      if (!publishResponse.ok) throw new Error(published.error || "Could not publish this track.");
      formElement.reset(); setMessage("Track uploaded successfully."); await refresh();
    } catch (error) { setMessage(error instanceof Error ? error.message : "Upload failed."); }
    finally { setBusy(false); }
  }
  async function remove(id: string) {
    if (!window.confirm("Delete this track and its artwork? This cannot be undone.")) return;
    setBusy(true); setMessage("");
    try {
      const response = await fetch("/api/music/tracks?id=" + encodeURIComponent(id), { method: "DELETE", headers: { "x-music-admin-token": token } });
      const result = await readResponse(response);
      if (!response.ok) throw new Error(result.error || "Delete failed.");
      setMessage("Track deleted."); await refresh();
    } catch (error) { setMessage(error instanceof Error ? error.message : "Delete failed."); }
    finally { setBusy(false); }
  }
  return <main style={{ maxWidth: 760, margin: "60px auto", padding: 24, color: "#18251f", fontFamily: "Arial, sans-serif" }}>
    <a href="/" style={{ color: "#47745c" }}>← Back to portfolio</a>
    <h1 style={{ fontSize: 36, marginBottom: 8 }}>Music library</h1>
    <p style={{ color: "#65736a" }}>Private upload area for your portfolio tracks. Keep this page and your admin token private.</p>
    <label style={{ display: "block", margin: "24px 0 8px", fontWeight: 700 }}>Admin token</label>
    <input type="password" value={token} onChange={(event) => setToken(event.target.value)} autoComplete="current-password" placeholder="Enter MUSIC_ADMIN_TOKEN" style={{ width: "100%", padding: 12, border: "1px solid #cbd5ce", borderRadius: 8 }} />
    <form onSubmit={upload} style={{ display: "grid", gap: 14, marginTop: 28, padding: 22, border: "1px solid #d9e1da", borderRadius: 14 }}>
      <h2 style={{ margin: 0 }}>Upload a track</h2>
      <label>Song title<input name="title" required maxLength={100} style={field} /></label>
      <label>Artist<input name="artist" required maxLength={100} style={field} /></label>
      <label>Genre<input name="genre" maxLength={60} style={field} /></label>
      <label>Audio file (max 30 MB)<input name="audio" type="file" accept="audio/*" required style={field} /></label>
      <label>Artwork (optional, max 5 MB)<input name="artwork" type="file" accept="image/*" style={field} /></label>
      <button disabled={busy || !token} style={button}>{busy ? "Please wait…" : "Upload track"}</button>
    </form>
    <section style={{ marginTop: 30 }}><h2>Published tracks</h2>
      {tracks.length === 0 ? <p>No uploaded tracks yet.</p> : tracks.map((track) => <div key={track.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "12px 0", borderBottom: "1px solid #e2e8e3" }}><span><strong>{track.title}</strong><br /><small>{track.artist} · {track.genre || "No genre"}</small></span><button disabled={busy || !token} onClick={() => void remove(track.id)} style={{ ...button, background: "#8b3535" }}>Delete</button></div>)}
    </section>
    {message && <p role="status" style={{ marginTop: 18 }}>{message}</p>}
  </main>;
}
const field = { display: "block", width: "100%", marginTop: 6, padding: 11, border: "1px solid #cbd5ce", borderRadius: 8, boxSizing: "border-box" as const };
const button = { padding: "12px 18px", border: 0, borderRadius: 8, color: "white", background: "#174b37", fontWeight: 700, cursor: "pointer" as const };
