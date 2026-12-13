<script setup lang="ts">
import {FileType} from "@/stores/client.ts";
import Artifact from "@/components/ui/artifact/Artifact.vue";
import {useDialog} from "@/stores/dialog.ts";
import ViewArtifactDialog from "@/components/dialogs/ViewArtifactDialog.vue";
import {computed} from "vue";
import Button from "@/components/ui/Button.vue";
import SafeIcon from "@/components/ui/SafeIcon.vue";
import type {ArtifactResult} from "@/views/Results/Results.vue";

const dialog = useDialog();

const props = defineProps<{
  item: ArtifactResult,
  active: boolean,
}>();

async function Copy() {
  const text = await props.item.artifact.file.text();
  await navigator.clipboard.writeText(text);
}

function Download(file: File) {
  const url = URL.createObjectURL(file);

  const a = document.createElement("a");
  a.href = url;
  a.download = file.name;
  document.body.appendChild(a);
  a.click();

  document.removeChild(a);
  URL.revokeObjectURL(url);
}

const decoder = new TextDecoder('utf-8');
const content = computed(() => decoder.decode(props.item.artifact.data!));

function Expand() {
  dialog.GetResult(ViewArtifactDialog, props.item.artifact.file.name, content);
}

const emit = defineEmits(["view"]);
</script>

<template>
  <div class="flex-center w-full gap-2 group">
    <Artifact
        :artifact="props.item.artifact"
        :buttons="[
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
      <SafeIcon icon="lucide:eye" class="size-6"/>
    </Button>
  </div>
</template>