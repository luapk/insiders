# Insiders Factory — Character Continuity Bibles

Source of truth for each character's look. Each `CHARACTER_CORE` block below goes
word-for-word into the Veo prompt when that character is selected (appearance only —
the pipeline adds float, action, mouth, background, camera and quality). Design
sheets that these are drawn from live in `assets/characters/*_sheet.webp`.

Status legend: **LIVE** = selectable and generating · **PENDING** = bible drafted,
waiting on a clean hero frame (+ preview clip) before it can be switched on.

| Character | Dropdown slot | Design sheet | Status |
|---|---|---|---|
| Gut (new tadpole) | Gut Bacteria | gut_sheet.webp | PENDING (new design; old dome-head gut stays live until the new hero frame + clip land) |
| Mitochondria | Energy Cell | mitochondria_sheet.webp | PENDING |
| Hair cell | Hair Cell | hair_sheet.webp | PENDING |
| Immune cell | Immune Cell | immune_sheet.webp | PENDING |
| Muscle cell | Muscle Cell | — | Not supplied |

---

## Gut Bacteria — NEW design (tadpole)

> **Note:** this replaces the current dome-head/golden-coral gut. The live app keeps
> the old design until the new hero frame + a new preview clip are in, because the
> current `insiders.mp4` landing clip shows the old gut.

CHARACTER: A cheerful translucent tadpole-like gut creature. Oversized smooth rounded
frog-like head making up the top third, tapering into a long, curved, pollywog tail
body. Material: CLEAR lime-GREEN translucent glass-jelly — wet glossy surface, soft
subsurface scattering, a single soft specular highlight on the crown. Interior: a
dense coil of glossy PINK and ORANGE intestines packed visibly inside the translucent
body, clearly seen through the skin — the defining feature. Eyes: exactly TWO small
round dark eyes set wide and low on the face, friendly and expressive. Mouth: a wide,
soft, highly expressive mouth. Limbs: small translucent webbed hand-fins either side.
NEVER: opaque, dome-headed, golden-coral interior (that is the OLD design), dry,
clothed, large white sclera.

## Energy Cell — Mitochondria

CHARACTER: A glowing neon mitochondria, shaped like a soft rounded bean / peanut.
Material: translucent blue-green bioluminescent body with a VIOLET-PURPLE glowing
rim-light outline, as if lit from within. Interior: a swirling tangle of luminous
pale-cyan filaments (cristae) coiling through the lower body like glowing noodles —
the defining feature. Eyes: exactly TWO round PINK-MAGENTA neon glowing eyes; a
matching pink neon smile-line mouth. Overall look: holographic, electric, softly
pulsing, hovering. NEVER: opaque, dull, hard-edged, limbs, hair, spikes.

## Hair Cell

CHARACTER: A delicate sensory hair cell styled like a weeping willow / sea anemone.
Base: a bulbous rounded AMBER-TAN root bulb (organ-like, soft, glossy). Stalk: a
slender curved tan neck rising from the bulb. Near the top of the stalk: exactly TWO
small bead eyes and a small round mouth. Crown: a dense cascade of long, fine, WHITE
feathery strands (stereocilia) fanning up and then draping down and outward like
willow fronds — the defining feature, always flowing and trailing. Render:
naturalistic, soft, organic, photoreal. NEVER: glass, neon, spiky, stiff strands,
hard geometry.

## Immune Cell

CHARACTER: A friendly immune cell shaped like a soft pufferfish sphere. Material:
pale translucent FROSTED-BLUE glass, faintly glowing, soft subsurface scattering.
Surface: entirely covered in soft, semi-translucent tapering SPIKES with pale YELLOW
tips — the defining feature; spikes are soft and gently drifting, not sharp. Eyes:
exactly TWO round eyes with blue irises; a small soft mouth. Scattered tiny yellow
flecks across the body. Expressive and rounded. NEVER: opaque, hard/dangerous
spikes, green, dome-headed, limbs.

---

## What I need from you (per character) to switch each one LIVE

1. **Clean hero frame** — one isolated single pose (front or hero 3/4), full body in
   frame, neutral or happy expression, plain black or transparent background,
   ≥1024px, PNG. Name it and drop it in `assets/characters/`:
   - `gut_hero.png` · `mitochondria_hero.png` · `hair_hero.png` · `immune_hero.png`

Once a character's hero frame is in, I'll: point its registry entry at it, generate a
short idle preview clip through the Veo pipeline for the landing panel, and flip it
from PENDING to LIVE in the dropdown.

(Muscle Cell stays "Soon" until its design + frame exist.)
