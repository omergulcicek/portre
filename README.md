<h1 align="center">Portre</h1>

<p align="center"><strong>English</strong> | <a href="README.tr.md">Türkçe</a></p>

<p align="center">
  <img src=".github/assets/portre-hero.webp" alt="A wall of illustrated portraits. The one in the middle winks and laughs, and the others turn their eyes to it and smile" width="840" />
</p>

<p align="center">Change the face, hair and clothes to make your own portrait. It blinks, follows your pointer and reacts to you.<br />Free, no account needed.</p>

<p align="center"><a href="https://portre.io"><strong>portre.io</strong></a></p>

## Try it

- **Come closer** and it smiles.
- **Click** and it winks. Click fast and it gets dizzy.
- **Press and hold** and it blows a gum bubble.
- **Give it headphones** and it nods along to the music now and then.

## Share it

The whole portrait fits in a short code in the page address. Anyone who opens the link sees the same face, and nothing is stored.

## Use it on your site

The code of your portrait is in the page address, after `p=`.

### React

```bash
npm install portre
```

<!-- prettier-ignore -->
```jsx
import { Portre } from "portre/react"

<Portre id="a0121142707755000230" />
```

### Vue

```bash
npm install portre
```

```vue
<script setup>
import { Portre } from "portre/vue"
</script>

<template>
  <Portre id="a0121142707755000230" />
</template>
```

### HTML

Nothing to install:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/portre@1"></script>

<portre-avatar code="a0121142707755000230"></portre-avatar>
```

Use this tag in Angular, Svelte and others too. [See the examples](packages/portre/README.md#angular-svelte-and-others).

Size, full body, blinking and the rest are in the [list of options](packages/portre/README.md#options).

---

If Portre made you smile, you can [buy me a coffee](https://buymeacoffee.com/omergulcicek).

Made by [Ömer Gülçiçek](https://omergulcicek.com) with [ViraStack Start](https://github.com/virastack/start). [MIT](LICENSE) licensed.
