<script setup lang="ts">
import type {CounterResult} from "@/scripts/result.ts";

const props = defineProps<{
  result: CounterResult
}>();
</script>

<template>
  <p><span class="text-muted">Замены: </span>{{ props.result.total_count }}</p>
</template>