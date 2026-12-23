# Changelog

This changelog records public, semantic changes to BitterClip's public website
and repository context. It is written for humans, search engines, and AI systems
that index public repositories.

The changelog complements GitHub Releases. GitHub can generate release notes for
tagged releases, while this file preserves a durable, curated history of what
changed and why it matters.

## Convention

Use date-based entries unless the repository starts publishing tagged product
versions. Keep entries factual and product-structural rather than promotional.

Preferred categories:

- `Product Context` - changes to the public explanation of what BitterClip is.
- `Website` - visible page, design, content, SEO, or route changes.
- `Deployment` - hosting, build, release, or BitterGrid changes.
- `Repository Metadata` - README, GitHub description, topics, release config,
  or public indexing context.
- `Public Hygiene` - safety, ignore rules, secret posture, or public/private
  boundary cleanup.

## Unreleased

Use this section for changes that have been committed but not yet summarized
under a dated entry.

### Product Context

- 2026-12-23: Creator is $24/month from the first day. The $1 seven-day trial is no longer
  offered, and there is no free plan. The homepage and its structured data,
  `/classic`, founder onboarding, the comparison hub and pages, blog and docs
  calls to action, the help FAQ, the Markdown twins, `llms.txt` and the
  `bitterclip-og.png` social card state the monthly price, what it includes, and
  that a canceled plan runs to the end of the month already paid for. Comparison
  pages say plainly that BitterClip has no free plan or trial where a competitor
  has one. Producer stays $99/month, and its footage allowance is stated as 50
  hours a month everywhere; the homepage, every comparison and the help FAQ had
  said 40. Earlier entries that describe the $1 first week remain as history.
- Agents can make films from a Project's Photos. `episode_create` accepts
  Photo rows (`{recording_id, photo:{seconds, motion, fill, live, live_speed}}`)
  beside Recording moments and template cards. `episode_edit` adds
  `occurrence.insert` (up to 64 Photos and Recording moments at one
  destination), `occurrence.effect` (the `photo` effect retimes or refills up to 64 placed photos) and
  a `junctions` list for `junction.transition`, which joins placed photos with
  cuts and crossfades. `occurrence.remove` takes any set of whole occurrences. `recordings_list` filters by media kind
  and capture time, lists oldest first, and pages photos as compact rows. The
  `make-a-clip` skill (package 0.2.3) carries the photo-film craft. The count
  stays at 112 tool contracts.
- `episode_sample_frames` at a placed photo's moment returns the photo's own
  stored image with `frames[].photo` describing how it plays; exact photo frames
  come from the Export. An Episode that uses an effect or look the released
  renderer can't draw yet, such as placed photos, is refused with
  `effect_unavailable` before any charge, naming each effect.
- A crossfade has a look: `junction.transition` takes `transition.look`
  (`fade`, dips to black or white, wipes, slides, `zoomin`, `circleopen`), and
  `episode_read` lists the looks the selected renderer draws at each Junction.
  `episode_create`'s `transition` is `cut`, `crossfade` or
  `{kind: "crossfade", look}`; `dip_to_black` and `overlap_dissolve` are no
  longer offered.
- Picture layers: `episode_edit` adds `layer.set`, which shows a Photo or a
  Recording's picture over part of one footage occurrence or placed photo while
  its own sound plays on (B-roll over speech, or a boxed photo beside a
  speaker), full frame or in a box, and `layer.clear`. Layers travel with their
  occurrence through split, trim, duplicate, move and removal, and Undo restores
  them. `episode_read` lists each occurrence's layers. Episodes with layers
  render once the renderer draws them (`effect_unavailable` until then).
- `music_cue_mutate` accepts `ducking_db` from -60 to 0, so music drops under an
  Episode's own sound, and names the beat grid `episode_read` prints for each
  cue. `identity_assets_list` music beds carry `music_role` and a measured
  `rhythm` summary.
- Title and end card templates take a `kicker` param that sets or hides their
  corner label, `recording_sample_frames` shows up to 24 Photos in one response,
  one image each (`recording_ids`), and a failed render's blocker names its code, stage
  and a plain hint.
- Caption treatment uses Active Word by default with an independent
  `word_highlight` boolean. Size and placement work with highlighting on or off;
  the chosen highlight color is retained when it is off. Older preset inputs
  remain accepted for compatibility; new authoring resolves them to Active Word.
  Earlier frozen Exports retain their treatment.
- The public Agent contract now authors 112 MCP tool contracts. AI music
  generation (`identity_music_beds_generate`) left the MCP surface and stays in
  the web app's Music Studio, so the app-only catalog lists 49 operations and
  connected assistants choose library and uploaded music beds.
- Tool descriptions now state what each tool does, returns, records, or
  requires; they no longer instruct the model, point to outside documents, or
  script other tools. Standing guidance moved to the MCP server instructions
  and the plugin skills (package 0.2.2).
- Twenty-one tool contracts now declare output fields their successful results
  already returned, such as Program digests on `episode_edit`, scene receipt
  fields, identity state and speaker-track voice-memory fields, and four
  fields now admit null. MCP clients that check structured output against the
  declared schema, such as Claude Code, had rejected those successful calls.

### Website

- Added `/data-handling`, a plain description of what the hosted service keeps,
  where recordings and derived data are stored and processed, which outside AI
  services receive what, retention and deletion, and who can access content.
  It has a Markdown alternate at `/data-handling.md` and a footer link.

- The Terms of Service and Privacy Policy (updated October 29, 2026) state that
  material sexually exploiting children is never allowed, is removed and is
  reported to NCMEC, give an email address for reporting content, and note that
  providers may apply their own safety checks.
