<script setup lang="ts">
import type {IndicesResult} from "@/scripts/result.ts";

const props = defineProps<{
  result: IndicesResult
}>();
</script>

<template>
  <p>Всего: {{ result.total_count }}</p>
</template>