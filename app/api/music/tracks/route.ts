import { NextRequest, NextResponse } from "next/server";
import { DeleteObjectCommand, GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const accountId = process.env.R2_ACCOUNT_ID;
const bucket = process.env.R2_BUCKET_NAME;
const accessKeyId = process.env.R2_ACCESS_KEY_ID;
const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
const publicBaseUrl = process.env.R2_PUBLIC_BASE_URL?.replace(/\/$/, "");
const adminToken = process.env.MUSIC_ADMIN_TOKEN;

function storage() {
  if (!accountId || !bucket || !accessKeyId || !secretAccessKey || !publicBaseUrl) {
    throw new Error("Music storage is not configured.");
  }
  return new S3Client({
    region: "auto",
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId, secretAccessKey },
  });
}

function isAdmin(request: NextRequest) {
  return Boolean(adminToken) && request.headers.get("x-music-admin-token") === adminToken;
}

type Track = { id: string; title: string; artist: string; genre: string; audioKey: string; artworkKey?: string; createdAt: string };

async function readTracks(client: S3Client): Promise<Track[]> {
  try {
    const result = await client.send(new GetObjectCommand({ Bucket: bucket, Key: "music/tracks.json" }));
    const raw = await result.Body?.transformToString();
    return raw ? JSON.parse(raw) as Track[] : [];
  } catch (error) {
    if ((error as { name?: string }).name === "NoSuchKey" || (error as { $metadata?: { httpStatusCode?: number } }).$metadata?.httpStatusCode === 404) return [];
    throw error;
  }
}

export async function GET() {
  try {
    const client = storage();
    const tracks = await readTracks(client);
    return NextResponse.json(tracks.map(({ audioKey, artworkKey, ...track }) => ({
      ...track,
      audioUrl: `${publicBaseUrl}/${audioKey}`,
      artworkUrl: artworkKey ? `${publicBaseUrl}/${artworkKey}` : null,
    })), { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } });
  } catch (error) {
    console.error("Music listing failed:", error);
    return NextResponse.json({ error: "Music is temporarily unavailable." }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  if (!isAdmin(request)) return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  try {
    const form = await request.formData();
    const title = String(form.get("title") || "").trim();
    const artist = String(form.get("artist") || "").trim();
    const genre = String(form.get("genre") || "").trim();
    const audio = form.get("audio");
    const artwork = form.get("artwork");
    if (!title || !artist || !(audio instanceof File)) return NextResponse.json({ error: "Title, artist and an audio file are required." }, { status: 400 });
    if (!audio.type.startsWith("audio/") || audio.size > 30 * 1024 * 1024) return NextResponse.json({ error: "Audio must be a supported audio file under 30 MB." }, { status: 400 });
    if (artwork instanceof File && (!artwork.type.startsWith("image/") || artwork.size > 5 * 1024 * 1024)) return NextResponse.json({ error: "Artwork must be an image under 5 MB." }, { status: 400 });

    const client = storage();
    const id = crypto.randomUUID();
    const audioExt = audio.name.split(".").pop()?.replace(/[^a-zA-Z0-9]/g, "") || "mp3";
    const audioKey = `music/audio/${id}.${audioExt}`;
    await client.send(new PutObjectCommand({ Bucket: bucket, Key: audioKey, Body: Buffer.from(await audio.arrayBuffer()), ContentType: audio.type }));
    let artworkKey: string | undefined;
    if (artwork instanceof File && artwork.size > 0) {
      const imageExt = artwork.name.split(".").pop()?.replace(/[^a-zA-Z0-9]/g, "") || "jpg";
      artworkKey = `music/artwork/${id}.${imageExt}`;
      await client.send(new PutObjectCommand({ Bucket: bucket, Key: artworkKey, Body: Buffer.from(await artwork.arrayBuffer()), ContentType: artwork.type }));
    }
    const tracks = await readTracks(client);
    const track: Track = { id, title, artist, genre, audioKey, artworkKey, createdAt: new Date().toISOString() };
    tracks.push(track);
    await client.send(new PutObjectCommand({ Bucket: bucket, Key: "music/tracks.json", Body: JSON.stringify(tracks), ContentType: "application/json", CacheControl: "no-store" }));
    return NextResponse.json({ ok: true, track: { id, title, artist, genre } }, { status: 201 });
  } catch (error) {
    console.error("Music upload failed:", error);
    return NextResponse.json({ error: "Upload failed. Check the storage configuration and try again." }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  if (!isAdmin(request)) return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  try {
    const id = new URL(request.url).searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Track ID is required." }, { status: 400 });
    const client = storage();
    const tracks = await readTracks(client);
    const target = tracks.find((track) => track.id === id);
    if (!target) return NextResponse.json({ error: "Track not found." }, { status: 404 });
    await client.send(new DeleteObjectCommand({ Bucket: bucket, Key: target.audioKey }));
    if (target.artworkKey) await client.send(new DeleteObjectCommand({ Bucket: bucket, Key: target.artworkKey }));
    await client.send(new PutObjectCommand({ Bucket: bucket, Key: "music/tracks.json", Body: JSON.stringify(tracks.filter((track) => track.id !== id)), ContentType: "application/json", CacheControl: "no-store" }));
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Music delete failed:", error);
    return NextResponse.json({ error: "Could not delete this track." }, { status: 500 });
  }
}
