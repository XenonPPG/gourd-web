<script setup lang="ts">
import SafeIcon from "@/components/ui/SafeIcon.vue";
import type {HTMLAttributes} from "vue";

const props = withDefaults(defineProps<{
      content: any,
      disabled?: boolean,
      textClass?: HTMLAttributes['class'],
    }>(),
    {
      disabled: false
    });
</script>

<template>
  <div
      v-for="desc in content"
      v-bind="$attrs"
      class="rounded-xl py-3 bg-dark"
      :class="{'bg-transparent!':disabled}">
    <p
        class="flex-center text-3xl text-center gap-5 whitespace-nowrap"
        :class="[textClass, {'text-muted text-xl!':disabled}]">
      {{ desc.from }}
      <span class="text-muted text-sm">
        <SafeIcon icon="lucide:arrow-right"/>
      </span>
      <span class="text-primary" :class="{'text-muted!':disabled}">{{ desc.to }}</span>
    </p>
  </div>
</template>