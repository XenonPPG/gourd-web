<script setup lang="ts">
import {type Result, ResultType} from "@/scripts/result.ts";
import CounterInfo from "@/components/features/results/ResultDetailsRuleInfo/CounterInfo.vue";
import Button from "@/components/ui/Button.vue";
import SafeIcon from "@/components/ui/SafeIcon.vue";
import {useClient} from "@/stores/client.ts";
import {computed} from "vue";
import IndicesInfo from "@/components/features/results/ResultDetailsRuleInfo/IndicesInfo.vue";

const props = defineProps<{
  result: Result
}>();

// TODO: make a better way to search rule name
const client = useClient();

const name = computed(() => {
  for (const cat of client.categories) {
    for (const r of cat.rules) {
      if (r.rule.id === props.result.rule_id) {
        return r.rule.name;
      }
    }
  }
});
</script>

<template>
  <div class="flex items-center justify-between bg-dark p-2 rounded-2xl">
    <div class="flex flex-col">
      <p class="text-lg">{{ name }}</p>
      <CounterInfo v-if="result.key === ResultType.count" :result="result.result"/>
      <!-- @vue-ignore -->
      <IndicesInfo v-else-if="result.key === ResultType.indices" :result="result.result"/>
    </div>

    <Button variant="ghost-muted" class="aspect-square rounded-full hover:bg-card! p-2! mr-1">
      <SafeIcon icon="lucide:arrow-up-right" class="size-6"/>
    </Button>
  </div>
</template>