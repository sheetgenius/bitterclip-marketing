<script setup lang="ts">
// /data-handling - what the hosted BitterClip service does with recordings today:
// what it keeps, where each copy lives, which outside services receive what, how
// long data stays, and who can open it. Every claim here is backed by an evidence
// table in the private product repository; re-verify a claim against the running
// service before changing it. Keep public/data-handling.md in step with this page.
useHead({
  title: 'BitterClip - Data handling',
  meta: [
    {
      name: 'description',
      content: 'What BitterClip keeps, where recordings and transcripts are stored and processed, which AI providers see what, how long data is kept, and who can access it.',
    },
    { property: 'og:title', content: 'BitterClip - Data handling' },
    {
      property: 'og:description',
      content: 'Storage and processing locations, AI providers, retention, deletion and access for the hosted BitterClip service.',
    },
    { property: 'og:url', content: 'https://bitterclip.com/data-handling' },
    { name: 'twitter:title', content: 'BitterClip - Data handling' },
    {
      name: 'twitter:description',
      content: 'Storage and processing locations, AI providers, retention, deletion and access for the hosted BitterClip service.',
    },
  ],
  link: [
    { rel: 'canonical', href: 'https://bitterclip.com/data-handling' },
    { rel: 'alternate', type: 'text/markdown', href: 'https://bitterclip.com/data-handling.md', title: 'BitterClip data handling Markdown' },
  ],
})

const lastReviewed = 'December 2, 2026'

const summary = [
  'Recording files are stored in Amazon S3 in Oregon (AWS us-west-2). The app and its database run on servers in Hillsboro, Oregon.',
  'Transcription, speaker separation and most media analysis run on our own code in AWS us-west-2. Some steps send transcript text, frames or short video segments to outside AI providers, listed below. Not all of them limit processing to the US.',
  'Database backups, which include transcripts, are copied to a server in Germany and to Cloudflare R2. Not every copy of your data stays in the US.',
  'We keep recordings until you delete them. Deleting removes them from the app right away; regular database backups age out within about six months.',
  'Access is per project. The account owner sees everything; other people see only the projects they are invited to. AI assistants you connect act with your access.',
  'We do not train AI models on your content and we do not sell it. We do not currently hold SOC 2, ISO 27001 or similar certifications.',
]

const kept = [
  { name: 'Originals', text: 'The file you upload or import (video, audio or photo), as received. Metadata inside the file, such as device or location tags, stays with it; we do not strip it.' },
  { name: 'Playable copies', text: 'A streaming preview, poster and thumbnail images, still frames, an audio copy used for transcription, and a waveform. Some audio formats also get a converted copy of the original.' },
  { name: 'Transcript', text: 'Every word with its timing, speaker labels, and the names you give speakers.' },
  { name: 'On-screen notes', text: 'Short text descriptions of what is visible over time, including text read from the screen.' },
  { name: 'Search data', text: 'Passages of transcript and notes, with numeric embeddings used to search by meaning. Stored in our database.' },
  { name: 'People data', text: 'Where people appear in the frame (boxes, without names). Voice profiles (numeric voiceprints) used to recognize recurring speakers. Face crops and face embeddings only in projects where face recognition is turned on.' },
  { name: 'Summaries', text: 'Generated Episode descriptions and chapters, titles and, where enabled, photo descriptions.' },
  { name: 'Your work', text: 'Episodes, Clips, saved Moments, edits, and the video files you export.' },
  { name: 'Agent conversations', text: 'Your messages to the built-in Agent and the tool calls and results it used to answer.' },
  { name: 'Account records', text: 'Name, email, sign-in events, billing and usage records, email delivery records, and tokens for services you connect (stored encrypted).' },
]

