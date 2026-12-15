<script setup lang="ts">
import { features } from '~/data/site'

/**
 * The four reasons as a single card, for the homepage only.
 *
 * It hangs over the bottom edge of the hero — the page pulls it up — so the
 * four read as the hero's last line and the subjects follow straight after.
 * Everywhere else the same four are `FeatureGrid`: a heading, four cards with
 * their full copy and a link to Over ons. This one prints each feature's
 * `short` line instead of its `body`.
 *
 * The heading is still here, visually hidden. The band has no room for one,
 * but without it the four titles would be h3s hanging straight off the h1,
 * and the h2 is something the page has always carried.
 *
 * Four across from the header's own desktop floor; two by two below it, with
 * the drawing stacked over the text on a phone, where a column is too narrow
 * to hold both side by side.
 */
</script>

<template>
  <div>
    <h2 class="sr-only">Waarom onze leerlingen zo tevreden zijn?</h2>

    <ul
      class="mx-auto grid max-w-[1180px] list-none grid-cols-2 rounded-block bg-white px-1 py-1.5 shadow-float md:px-2 md:py-4 desk:grid-cols-4 desk:py-6"
    >
      <li
        v-for="(feature, index) in features"
        :key="feature.title"
        class="flex flex-col items-start gap-2 border-line-ink px-3 py-3.5 md:flex-row md:items-center md:gap-4 md:px-5 md:py-3 desk:py-1"
        :class="[
          index % 2 === 1 && 'border-l',
          index >= 2 && 'border-t desk:border-t-0',
          index === 2 && 'desk:border-l',
        ]"
      >
        <!-- The drawings carry the brand amber themselves, as in FeatureGrid. -->
        <img
          :src="`/img/feature-${feature.icon}.svg`"
          alt=""
          aria-hidden="true"
          class="block h-[30px] w-auto flex-none md:h-[38px]"
        >
        <div class="min-w-0">
          <h3 class="text-[15px] leading-[20px] tracking-[-0.01em] md:text-[16px] md:leading-[22px]">
            {{ feature.title }}
          </h3>
          <p class="text-[12px] leading-[17px] text-ink-600 md:text-[13px] md:leading-[18px]">
            {{ feature.short }}
          </p>
        </div>
      </li>
    </ul>
  </div>
</template>
