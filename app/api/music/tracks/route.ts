import { createHmac } from "node:crypto";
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
  if (!accountId || !bucket || !accessKeyId || !secretAccessKey || !publicBaseUrl) throw new Error("Music storage is not configured.");
  return new S3Client({ region: "auto", endpoint: "https://" + accountId + ".r2.cloudflarestorage.com", credentials: { accessKeyId, secretAccessKey } });
}
function isAdmin(request: NextRequest) { return Boolean(adminToken) && request.headers.get("x-music-admin-token") === adminToken; }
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
function hmac(key: Buffer | string, value: string): Buffer { return createHmac("sha256", key).update(value, "utf8").digest(); }
function presignedPutUrl(key: string) {
  if (!accountId || !bucket || !accessKeyId || !secretAccessKey) throw new Error("Music storage is not configured.");
  const host = accountId + ".r2.cloudflarestorage.com";
  const path = "/" + bucket + "/" + key.split("/").map(encodeURIComponent).join("/");
  const amzDate = new Date().toISOString().replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.slice(0, 8);
  const scope = dateStamp + "/auto/s3/aws4_request";
  const params = new URLSearchParams({ "X-Amz-Algorithm": "AWS4-HMAC-SHA256", "X-Amz-Credential": accessKeyId + "/" + scope, "X-Amz-Date": amzDate, "X-Amz-Expires": "600", "X-Amz-SignedHeaders": "host" });
  const canonicalQuery = Array.from(params.entries()).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => encodeURIComponent(k) + "=" + encodeURIComponent(v)).join("&");
  const canonicalRequest = ["PUT", path, canonicalQuery, "host:" + host + "\n", "host", "UNSIGNED-PAYLOAD"].join("\n");
  const stringToSign = ["AWS4-HMAC-SHA256", amzDate, scope, createHmac("sha256", hmac(hmac(hmac("AWS4" + secretAccessKey, dateStamp), "auto"), "s3")).update(canonicalRequest, "utf8").digest("hex")].join("\n");
  const signingKey = hmac(hmac(hmac(hmac("AWS4" + secretAccessKey, dateStamp), "auto"), "s3"), "aws4_request");
  const signature = createHmac("sha256", signingKey).update(stringToSign, "utf8").digest("hex");
  return "https://" + host + path + "?" + canonicalQuery + "&X-Amz-Signature=" + signature;
}
export async function GET() {
  try {
    const tracks = await readTracks(storage());
    return NextResponse.json(tracks.map(({ audioKey, artworkKey, ...track }) => ({ ...track, audioUrl: publicBaseUrl + "/" + audioKey, artworkUrl: artworkKey ? publicBaseUrl + "/" + artworkKey : null })), { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } });
  } catch (error) {
    console.error("Music listing failed:", error);
    return NextResponse.json({ error: "Music is temporarily unavailable." }, { status: 503 });
  }
}
export async function POST(request: NextRequest) {
  if (!isAdmin(request)) return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  try {
    const body = await request.json();
    if (body.action === "presign") {
      const audioName = String(body.audioName || ""), audioType = String(body.audioType || ""), audioSize = Number(body.audioSize);
      const artworkName = String(body.artworkName || ""), artworkType = String(body.artworkType || ""), artworkSize = Number(body.artworkSize || 0);
      if (!audioName || !audioType.startsWith("audio/") || !Number.isFinite(audioSize) || audioSize <= 0 || audioSize > 30 * 1024 * 1024) return NextResponse.json({ error: "Audio must be a supported audio file under 30 MB." }, { status: 400 });
      if (artworkName && (!artworkType.startsWith("image/") || !Number.isFinite(artworkSize) || artworkSize <= 0 || artworkSize > 5 * 1024 * 1024)) return NextResponse.json({ error: "Artwork must be an image under 5 MB." }, { status: 400 });
      const id = crypto.randomUUID();
      const audioExt = audioName.split(".").pop()?.replace(/[^a-zA-Z0-9]/g, "") || "mp3";
      const artworkExt = artworkName.split(".").pop()?.replace(/[^a-zA-Z0-9]/g, "") || "jpg";
      const audioKey = "music/audio/" + id + "." + audioExt;
      const artworkKey = artworkName ? "music/artwork/" + id + "." + artworkExt : undefined;
      return NextResponse.json({ id, audioKey, artworkKey, audioUploadUrl: presignedPutUrl(audioKey), artworkUploadUrl: artworkKey ? presignedPutUrl(artworkKey) : null });
    }
    if (body.action === "publish") {
      const { id, title, artist, genre = "", audioKey, artworkKey } = body;
      if (typeof id !== "string" || !/^[0-9a-f-]{36}$/i.test(id) || typeof title !== "string" || !title.trim() || title.length > 100 || typeof artist !== "string" || !artist.trim() || artist.length > 100 || typeof genre !== "string" || genre.length > 60 || typeof audioKey !== "string" || !audioKey.startsWith("music/audio/" + id + ".") || (artworkKey && (typeof artworkKey !== "string" || !artworkKey.startsWith("music/artwork/" + id + "."))) ) return NextResponse.json({ error: "Track details are invalid." }, { status: 400 });
      const client = storage(), tracks = await readTracks(client);
      if (tracks.some((track) => track.id === id)) return NextResponse.json({ error: "This track has already been published." }, { status: 409 });
      const track: Track = { id, title: title.trim(), artist: artist.trim(), genre: genre.trim(), audioKey, artworkKey, createdAt: new Date().toISOString() };
      tracks.push(track);
      await client.send(new PutObjectCommand({ Bucket: bucket, Key: "music/tracks.json", Body: JSON.stringify(tracks), ContentType: "application/json", CacheControl: "no-store" }));
      return NextResponse.json({ ok: true, track: { id, title: track.title, artist: track.artist, genre: track.genre } }, { status: 201 });
    }
    return NextResponse.json({ error: "Unknown upload action." }, { status: 400 });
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
    const client = storage(), tracks = await readTracks(client), target = tracks.find((track) => track.id === id);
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
