<script setup lang="ts">
import type {CounterResult, IndicesResult} from "@/scripts/result.ts";
import type {DtoRule} from "@/api/gen/Api.ts";
import ReplacerDescription from "@/views/rules/viewedrule/replacerDescription.vue";
import {computed} from "vue";
import {Declension} from "@/scripts/utils.ts";

const props = defineProps<{
  result: CounterResult | IndicesResult,
  rule: DtoRule,
}>();

const countLabel = computed(() => {
  const declension = Declension(props.result.total_count, {
    one: "замена",
    few: "замены",
    many: "замен",
  });
  return `${props.result.total_count} ${declension}`;
});

const disabled = computed(() => props.result.total_count == 0);
</script>

<template>
  <div class="flex gap-2">
    <div class="flex-center flex-col gap-1 max-h-20 min-h-15">
      <ReplacerDescription
          :content="rule.description!.content"
          :disabled="disabled"
          textClass="text-xl"
          class="bg-card! w-35 p-0! h-full flex-center"/>
    </div>
    <div class="flex flex-col">
      <p class="text-lg" :class="{'text-muted':disabled}">{{ rule.name }}</p>
      <p class="text-muted">{{ countLabel }}</p>
    </div>
  </div>
</template>