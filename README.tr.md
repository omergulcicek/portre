<h1 align="center">Portre</h1>

<p align="center"><a href="README.md">English</a> | <strong>Türkçe</strong></p>

<p align="center">
  <img src=".github/assets/portre-hero.webp" alt="Çizim portrelerden oluşan bir duvar. Ortadaki göz kırpıp gülüyor, diğerleri ona bakıp gülümsüyor" width="840" />
</p>

<p align="center">Yüzünü, saçını, kıyafetini değiştirerek kendi portreni oluştur. Göz kırpar, imlecini izler, sana tepki verir.<br />Ücretsiz, üyelik gerekmiyor.</p>

<p align="center"><a href="https://portre.io/tr"><strong>portre.io</strong></a></p>

## Dene

- **Yaklaş**, gülümser.
- **Tıkla**, göz kırpar. Hızlı hızlı tıklarsan başı döner.
- **Basılı tut**, sakız balonu şişirir.
- **Kulaklık tak**, arada bir müzikle başını sallar.

## Paylaş

Portrenin tamamı sayfa adresindeki kısa koda sığar. Bağlantıyı açan herkes aynı yüzü görür, portre hiçbir yerde saklanmaz.

## Hazır portreler

Bazılarının kendine özgü bir hareketi var. Birini seç, sonra basılı tut.

<p align="center">
  <img src=".github/assets/portre-moves.webp" alt="Tony Stark zırhını giyip uçuyor, Gandalf asasını parlatıyor, Fatih Sultan Mehmet gül kokluyor, Jack Sparrow şapkasını kaldırıyor, Michael Jackson öne eğiliyor" width="840" />
</p>

## Sitende kullan

[portre.io](https://portre.io/tr) adresinde portreni oluştur, ID’sini kopyala.

React, Vue ve diğer framework’ler için bir kez kur:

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

Kurulum gerekmez:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/portre@1"></script>

<portre-avatar code="a0121142707755000230"></portre-avatar>
```

Angular, Svelte ve diğerlerinde de bu etiketi kullan. [Örneklere bak](packages/portre/README.md#angular-svelte-and-others).

### Rastgele portreler

ID gerekmez:

<!-- prettier-ignore -->
```jsx
<Portre random /> // her açılışta başka biri
<Portre random="1" /> // herkeste hep aynı kişi
```

Değer olarak kullanıcı ID’si gibi istediğin şeyi yazabilirsin.

### Seçenekler

Boyut, tam boy, göz kırpma ve diğerleri [seçenek listesinde](packages/portre/README.md#options).

## Karakterler hakkında

Hazır portrelerin bir kısmı, film ve kitap karakterlerinin eğlence için yapılmış hayran çizimleri. Portre ücretsiz, hak sahipleriyle bir bağlantısı yok ve lisans bu karakterleri kapsamıyor. Bir karakterin hak sahibiysen ve kaldırılmasını istiyorsan [issue aç](https://github.com/omergulcicek/portre/issues), kaldırırım.

---

[Ömer Gülçiçek](https://omergulcicek.com) tarafından [ViraStack Start](https://github.com/virastack/start) ile geliştirildi. [MIT](LICENSE) lisanslı.
