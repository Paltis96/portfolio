<template>
  <main>
    <SectionHero />
    <SectionExperience />
    <SectionTechStack />
    <SectionProjects />
  </main>
</template>

<script setup>
const { t } = useI18n()
const site = useSiteConfig()
useHead({
  title: () => `${t('hero.name')} | ${t('hero.title')}`,
  titleTemplate: null,
  script: [
    {
      type: 'application/ld+json',
      innerHTML: () => JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: t('hero.name'),
        jobTitle: t('hero.title'),
        description: t('seo.description'),
        url: site.url,
        image: `${site.url}/avatar.png`,
        sameAs: ['https://www.linkedin.com/in/dkovshun/', 'https://github.com/Paltis96'],
      }),
    },
  ],
})

</script>

