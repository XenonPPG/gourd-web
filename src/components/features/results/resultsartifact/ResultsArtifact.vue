<script setup lang="ts">
import {FileType} from "@/stores/client.ts";
import Artifact from "@/components/ui/artifact/Artifact.vue";
import {useDialog} from "@/stores/dialog.ts";
import ViewArtifactDialog from "@/components/dialogs/ViewArtifactDialog.vue";
import Button from "@/components/ui/Button.vue";
import SafeIcon from "@/components/ui/SafeIcon.vue";
import type {ArtifactResult} from "@/views/Results/Results.vue";
import {Download} from "./common";

const dialog = useDialog();

const props = defineProps<{
  item: ArtifactResult,
  active: boolean,
}>();

async function Copy() {
  const text = await props.item.artifact.file.text();
  await navigator.clipboard.writeText(text);
}

const decoder = new TextDecoder('utf-8');

async function getContent() {
  const artifact = props.item.artifact;
  if (!artifact.data) {
    artifact.data = await artifact.file.arrayBuffer();
  }
  return decoder.decode(artifact.data);
}

async function Expand() {
  const content = await getContent();
  await dialog.GetResult(ViewArtifactDialog, props.item.artifact.file.name, content);
}

const emit = defineEmits(["view"]);
</script>

<template>
  <div class="flex-center w-full gap-2 group">
    <Artifact
        :artifact="props.item.artifact"
        :buttons="
[
              {
                icon: 'lucide:copy',
                condition: () => !props.item.artifact.loading && props.item?.artifact.type !== FileType.Docx,
                action: Copy
              },
              {
                icon: 'lucide:expand',
                condition: () => !props.item.artifact.loading && props.item?.artifact.type !== FileType.Docx,
                action: Expand
              },
              {
                icon: 'lucide:arrow-down-to-line',
                condition: () => !props.item.artifact.loading,
                action: () => Download(props.item.artifact.file)
              }
          ]"
        class="w-full"/>
    <Button
        @click="emit('view', item)"
        variant="ghost-muted"
        class="rounded-full aspect-square p-2! hover:bg-card! opacity-0 group-hover:opacity-100 transition-opacity"
        :class="{'opacity-100!':active}">
      <SafeIcon :icon="active ? 'lucide:eye-off' : 'lucide:eye'" class="size-6"/>
    </Button>
  </div>
</template>