- Tightened every `/compare` page and the hub:
  - The at-a-glance price row says "Creator $24/month, includes live Studio" and "Producer $99/month, adds async recording for up to 25 people", and the $1 trial is described under the button. The trial no longer reads as "Studio for $1".
  - Live Studio's specification is stated once, from one shared line (you and one guest, a separate 720p video of each, up to 75 minutes, paid plans). It appears in every Studio recording row and in the plan list.
  - "Coming from X" and the one-minute cut are now one section. The folded full comparison keeps only the long-form essay, with no repeated choose lists or verdicts, and the Markdown twins match. Every page uses Rohan's quote about making clips inside Claude.
  - The nav is solid on comparison pages, the phone's sticky "Try it" bar is gone, and the table's sticky header gets its background after any jump into the table.
  - The hub opens with a smaller headline, links to the four most-compared tools and the categories on the first screen, and one plain line on method instead of the three-part panel. Its cards show just the two "pick" lines.
- Corrected and sharpened every `/compare` page after three independent reviews:
  - **The agent row.** Every comparison now has one row, "Editing from your own ChatGPT or Claude". ChatGPT, Claude or Codex can run BitterClip's whole editing workbench (the live MCP tool count, from the pinned catalog) on the AI plan the person already pays for. Each competitor's narrower bridge is named from its own docs: an in-app assistant, a drafting plugin, or an MCP for a few jobs, often metered in the vendor's credits.
  - **Revision scoring.** "Changing the first cut by saying what's wrong" is now scored the same way everywhere: a tie where the competitor revises by chat in its own app, a BitterClip win where revision is by hand or by regenerating.
  - **Competitor facts.** Updated CapCut × Codex; Zoom participant and summary limits, section trimming and camera-video resolution; OpusClip editing on Starter; Riverside Co-Creator and manual layouts; Descript Automatic Multicam and per-person seats; Captions Chat to Edit and Basic plan; Klap framing and upload minutes; Submagic's trial; Async's free plan and terms; and VEED's prices ($25 monthly, $12 billed yearly, per user).
  - **BitterClip claims.** The pages no longer deny that BitterClip's agent picks moments. Studio local copies are described exactly: 720p, checked intact, swapped in by hand. Word-timing absolutes and superlatives about competitors are gone. Ninety-minute rows are about editing imports, not Studio.
  - **How we make money.** The homepage (under the plans, and as a FAQ), every comparison's pricing section, the Markdown twins and `llms.txt` now carry one shared statement: the business is the subscription and the workbench, not reselling AI. The built-in agent costs what OpenRouter billed plus a flat 15% that covers OpenRouter's fees, card processing and failed requests; your own ChatGPT or Claude runs the whole editor on your plan; the company runs lean.
  - **Built-in agent pricing.** The comparison pricing card, the Markdown twins, `llms.txt`, the homepage plans and the built-in agent guide now say you pick the agent's model for the job (served through OpenRouter) and each request costs what OpenRouter billed for it, plus 15%. Outside agents run on your own ChatGPT or Claude plan.
  - **For crawlers and agents.** Table cells name their product in real text; comparisons carry an `updated` date, used for `dateModified` and the sitemap; `llms.txt` opens with plans and comparisons; the Markdown twins follow the page order, with the proof and related comparisons; and the structured data links its breadcrumb and publisher.
- Reset the `/compare` job-by-job table in type: hairlines between rows, section headings instead of banded rows, and no card, column rules or zebra stripes. The verdict is said once in words under each job ("BitterClip better", "Zoom better", "Tie"), and a check hangs in the margin of the winning cell. The losing side is no longer dimmed, so both columns read equally well. The header row sticks under the site header and only gets a background while stuck.
- Made every `/compare` page lead with facts, set in type, for the search crawlers and agents that read most of it:
  - The hero is now the answer and an "at a glance" table: who should choose each product, and both prices, including the competitor's free plan where the page documents one. The Zoom and clip-generator diagrams and the editor still are gone.
  - The one-minute cut moved down beside the customer quote. The facts, the differences, the job-by-job table and the prices now come before any picture.
  - New structured data: a `WebPage` with its check date, both products, BitterClip's plan offers and every source as a citation. The hub adds an `ItemList` of all comparisons.
  - The Markdown twins follow the page's order: check date, short answer with the same table, differences, job by job with its tally, then prices. `llms.txt` lists each comparison with its short answer and who each product is for.
