# How BitterClip handles your recordings

Canonical HTML page: https://bitterclip.com/data-handling

Markdown version: https://bitterclip.com/data-handling.md

Current practice for the hosted service at https://app.bitterclip.com, operated
by SheetGenius, Inc. Our privacy policy (https://bitterclip.com/privacy) and
terms (https://bitterclip.com/terms) govern.

Last reviewed: December 10, 2026. Questions: hello@bitterclip.com.

## Where your data lives

| What | Where |
|---|---|
| App and database (accounts, transcripts, notes, search data) | Hetzner, United States |
| Recording files and exports, encrypted at rest | Amazon Web Services, United States |
| Transcription, speaker separation, face detection, live calls, rendering | Our own software on Amazon Web Services, United States |
| Playback, cached near viewers for speed | Amazon Web Services, including outside the US |
| Offsite database backups, encrypted | Amazon Web Services, United States |
| Sign-up, checkout and purchase events, with the plan and amount | Google Analytics |

## Outside AI providers

| Step | Receives | Provider | Where |
|---|---|---|---|
| Video, photo and text analysis; search | Video segments, frames, text | Google Vertex AI and OpenRouter | US |
| Episode summaries; the Agent's default model | Transcript text, notes, your messages | OpenAI | Not restricted to the US |
| The Agent's other models | Your messages and what the Agent reads | OpenRouter (Microsoft Azure, Google Vertex AI, CoreWeave or GMI Cloud) | US data centers, as listed by OpenRouter |
| Speaker matching | Short voice clips | pyannoteAI (France) | May be outside the US and EU |

## Retention and deletion

- We keep recordings until you delete them. Nothing is deleted automatically.
- Deleting a recording or project removes it from the app, search and connected
  assistants at once; its files are then removed in the background. Account
  deletion: app.bitterclip.com/account/delete.
- Most database backups are deleted within two weeks; one a week is kept for about
  six months.
- None of the AI model providers train on your data. Some keep it for a time
  under their own terms: OpenAI up to 30 days, Google up to 90 days for prompts
  its abuse filters flag, and GMI Cloud retains prompts.

## Who can access it

- Each account has one owner, who sees everything. Others are invited to
  individual projects as Editor, Reviewer or Viewer.
- AI assistants connect over OAuth as the person, with that person's access,
  and can be revoked in Settings.
- Playback links expire within 24 hours and download links within 15 minutes.
  Only the account owner can create a public share link to an export, and it
  expires within 14 days.
- A small number of SheetGenius staff can access accounts to provide support
  and run the service.

## Security

- HTTPS everywhere. Recording files and connected-service tokens are
  encrypted at rest.
- Sign-in with email and password or Google.

Need US-only processing, shorter retention or something else? Email us before
you upload. Related: privacy policy (https://bitterclip.com/privacy), terms
(https://bitterclip.com/terms), data deletion (https://bitterclip.com/data-deletion).
