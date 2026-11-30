# Nevermore release readiness

## Current state (2026-10-25): released

- **Nevermore Halloween 1.1.0** (SOFT and HAUNTED) is public: [release `nevermore-v1.1.0`](https://github.com/RBraga01/GlassPlay/releases/tag/nevermore-v1.1.0),
  asset `Nevermore-Halloween-1.1.0.zip`, SHA-256 `f8b154d0cab073102b3604a01e297a6e4fe2134670f47739d5b3f937e6272937`, source commit `ffeaadd` (private
  RBraga01/Nevermore, tag `v1.1.0`). Record: [`releases/nevermore-1.1.0.json`](../../releases/nevermore-1.1.0.json).
- Owner authorization of 2026-10-25 covers: GlassPlay public after a security audit, the
  release, and the website update. It does not cover making Nevermore public, Blender/Meshy
  sources, or Raven Framework redistribution.
- Anonymous availability gate passed: release page and asset reachable without
  authentication, SHA-256 matched, extraction and `verify_release.py` PASS.
- `config/publication.json`: `applications.nevermore.approved=true`, `framework_included=false`,
  `framework_permission=null` (no Raven permission is claimed).
- Physical Prism: **DEVICE-UNVERIFIED**. Raven's official third-party Framework/deployment
  process remains pending on Raven's side.

The sections below are the historical record before the release; references to
the former single `application` policy field describe that earlier schema.

---


**Website launched; application release held.**
The GlassPlay website is live at <https://rbraga01.github.io/GlassPlay/>, published
from this repository (then private) on 2026-10-22 with the owner-approved Nevermore
images and videos (PR #2, `533192b`; owner copy corrections in PR #3, `fe6993a`).
Nevermore `1.0.0-rc.2` (source `b4980cf`) is packaged, independently verified
and held as a private draft with a Raven engineering handoff. Public application
downloads remain withheld until Raven publishes its third-party deployment
process.

The exact candidate, test evidence and original draft are documented in
[BASELINE.md](BASELINE.md). [INSTALLATION.md](INSTALLATION.md) covers dependencies,
internal installation, verification and the existing reproducible packaging
procedure. [Release metadata](../../releases/nevermore-rc2.json) provides individual
hashes for all 34 runtime files and every packaged payload.

## Owner decisions

| Decision | Current state | Record |
| --- | --- | --- |
| Website launch from private source | **Approved and live** (2026-10-22) | `config/publication.json` `site.approved=true`; GlassPlay source stays private |
| Website promotional media | **Approved and live** (2026-10-22) | 19 files pinned by `docs/media/manifest.json` and `media-bundles/nevermore-web-media.zip`; original models stay excluded |
| Hosting route | **GitHub Pages from the private repository** (owner has GitHub Pro) | Pages via GitHub Actions; `github-pages` environment limited to `main`; protected `main`; see [deployment](../DEPLOYMENT.md) |
| Application source code license | **Decided: MIT** | Recorded in Nevermore `LICENSE`; applies to Nevermore code only |
| Application artwork/media terms | **Decided: All Rights Reserved** for Nevermore-specific assets; CC0/Apache-2.0 upstream terms kept | Recorded in Nevermore `ASSET_LICENSES.md` |
| Raven Framework | External dependency, not included or relicensed | Raven's official third-party Framework/deployment process is pending on Raven's side; Nevermore's `RAVEN_FRAMEWORK.md` is the one section to update |
| Public candidate ZIP/downloads | Held (rc.2 private draft) | Approve after Raven deployment guidance and device testing; keep `application.approved=false` and download URLs absent until then |

No MIT, CC0, Creative Commons or other license has been imposed on the owner's
code or artwork. Website approval covers the website and its 19 media files only;
it does not authorize application downloads. The candidate ZIP and the private
draft demonstration videos have not been uploaded or exposed.

Physical Prism testing is a separate validation requirement before making a
physical-device support claim. It does not prevent preparing a Windows/Simulator
preview with appropriate rights and accurate labeling. No additional Meshy
account confirmation is requested.

The live website supports the Oct 28 Raven introduction without publishing
application source or the candidate ZIP. `config/publication.json` records
`site.approved=true` and `media.approved=true`, with `application.approved=false`
and no install or release URLs. The public contact destination is the owner's
[GitHub profile](https://github.com/RBraga01); visitor navigation must not point
to private repositories.

Launch verification on the live URL (2026-10-22): all routes return 200 and an
unknown path returns 404; the 19 live media files match their approved SHA-256
hashes; mobile (375 px) layout has no horizontal scroll or broken images;
the promo video plays with controls and captions and is not autoplayed; live
mobile Lighthouse scored home 98/100/100/100 and Nevermore 97/100/100/100.

Publishing is automatic: while `PAGES_PUBLICATION_APPROVED=true`, every merge
into protected `main` that touches site inputs rebuilds, re-checks and
redeploys the site. Set the variable to `false` to stop future deployments; that
does not take down the current site.

## Existing rights evidence and notices

**Meshy: USER-ATTESTED-MESHY-PAID-ACCOUNT.** The exact upstream attestation is
preserved in the metadata: the owner states that every Meshy-generated model
used by Nevermore was generated by the owner in the owner's paid Meshy account.
The account/contract was not independently inspected. The statement covers the
Meshy-derived production models; original BLEND/FBX/GLB exports remain excluded.
This attestation does not select the owner's public license for rendered media.

The package includes `THIRD_PARTY_NOTICES.md`, `RIGHTS.md`, `CREDITS.json` and the
offline model's Apache-2.0 license. The notices and credits are pinned payloads.

| Material | Recorded basis and delivery treatment |
| --- | --- |
| Raven Framework 1.0.6 | Proprietary external dependency; its pinned `LICENSE` requires express permission; no SDK code/binary is included |
| Vosk small English model and Python API | Apache-2.0 recorded upstream; model bundled with its license/provenance, API installed separately |
| Raven, Skull Warden, Veiled Wraith Bride, Ocular Maw | Owner's Meshy paid-account attestation; approved rendered media only |
| Freesound recordings | Individual CC0 1.0 records with creator URLs and processing in `CREDITS.json` |
| Guardian speech | Original fictional voice generated locally with Qwen3-TTS; model/code not bundled and no real-person impersonation claimed |
| Tarantula references | Public-domain dedication recorded upstream; attribution retained in credits |
| Feather and Azure Night reference images | Owner-supplied references; no blanket third-party license claim |
| Qt/PySide6, OpenCV, NumPy and other SDK dependencies | Installed separately under their own applicable terms; no dependency binaries bundled |

These are the recorded provenance statements, not an independent legal/account
audit. Upstream immutable notice source:
[Nevermore notices at the integrated revision](https://github.com/RBraga01/Nevermore/blob/81df295f6825189bfba05288aca76595b4c59437/docs/release/public/THIRD_PARTY_NOTICES.md).
SDK terms source:
[Raven Framework pinned license](https://github.com/RavenResonance/raven-framework/blob/791afd896cc646636ef906f5bf06c09c8fbb430a/LICENSE).

## Release behavior and limitations

This candidate preserves the 20 authored encounters, approved Midnight Host
sequence, Skull Warden, Veiled Wraith Bride gesture, Ocular Maw Chest and final
72-frame Raven Dive. ARM, Trick or Treat, local Raven voice recognition, DISARM,
overlap rejection, cancellation and retrigger behavior remain the upstream
implementation. The refreshed build changes provenance/credits, not gameplay.

The Windows/Simulator evidence is distinct from physical hardware validation.
Voice fixture tests do not certify live-human recognition accuracy. Full
application tests and decoding passed in the existing Windows SDK environment;
a fresh-machine installation has not been executed. Upstream environment and
test commands are preserved in the installation guide.

## Approval handoff

The website introduction is complete. Changing published media requires a new
owner approval, a new bundle and manifest hash in `config/publication.json`, and
the same checked build. Keep application approval false and both candidate URLs
`null` until the application decision below.

For a later application release, record the code/art terms, applicable SDK
conditions and package scope separately. Update notices if needed, rebuild with
the existing packager if payloads change, verify the archive and refresh hashes
before attaching the exact approved package to its authorized destination. Only
that separate reviewed release decision enables public download links. Until
the respective scope is approved, retain the current withheld state and accurate
Windows/Simulator versus physical-device labels.
