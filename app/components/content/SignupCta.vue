<script setup lang="ts">
import { computed } from 'vue'
import { buildSignupUrl } from '~/utils/signup-attribution'

// Canonical Creator sign-up CTA. Reads signup_url from _data/site.yml.
// Invoke: ::signup-cta  (or :SignupCta)
const route = useRoute()
const { data: site } = await useAsyncData('site', () =>
  queryCollection('site').first(),
)
const signupUrl = computed(() => buildSignupUrl({
  baseUrl: site.value?.signup_url,
  query: route.query,
  surface: 'docs',
  landingPath: route.path,
}))
</script>

<template>
  <p class="docs-snippet docs-cta">
    <a :href="signupUrl">Start with Creator</a> for $24/month.
    We'll email you a verification link after signup; confirm it to start uploading and
    transcribing recordings.
  </p>
</template>
