<template>
  <section id="contact" class="py-12">
    <SectionTitle title="Contact" />
    <ul class="flex flex-wrap gap-3 text-ink">
      <li>
        <a href="https://x.com/_21fl" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="X">
          <svg class="social-icon" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </a>
      </li>
      <li>
        <a href="https://www.linkedin.com/in/ifaisal-swe/" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="LinkedIn">
          <AppIcon name="linkedin" class="social-icon" />
        </a>
      </li>
      <li>
        <a href="https://github.com/ifaisal-swe" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="GitHub">
          <AppIcon name="github" class="social-icon" />
        </a>
      </li>
      <li>
        <a href="https://www.credly.com/users/faisal-almutairi.193a20d3" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Credly">
          <AppIcon name="award" class="social-icon" />
        </a>
      </li>
    </ul>
    <a href="mailto:ifaisalomutairi@gmail.com" class="contact-link mt-3 text-ink">
      <AppIcon name="mail" class="w-5 h-5" />
      ifaisalomutairi@gmail.com
    </a>
  </section>
</template>

<style scoped>
@reference "~/assets/css/main.css";

.contact-link {
  @apply inline-flex items-center gap-2 py-1 transition-colors hover:text-primary;
}

/* Round button per network: turns black, lifts and shows a focus ring so it reads as clickable. */
.social-link {
  @apply inline-flex items-center justify-center w-11 h-11 rounded-full border border-line text-ink cursor-pointer transition-all duration-200;
  @apply hover:bg-black hover:border-black hover:text-white hover:-translate-y-0.5 hover:shadow-md;
  @apply focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black;
}

.social-icon {
  @apply w-5 h-5;
}
</style>
