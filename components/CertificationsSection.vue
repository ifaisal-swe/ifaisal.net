<script setup lang="ts">
interface Certification {
  title: string
  issuer: string
  date: string
  image: string
  link?: { label: string; href: string }
}

const certifications: Certification[] = [
  {
    title: 'Professional Scrum Developer™ I (PSD I)',
    issuer: 'Scrum.org',
    date: 'Issued Dec 2026',
    image: '/badges/psd-i.png',
    link: {
      label: 'Show credential',
      href: 'https://www.credly.com/badges/b89e136e-e25e-4d03-bef2-20497af5f38d',
    },
  },
  {
    title: 'Red Hat Application Development I: Programming in Java EE (AD183 - RHA) - Ver. 7.0',
    issuer: 'Red Hat',
    date: 'Issued May 2026',
    image: '/badges/redhat-ad183.png',
    link: {
      label: 'Show credential',
      href: 'https://www.credly.com/badges/996bc9c4-50ae-488f-b122-b7788e8b84ae/linked_in_profile',
    },
  },
]
</script>

<template>
  <section id="certifications" class="pt-12">
    <SectionTitle title="Professional Certifications" />
    <ul class="flex flex-col gap-6">
      <li v-for="cert in certifications" :key="cert.title" class="flex gap-4">
        <img
          :src="cert.image"
          :alt="`${cert.title} badge`"
          width="72"
          height="72"
          loading="lazy"
          class="w-[72px] h-[72px] shrink-0 object-contain"
        />
        <div>
          <h3 class="text-lg font-semibold leading-snug">{{ cert.title }}</h3>
          <p class="text-ink-muted mt-0.5">{{ cert.issuer }}</p>
          <p class="font-mono text-[13px] text-ink-muted mt-1">{{ cert.date }}</p>
          <a
            v-if="cert.link"
            :href="cert.link.href"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 mt-2 text-sm font-semibold text-primary hover:text-primary-dark"
          >
            {{ cert.link.label }}
            <AppIcon name="external" class="w-3.5 h-3.5" />
          </a>
        </div>
      </li>
    </ul>
    <a
      href="https://www.credly.com/users/faisal-almutairi.193a20d3"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-flex items-center gap-1.5 mt-6 text-sm font-semibold text-primary hover:text-primary-dark"
    >
      View all badges on Credly
      <AppIcon name="external" class="w-3.5 h-3.5" />
    </a>
  </section>
</template>
