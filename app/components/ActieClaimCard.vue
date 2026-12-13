<script setup lang="ts">
import { actieUtrecht as page } from '~/data/actie-utrecht'

/**
 * The amber proefles card on `/actie-utrecht/`: a heading and `LeadForm`. The page mounts it twice — under the hero and again
 * after the stappenplan — so each instance names itself in the office mail.
 */
defineProps<{
  /** Where the card sits, for the office mail (`LeadForm`'s `source`). */
  source: string
  positie: Positie
}>()
</script>

<template>
  <div class="flex w-full max-w-[480px] flex-col gap-5 rounded-block bg-brand-500 p-6 md:p-8">
    <h3 class="text-[19px] leading-[26px] tracking-[-0.01em] text-balance">{{ page.form.title }}</h3>

    <!-- The form sits on a linen tile inside the amber, as in TrialCta:
         an amber button on the amber block would disappear. -->
    <div class="rounded-tile bg-linen p-5">
      <LeadForm :source="source" :positie="positie" actie="utrecht" />
      <CtaNote class="mt-3" />
    </div>
  </div>
</template>
