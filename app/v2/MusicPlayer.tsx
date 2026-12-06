"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./MusicPlayer.css";

type Track = { id: string; title: string; artist: string; genre: string; audioUrl: string; artworkUrl?: string | null };

function timeLabel(value: number) {
  if (!Number.isFinite(value) || value < 0) return "0:00";
  return `${Math.floor(value / 60)}:${Math.floor(value % 60).toString().padStart(2, "0")}`;
}

function Icon({ name }: { name: "play" | "pause" | "repeat" | "volume" | "share" }) {
  const paths = {
    play: <path d="M8 5.5v13L19 12z" />,
    pause: <><path d="M7 5h4v14H7z" /><path d="M15 5h4v14h-4z" /></>,
    repeat: <><path d="m17 2 4 4-4 4" /><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4" /><path d="M21 13v2a3 3 0 0 1-3 3H3" /></>,
    volume: <><path d="M4 10v4h4l5 4V6l-5 4z" /><path d="M17 9a5 5 0 0 1 0 6M19 5a10 10 0 0 1 0 14" /></>,
    share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.7 10.6 6.6-4.2M8.7 13.4l6.6 4.2" /></>,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [current, setCurrent] = useState(0);
  const [volume, setVolume] = useState(0.75);
  const [repeat, setRepeat] = useState(false);
  const [portalReady, setPortalReady] = useState(false);
  const [shareMessage, setShareMessage] = useState("");

  const track = tracks[trackIndex];

  useEffect(() => { setPortalReady(true); }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/music/tracks")
      .then((response) => response.ok ? response.json() : [])
      .then((items: Track[]) => {
        if (!active) return;
        const availableTracks = Array.isArray(items) ? items : [];
        setTracks(availableTracks);
        const sharedTrackId = new URLSearchParams(window.location.search).get("track");
        if (sharedTrackId) {
          const sharedIndex = availableTracks.findIndex((item) => item.id === sharedTrackId);
          if (sharedIndex >= 0) setTrackIndex(sharedIndex);
        }
      })
      .catch(() => { if (active) setTracks([]); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    setCurrent(0);
    setDuration(0);
    setPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.load();
    }
  }, [trackIndex, track?.audioUrl]);

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio || !track) return;
    if (audio.paused) {
      try { await audio.play(); setPlaying(true); }
      catch { setPlaying(false); }
    } else { audio.pause(); setPlaying(false); }
  }

  function seek(value: number) {
    if (!audioRef.current) return;
    audioRef.current.currentTime = value;
    setCurrent(value);
  }

  function changeTrack(direction: number) {
    if (!tracks.length) return;
    setTrackIndex((index) => (index + direction + tracks.length) % tracks.length);
  }

  async function shareLink(url: string, title: string, message: string) {
    setShareMessage("");
    if (navigator.share) {
      try { await navigator.share({ title, text: message, url }); return; }
      catch (error) { if ((error as Error).name === "AbortError") return; }
    }
    try {
      await navigator.clipboard.writeText(url);
      setShareMessage("Link copied. Ready to share.");
    } catch { setShareMessage("Could not copy the link on this browser."); }
  }

  function shareCurrentTrack() {
    if (!track) return;
    const url = new URL(window.location.href);
    url.searchParams.set("track", track.id);
    url.hash = "music";
    void shareLink(url.toString(), `${track.title} — ${track.artist}`, `Listen to ${track.title} by ${track.artist} on Era Music.`);
  }

  function shareCollection() {
    const url = new URL(window.location.href);
    url.searchParams.delete("track");
    url.hash = "music";
    void shareLink(url.toString(), "Era Music", "Explore the music collection on my portfolio.");
  }

  return (
    <section id="music" className="rd-section rd-music-section" aria-labelledby="music-heading">
      <div className="rd-wrap">
        <div className="rd-section-head rd-music-heading" data-reveal>
          <div>
            <span className="rd-music-kicker">A little something outside product</span>
            <h2 id="music-heading" className="rd-display">Music</h2>
            <p>A few sounds from my world.</p>
            <button className="rd-music-share-collection" type="button" onClick={shareCollection}><Icon name="share" /> Share collection</button>
            {shareMessage && <p className="rd-share-status" role="status">{shareMessage}</p>}
          </div>
        </div>
        <div className={`rd-music-player${playing ? " is-playing" : ""}`} data-reveal>
          <div className="rd-music-hero">
            {track?.artworkUrl ? <img className="rd-music-cover-image" src={track.artworkUrl} alt={`Artwork for ${track.title}`} /> : <div className="rd-music-cover" role="img" aria-label="Era Music artwork"><span className="rd-cover-overline">AUDIO NOTES</span><strong>Era</strong><span className="rd-cover-sub">M U S I C</span><span className="rd-cover-disc" aria-hidden="true" /></div>}
            <div className="rd-music-intro">
              <span className="rd-music-label">Music collection</span>
              <h3>My Songs</h3>
              <p>{track ? `${track.title} · ${track.artist}` : "Music, ideas and little moments worth keeping."}</p>
              <button className="rd-music-main-play" type="button" onClick={togglePlayback} disabled={!track} aria-label={playing ? "Pause track" : "Play track"}><Icon name={playing ? "pause" : "play"} /></button>
            </div>
            <div className="rd-music-wave" aria-hidden="true">{Array.from({ length: 38 }, (_, i) => <i key={i} style={{ height: `${18 + ((i * 17 + 11) % 65)}%` }} />)}</div>
          </div>
          <div className="rd-track-table" role="table" aria-label="Music tracks">
            <div className="rd-track-row rd-track-head" role="row"><span role="columnheader">#</span><span role="columnheader">Title</span><span role="columnheader">Artist</span><span role="columnheader">Genre</span><span role="columnheader">Time</span></div>
            {tracks.length ? tracks.map((item, index) => <button key={item.id} className={`rd-track-row rd-track-item${trackIndex === index && playing ? " is-playing" : ""}`} type="button" onClick={() => { if (trackIndex === index) void togglePlayback(); else { setTrackIndex(index); setPlaying(true); } }} aria-label={`Play ${item.title}`}>
              <span className="rd-track-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="rd-track-title">{item.artworkUrl ? <img className="rd-track-thumb-image" src={item.artworkUrl} alt="" /> : <span className="rd-track-thumb" aria-hidden="true"><b>Era</b></span>}<span><strong>{item.title}</strong><small>{item.genre || "Track"}</small></span></span>
              <span className="rd-track-meta">{item.artist}</span><span className="rd-track-meta">{item.genre || "—"}</span><span className="rd-track-duration">{trackIndex === index ? timeLabel(duration) : "—"}</span>
            </button>) : <p className="rd-music-empty">New music is on the way.</p>}
          </div>
          {portalReady && createPortal(<div className={`rd-music-console${playing ? " is-playing" : ""}`}>
            <div className="rd-console-track"><span className="rd-console-thumb" aria-hidden="true">Era</span><span><strong>{track?.title || "No track selected"}</strong><small>{track ? track.artist : "Check back soon"}</small></span></div>
            <div className="rd-console-progress"><span>{timeLabel(current)} / {timeLabel(duration)}</span><input aria-label="Track progress" type="range" min="0" max={duration || 1} step="0.1" value={Math.min(current, duration || 1)} onChange={(event) => seek(Number(event.target.value))} style={{ "--music-progress": `${duration ? (current / duration) * 100 : 0}%` } as React.CSSProperties} /></div>
            <div className="rd-console-controls"><button type="button" disabled={!tracks.length} onClick={() => changeTrack(-1)} aria-label="Previous track">‹</button><button className="rd-console-play" type="button" disabled={!track} onClick={togglePlayback} aria-label={playing ? "Pause" : "Play"}><Icon name={playing ? "pause" : "play"} /></button><button type="button" disabled={!tracks.length} onClick={() => changeTrack(1)} aria-label="Next track">›</button><button className={repeat ? "active" : ""} type="button" onClick={() => setRepeat((value) => !value)} aria-label={repeat ? "Turn repeat off" : "Repeat track"}><Icon name="repeat" /></button><button type="button" disabled={!track} onClick={shareCurrentTrack} aria-label="Share current track"><Icon name="share" /></button></div>
            <div className="rd-console-volume"><Icon name="volume" /><input aria-label="Volume" type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => setVolume(Number(event.target.value))} style={{ "--music-progress": `${volume * 100}%` } as React.CSSProperties} /></div>
          </div>, document.body)}
          {track && <audio ref={audioRef} src={track.audioUrl} preload="metadata" loop={repeat} onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)} onTimeUpdate={(event) => setCurrent(event.currentTarget.currentTime)} onEnded={() => setPlaying(false)} onPause={() => setPlaying(false)} onPlay={() => setPlaying(true)} />}
          <p className="rd-music-demo-note">Music uploaded by Era. Visit Rough Space for more creative work.</p>
        </div>
      </div>
    </section>
  );
}
