<script setup lang="ts">
import {useRulesStore} from "@/stores/rules.ts";
import SafeIcon from "@/components/ui/SafeIcon.vue";

const rulesStore = useRulesStore();
</script>

<template>
  <div v-for="desc in rulesStore.viewed!.rule.description!.content" class="bg-dark rounded-xl">
    <p class="flex-center text-3xl text-center gap-5 py-3">
      {{ desc.from }}
      <span class="text-muted text-sm">
        <SafeIcon icon="lucide:arrow-right"/>
      </span>
      <span class="text-primary">{{ desc.to }}</span>
    </p>
  </div>
</template>