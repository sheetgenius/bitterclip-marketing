# How BitterClip handles your recordings

Canonical HTML page: https://bitterclip.com/data-handling

Markdown version: https://bitterclip.com/data-handling.md

This page describes what the hosted BitterClip service at
https://app.bitterclip.com does today with recordings and the data made from
them: what we keep, where it lives, which outside services see it, how long it
stays and who can open it.

It describes current practice, not a contract. Our privacy policy
(https://bitterclip.com/privacy) and terms (https://bitterclip.com/terms)
govern. BitterClip is operated by SheetGenius, Inc.
(https://company.sheetgenius.com).

Last reviewed: December 2, 2026. Questions: hello@bitterclip.com.

## The short version

- Recording files are stored in Amazon S3 in Oregon (AWS us-west-2). The app and
  its database run on servers in Hillsboro, Oregon.
- Transcription, speaker separation and most media analysis run on our own code
  in AWS us-west-2. Some steps send transcript text, frames or short video
  segments to outside AI providers, listed below. Not all of them limit
  processing to the US.
- Database backups, which include transcripts, are copied to a server in Germany
  and to Cloudflare R2. Not every copy of your data stays in the US.
- We keep recordings until you delete them. Deleting removes them from the app
  right away; regular database backups age out within about six months.
- Access is per project. The account owner sees everything; other people see
  only the projects they are invited to. AI assistants you connect act with your
  access.
- We do not train AI models on your content and we do not sell it. We do not
  currently hold SOC 2, ISO 27001 or similar certifications.

## What we keep

- **Originals.** The file you upload or import (video, audio or photo), as
  received. Metadata inside the file, such as device or location tags, stays
  with it; we do not strip it.
- **Playable copies.** A streaming preview, poster and thumbnail images, still
  frames, an audio copy used for transcription, and a waveform. Some audio
  formats also get a converted copy of the original.
- **Transcript.** Every word with its timing, speaker labels, and the names you
  give speakers.
- **On-screen notes.** Short text descriptions of what is visible over time,
  including text read from the screen.
- **Search data.** Passages of transcript and notes, with numeric embeddings
  used to search by meaning. Stored in our database.
- **People data.** Where people appear in the frame (boxes, without names).
  Voice profiles (numeric voiceprints) used to recognize recurring speakers.
  Face crops and face embeddings only in projects where face recognition is
  turned on.
- **Summaries.** Generated Episode descriptions and chapters, titles and, where
  enabled, photo descriptions.
- **Your work.** Episodes, Clips, saved Moments, edits, and the video files you
  export.
- **Agent conversations.** Your messages to the built-in Agent and the tool
  calls and results it used to answer.
- **Account records.** Name, email, sign-in events, billing and usage records,
  email delivery records, and tokens for services you connect (stored
  encrypted).

## Where it is stored and processed

Storage location and processing location are listed separately: a US storage
bucket does not by itself mean every step happens in the US.

- **App, background jobs and database** (Hetzner Cloud, Hillsboro, Oregon, USA).
  The database holds account data, transcripts, on-screen notes, search data,
  people data and Agent conversations.
- **Recording files, playable copies and exports** (Amazon S3, US West
  (Oregon)). Encrypted at rest (AES-256). Not replicated to other regions.
- **Media processing** (AWS Lambda, US West (Oregon)). Our own code and models:
  live Studio calls (our own LiveKit and TURN servers), transcription, speaker
  separation, previews, frames, person and face detection, and rendering
  exports.
- **Playback and downloads** (Amazon CloudFront (cdn.bitterclip.com)). Each link
  is signed and short-lived: up to 24 hours for playback, 15 minutes for
  downloads. CloudFront caches media at edge locations near the viewer, which
  can be outside the US.
- **Temporary working copies** (App server and AWS us-west-2). The app server
  keeps a working cache of recording files for up to 7 days. Processing runs use
  temporary disk that is discarded after each run. Intermediate files in S3 are
  deleted automatically after 1 to 30 days.
- **Database backups** (Cloudflare R2 and Hetzner Storage Box, Falkenstein,
  Germany). Taken every six hours. Cloudflare chooses where R2 stores them; we
  have not restricted that to the US. Backups hold the database, including
  transcripts and notes, but not recording files.
- **Logs** (App server and AWS us-west-2). Application logs stay on the app
  server and rotate by size (about 30 MB per service). CDN access logs are kept
  in S3 for 90 days. Processing logs are kept in AWS CloudWatch for 7 to 30
  days. We do not send logs or errors to a third-party monitoring service.
- **Email** (Twilio SendGrid). Account and notification emails, which can
  include project and recording names. SendGrid stores email activity in the US.
- **Analytics** (Google Analytics). Runs on bitterclip.com and on app pages. It
  receives page addresses, page titles (which can include the names of projects
  and recordings) and sign-up and checkout events.
- **Support chat** (BitterDesk, run by SheetGenius). When you open support in
  the app, the widget identifies your account so we can answer.

## Outside AI services

These are the steps where recording content or data made from it leaves the
infrastructure we run. Everything not listed here runs on infrastructure we
operate in Oregon.

- **On-screen notes.** Sent: A soundless, reduced copy of each video segment and
  the nearby transcript. Processed by: Google Gemini on Vertex AI, US endpoint.
  If it is unavailable: Anthropic Claude through OpenRouter, pinned to Google
  Vertex AI's US endpoint with no fallback.
- **Reading text on screen.** Sent: Up to 64 still frames per segment. Processed
  by: Anthropic Claude through OpenRouter, pinned to Google Vertex AI's US
  endpoint with no fallback.
- **Titles, thumbnails and search embeddings.** Sent: Text, and candidate still
  frames when choosing a thumbnail. Face crops for grouping review, only where
  face recognition is on. Processed by: Google Gemini on Vertex AI in the US.
- **Episode summaries.** Sent: Transcript text, on-screen notes and speaker
  names. Processed by: OpenAI API. Not restricted to the US.
- **Built-in Agent.** Sent: Your messages and what the Agent reads to answer:
  transcript passages, notes and sampled frames. Processed by: The model you
  choose. The default, GPT-6.2 Sol, runs on the OpenAI API, not restricted to
  the US. The others go through OpenRouter to one named provider each, with no
  fallback: Microsoft Azure (US), Google Vertex AI (US), CoreWeave or GMI Cloud.
- **Speaker matching.** Sent: Short voice clips, for multi-camera folders and
  voice profiles on some older recordings. Processed by: pyannoteAI, a French
  company. Processing may happen outside the US and the EU.
- **Photo descriptions.** Sent: The photo, where photo descriptions are enabled.
  Processed by: GLM through OpenRouter on zero-retention US endpoints, or Gemini
  or Claude on Google Vertex AI in the US.
- **Generated music and sound.** Sent: Text prompts only, never your recordings.
  Processed by: ElevenLabs and Google Lyria.

### Training and provider retention

- Google does not use this data to train its models. Vertex AI may cache
  requests for up to 24 hours and may keep prompts that its abuse classifiers
  flag for up to 90 days, within the US. This applies to Gemini calls and to
  Claude calls routed to Google Vertex AI.
- OpenAI does not train on API data by default. It keeps abuse-monitoring logs,
  which can include prompts and outputs, for up to 30 days, or longer where the
  law or preventing harm requires. Episode-summary responses also stay stored at
  OpenAI for its default 30 days. We have not chosen an OpenAI processing
  region.
- OpenRouter says it does not store request content unless an account opts in to
  logging, and it keeps request metadata. For the processing steps above, every
  request asks for zero-retention providers that collect no data, and names one
  US endpoint with no fallback.
- For the Agent's other models: Microsoft Azure (US) and CoreWeave are listed as
  not training on and not retaining prompts. GMI Cloud is listed as not training
  on prompts but retaining them. Google Vertex AI is as described above.
- pyannoteAI says it never trains on customer audio, deletes uploaded audio
  within 48 hours and deletes results after 24 hours.
- If you connect Claude, ChatGPT or another assistant to BitterClip, what it
  reads is handled by that provider under your agreement with them.

## How long we keep it, and what deletion does

- **By default.** We keep recordings and everything made from them until you
  delete them. We do not delete content automatically, and there is no
  per-account retention setting today.
- **Deleting a recording.** It disappears from the app, from search and from
  connected assistants immediately. Its files, playable copies, transcript,
  on-screen notes, search data, and the frames and detections made from it are
  then removed by background jobs. Episodes made only from it are deleted with
  their exports. An Episode that also uses other recordings loses that footage,
  but exports already rendered from it remain until you delete that Episode. The
  app lists what will be deleted or changed before you confirm. If an export is
  still rendering or processing is still settling, it asks you to try again once
  that finishes.
- **Deleting a project.** Deletes everything in it: recordings, Episodes, Clips
  and exports. There is no recycle bin.
- **Deleting your account.** Use app.bitterclip.com/account/delete, or email us
  from the address on the account. If paid processing is still in progress,
  deletion is refused until it settles.

### What can remain after deletion

- Database backups are kept for up to about six months: every six hours for the
  last 48 hours, then daily for a week, weekly for four weeks and monthly for
  six months. We do not edit backups to remove single items; deleted data leaves
  as backups age out. Some older database copies from before a June 2026 server
  move, and a few backups from retired servers, are kept with no expiry date for
  now.
- Signed links already issued keep working until they expire: up to 24 hours for
  playback, and up to 14 days for public share links.
- CDN access logs (90 days) and processing logs (up to 30 days) can still
  contain identifiers of deleted items until they expire.
- Data already sent to an outside provider is kept under that provider's policy,
  such as up to 30 days at OpenAI, or up to 90 days for prompts flagged by
  Google's abuse classifiers.
- Anything you published to YouTube or another connected service stays there
  until you remove it there.
- Imports are copies. Deleting a recording in BitterClip does not touch the
  original in Zoom or Google Drive, and deleting the original there does not
  delete BitterClip's copy.

## Who can access it

- **Accounts and projects.** Every BitterClip account has one owner, who can see
  and manage everything in it. Other people get access one project at a time, by
  email invitation from the owner, as an Editor, Reviewer or Viewer. There are
  no organization-wide admin roles, groups, SAML single sign-on or SCIM
  provisioning today.
- **What roles can do.** Every role can watch, search and download the
  recordings and exports in its projects. Editors can also add recordings and
  make Episodes and Clips. Only the owner can invite people and publish to
  connected channels.
- **Search.** Search covers every project you can open, and never a project you
  cannot.
- **AI assistants.** Claude, ChatGPT and other assistants connect over OAuth as
  you, with your access and no more. Their tokens expire after 30 days and can
  be renewed for up to 90; you can revoke them in Settings. The account owner
  can also create an account API token, which acts with the owner's full access.
  The built-in Agent works with the access of the person using it.
- **Links.** Playback and download links are signed and short-lived. Speaker
  pictures and face crops shown in the app use signed image links that do not
  expire while the picture exists. A public share link to an exported video lets
  anyone with the link watch and download it for 7 days by default, at most 14;
  it cannot be revoked early today. Upload links let someone without an account
  add files to one project for 7 days without seeing anything in it.
  Frame-sample pages that the Agent or a connected assistant creates are links
  that last 7 days. Removing someone from a project stops new access at once;
  links they already opened keep working until they expire.
- **SheetGenius staff.** Two staff accounts can open any BitterClip account in
  the app, with the owner's permissions. A small number of engineers can reach
  the production servers, database and storage directly. We use this access to
  run the service, fix problems and answer support requests. Staff access to an
  individual account is not logged today.

## Deployment options

BitterClip is available only as the hosted service described on this page, in
the locations above. We do not offer deployment into your own cloud account or
data center today, and there is no single-tenant option.

If you need every step processed in the US, a shorter retention period or a
self-hosted setup, email us before you upload and we will tell you exactly what
applies.

## Security basics

- Traffic to bitterclip.com, the app and media uses HTTPS.
- Files in S3 are encrypted at rest. Tokens for connected services are encrypted
  in the database.
- People sign in with email and password or with Google. Assistants connect with
  OAuth.
- There is no built-in multi-factor authentication, self-service password reset
  or session sign-out from other devices today. If you sign in with Google, your
  Google account's own protections apply.
- We do not currently hold SOC 2, ISO 27001 or similar certifications.

## Related pages

- Privacy policy: https://bitterclip.com/privacy
- Terms: https://bitterclip.com/terms
- Data deletion: https://bitterclip.com/data-deletion