const locations = [
  { name: 'App, background jobs and database', where: 'Hetzner Cloud, Hillsboro, Oregon, USA', text: 'The database holds account data, transcripts, on-screen notes, search data, people data and Agent conversations.' },
  { name: 'Recording files, playable copies and exports', where: 'Amazon S3, US West (Oregon)', text: 'Encrypted at rest (AES-256). Not replicated to other regions.' },
  { name: 'Media processing', where: 'AWS Lambda, US West (Oregon)', text: 'Our own code and models: live Studio calls (our own LiveKit and TURN servers), transcription, speaker separation, previews, frames, person and face detection, and rendering exports.' },
  { name: 'Playback and downloads', where: 'Amazon CloudFront (cdn.bitterclip.com)', text: 'Each link is signed and short-lived: up to 24 hours for playback, 15 minutes for downloads. CloudFront caches media at edge locations near the viewer, which can be outside the US.' },
  { name: 'Temporary working copies', where: 'App server and AWS us-west-2', text: 'The app server keeps a working cache of recording files for up to 7 days. Processing runs use temporary disk that is discarded after each run. Intermediate files in S3 are deleted automatically after 1 to 30 days.' },
  { name: 'Database backups', where: 'Cloudflare R2 and Hetzner Storage Box, Falkenstein, Germany', text: 'Taken every six hours. Cloudflare chooses where R2 stores them; we have not restricted that to the US. Backups hold the database, including transcripts and notes, but not recording files.' },
  { name: 'Logs', where: 'App server and AWS us-west-2', text: 'Application logs stay on the app server and rotate by size (about 30 MB per service). CDN access logs are kept in S3 for 90 days. Processing logs are kept in AWS CloudWatch for 7 to 30 days. We do not send logs or errors to a third-party monitoring service.' },
  { name: 'Email', where: 'Twilio SendGrid', text: 'Account and notification emails, which can include project and recording names. SendGrid stores email activity in the US.' },
  { name: 'Analytics', where: 'Google Analytics', text: 'Runs on bitterclip.com and on app pages. It receives page addresses, page titles (which can include the names of projects and recordings) and sign-up and checkout events.' },
  { name: 'Support chat', where: 'BitterDesk, run by SheetGenius', text: 'When you open support in the app, the widget identifies your account so we can answer.' },
]

const providers = [
  { step: 'On-screen notes', sent: 'A soundless, reduced copy of each video segment and the nearby transcript.', by: 'Google Gemini on Vertex AI, US endpoint. If it is unavailable: Anthropic Claude through OpenRouter, pinned to Google Vertex AI\'s US endpoint with no fallback.' },
  { step: 'Reading text on screen', sent: 'Up to 64 still frames per segment.', by: 'Anthropic Claude through OpenRouter, pinned to Google Vertex AI\'s US endpoint with no fallback.' },
  { step: 'Titles, thumbnails and search embeddings', sent: 'Text, and candidate still frames when choosing a thumbnail. Face crops for grouping review, only where face recognition is on.', by: 'Google Gemini on Vertex AI in the US.' },
  { step: 'Episode summaries', sent: 'Transcript text, on-screen notes and speaker names.', by: 'OpenAI API. Not restricted to the US.' },
  { step: 'Built-in Agent', sent: 'Your messages and what the Agent reads to answer: transcript passages, notes and sampled frames.', by: 'The model you choose. The default, GPT-6.2 Sol, runs on the OpenAI API, not restricted to the US. The others go through OpenRouter to one named provider each, with no fallback: Microsoft Azure (US), Google Vertex AI (US), CoreWeave or GMI Cloud.' },
  { step: 'Speaker matching', sent: 'Short voice clips, for multi-camera folders and voice profiles on some older recordings.', by: 'pyannoteAI, a French company. Processing may happen outside the US and the EU.' },
  { step: 'Photo descriptions', sent: 'The photo, where photo descriptions are enabled.', by: 'GLM through OpenRouter on zero-retention US endpoints, or Gemini or Claude on Google Vertex AI in the US.' },
  { step: 'Generated music and sound', sent: 'Text prompts only, never your recordings.', by: 'ElevenLabs and Google Lyria.' },
]

const providerTerms = [
  'Google does not use this data to train its models. Vertex AI may cache requests for up to 24 hours and may keep prompts that its abuse classifiers flag for up to 90 days, within the US. This applies to Gemini calls and to Claude calls routed to Google Vertex AI.',
  'OpenAI does not train on API data by default. It keeps abuse-monitoring logs, which can include prompts and outputs, for up to 30 days, or longer where the law or preventing harm requires. Episode-summary responses also stay stored at OpenAI for its default 30 days. We have not chosen an OpenAI processing region.',
  'OpenRouter says it does not store request content unless an account opts in to logging, and it keeps request metadata. For the processing steps above, every request asks for zero-retention providers that collect no data, and names one US endpoint with no fallback.',
  'For the Agent\'s other models: Microsoft Azure (US) and CoreWeave are listed as not training on and not retaining prompts. GMI Cloud is listed as not training on prompts but retaining them. Google Vertex AI is as described above.',
  'pyannoteAI says it never trains on customer audio, deletes uploaded audio within 48 hours and deletes results after 24 hours.',
  'If you connect Claude, ChatGPT or another assistant to BitterClip, what it reads is handled by that provider under your agreement with them.',
]

