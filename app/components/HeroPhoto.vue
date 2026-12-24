<script setup lang="ts">
/**
 * The photograph behind a hero, sized per screen. It is the page's LCP element.
 *
 * The phone file is a crop, not a scaled copy: `object-cover` on a tall, narrow
 * hero only ever shows a strip of the picture. It is cut 980px in from the left
 * of the 2400px original, 1000px wide, which is where `object-[70%_center]`
 * lands on both files, so the framing is the same whichever one loads.
 *
 * Files are cached for a month as immutable: a new photo needs new file names.
 */
</script>

<template>
  <picture class="contents">
    <source media="(max-width: 500px)" srcset="/img/home-hero-phone.webp" type="image/webp">
    <!-- Below 1250px the hero is taller than 16:9, so the picture is drawn
         wider than the viewport. -->
    <source
      srcset="/img/home-hero-1600.webp 1600w, /img/home-hero-2400.webp 2400w"
      sizes="(max-width: 1250px) 1250px, 100vw"
      type="image/webp"
    >
    <img
      src="/img/home-hero.jpg"
      alt=""
      width="2400"
      height="1350"
      fetchpriority="high"
      class="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center]"
    >
  </picture>
</template>
