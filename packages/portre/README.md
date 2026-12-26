# portre

<p align="center">
  <img src="https://raw.githubusercontent.com/omergulcicek/portre/master/.github/assets/portre-hero.webp" alt="A wall of illustrated portraits. The one in the middle winks and laughs, and the others turn their eyes to it and smile" width="840" />
</p>

Live avatars that blink, follow your cursor and react to clicks. For React, Vue, HTML and any other framework.

Make a portrait on the [Portre site](https://portre.io) and copy its ID.

```bash
npm install portre
```

There are ready-made portraits too, and some have a move of their own. Press and hold to see it:

<p align="center">
  <img src="https://raw.githubusercontent.com/omergulcicek/portre/master/.github/assets/portre-moves.webp" alt="Tony Stark puts on his suit and flies, Gandalf lights his staff, Mehmed II smells a rose, Jack Sparrow lifts his hat and Michael Jackson leans over" width="840" />
</p>

## React

<!-- prettier-ignore -->
```jsx
import { Portre } from "portre/react"

<Portre id="a0181110003422003500" title="Ada" />
```

## Vue

```vue
<script setup>
import { Portre } from "portre/vue"
</script>

<template>
  <Portre id="a0181110003422003500" title="Ada" />
</template>
```

In React and Vue the server sends the drawing with the page, so it shows without JavaScript too.

## HTML

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/portre@1"></script>

<portre-avatar code="a0181110003422003500" label="Ada"></portre-avatar>
```

No install needed. With a bundler, write `import "portre"` instead of the script.

The tag is empty until the script runs. Give it a size in your CSS, and nothing on the page moves:

```css
portre-avatar {
  display: inline-block;
  width: 160px;
  height: 160px;
}
```

## Angular, Svelte and others

Use the `<portre-avatar>` tag here too, and write `import "portre"` once.

```svelte
<script>
  import "portre"
</script>

<portre-avatar code="a0181110003422003500" size="80"></portre-avatar>
```

Angular asks for `CUSTOM_ELEMENTS_SCHEMA`, and binds with `attr.`:

```ts
import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core"

import "portre"

@Component({
  selector: "app-root",
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<portre-avatar [attr.code]="code"></portre-avatar>`
})
export class App {
  code = "a0181110003422003500"
}
```

## Ready-made portraits

<!-- prettier-ignore -->
```jsx
<Portre id="einstein" />
```

The ready-made portraits have a name for an id, such as `bob-marley`, `frida-kahlo` or `einstein`. When a drawing gets better in a new version, a name shows the new one, and a code stays as it is. Pick one on the [Portre site](https://portre.io) and copy its ID.

Their drawings are in a separate file, which a browser loads only when a page shows one of them. The special moves of some characters are in more files, for the first time somebody holds one down. An avatar of your own loads none of this. Only `portre/svg` always has the drawings, because its functions answer at once.

## Random portraits

<!-- prettier-ignore -->
```jsx
<Portre random /> // somebody new on every visit
<Portre random="1" /> // always the same person, for everybody
```

The value can be anything, such as a user ID. An `id` goes first, so `random` can be for the users without one. In HTML it is the same attribute on `<portre-avatar>`. Without a value the browser picks the face, so the server sends none.

## Options

| React, Vue      | HTML             | Default |                                                        |
| :-------------- | :--------------- | :------ | :----------------------------------------------------- |
| `id`            | `code`           |         | The portrait code. A code that nobody has is a ghost.  |
| `random`        | `random`         |         | A portrait without a code, see above.                  |
| `title`         | `label`          |         | Name for screen readers, see below.                    |
| `size`          | `size`           | `160`   | Width and height in pixels.                            |
| `fullBody`      | `full-body`      | `false` | From head to toe. `size` is the height, 0.6 the width. |
| `popOut`        | `pop-out`        | `false` | The head rises out of a lower background.              |
| `animated`      | `animated`       | `true`  | Off, it is a still drawing.                            |
| `followPointer` | `follow-pointer` | `true`  | The eyes follow the pointer.                           |
| `blink`         | `blink`          | `true`  | Blinks now and then.                                   |
| `reactions`     | `reactions`      | `true`  | Answers when it is hovered, clicked or held down.      |

Without a `title` an avatar is decorative, and screen readers skip it. A ready-made portrait has its full name by default, so `einstein` is "Albert Einstein". Write `title=""` to make it decorative too.

The id `brand` is always the ghost of Portre itself, for a link or a credit. Its title is "portre.io" by default.

In HTML, turn off what is on with `"false"`, as in `blink="false"`.

## Only the drawing

`portre/svg` needs no framework and no browser. It gives you a still portrait as text:

```js
import { isPortreCode, portreGroup, portreShoulders, portreSvg } from "portre/svg"

portreSvg(code, { fullBody: true, size: 240, title: "Ada" }) // "<svg …>"
portreGroup(code, { prefix: "ada-" }) // "<g …>", for an <svg> of your own
portreShoulders(code) // how high the shoulders are in that <g>
isPortreCode(code) // true when somebody has it
```

`portreGroup` is always the full body, without a background. It stands on `0,0`, up is negative, and it is at most 84 high and 45 wide. `prefix` goes in front of the ids inside; without it they are made from the code.

Move the parts with your own CSS:

| Class                                     |                                                                        |
| :---------------------------------------- | :--------------------------------------------------------------------- |
| `portrait-arm-left`, `portrait-arm-right` | On the left and right of the drawing. `rotate: -130deg` raises either. |
| `portrait-leg-left`, `portrait-leg-right` | With the shoe.                                                         |
| `portrait-eyes`                           | To blink, add `transform-box: fill-box; transform-origin: center`.     |
| `portrait-head`                           | With the hair and the hat.                                             |

A `px` inside an arm or a leg is 5.8 / 7 of a unit.

The styles of an avatar stay inside it. It respects the reduced motion setting.

## About the characters

Some of the ready-made portraits are fan drawings of characters from films and books, made for fun. Portre is free and has no connection to their owners, and the license does not cover the characters. If you own the rights to one and want it removed, [open an issue](https://github.com/omergulcicek/portre/issues) and I will take it out.

## License

[MIT](LICENSE)
