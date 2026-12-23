---
title: Edit and export with MCP
tools: [episode_read, episode_zoom, episode_edit, render_create, render_status]
---

# Edit and export with MCP

Read an Episode before editing. The returned revision, occurrence IDs, and Program ranges identify what is currently editable. Inspect a narrow region with `episode_zoom` when a boundary needs evidence. `episode_edit` applies one supported change against the expected revision and returns a receipt. Re-read after a conflict or when the target changes.

Use `render_create` for the exact target and revision. It can reuse a current render or one already in progress.
Check readiness with `render_status`. Keep the edit, render request and exact Export IDs distinct.

A ready graph Export carries no dialogue-seam evidence. Recorded reads report delivery only.
Missing means unknown. Once the Export is ready, check it yourself: call `export_sample_frames`
with the exact Export identity and no `times`. One answer covers up to 60 s: it names what stands out
by second, asks about what may be meant, says what sounds at every cut and shows the film in rows of
pictures. A question is not a fault, so look at that second before you change anything. Ask for the rest
of a longer film with `window`, and look again with a short one where something is still unclear. Sound is
measured there, not heard: never say you listened, and report any cuts or audio you could not check.

In both current and recorded reads, a failed or refused Export can include `cause.code` and `cause.family`. For example, `render_graph_deadline` belongs to `timed_out`. Cancellations and pending retries have no cause. To check an earlier Export request, use `read_scope` set to `recorded` with its original target, revision and `render_request_id`.