const deletion = [
  { name: 'By default', text: 'We keep recordings and everything made from them until you delete them. We do not delete content automatically, and there is no per-account retention setting today.' },
  { name: 'Deleting a recording', text: 'It disappears from the app, from search and from connected assistants immediately. Its files, playable copies, transcript, on-screen notes, search data, and the frames and detections made from it are then removed by background jobs. Episodes made only from it are deleted with their exports. An Episode that also uses other recordings loses that footage, but exports already rendered from it remain until you delete that Episode. The app lists what will be deleted or changed before you confirm. If an export is still rendering or processing is still settling, it asks you to try again once that finishes.' },
  { name: 'Deleting a project', text: 'Deletes everything in it: recordings, Episodes, Clips and exports. There is no recycle bin.' },
  { name: 'Deleting your account', text: 'Use app.bitterclip.com/account/delete, or email us from the address on the account. If paid processing is still in progress, deletion is refused until it settles.' },
]

const residual = [
  'Database backups are kept for up to about six months: every six hours for the last 48 hours, then daily for a week, weekly for four weeks and monthly for six months. We do not edit backups to remove single items; deleted data leaves as backups age out. Some older database copies from before a June 2026 server move, and a few backups from retired servers, are kept with no expiry date for now.',
  'Signed links already issued keep working until they expire: up to 24 hours for playback, and up to 14 days for public share links.',
  'CDN access logs (90 days) and processing logs (up to 30 days) can still contain identifiers of deleted items until they expire.',
  'Data already sent to an outside provider is kept under that provider\'s policy, such as up to 30 days at OpenAI, or up to 90 days for prompts flagged by Google\'s abuse classifiers.',
  'Anything you published to YouTube or another connected service stays there until you remove it there.',
  'Imports are copies. Deleting a recording in BitterClip does not touch the original in Zoom or Google Drive, and deleting the original there does not delete BitterClip\'s copy.',
]

const access = [
  { name: 'Accounts and projects', text: 'Every BitterClip account has one owner, who can see and manage everything in it. Other people get access one project at a time, by email invitation from the owner, as an Editor, Reviewer or Viewer. There are no organization-wide admin roles, groups, SAML single sign-on or SCIM provisioning today.' },
  { name: 'What roles can do', text: 'Every role can watch, search and download the recordings and exports in its projects. Editors can also add recordings and make Episodes and Clips. Only the owner can invite people and publish to connected channels.' },
  { name: 'Search', text: 'Search covers every project you can open, and never a project you cannot.' },
  { name: 'AI assistants', text: 'Claude, ChatGPT and other assistants connect over OAuth as you, with your access and no more. Their tokens expire after 30 days and can be renewed for up to 90; you can revoke them in Settings. The account owner can also create an account API token, which acts with the owner\'s full access. The built-in Agent works with the access of the person using it.' },
  { name: 'Links', text: 'Playback and download links are signed and short-lived. Speaker pictures and face crops shown in the app use signed image links that do not expire while the picture exists. A public share link to an exported video lets anyone with the link watch and download it for 7 days by default, at most 14; it cannot be revoked early today. Upload links let someone without an account add files to one project for 7 days without seeing anything in it. Frame-sample pages that the Agent or a connected assistant creates are links that last 7 days. Removing someone from a project stops new access at once; links they already opened keep working until they expire.' },
  { name: 'SheetGenius staff', text: 'Two staff accounts can open any BitterClip account in the app, with the owner\'s permissions. A small number of engineers can reach the production servers, database and storage directly. We use this access to run the service, fix problems and answer support requests. Staff access to an individual account is not logged today.' },
]

const security = [
  'Traffic to bitterclip.com, the app and media uses HTTPS.',
  'Files in S3 are encrypted at rest. Tokens for connected services are encrypted in the database.',
  'People sign in with email and password or with Google. Assistants connect with OAuth.',
  'There is no built-in multi-factor authentication, self-service password reset or session sign-out from other devices today. If you sign in with Google, your Google account\'s own protections apply.',
  'We do not currently hold SOC 2, ISO 27001 or similar certifications.',
]
</script>