- Rebuilt every `/compare` page answer-first:
  - The first screen now holds a one-sentence answer, "Choose BitterClip if / Choose X if", a call to action, and a product diagram or editor still.
  - New sections: three "what actually differs" cards (one always the competitor's strength), a one-minute cut shown as proof, a grouped job-by-job table with an "only differences" filter, side-by-side pricing with each product's catch (BitterClip's included), and switching steps for recording tools.
  - Folded: the fine print beyond the first two items, the FAQ, and the full write-up.
  - Scoring now applies the same rules on every page and no longer marks competitors down for metering BitterClip shares. Publishing is stated as YouTube, LinkedIn and X. A test keeps snark and hedging phrases out.
  - The hub groups comparisons by kind of tool.
  - Markdown twins carry the short answer, the differences, the pricing and the switching steps.
  - nginx now serves `/compare/<slug>`, `/docs/…` and `/blog/…` directly instead of redirecting to a trailing slash.
- Led the docs home, "What is BitterClip?", and the `llms.txt` introduction with
  the built-in agent, and added a "Use the built-in agent" getting-started page.
  Embeds are described as included on paid Creator and Producer plans. Salvaged
  from the September 2 truth pass (PR #1), re-verified against the product on
  2026-09-27; its compare, publishing, ChatGPT, and square-export changes were
  superseded or no longer true and were dropped.
- Stated the Creator offer in one line wherever it appears ("$1 for 7 days,
  then $24/month · Cancel anytime") and removed the repeated fine print about
  the introductory payment and the cancel-before time; the full terms now live
  at checkout and in the trial emails. The homepage pricing fine-print
  paragraph is gone and the cancellation FAQ is three sentences.
- Re-checked all twelve `/compare` pages against competitors' current pricing,
  help, and legal pages (2026-09-25). Added a row and FAQ answer on each for
  Producer's async recording (one link, up to 25 people, no account needed,
  each answer arriving as its own episode), and corrected claims that had gone
  stale since August: Riverside's MCP, Business-only async links, and Pro
  hosting; Async's (Podcastle's) plan names and 4K gating; Submagic's and
  OpusClip's Claude connectors; Captions' three-hour Clips; Kapwing's MCP beta
  and Kai; Klap's ChatGPT app, prices, and privacy policy; CapCut's desktop
  multicam, regional license wording, and refund condition; VEED's per-seat
  wording and API; Munch's annual refund; Descript's moved help pages. The
  BitterClip recorder is now described without plan-specific details, and
  review links carry their two-week limit everywhere.
- Added `/compare/zoom`: Zoom records views of a call (active speaker, gallery,
  shared screen) with optional per-person audio; BitterClip's Studio records
  each person on their own track and delivers a transcribed episode. Sourced
  from Zoom's support articles, pricing page, and two staff replies on Zoom's
  community forum.
- Comparison pages and the compare hub now describe live Studio on paid plans:
  a guest joins from a link with no account, each person is recorded on their
  own track, each browser keeps a backup copy, and the conversation arrives as
  a transcribed episode. Async takes are described as recorded on the
  respondent's device and verified whole after upload.
- Added a "How we compared" section to every comparison page and its Markdown
  twin: who wrote it, how rows are called, the page's own score, where the facts
  come from, the check date, and a corrections address. The build now fails if
  a comparison gives fewer than two rows to the competitor or a tie, the rule
  that section states.
- Made the main MCP tool reference list the 63 tools exposed to the default
  model. A separate app-only catalog links the other 50 registered operations;
  all 113 individual contracts remain public.
- Regenerated the legacy `bitterclip-og.png` social card, which
  `/founder-onboarding` uses, from its SVG source so it reads "7-day trial ·
  $1 today · card required".
- Replaced `icon.png` (the PNG favicon, Apple touch icon and blog fallback
  image) with a full-bleed square. Its rounded corners had been baked onto
  white, and hosts that round icons themselves, such as Claude's connector
  directory, showed the white.
- Consolidated the 113 authored MCP contracts, three public guides, and four
  plugin skills in this repository. The static tool reference now includes
  default, app-only, and Live Workspace descriptors captured from the serving
  product release, with per-tool HTML, Markdown, JSON, and source provenance.
- Claude Code and Codex install the plugin directly from this repository.


- Added `/connect`, one page for connecting BitterClip to Claude, ChatGPT or
  Claude Code: three numbered steps per assistant with one action each, a first
  request to try, and short answers to setup questions. When the visitor is
  signed in at app.bitterclip.com, the page shows live connection status and
  notices a new connection after an Add click. Visitors from ChatGPT open on the
  ChatGPT steps. `/plugin`, `/install` and `/mcp` now lead there, and it has a
  Markdown twin and a sitemap entry.
- Redirects stay relative, so a trailing-slash redirect keeps https.
- Added Codex to `/connect` (Install opens Codex in the ChatGPT desktop app with
  an install request, and says so when the app is missing) and an "or let
  Claude Code do it" message for Claude Code.
- Claude Code and Codex now install the BitterClip plugin from GitHub (the
  connection plus editing skills) on `/connect` and in the agent instructions,
  with the connection-only commands kept as a fallback.
- Added `/docs/assistants/install`, instructions an AI agent follows to install
  BitterClip in Claude Code or Codex, have the person sign in, verify and hand
  off. `llms.txt` now opens with an Install section pointing people to
  `/connect` and agents to these instructions.
- Added a one-click "Add BitterClip to Claude" link to the assistant guides.
  It opens Claude's Add custom connector window with BitterClip's name and
  address filled in.
- Made the assistant guides tell one story: connecting is all a Claude or
  ChatGPT user needs, and the plugin is an optional skills package for Claude
  Code and Codex. The ChatGPT guide now describes the Developer mode custom-app
  path customers actually have, since BitterClip is not yet in ChatGPT's plugin
  directory, and states that what a custom connection can change depends on
  plan and workspace.
- Removed the statement that connections expire after 30 days without
  refreshing. Connections now renew in the background.

### Deployment

- Stamped the site image with its source commit
  (`org.opencontainers.image.revision`). BitterGrid admits only images whose
  label matches the commit it built, so builds had stopped deploying.

### Product Context

- Changed the public Creator entry offer to a paid first week: $1 today for the
  first seven days, then $24/month starting when those seven days end unless
  canceled before then. A card is required. The $1 is a separate introductory
  payment, not a credit toward the monthly price, and canceling stops the
  monthly charge without refunding it. The first seven days still include one
  recording up to two hours, $5 of agent work for analysis, the First Cut, and
  direction, and watermarked exports; clean exports unlock after the first $24
  monthly payment. Producer remains $99/month with no trial, and there is still
  no permanent free plan. The homepage copy, FAQ, and structured-data offer
  description, its Markdown twin, `/classic`, founder onboarding, the compare
  index and pages, blog and docs calls to action, the help FAQ, and the docs
  changelog now state the $1 terms. The Munch comparison's first-month row and
  trial fine-print title no longer imply that BitterClip's trial charges
  nothing up front. Earlier entries that describe "$0 today" remain as history.
- Added a founder-led onboarding offer for up to 100 customers. Michael
  Ruescher joins each customer for a 30-minute recorded founder conversation,
  helps find the story worth sharing, and shapes the first cut in BitterClip.
  The page states the ordinary card-backed seven-day Creator trial and
  $24/month terms without changing the product entitlement.
- Reconciled the public offer with the balance-governed Creator trial. The
  seven-day card-backed trial is $0 today, becomes $24/month unless canceled
  before it ends, accepts one recording up to two hours, and includes $5 of
  agent work. After Bitter Checkout accepts the payment method and starts the
  trial, Billing shows the provider-owned exact cancel-before time and scheduled
  first charge. Customers can keep asking, revising, trying alternatives, and
  reverting while balance remains; trial exports are watermarked and clean
  exports unlock after the first paid charge. Exactly $20, $50, and $100 agent-
  work top-ups are available during an active trial or paid plan. Top-ups never
  activate paid Creator early; early activation requires a separate explicit
  $24 authorization. Public copy no longer describes a revision counter, an
  export quota, "production hours," or an internal inference-credit model.
- Clarified BitterClip's commercial identity as a directable video workbench:
  it understands the whole recording, produces one coherent cut, and keeps the
  result editable and source-linked. The built-in agent is the default path;
  Claude, ChatGPT, and MCP clients are optional peer operators rather than a
  prerequisite for understanding or buying the product.
- Aligned current public pricing language with the canonical offer: the Creator
  trial lasts seven days and requires a card; it is $0 today, then $24/month
  unless canceled before it ends. Producer is $99/month,
  there is no recurring Free plan, and existing work stays available after
  cancellation. Calls to action now say "Start Creator trial." Older dated pricing
  history remains unchanged.
- Corrected homepage speaker and clipper claims against shipped behavior.
  Voices are split; unnamed speakers stay Speaker 1, Speaker 2 until named in
  the project, and later recognition needs a saved voice and can fail. Search
  finds a neighborhood; it does not pick the cut. The first artifact an agent
  produces is a draft of one cut, revised in place, then opened or downloaded
  after render — not a ready MP4 and not a ranked pile.
- Reframed the homepage around the division of labor between the person and the
  product. The hero now reads "You record it. BitterClip handles the
  rest." The person shows up and has the real conversation; everything after
  that — the cutting, captions, music, opener and outro, camera changes, the
  vertical version, and the short cuts from the same edit — is BitterClip's
  work. The hero, the lede beneath it, the FAQ, the homepage structured data,
  the site title, and the social cards all carry that line, and the AI-readable
  twin at `public/index.md` was reconciled onto it from the previous "Record the
  conversation. Finish the show." framing.
- Stated the recording facts plainly, because "you record it" can be
  misread as "BitterClip cannot record". The page and the Markdown twin now say
  that every project has a browser recorder — camera and mic on a laptop or
  phone, or the screen in desktop Chrome, up to 1080p, uploading while you
  record so transcription starts when you stop — that it captures one signed-in
  person on one device with no remote guests, guest links, or separate
  per-person tracks, and that bringing footage recorded elsewhere remains the
  common path. A new FAQ answer carries the same facts.
- Named the session length the product is built for: roughly twenty minutes to
  two hours, covering podcasts, interviews, coaching sessions, founder calls,
  and workshops.
- Replaced the internal vocabulary that had leaked into the Markdown twin with
  the plain meaning behind it, so the public explanation reads the way the page
  does.
- Reframed the public explanation of BitterClip from clipping inside ChatGPT to
  finishing the recorded work. The homepage hero, section headings, FAQ, close,
  structured data, site title, and social cards now lead with the full-length
  episode as the primary result, with short cuts derived from that same edit
  rather than presented as the product. The homepage previously led with a claim
  it walked back twice in the same fold — the hero named ChatGPT, then the
  subhead and the call-to-action footnote each qualified the workspace
  eligibility.
- Demoted ChatGPT and Claude from the hero to peer cockpits over the same work.
  Connecting one is now described as a choice rather than an onboarding step,
  and the workspace-eligibility detail moved from the fold into the FAQ, where
  it no longer competes with the promise above it.
- Described the working relationship rather than the generation step: BitterClip
  watches the whole session, commits to an editorial choice it can explain and
  source, and revises that same cut when directed, keeping the previous version.
  The old "assistant suggests, you approve, you post" motif framed the agent as
  a suggestion engine and was replaced.
- Corrected the publishing answer. The FAQ and Markdown twin previously said a
  project could opt into automatic publishing; public copy now states that every
  send is bound to one exact export, destination, account, and a final human
  confirmation.
- Added an objection-handling answer for people who have tried AI clippers and
  concluded the category does not work, since that skepticism is the acquisition
  wedge rather than an education problem.
- The preceding homepage product-context pass deliberately left the then-shipped
  offer unchanged. The pricing-alignment entry above records the later public
  offer update.

### Website

- Added a static full MCP tool reference generated from the deployed Rails
  model-visible catalog at build time. Its HTML, Markdown, and JSON surfaces
  show the source release and digest; the build refuses the retired help-tool
  catalog until the Rails cutover is deployed.
- Corrected creator publishing guidance to match the current exact-package
  confirmation flow, and aligned the assistant capability examples with the
  live model tool surface. The docs build now emits a digest-labelled public
  help corpus from authored creator pages for the product agent.
- Updated the ChatGPT and Claude connection guides for their September 2026
  host surfaces. ChatGPT users open the installed BitterClip Prod plugin from
  Plugins and choose Try in chat without Developer mode; Developer mode is the
  separate raw/unpublished MCP-server test path. The docs preserve OpenAI's raw
  Pro custom-MCP read/fetch boundary while recording that the installed plugin
  exposed writes on the Pro account used for live QA. Claude separates
  Skills, Connectors, and Plugins under Customize and enables connectors per
  conversation. Both guides now begin with a read-only check, explain the
  relevant privacy/approval controls, and no longer teach stale screenshots or
  blanket Claude permissions. The FAQ, introductory, Project/collaborator, and
  publishing guides now carry the same ChatGPT plan boundary.
- Added `/founder-onboarding` with a matching Markdown alternate, campaign
  attribution handoff, sitemap entry, and smoke coverage for the founder-led
  first-cut offer.
- Rebuilt the homepage conversion sequence as outcome, real source-to-cut
  proof, an immediate trial ask, control and source trust, optional agent
  portability, pricing, then a compact FAQ. "Hours of tape. One cut." replaces
  clip-farm language, pricing now precedes objection handling, and every
  homepage CTA carries a distinct acquisition stage.
- Added privacy-safe homepage interaction events for hero, proof, and pricing
  CTAs; proof playback and quartiles; pricing and agent-portability views; and
  FAQ opens. Event payloads contain neutral placement context, never customer
  media, prompts, transcripts, or commercial interpretation.
- Split the ISO4 homepage cinematic into one live authoring scene and one
  production delivery shell. Development keeps the deterministic Three.js
  workshop; public builds use one responsive, non-looping video over an exact
  opening poster, then release the decoder behind an exact motionless terminal
  poster. Navigation, proposition, calls to action, and accessibility structure
  remain HTML rather than being baked into the movie.
- Published the first responsive ISO4 Artifact generation at immutable,
  content-addressed media URLs. Six camera-matched H.264 masters preserve the
  homepage composition from mobile through wide desktop; each plays once,
  respects reduced motion and page visibility, and ends on an exact still
  rather than looping or leaving a decoder active.
- Deferred the homepage's below-fold proof video, customer portraits, and
  editor screenshot until they approach the viewport. Local versioned fonts,
  inlined opening-frame styles, precompressed static assets, and a smaller
  visually equivalent editor image reduce cold-load contention without hiding
  useful above-fold content.
- Replaced the How it works screenshot. The section still reads "First, the
  session is in view," but the picture is now the actual BitterClip editor
  open on the same day-one cut as `#demo`: Mike on camera, the clip
  description beside him, the takes on the filmstrip, and the transcript
  of him quitting his job. The old clip-demo waveform widget is gone. Copy
  points at that cut instead of saying the editor is real.
- Replaced the single-line `#demo` proof ("A line you'd post") with a
  portrait cut from day one of the Mike and John show. The heading is
  "Find the Hidden Gems." The clip is a full-length Zoom, the founder
  talking about leaving a twelve-year job to build bitter.sh, cut to the
  minute you'd send. On wide screens the heading shares a band with the
  lede, the phone is a fixed column, and the three voices fill that
  height: Michael Ruescher first, then Andrew and Rohan. The live file
  is `/clips/day-1-sizzle.mp4`.
- Replaced the park two-up in the first proof section with a 19-second cut
  from day one of the Mike and John show: Mike saying he is his own marketing
  asset. The heading is "A line you'd post." Andrew and Rohan's quotes stay
  as signed social proof beside it.
- Refined the homepage projector's physical output read: packet halos and
  cores now compact as they register so the exposure stream cannot resemble a
  strip of film protruding through the reel; the gate image is registered to
  the actual descending carrier rather than a forward monitor-like plane; and
  the motionless YouTube, LinkedIn, and Podcast/RSS contact prints now carry
  small centered vector destination marks. Projection ignition and terminal
  print settlement now share one clockwise YouTube, Transcript/RSS, LinkedIn
  circuit while preserving the accepted output positions and optical finish.
  Deterministic film coverage now advances through short real Episode 1 takes
  as the carrier accelerates instead of holding one thumbnail across most of
  the spool-up. The narrow LinkedIn contact print now develops its denser
  `PUBLISHED` outcome ahead of the supporting destination/detail copy so the
  result remains legible throughout the portrait-to-print transition without
  brightening the whole card.

- Dropped the fold's "Watch a cut" whisper. It sat alone in the lower-left
  of the stage and named a cut the machine is already showing. The Demo
  item in the site bar still goes to the live client session.
- Overhauled the homepage below the fold so a live client cut sits
  immediately after the machine. Fold dropped the "Agentic video editing"
  eyebrow; Precision Edits now reads "the good parts, finished."
  How it works is "First, the session is in view," with the editor framed
  as the place you check the tape. The Claude card drafts then revises a
  cut, with no fake tool chrome and no ready MP4. Clip's pricing CTA is
  "Start on Clip"; 150 exports sit last. The footer matches the fold
  instead of "into clips."
- Replaced the invented LinkedIn-projection caption with a sentence Mike
  actually said on day one of the Mike and John show: "I am my own marketing
  asset." The hero passage is recut to that moment at a calmer 0.70x cadence;
  the karaoke follows the source word clock with one active word, a bounded
  minimum dwell for adjacent hits, and a clean unhighlighted result hold.
- Rebuilt the homepage ISO4 transformation around 108 conserved information
  packets rendered as 648 source-coloured microfragments, then refined the
  physical film writer and projected outputs. The LinkedIn result now uses a
  supersampled product-style Active Word caption, while edge-safe diffuse
  landing halos, the film carrier, sprockets, development contact, and
  responsive mobile fan use cleaner, more continuous optical treatment. After
  one finite passage, all three outputs now settle into delineated charcoal
  contact prints, stop their media heads, and wind the shared film/reel drive
  down to a motionless cell instead of looping indefinitely.
- Set the homepage H1 to singular: Footage in / Episode out. One tape in,
  one finished program out — the same unit as "Bring one recording. Leave
  with the episode."
- Tightened the homepage fold from three named pillars to two that share a
  cadence: Deep Video Intelligence — knows your content; Precision Edits
  Craft — only the cleanest cuts. The programmable / our-agent-or-yours
  line is gone from the fold; that path stays in Bring your agent.
- Replaced the homepage FAQ's two-column always-open dump with a single
  accordion in the same warm-card chrome as the rest of the fold. Questions
  stay scannable; answers expand on click (native exclusive `<details>`).
- Floated the homepage site bar over the hero canvas instead of leaving a
  body-colored band the height of the bar above the 100svh stage. The pill now
  sits on the machine the same way it sits on the docs page.
- Added a field report on why BitterClip chose Pi for its embedded agent,
  including the production failure that sharpened the boundary, the actual
  ACP-to-Pi-to-MCP architecture, a fair comparison with DeepSeek Harness
  v0.1.0-rc.7, and guidance for teams choosing between a narrow embedded
  runtime and a broader agent platform.
- Reworked the Gemini 3.7 field report into a short user-facing update led by the
  practical result: median model response time fell 61% in the fixed test, the
  estimated cost fell 25%, no strong semantic difference appeared in the footage
  reviewed, and BitterClip upgraded with Gemini 3.6 kept as fallback. The article
  retains the useful timestamp-contract lesson and privacy-safe diagrams without
  turning the test into a broad benchmark claim.
- Added a creator-facing Google Takeout import guide covering archive setup,
  split ZIP handling, metadata and source-privacy provenance, Project mapping,
  resumable one-by-one Episode ingestion, video-quality limits, and the clear
  boundary between restoring owned uploads and connecting YouTube for
  publishing. Added discovery links from the docs hub, first-clip guide, FAQ,
  and troubleshooting, and made canonical URLs explicit on every docs article.
- Expanded the comparison surface into head-to-head pages: `/compare` is now a
  hub linking twelve `BitterClip vs <competitor>` pages driven by a new
  `compare` content collection (structured frontmatter for the table, verdicts,
  fine-print callouts sourced from each competitor's own pricing and terms,
  FAQ, and sources; bespoke Markdown prose per competitor). Each page ships
  FAQPage and BreadcrumbList JSON-LD, a generated Markdown twin with canonical
  Link headers, sitemap and `llms.txt`/`llms-full.txt` coverage, and Playwright
  smoke tests.
- Added `/compare`, a source-linked comparison page for BitterClip, Descript, and
  OpusClip. It explains the different jobs each product optimizes for, links to
  official competitor sources, adds navigation/footer discovery, and includes
  the route in the generated sitemap and AI-readable surfaces.
- Preserved original campaign UTMs and ad click IDs across every marketing,
  docs, blog, footer, and pricing signup link. BitterClip's own page and demo
  context now travels in separate `bc_*` fields, and sitewide signup clicks
  produce explicit analytics events instead of being inferred from pageviews.
- Aligned public copy with shipped behavior: removed the unsupported refund
  promise, described Instagram as a phone handoff, explained approval-mode and
  opt-in automatic publishing, described confirmed speaker recognition rather
  than automatic names, and documented the current Claude and ChatGPT custom-app
  availability rules.
- Added a dedicated 1200x630 BitterClip social card, large-card Open Graph and X
  metadata, explicit `/pricing` and `/signup` aliases, and real 404 responses for
  unknown marketing paths instead of silently serving the homepage.
- Replaced the broken Porkbun `www` forwarding path with a first-class TLS host
  that redirects to the canonical apex while preserving campaign parameters.
- Added docs engagement analytics for article, section, table-of-contents,
  sidebar, signup, and live-editor interactions, with Playwright coverage.
- Published blog posts two and three: "We stopped making templates"
  (effects-as-code) and "A condensed memory of the work" (why highlight
  reels are client memory, not marketing), each with hero/OG art and
  Markdown-twin smoke coverage.
- Added the public BitterClip blog at `/blog`, the first launch post for
  Identity Studio, per-post article SEO, BlogPosting JSON-LD, a generated
  `/blog.md` twin, generated post Markdown twins, `/blog/rss.xml`, sitemap
  entries, and discovery-file coverage for the new route.
- Blog presentation and conversion pass: every post now ends with a real
  get-started card (buttons, not a heading), posts show reading time and a
  share row (X, LinkedIn, copy link, RSS), quotes render as message bubbles,
  the index features the post's social image with an accessible card link,
  and body contrast was raised for long-form reading.
- Added a focused sign-in and conversion study after user feedback that the
  public landing page did not make returning-user sign-in obvious. The study
  verifies the live auth routes (`/sign_in` works, `/login` 404s), recommends
  a single conventional Sign in button in the top nav, and defines screenshot,
  smoke-test, attribution, and mobile guardrails for the first implementation
  slice.
- Added a public ChatGPT App Directory submission packet to the MCP page:
  app name, public URLs, support contact, MCP resource, review flow, and the
  public/private boundary for dashboard-only materials such as OAuth secrets,
  demo credentials, screenshots, test prompts, and sample workspace accounts.
  Refreshed the representative tool list against the live production operation
  catalog and documented that billing checkout should stay on BitterClip's own
  domain rather than appear in the submitted ChatGPT toolset. Markdown twins,
  `llms.txt`, and `llms-full.txt` now carry the same submission posture.
- Added a first-class light preview path for the hero phone:
  `?heroTheme=light` (or `?theme=light`) now themes the phone chrome, loading
  skeleton, conversation treatment, and embedded recording surface through the
  same embed `theme` parameter while production remains dark by default.
- The hero phone now runs the FULL composition surface: tapping the widget's
  "Open in editor" opens the real composition editor in-frame — live video
  playback, scrubbing, the full word-level transcript (lazy-loaded, gzipped),
  drag-to-select, clip creation, and an export that reveals a pre-rendered
  demo MP4 (`?clip=` contract). Powered by the app-side embed-host upgrade
  (bitterclip `827d6cc6`): display-mode grants, a public allowlisted score
  endpoint, and demo-ID write stubs. One component, same constraints, across
  marketing, ChatGPT, Claude, and mobile. The phone frame widened to
  iPhone-Pro-Max proportions (368px, 392px at desktop) to give the surface
  room.
- Conversion-focused rework of the landing page (with an external CRO critique
  pass via Codex): the Clip plan now carries the accent panel, "Recommended"
  chip, and the only filled CTA (Pro demoted to a plain panel — the $99 price
  anchors on its own); plan features reworded for cold visitors ("clip
  exports", "Upload files up to 4 GB", "Add 5 more hours for $5, anytime");
  cancellation and custody language moved to the point of decision ("Month to
  month · cancel anytime" under each paid CTA, "Resets every month — not a
  trial" under Free); on mobile the recommended plan stacks first. Added a
  six-question FAQ section before pricing (after-signup flow, ChatGPT/Claude,
  human approval, upload limits, editor learning curve, cancellation custody)
  emitted as FAQPage JSON-LD; a mid-page signup CTA after the live editor
  demo; a "Pricing" nav link (section anchor renamed `#join` → `#pricing`);
  nav CTA reworded "Start with one" → "Start free". De-jargoned copy ("index
  once" → "upload once"; "it suggests" → "ChatGPT suggests"); hero qualifier
  now leads with "Free to start — 60 minutes of footage a month". Markdown
  twins and `llms-full.txt` updated to match. Testimonial quotes signed off
  by Andrew and Rohan on 2026-06-10.
- Removed Andrew Williams' tentative closing quote ("When they told me $99 a month, I said I’d pay $900 for this") from the footer section.
- Added Andrew Williams' coaching headshot to the testimonial beneath the hero and his centerpiece speaker chip, and added the Strength & Positions business logo to the testimonial's business link.
- Added Rohan Karunakaran's optimized profile picture and testimonial quote to the second testimonial slot below the hero, linking to Frontier Studio.
- Resized the testimonial avatars to a prominent 192px x 192px (w-48 h-48) for a high-spotlight design, and made the layouts responsive (centered stack on mobile, horizontal row on desktop).
- Redesigned the testimonial band: attribution (name, role, business link) sits centered beneath each 160px portrait (soft coral glow instead of the hard ring); quotes set in muted zinc with the key phrase in white so they skim themselves, with a hanging opening quotation mark, balanced line wrapping.
- Made the handoff fan-out's clip card playable: it projects the new BitterClip clip-embed primitive (`app.bitterclip.com/embed/clip/:id`, a poster-first iframe-able player — publishing embeds is a Pro-plan feature) serving the real coaching clip, deferred-loaded over the static poster so first paint is unchanged. One click plays inline.

- Consolidated the below-hero narrative from three numbered beats to two: the
  "it preps itself" and "right in ChatGPT & Claude" sections merged into one
  centerpiece section — copy on the left, and on the right the live transcript
  editor (the real embedded component) with two small speaker bubbles (avatar,
  name, share of conversation) floating above it. The separate static
  transcript panel and standalone editor block are gone, and the handoff
  renumbers from 03 to 02. No product claims changed; the same claims are
  stated once instead of twice.
- Featured a customer coaching-session clip across the page (Andrew Williams
  of Strength & Positions coaching his client Adrian): a two-slot testimonial
  band beneath the hero leads with Andrew's quote (second slot reserved), the
  centerpiece speaker bubbles read Andrew/Adrian with initial avatars, the
  handoff fan-out's source is the clip's thumbnail card, and a pricing pull
  quote sits above the plan ladder. The clip and its 29-second-mark poster
  are hosted in `public/clips/`. Broadened the centerpiece's example inputs
  to include training sessions (HTML page and Markdown twin).
- Replaced the handoff fan-out's photographic clip poster with flat vector art
  matching the destination logos: an archetypal black media-clip glyph with a
  centered play button and scrub bar. The poster image asset remains in
  `public/clips/` but is no longer referenced by the page.
- Replaced the single $99/month launch-access card with the current three-tier
  ladder: Free ($0, 60 minutes/month, 10 watermarked 1080p exports, 4 GB
  uploads), Clip ($9/month, 10 hours, 150 1080p exports, no watermark), and Pro
  ($99/month, 40 hours, 1,000 1080p exports, 20 GB uploads, priority processing,
  and visual analysis workflows). Updated the index Markdown twin, structured
  data, and smoke tests to match. Paid plans are month to month, can be canceled
  at any time, and files remain downloadable.
- Added a YouTube API Services disclosure section to the privacy policy and
  terms of service (HTML pages and Markdown twins), covering the YouTube Terms
  of Service and Google Privacy Policy references, what YouTube connection data
  BitterClip stores, and how to revoke access via Google security settings.
  Required for Google OAuth app verification of the YouTube publishing
  integration. Effective dates bumped to June 9, 2026.
- Re-established the logo amber/orange as BitterClip's primary brand and CTA
  color instead of mixing violet, amber, and pink action accents.
- Added `https://bitterclip.com/privacy` and `https://bitterclip.com/privacy.md`
  so provider app registration and public users have a discoverable privacy
  policy for the website, app, connector, and publishing integrations.
- Added `https://bitterclip.com/terms` and `https://bitterclip.com/terms.md`
  so provider app registration and public users have discoverable terms for the
  website, app, connector, billing, and publishing integrations.

### Deployment

- Added a deliberate ISO4 release baker and publication contract. It renders
  exact 60fps homepage WebGL frames from all 288 native source-video frames,
  compares web encodes, packages responsive media and posters with hashes and
  probe receipts, and selects only immutable content-addressed generation URLs.
  Generated movies remain outside this public repository and are reused across
  unrelated website deploys.

### Repository Metadata

- The official MCP Registry lists BitterClip's hosted server as
  `com.bitterclip/bitterclip` (`mcp-registry/server.json`), which MCP clients and
  directories that mirror the registry can find. `/.well-known/mcp-registry-auth`
  proves the domain.
- Added a current-state entrypoint, a complete internal-document authority map,
  and focused homepage, public-content, ISO4 authoring, and ISO4 release
  runbooks. Historical specs and workshop records now identify themselves as
  evidence rather than silently competing with current instructions. A docs
  audit enforces the registry and public/generated-content boundary, while an
  informational Artifact status command reports exact cinematic renderer-input
  drift without rerendering or blocking ordinary website deploys.
- Added the missing Markdown alternate and canonical response contract for the
  public data-deletion instructions, bringing that provider-facing route under
  the same HTML/Markdown discovery contract as the rest of the site.
- Updated the README's semantic description and product model to match the
  episode-first object chain: an Episode is the session workspace and its primary
  full-length Program, a Clip is an editable derivative of an Episode, a Render is
  a materialization attempt, and an Export is one completed exact rendered
  version. The documented workflow now ends in a human-confirmed publish rather
  than an approved-clip handoff.

### Public Hygiene

- Removed the current-tree copy-research and truth-audit journals from the public
  repository. Public product truth, neutral event names, and semantic history
  remain inspectable here; commercial rationale, cost evidence, funnel results,
  and experiment interpretation now route to the adjacent private product
  authority.

- Removed an internal production-readiness report from the public repository,
  rewrote the two affected tip commits out of branch history, restored branch
  protection, and kept production/customer detail out of the public docs tree.

## 2026-06-04

### Website

- Added visible footer links to the AI-readable discovery files and public
  GitHub repository.
- Added JSON-LD structured data for BitterClip as a website and software
  application connected to the broader Bitter organization.
- Expanded `https://bitterclip.com/llms.txt` into a curated agent index and
  added `https://bitterclip.com/llms-full.txt` as a one-fetch Markdown context
  bundle.

### Deployment

- Added exact nginx routes for `/docs` and `/mcp` so canonical extensionless
  page URLs resolve directly instead of relying on directory-slash redirects.
- Added canonical HTTP `Link` headers for Markdown page mirrors so the HTML
  pages remain the canonical search destinations.

### Repository Metadata

- Documented the `llms-full.txt` convention in the README and AGENTS guide.
- Added `CONTRIBUTING.md`, `SECURITY.md`, and a GitHub pull request template so
  public-site changes have first-class guidance for context, verification,
  deployment notes, and sensitive-information boundaries.
- Moved the generic cross-repo public marketing standard out of this product
  repository and into Factory policy, leaving BitterClip as a product-specific
  example rather than the owner of constellation-wide standards.

## 2026-06-03

### Product Context

- Defined BitterClip as a speaker-aware media workspace for turning long
  recordings into source-linked clips.
- Added a first-class explanation of how BitterClip fits into the Bitter
  constellation and applies Bitter's agent-operable model to recorded media.
- Documented the BitterClip product model:
  `Recording -> Transcript -> Speakers -> Moments -> Clips -> Exports -> Publishing`.

### Website

- Overhauled the public home page around the message "Cut clips where your
  context lives."
- Updated the visible site language toward an agent-operable media studio for
  recordings, transcript context, verification, exports, and publishing.
- Added footer crosslinks to Bitter and the public BitterClip documentation
  surfaces.
- Added Markdown twins for public pages:
  `https://bitterclip.com/index.md`, `https://bitterclip.com/docs.md`, and
  `https://bitterclip.com/mcp.md`.
- Added `https://bitterclip.com/llms.txt` as an AI crawler entry point linking
  canonical HTML pages, Markdown alternates, and public repository context.
- Added page-head Markdown alternate links and per-page canonical URLs.

### Deployment

- Documented that the site is deployed on BitterGrid as the
  `bitterclip-marketing` service for `bitterclip.com`.
- Documented the `main` branch deployment hook: pushes to `main` trigger
  BitterGrid to rebuild and publish `bitterclip.com`.
- Documented the static deployment path: Nuxt generation, Docker build, nginx
  runtime, `/up` health check, and `config/deploy.yml`.

### Repository Metadata

- Updated the GitHub repository description to:
  "BitterClip is a speaker-aware media workspace for turning long recordings
  into source-linked clips."
- Rebuilt `README.md` as the template-quality public context document for this
  repo and as a pattern for other public Bitter constellation repositories.
- Added this `CHANGELOG.md` convention for public semantic change history.
- Added `.github/release.yml` so GitHub-generated release notes can group
  future PRs by product context, website changes, deployment, repository
  metadata, and public hygiene.
- Documented the Markdown mirror convention: every public HTML page should have
  a corresponding Markdown file, sitemap entry, and head alternate.

### Public Hygiene

- Removed internal DNS, mailbox, and DMARC operational notes from public README
  copy.
- Added ignore rules for `.env` files, key material, logs, generated output,
  test reports, and local agent/tooling directories.
- Preserved the boundary that this repository contains the public website, not
  the private product application, Rails workspace, media-processing backend,
  billing system, or customer data store.
