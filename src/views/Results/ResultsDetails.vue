<script lang="ts" setup>
import {computed, type HTMLAttributes} from "vue";
import {FileType} from "@/stores/client.ts";
import SafeIcon from "@/components/ui/SafeIcon.vue";
import Button from "@/components/ui/Button.vue";
import Card from "@/components/ui/Card.vue";
import {FileNameFromArtifact} from "@/components/ui/artifact/filename.ts";
import type {ArtifactResult} from "@/views/Results/Results.vue";
import ResultDetailsRuleInfo from "@/components/features/results/ResultDetailsRuleInfo/ResultDetailsRuleInfo.vue";

const props = defineProps<{
  item: ArtifactResult;
}>();

const emit = defineEmits<{
  close: [];
}>();

const styles: Partial<Record<FileType, HTMLAttributes['class']>> = {
  [FileType.Text]: "bg-dark",
  [FileType.Markdown]: "bg-md",
  [FileType.Docx]: "bg-docx"
};

const style = computed(() => styles[props.item.artifact.type]);
</script>

<template>
  <Card class="h-full w-100 flex flex-col items-start p-4 gap-5">
    <div class="flex justify-between w-full">
      <div class="flex-center gap-4">
        <h2 v-html="FileNameFromArtifact(item.artifact, true)" class="text-2xl"/>
        <p class="text-2xl px-1 rounded-xl" :class="style">{{ item.artifact.type }}</p>
      </div>
      <Button @click="emit('close')" variant="ghost-muted" class="aspect-square p-2!">
        <SafeIcon icon="lucide:x" class="size-5"/>
      </Button>
    </div>

    <div class="flex flex-col gap-1 w-full">
      <p class="text-muted">Изменения</p>
      <div class="flex flex-col gap-2">
        <ResultDetailsRuleInfo v-for="r in item.results" :result="r"/>
      </div>
    </div>
  </Card>
</template>