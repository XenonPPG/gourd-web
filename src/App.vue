<script lang="ts" setup>
import {useClient} from "@/stores/client.ts";
import {onMounted} from "vue";
import Sidebar from "@/components/features/sidebar/Sidebar.vue";
import Dialog from "@/components/features/Dialog.vue";

const client = useClient();

onMounted(async () => {
  if (client.categories.length === 0) {
    await client.FetchCategories();
  }
});
</script>

<template>
  <div class="flex w-screen min-h-screen">
    <!-- sidebar -->
    <Sidebar/>

    <!-- main -->
    <div class="flex-1">
      <RouterView class="p-5"/>
    </div>

    <!-- right sidebar -->
    <div id="right-sidebar" class="sticky top-0 h-screen shrink-0 flex flex-col"/>
  </div>

  <Dialog/>
</template>
