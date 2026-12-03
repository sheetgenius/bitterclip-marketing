# How BitterClip handles your recordings

Canonical HTML page: https://bitterclip.com/data-handling

Markdown version: https://bitterclip.com/data-handling.md

Current practice for the hosted service at https://app.bitterclip.com, operated
by SheetGenius, Inc. Our privacy policy (https://bitterclip.com/privacy) and
terms (https://bitterclip.com/terms) govern.

Last reviewed: December 3, 2026. Questions: hello@bitterclip.com.

## Where your data lives

| What | Where |
|---|---|
| App and database (accounts, transcripts, notes, search data) | Hetzner, Hillsboro, Oregon, US |
| Recording files and exports, encrypted at rest | Amazon S3, Oregon (us-west-2) |
| Transcription, speaker separation, face detection, live calls, rendering | Our own code on AWS, Oregon (us-west-2) |
| Playback through signed links; copies may be cached near viewers | Amazon CloudFront, including outside the US |
| Database backups every 6 hours (no recording files) | Cloudflare R2 (region not restricted) and Hetzner, Germany |
| Site and app analytics; page titles can include project names | Google Analytics |

## Outside AI providers

| Step | Receives | Provider | Where |
|---|---|---|---|
| Video, photo and text analysis; search | Video segments, frames, text | Google Vertex AI (Gemini, and Claude via OpenRouter); GLM via OpenRouter for some photo descriptions | US |
| Episode summaries; the Agent's default model | Transcript text, notes, your messages | OpenAI | Not restricted to the US |
| The Agent's other models | Your messages and what the Agent reads | Via OpenRouter: Microsoft Azure (US), Google Vertex AI (US), CoreWeave or GMI Cloud | US data centers, as listed by OpenRouter |
| Speaker matching | Short voice clips | pyannoteAI (France) | May be outside the US and EU |

## Retention and deletion

- We keep recordings until you delete them. Nothing is deleted automatically.
- Deleting a recording or project removes it from the app, search and connected
  assistants at once; its files and derived data are then removed by background
  jobs. Account deletion: app.bitterclip.com/account/delete.
- Database backups age out within about six months. A few copies from retired
  servers have no expiry date yet.
- Outside providers keep data under their own terms: OpenAI up to 30 days,
  Google up to 90 days for prompts its abuse filters flag, and GMI Cloud retains
  prompts. None of the model providers train on it.

## Who can access it

- Each account has one owner, who sees everything. Others are invited to
  individual projects as Editor, Reviewer or Viewer. There is no SSO, SCIM or
  organization admin role yet.
- AI assistants connect over OAuth as the person, with that person's access,
  and can be revoked in Settings. An owner can also create an API token with
  full account access.
- Playback links expire within 24 hours and download links within 15 minutes.
  Only the account owner can create a public share link to an export; it lasts
  up to 14 days and cannot be revoked early. Speaker pictures and face crops use links that do not expire.
- Two SheetGenius staff accounts can open any account to provide support, and a
  few engineers have direct production access. Staff access to an account is
  not logged yet.

## Security

- HTTPS everywhere. Recording files and connected-service tokens are encrypted
  at rest.
- Sign-in with email and password or Google. No built-in multi-factor
  authentication yet.
- Hosted only: no self-hosted or single-tenant option.
- No SOC 2 or ISO 27001 certification.

Need US-only processing, shorter retention or something else? Email us before
you upload. Related: privacy policy (https://bitterclip.com/privacy), terms
(https://bitterclip.com/terms), data deletion (https://bitterclip.com/data-deletion).
