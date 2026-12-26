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

The whole portrait fits in a short code in the page address. Anyone who opens the link sees the same face, and the portrait is not stored anywhere.

## Ready-made portraits

Some of them have a move of their own. Pick one, then press and hold.

<p align="center">
  <img src=".github/assets/portre-moves.webp" alt="Tony Stark puts on his suit and flies, Gandalf lights his staff, Mehmed II smells a rose, Jack Sparrow lifts his hat and Michael Jackson leans over" width="840" />
</p>

## Use it on your site

Make a portrait on [portre.io](https://portre.io) and copy its ID.

For React, Vue and other frameworks, install it once:

```bash
npm install portre
```

### React

<!-- prettier-ignore -->
```jsx
import { Portre } from "portre/react"

<Portre id="a0121142707755000230" />
```

### Vue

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

### Random portraits

No ID needed:

<!-- prettier-ignore -->
```jsx
<Portre random /> // somebody new on every visit
<Portre random="1" /> // always the same person, for everybody
```

The value can be anything, such as a user ID.

### Options

Size, full body, blinking and the rest are in the [list of options](packages/portre/README.md#options).

## About the characters

Some of the ready-made portraits are fan drawings of characters from films and books, made for fun. Portre is free and has no connection to their owners, and the license does not cover the characters. If you own the rights to one and want it removed, [open an issue](https://github.com/omergulcicek/portre/issues) and I will take it out.

---

If Portre made you smile, you can [buy me a coffee](https://buymeacoffee.com/omergulcicek).

Made by [Ömer Gülçiçek](https://omergulcicek.com) with [ViraStack Start](https://github.com/virastack/start). [MIT](LICENSE) licensed.
