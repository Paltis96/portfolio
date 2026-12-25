<template>
  <main
    class="min-h-[calc(100%-58px)] md:min-h-[calc(100%-92px)] lg:min-h-[calc(100%-142px)]"
  >
    <div
      class="container mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-28 lg:pt-36 pb-12 lg:pb-24"
    >
      <div class="flex flex-col items-center text-center mb-10 lg:mb-12">
        <h1 class="text-4xl sm:text-5xl tracking-tight font-bold text-highlighted">
          {{ $t("project.title") }}
        </h1>
        <p class="text-lg text-muted text-balance mt-4">
          {{ $t("project.subtitle") }}
        </p>
        <div class="flex gap-1 mt-8">
          <UButton
            v-for="item in tags"
            :key="item.label"
            :label="item.label"
            :icon="item.icon"
            :color="selectedTag === item.tag ? 'primary' : 'neutral'"
            :variant="selectedTag === item.tag ? 'soft' : 'ghost'"
            size="lg"
            @click="selectedTag = item.tag"
          />
        </div>
      </div>
      <ProjectItemList :tag="selectedTag" />
    </div>
  </main>
</template>

<script setup lang="ts">
const { t } = useI18n();
const selectedTag = ref<string | undefined>("GIS");
const tags = [
  { label: "All", tag: undefined, icon: undefined },
  { label: "GIS", tag: "GIS", icon: "simple-line-icons:map" },
  { label: "Hobby", tag: "Hobby", icon: "simple-line-icons:rocket" },
];

useHead({
  title: t("project.title"),
});
useSeoMeta({
  description: () => t("seo.projects"),
  ogTitle: () => `${t("project.title")} | ${t("hero.name")}`,
  ogDescription: () => t("seo.projects"),
});
</script>
