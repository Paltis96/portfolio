<template>
  <div
    class="absolute container isolate md:top-15 left-1/2 -translate-x-1/2 inset-x-0 overflow-hidden z-0"
  >
    <div class="flex flex-col pt-4">
      <InfiniteSlideBar
        v-for="(row, index) in rows"
        :key="index"
        :direction="index % 2 ? 'reverse' : 'normal'"
        duration="160s"
        class="mb-4"
      >
        <div class="flex gap-4 pr-4">
          <div
            v-for="(icon, i) in row"
            :key="icon"
            class="tile flex shrink-0 items-center justify-center size-16 rounded-lg bg-muted p-2 border border-default dark:shadow-lg"
            :style="{ animationDelay: `${delay(index, i)}s` }"
          >
            <UIcon :name="icon" class="size-9! text-muted" />
          </div>
        </div>
      </InfiniteSlideBar>
    </div>
    <div
      class="absolute left-0 top-0 h-[1000px] w-1/2 z-10 bg-linear-to-bl from-default/0 to-default to-50%"
    />
    <div
      class="absolute right-0 top-0 h-[1200px] w-1/2 z-10 bg-linear-to-br from-default/0 to-default to-50%"
    />
    <div
      class="absolute top-0 left-0 right-0 size-full z-10 bg-linear-to-t from-default to-default/15"
    />
  </div>
</template>

<script setup lang="ts">
const icons = [
  "gis:layers",
  "gis:world-map",
  "gis:buffer",
  "gis:satellite",
  "gis:hex-map",
  "gis:compass",
  "gis:intersection",
  "gis:route",
  "gis:contour-map",
  "gis:globe",
  "gis:voronoi-map",
  "gis:map-poi",
  "gis:statistic-map",
  "gis:drone",
  "gis:network",
  "gis:topography",
  "gis:measure-area",
  "gis:coord-system",
  "gis:flow-map",
  "gis:polygon-pt",
];
// three rows of the same set, each starting at a different icon
const rows = [0, 7, 14].map((start) => [...icons.slice(start), ...icons.slice(0, start)]);
// scattered start time per tile, 0 to 1.5s; fixed per position so server and browser agree
const delay = (row: number, i: number) =>
  (((Math.imul(row * 20 + i + 1, 2654435761) >>> 0) / 2 ** 32) * 1.5).toFixed(2);
</script>

<style scoped>
.tile {
  opacity: 0;
  animation: tile-in 0.3s ease-out forwards;
}
@keyframes tile-in {
  to {
    opacity: 1;
  }
}
</style>
