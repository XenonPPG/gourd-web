<script lang="ts" setup>
import SafeIcon from "@/components/ui/SafeIcon.vue";
import {onMounted, ref, watch} from "vue";
import {type ArtifactType, useClient} from "@/stores/client.ts";
import {useRouter} from "vue-router";
import Button from "@/components/ui/Button.vue";
import ResultsArtifact from "@/components/features/results/resultsartifact/ResultsArtifact.vue";
import type {Result} from "@/scripts/result.ts";
import ResultsDetails from "@/views/Results/resultsDetails.vue";

export interface ArtifactResult {
  artifact: ArtifactType;
  results: Result[];
}

const router = useRouter();
const clientStore = useClient();
const items = ref<ArtifactResult[]>([]);
const selectedItem = ref<ArtifactResult | null>(null);

function handleView(item: ArtifactResult) {
  if (!selectedItem.value) {
    selectedItem.value = item;
  } else {
    if (selectedItem.value === item) {
      selectedItem.value = null;
    } else {
      selectedItem.value = item;
    }
  }
}

onMounted(async () => {
  if (!clientStore.canProcess) {
    await router.push("/");
    return;
  }

  items.value = clientStore.artifacts.map((artifact) => ({
    artifact: {...artifact, loading: true},
    results: [],
  }));

  await clientStore.Process();
});

watch(
    () => clientStore.results?.length ?? 0,
    (length, oldLength) => {
      const results = clientStore.results;
      if (!results) {
        return;
      }

      for (let i = oldLength; i < length; i++) {
        const r = results[i];
        if (!r) {
          continue;
        }

        const index = items.value.findIndex((item) => item.artifact.id === r.artifactId);
        if (index === -1) {
          continue;
        }

        items.value[index] = {
          artifact: {
            id: r.artifactId,
            file: r.file,
            data: null,
            loading: false,
            type: r.type,
            isRaw: false,
          },
          results: r.results,
        };
      }
    },
);
</script>

<template>
  <div class="flex flex-col h-full w-min p-10 gap-10">
    <h1 class="text-5xl font-bold">Результаты</h1>

    <div class="flex gap-10 h-full">
      <!-- result artifacts -->
      <div class="flex flex-col gap-5 w-min h-full justify-between">
        <div class="flex-center flex-col w-120 gap-2">
          <ResultsArtifact
              v-for="a in items"
              :key="a.artifact.id"
              :item="a"
              :active="selectedItem === a"
              @view="handleView"/>
        </div>

        <RouterLink to="/">
          <Button class="flex-center gap-1 text-xl">
            <SafeIcon icon="lucide:arrow-left"/>
            Обратно
          </Button>
        </RouterLink>
      </div>

      <!-- details -->
      <ResultsDetails
          v-if="selectedItem"
          :item="selectedItem"
          @close="selectedItem = null"/>
    </div>
  </div>
</template>