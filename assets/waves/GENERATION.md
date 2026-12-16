# Circular waveform textures

Three textures created with the built-in image_gen tool. Final files: `circular-{balanced,sparse,dense}-{600,1200}.webp`. Original transparent alpha is retained, resized with Lanczos and quantized to 16 levels; white alpha masks are encoded in lossless WebP. CSS supplies section colors. Each block displays one ring centered on its top edge, half-clipped, with a different rotation.

## Shared prompt

Single isolated circular recorded audio waveform, black ink on true transparent background. Signal wraps a full 360-degree round ring. Fine inward/outward radial spikes, irregular amplitudes, granular stippled particles and porous edges. Center hole and outside transparent. Centered ring with margin. No regular sun rays, spiral, concentric circles, text, watermark, shadow or glow.

## Variants

- Balanced: dense narrow baseline, hundreds of fine spikes, uneven clusters of tall amplitude peaks and quieter thin stretches.
- Sparse: thin uneven baseline, three separated dramatic clusters of tall narrow peaks, long quiet stretches and generous negative space.
- Dense: thick dense circular band with closely spaced short irregular spikes, six or seven broad amplitude swells and rich granular stippling; avoid large isolated spikes.

Texture reference: https://djtechtools.com/wp-content/uploads/2010/01/waveforms.jpg

## Horizontal variants

Built-in image_gen prompts: wide 3:1 horizontal recorded audio waveform, black ink on true transparent background. Grainy stippled porous edges and dense core. Begin with a thin flat silent baseline for the first 12%, grow into irregular peaks, then decay to a thin flat silent baseline for the final 12%. Full signal contained with horizontal margins; no cropped peaks, text, watermark, glow or background rectangle.

- Swell: one broad central amplitude swell, strongest slightly right of center.
- Bursts: three separated asymmetric bursts with quiet valleys.
- Rhythm: many smaller uneven rhythmic bursts with two medium accents.

Optimized to lossless WebP white alpha masks at 600×200 and 1200×400 with 16 alpha levels. The first three sections retain circular graphics; remaining sections cycle through horizontal graphics. The final reuse is mirrored. Horizontal graphics remain level and fully visible near the top of the section so the quiet ends remain visible.

Current placement: circle / horizontal / circle / horizontal / circle / horizontal / circle. The hero retains its balanced circle and original rotation. Every graphic is centered on the top edge and half-clipped, including horizontal waveforms.
