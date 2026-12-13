<script lang="ts" setup>
import {useClient} from "@/stores/client.ts";
import {onMounted} from "vue";
import Category from "@/views/rules/category.vue";
import {useRulesStore} from "@/stores/rules.ts";
import Button from "@/components/ui/Button.vue";
import SafeIcon from "@/components/ui/SafeIcon.vue";
import ViewedRule from "@/views/rules/viewedrule/viewedRule.vue";

const props = defineProps<{
  showLeadButton?: boolean
}>();

const clientStore = useClient();
const rulesStore = useRulesStore();

onMounted(async () => {
  if (clientStore.categories.length === 0) {
    await clientStore.FetchCategories();
  }
});
</script>

<template>
  <div class="flex size-full">
    <div class="size-full flex flex-col gap-12">
      <div class="flex flex-col gap-2">
        <h1 class="text-5xl font-bold">Правила</h1>
        <p class="text-muted">Настройте правила, которые {{
            showLeadButton ? 'будут применены к документу' : 'по умолчанию будут применяться к документам'
          }}</p>
      </div>

      <!-- categories -->
      <div class="flex flex-col gap-10">
        <Category v-for="(c, i) in clientStore.categories" :key="i" :category="c"/>
      </div>

      <!-- leading button -->
      <div v-if="props.showLeadButton" class="flex w-full items-center justify-end">
        <RouterLink to="/TODO">
          <Button class="size-min text-xl flex-center gap-2 p-5">
            Дальше
            <SafeIcon icon="lucide:arrow-right"/>
          </Button>
        </RouterLink>
      </div>
    </div>

    <!-- active rule -->
    <viewedRule/>
  </div>
</template>