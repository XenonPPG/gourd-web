<script setup lang="ts">
import {type Result} from "@/scripts/result.ts";
import CounterInfo from "@/components/features/results/ResultDetailsRuleInfo/CounterInfo.vue";
import Button from "@/components/ui/Button.vue";
import SafeIcon from "@/components/ui/SafeIcon.vue";
import {useClient} from "@/stores/client.ts";
import {computed} from "vue";
import type {DtoRule} from "@/api/gen/Api.ts";

const props = defineProps<{
  result: Result
}>();

// TODO: make a better way to search rule name
const client = useClient();

const rule = computed(() => {
  for (const cat of client.categories) {
    for (const r of cat.rules) {
      if (r.rule.id === props.result.rule_id) {
        return r.rule;
      }
    }
  }
});

const disabled = computed(() => props.result.result.total_count == 0);
</script>

<template>
  <div class="flex items-center justify-between rounded-2xl"
       :class="{'bg-dark p-3':!disabled, 'border-2 border-dashed border-light p-1':disabled}">
    <div class="flex flex-col">
      <!-- temporary always on -->
      <CounterInfo :result="result.result" :rule="rule as DtoRule"/>
      <!-- @vue-ignore -->
      <!--      <IndicesInfo v-else-if="result.key === ResultType.indices" :result="result.result"/>-->
    </div>

    <Button variant="ghost-muted" class="aspect-square rounded-full hover:bg-card! p-2! mr-1">
      <SafeIcon icon="lucide:arrow-up-right" class="size-6"/>
    </Button>
  </div>
</template>