<template>
  <div class="mx-auto max-w-4xl px-4 pt-12 pb-24 relative">

    <div class="mb-12 border-b border-zinc-900 pb-10">
      <p class="font-mono text-xs uppercase tracking-widest text-[#f28f84] mb-3">Data handling</p>
      <h2 class="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white mb-6">
        How BitterClip handles your recordings.
      </h2>
      <div class="max-w-3xl space-y-4 text-zinc-400 text-sm sm:text-base leading-relaxed font-sans">
        <p>
          This page describes what the hosted BitterClip service at
          <a class="text-[#f28f84] hover:underline" href="https://app.bitterclip.com/">app.bitterclip.com</a>
          does today with recordings and the data made from them: what we keep, where it lives, which
          outside services see it, how long it stays and who can open it.
        </p>
        <p>
          It describes current practice, not a contract. Our
          <NuxtLink class="text-[#f28f84] hover:underline" to="/privacy">privacy policy</NuxtLink>
          and
          <NuxtLink class="text-[#f28f84] hover:underline" to="/terms">terms</NuxtLink>
          govern. BitterClip is operated by
          <a class="text-[#f28f84] hover:underline" href="https://company.sheetgenius.com">SheetGenius, Inc.</a>
        </p>
        <p>
          Last reviewed: <strong class="text-zinc-200">{{ lastReviewed }}</strong>.
          Questions:
          <a class="text-[#f28f84] hover:underline" href="mailto:hello@bitterclip.com?subject=BitterClip%20data%20handling">hello@bitterclip.com</a>.
        </p>
      </div>
    </div>

    <div class="space-y-6">
      <section id="summary" class="glass-panel-accented glass-reflection p-6 sm:p-7 rounded-2xl corner-ticks">
        <h3 class="font-display text-lg font-bold text-white mb-4">The short version</h3>
        <ul class="space-y-3 text-zinc-400 text-sm leading-relaxed font-sans">
          <li v-for="item in summary" :key="item" class="flex gap-3">
            <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f28f84]" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </section>

      <section id="what-we-keep" class="glass-panel-accented glass-reflection p-6 sm:p-7 rounded-2xl corner-ticks">
        <h3 class="font-display text-lg font-bold text-white mb-4">What we keep</h3>
        <dl class="space-y-4 text-sm leading-relaxed font-sans">
          <div v-for="item in kept" :key="item.name" class="sm:grid sm:grid-cols-[11rem_1fr] sm:gap-6">
            <dt class="font-semibold text-zinc-200">{{ item.name }}</dt>
            <dd class="mt-1 sm:mt-0 text-zinc-400">{{ item.text }}</dd>
          </div>
        </dl>
      </section>

      <section id="where" class="glass-panel-accented glass-reflection p-6 sm:p-7 rounded-2xl corner-ticks">
        <h3 class="font-display text-lg font-bold text-white mb-2">Where it is stored and processed</h3>
        <p class="text-zinc-400 text-sm leading-relaxed font-sans mb-5">
          Storage location and processing location are listed separately: a US storage bucket does not by
          itself mean every step happens in the US.
        </p>
        <dl class="space-y-5 text-sm leading-relaxed font-sans">
          <div v-for="item in locations" :key="item.name" class="border-t border-zinc-900 pt-4 first:border-t-0 first:pt-0">
            <dt class="font-semibold text-zinc-200">{{ item.name }}</dt>
            <dd class="mt-1 font-mono text-xs text-[#f28f84]">{{ item.where }}</dd>
            <dd class="mt-1 text-zinc-400">{{ item.text }}</dd>
          </div>
        </dl>
      </section>

      <section id="ai-providers" class="glass-panel-accented glass-reflection p-6 sm:p-7 rounded-2xl corner-ticks">
        <h3 class="font-display text-lg font-bold text-white mb-2">Outside AI services</h3>
        <p class="text-zinc-400 text-sm leading-relaxed font-sans mb-5">
          These are the steps where recording content or data made from it leaves the infrastructure we run.
          Everything not listed here runs on infrastructure we operate in Oregon.
        </p>
        <dl class="space-y-5 text-sm leading-relaxed font-sans">
          <div v-for="item in providers" :key="item.step" class="border-t border-zinc-900 pt-4 first:border-t-0 first:pt-0">
            <dt class="font-semibold text-zinc-200">{{ item.step }}</dt>
            <dd class="mt-1 text-zinc-400"><span class="text-zinc-300">Sent:</span> {{ item.sent }}</dd>
            <dd class="mt-1 text-zinc-400"><span class="text-zinc-300">Processed by:</span> {{ item.by }}</dd>
          </div>
        </dl>
        <h4 class="font-display text-base font-semibold text-white mt-7 mb-3">Training and provider retention</h4>
        <ul class="space-y-3 text-zinc-400 text-sm leading-relaxed font-sans">
          <li v-for="item in providerTerms" :key="item" class="flex gap-3">
            <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f28f84]" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </section>

      <section id="retention" class="glass-panel-accented glass-reflection p-6 sm:p-7 rounded-2xl corner-ticks">
        <h3 class="font-display text-lg font-bold text-white mb-4">How long we keep it, and what deletion does</h3>
        <dl class="space-y-4 text-sm leading-relaxed font-sans">
          <div v-for="item in deletion" :key="item.name" class="sm:grid sm:grid-cols-[11rem_1fr] sm:gap-6">
            <dt class="font-semibold text-zinc-200">{{ item.name }}</dt>
            <dd class="mt-1 sm:mt-0 text-zinc-400">{{ item.text }}</dd>
          </div>
        </dl>
        <h4 class="font-display text-base font-semibold text-white mt-7 mb-3">What can remain after deletion</h4>
        <ul class="space-y-3 text-zinc-400 text-sm leading-relaxed font-sans">
          <li v-for="item in residual" :key="item" class="flex gap-3">
            <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f28f84]" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </section>

      <section id="access" class="glass-panel-accented glass-reflection p-6 sm:p-7 rounded-2xl corner-ticks">
        <h3 class="font-display text-lg font-bold text-white mb-4">Who can access it</h3>
        <dl class="space-y-4 text-sm leading-relaxed font-sans">
          <div v-for="item in access" :key="item.name" class="sm:grid sm:grid-cols-[11rem_1fr] sm:gap-6">
            <dt class="font-semibold text-zinc-200">{{ item.name }}</dt>
            <dd class="mt-1 sm:mt-0 text-zinc-400">{{ item.text }}</dd>
          </div>
        </dl>
      </section>

      <section id="deployment" class="glass-panel-accented glass-reflection p-6 sm:p-7 rounded-2xl corner-ticks">
        <h3 class="font-display text-lg font-bold text-white mb-4">Deployment options</h3>
        <div class="space-y-3 text-zinc-400 text-sm leading-relaxed font-sans">
          <p>
            BitterClip is available only as the hosted service described on this page, in the locations
            above. We do not offer deployment into your own cloud account or data center today, and there is
            no single-tenant option.
          </p>
          <p>
            If you need every step processed in the US, a shorter retention period or a self-hosted setup,
            email us before you upload and we will tell you exactly what applies.
          </p>
        </div>
      </section>

      <section id="security" class="glass-panel-accented glass-reflection p-6 sm:p-7 rounded-2xl corner-ticks">
        <h3 class="font-display text-lg font-bold text-white mb-4">Security basics</h3>
        <ul class="space-y-3 text-zinc-400 text-sm leading-relaxed font-sans">
          <li v-for="item in security" :key="item" class="flex gap-3">
            <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f28f84]" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </section>
    </div>

    <section class="mt-10 grid gap-6 sm:grid-cols-2">
      <div class="p-6 rounded-2xl border border-zinc-900 bg-zinc-950/40">
        <h3 class="font-display font-semibold text-white text-sm mb-2">Related pages</h3>
        <p class="text-zinc-400 text-xs leading-relaxed font-sans">
          <NuxtLink class="text-[#f28f84] hover:underline" to="/privacy">Privacy policy</NuxtLink>
          &middot;
          <NuxtLink class="text-[#f28f84] hover:underline" to="/terms">Terms</NuxtLink>
          &middot;
          <NuxtLink class="text-[#f28f84] hover:underline" to="/data-deletion">Data deletion</NuxtLink>
        </p>
      </div>
      <div class="p-6 rounded-2xl border border-zinc-900 bg-zinc-950/40">
        <h3 class="font-display font-semibold text-white text-sm mb-2">Changes</h3>
        <p class="text-zinc-400 text-xs leading-relaxed font-sans">
          We update this page when storage, processing, retention or access changes. The date above shows
          when it was last checked against the running service.
        </p>
      </div>
    </section>
  </div>
</template>
