<script lang="ts" setup>
import {computed, type HTMLAttributes} from "vue";
import {FileType} from "@/stores/client.ts";
import SafeIcon from "@/components/ui/SafeIcon.vue";
import Button from "@/components/ui/Button.vue";
import Card from "@/components/ui/Card.vue";
import {FileNameFromArtifact} from "@/components/ui/artifact/filename.ts";
import type {ArtifactResult} from "@/views/Results/Results.vue";
import ResultDetailsRuleInfo from "@/components/features/results/ResultDetailsRuleInfo/ResultDetailsRuleInfo.vue";
import {Download} from "@/components/features/results/resultsartifact/common.ts";

const props = defineProps<{
  item: ArtifactResult;
}>();

const emit = defineEmits<{
  close: [];
  download: string;
}>();

const styles: Partial<Record<FileType, HTMLAttributes['class']>> = {
  [FileType.Text]: "bg-dark",
  [FileType.Markdown]: "bg-md",
  [FileType.Docx]: "bg-docx"
};

const style = computed(() => styles[props.item.artifact.type]);

const sortedResults = computed(() => [...props.item.results].sort((a, b) => {
  const aCount = a.result.total_count;
  const bCount = b.result.total_count;

  if (aCount === 0 && bCount !== 0) {
    return 1;
  }
  if (aCount !== 0 && bCount === 0) {
    return -1;
  }

  return 0;
}));
</script>

<template>
  <Card class="h-full w-120 flex flex-col items-start p-4 gap-5">
    <!-- title -->
    <div class="flex justify-between w-full">
      <div class="flex-center gap-4">
        <h2 v-html="FileNameFromArtifact(item.artifact, true)" class="text-2xl"/>
        <p class="text-2xl px-1 rounded-xl" :class="style">{{ item.artifact.type }}</p>
      </div>
      <Button @click="emit('close')" variant="ghost-muted" class="aspect-square p-2!">
        <SafeIcon icon="lucide:x" class="size-5"/>
      </Button>
    </div>

    <!-- changes -->
    <div class="flex flex-col justify-between size-full">
      <div class="flex flex-col gap-1 w-full">
        <p class="text-muted">Изменения</p>
        <div class="flex flex-col gap-2">
          <ResultDetailsRuleInfo v-for="r in sortedResults" :result="r"/>
        </div>
      </div>

      <!-- download button -->
      <Button @click="Download(item.artifact.file)" class="text-xl flex-center">
        <SafeIcon icon="lucide:arrow-down-to-line"/>
        Скачать
      </Button>
    </div>
  </Card>
</template>