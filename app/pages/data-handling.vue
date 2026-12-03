<script setup lang="ts">
// /data-handling - the minimum a security reviewer needs about the hosted BitterClip
// service: where data lives, which outside AI providers receive what, retention,
// access and security basics. Every claim is backed by an evidence table in the
// private product repository; re-verify against the running service before changing
// a claim. Keep public/data-handling.md in step with this page.
useHead({
  title: 'BitterClip - Data handling',
  meta: [
    {
      name: 'description',
      content: 'Where BitterClip stores and processes recordings, which AI providers see what, how long data is kept, and who can access it.',
    },
    { property: 'og:title', content: 'BitterClip - Data handling' },
    {
      property: 'og:description',
      content: 'Storage and processing locations, AI providers, retention and access for the hosted BitterClip service.',
    },
    { property: 'og:url', content: 'https://bitterclip.com/data-handling' },
    { name: 'twitter:title', content: 'BitterClip - Data handling' },
    {
      name: 'twitter:description',
      content: 'Storage and processing locations, AI providers, retention and access for the hosted BitterClip service.',
    },
  ],
  link: [
    { rel: 'canonical', href: 'https://bitterclip.com/data-handling' },
    { rel: 'alternate', type: 'text/markdown', href: 'https://bitterclip.com/data-handling.md', title: 'BitterClip data handling Markdown' },
  ],
})

const lastReviewed = 'December 3, 2026'

const locations = [
  { what: 'App and database (accounts, transcripts, notes, search data)', where: 'Hetzner, Hillsboro, Oregon, US' },
  { what: 'Recording files and exports, encrypted at rest', where: 'Amazon S3, Oregon (us-west-2)' },
  { what: 'Transcription, speaker separation, face detection, live calls, rendering', where: 'Our own code on AWS, Oregon (us-west-2)' },
  { what: 'Playback through signed links; copies may be cached near viewers', where: 'Amazon CloudFront, including outside the US' },
  { what: 'Database backups every 6 hours (no recording files)', where: 'Cloudflare R2 (region not restricted) and Hetzner, Germany' },
  { what: 'Site and app analytics; page titles can include project names', where: 'Google Analytics' },
]

const providers = [
  { what: 'Video, photo and text analysis; search', sent: 'Video segments, frames, text', who: 'Google Vertex AI (Gemini, and Claude via OpenRouter); GLM via OpenRouter for some photo descriptions', where: 'US' },
  { what: 'Episode summaries; the Agent\'s default model', sent: 'Transcript text, notes, your messages', who: 'OpenAI', where: 'Not restricted to the US' },
  { what: 'The Agent\'s other models', sent: 'Your messages and what the Agent reads', who: 'Via OpenRouter: Microsoft Azure (US), Google Vertex AI (US), CoreWeave or GMI Cloud', where: 'US data centers, as listed by OpenRouter' },
  { what: 'Speaker matching', sent: 'Short voice clips', who: 'pyannoteAI (France)', where: 'May be outside the US and EU' },
]

const retention = [
  'We keep recordings until you delete them. Nothing is deleted automatically.',
  'Deleting a recording or project removes it from the app, search and connected assistants at once; its files and derived data are then removed by background jobs. Account deletion: app.bitterclip.com/account/delete.',
  'Database backups age out within about six months. A few copies from retired servers have no expiry date yet.',
  'Outside providers keep data under their own terms: OpenAI up to 30 days, Google up to 90 days for prompts its abuse filters flag, and GMI Cloud retains prompts. None of the model providers train on it.',
]

const access = [
  'Each account has one owner, who sees everything. Others are invited to individual projects as Editor, Reviewer or Viewer. There is no SSO, SCIM or organization admin role yet.',
  'AI assistants connect over OAuth as the person, with that person\'s access, and can be revoked in Settings. An owner can also create an API token with full account access.',
  'Playback links expire within 24 hours and download links within 15 minutes. Only the account owner can create a public share link to an export; it lasts up to 14 days and cannot be revoked early. Speaker pictures and face crops use links that do not expire.',
  'Two SheetGenius staff accounts can open any account to provide support, and a few engineers have direct production access. Staff access to an account is not logged yet.',
]

const security = [
  'HTTPS everywhere. Recording files and connected-service tokens are encrypted at rest.',
  'Sign-in with email and password or Google. No built-in multi-factor authentication yet.',
  'Hosted only: no self-hosted or single-tenant option.',
  'No SOC 2 or ISO 27001 certification.',
]
</script>

