<script setup lang="ts">
import {useRulesStore} from "@/stores/rules.ts";
import Card from "@/components/ui/Card.vue";
import Button from "@/components/ui/Button.vue";
import {computed} from "vue";
import {descriptionType} from "@/views/rules/viewedrule/description.ts";
import TextDescription from "@/views/rules/viewedrule/textDescription.vue";
import ReplacerDescription from "@/views/rules/viewedrule/replacerDescription.vue";

const rulesStore = useRulesStore();
const descriptionKey = computed(() => {
  const key = rulesStore.viewed?.rule.description?.key;
  if (!key) {
    return "";
  }
  if ((Object.values(descriptionType) as string[]).includes(key)) {
    return key as descriptionType;
  }
  return "";
});
</script>

<template>
  <Teleport to="#right-sidebar">
    <Card class="w-110 h-full my-5 mr-5">
      <template v-if="rulesStore.viewed">
        <div class="p-3 flex flex-col justify-between size-full">
          <div class="flex flex-col gap-5">
            <h1 class="text-3xl font-bold">{{ rulesStore.viewed.rule.name }}</h1>

            <div class="flex flex-col gap-1">
              <text-description v-if="descriptionKey === descriptionType.Text"/>
              <replacer-description v-else-if="descriptionKey === descriptionType.Replacer"
                                    :content="rulesStore.viewed.rule.description!.content"/>
            </div>

            <div class="flex flex-col gap-1">
              <p class="font-bold">Поддерживаемый формат</p>
              <div class="flex gap-1">
                <p
                    v-for="(f, i) in rulesStore.viewed.rule.available_formats"
                    :key="i"
                    class="bg-dark rounded-md p-2">
                  .{{ f }}
                </p>
              </div>
            </div>
          </div>

          <Button @click="rulesStore.viewed.enabled = !rulesStore.viewed.enabled">
            {{ rulesStore.viewed.enabled ? 'Выключить' : 'Включить' }}
          </Button>
        </div>
      </template>
    </Card>
  </Teleport>
</template>