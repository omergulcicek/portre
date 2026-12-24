# Portre

Make a face that blinks, looks around and follows your cursor. No account needed.

> First draft. The npm package and downloads are not here yet.

## Run it

```bash
pnpm install
pnpm dev  # http://localhost:3000
```

English lives at `/`, Turkish at `/tr`.

## How it works

- **Drawing:** every part is SVG on the same 400 × 400 grid, cropped to the face, in `src/features/portraits/components`.
- **Options:** the list of parts is `src/features/portraits/constants/parts.constants.ts`. They run from the least to the most, and a code stores the index of each option, so a new option in between changes existing codes.
- **Link:** the whole portrait is a 20-character code in the URL (`?p=b0121110001052000200`), one character per part. There is no database.

Built with [ViraStack Start](https://github.com/virastack/start).