<template>
  <div class="mx-auto max-w-4xl px-4 pt-12 pb-24 relative">

    <div class="mb-10 border-b border-zinc-900 pb-8">
      <p class="font-mono text-xs uppercase tracking-widest text-[#f28f84] mb-3">Data handling</p>
      <h2 class="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white mb-5">
        How BitterClip handles your recordings.
      </h2>
      <p class="max-w-3xl text-zinc-400 text-sm sm:text-base leading-relaxed font-sans">
        Current practice for the hosted service at
        <a class="text-[#f28f84] hover:underline" href="https://app.bitterclip.com/">app.bitterclip.com</a>,
        operated by <a class="text-[#f28f84] hover:underline" href="https://company.sheetgenius.com">SheetGenius, Inc.</a>
        Our <NuxtLink class="text-[#f28f84] hover:underline" to="/privacy">privacy policy</NuxtLink> and
        <NuxtLink class="text-[#f28f84] hover:underline" to="/terms">terms</NuxtLink> govern.
        Last reviewed: <strong class="text-zinc-200">{{ lastReviewed }}</strong>. Questions:
        <a class="text-[#f28f84] hover:underline" href="mailto:hello@bitterclip.com?subject=BitterClip%20data%20handling">hello@bitterclip.com</a>.
      </p>
    </div>

    <div class="space-y-6">
      <section id="where" class="glass-panel-accented glass-reflection p-6 sm:p-7 rounded-2xl corner-ticks">
        <h3 class="font-display text-lg font-bold text-white mb-4">Where your data lives</h3>
        <dl class="space-y-3 text-sm leading-relaxed font-sans">
          <div v-for="item in locations" :key="item.what" class="sm:grid sm:grid-cols-[1fr_20rem] sm:gap-6">
            <dt class="text-zinc-300">{{ item.what }}</dt>
            <dd class="mt-0.5 sm:mt-0 text-zinc-400">{{ item.where }}</dd>
          </div>
        </dl>
      </section>

      <section id="ai-providers" class="glass-panel-accented glass-reflection p-6 sm:p-7 rounded-2xl corner-ticks">
        <h3 class="font-display text-lg font-bold text-white mb-4">Outside AI providers</h3>
        <dl class="space-y-4 text-sm leading-relaxed font-sans">
          <div v-for="item in providers" :key="item.what" class="border-t border-zinc-900 pt-3 first:border-t-0 first:pt-0">
            <dt class="font-semibold text-zinc-200">{{ item.what }}</dt>
            <dd class="mt-1 text-zinc-400">{{ item.who }} &middot; {{ item.where }}</dd>
            <dd class="text-zinc-500 text-xs">Receives: {{ item.sent }}</dd>
          </div>
        </dl>
      </section>

      <section id="retention" class="glass-panel-accented glass-reflection p-6 sm:p-7 rounded-2xl corner-ticks">
        <h3 class="font-display text-lg font-bold text-white mb-4">Retention and deletion</h3>
        <ul class="space-y-2.5 text-zinc-400 text-sm leading-relaxed font-sans">
          <li v-for="item in retention" :key="item" class="flex gap-3">
            <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f28f84]" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </section>

      <section id="access" class="glass-panel-accented glass-reflection p-6 sm:p-7 rounded-2xl corner-ticks">
        <h3 class="font-display text-lg font-bold text-white mb-4">Who can access it</h3>
        <ul class="space-y-2.5 text-zinc-400 text-sm leading-relaxed font-sans">
          <li v-for="item in access" :key="item" class="flex gap-3">
            <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f28f84]" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </section>

      <section id="security" class="glass-panel-accented glass-reflection p-6 sm:p-7 rounded-2xl corner-ticks">
        <h3 class="font-display text-lg font-bold text-white mb-4">Security</h3>
        <ul class="space-y-2.5 text-zinc-400 text-sm leading-relaxed font-sans">
          <li v-for="item in security" :key="item" class="flex gap-3">
            <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f28f84]" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </section>
    </div>

    <p class="mt-8 text-zinc-500 text-xs leading-relaxed font-sans">
      Need US-only processing, shorter retention or something else? Email us before you upload.
      Related: <NuxtLink class="text-[#f28f84] hover:underline" to="/privacy">Privacy policy</NuxtLink>
      &middot; <NuxtLink class="text-[#f28f84] hover:underline" to="/terms">Terms</NuxtLink>
      &middot; <NuxtLink class="text-[#f28f84] hover:underline" to="/data-deletion">Data deletion</NuxtLink>
    </p>
  </div>
</template>
