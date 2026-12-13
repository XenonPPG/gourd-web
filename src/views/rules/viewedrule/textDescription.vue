<script setup lang="ts">
import {useRulesStore} from "@/stores/rules.ts";

const rulesStore = useRulesStore();
</script>

<template>
  <p class="font-bold">Описание</p>
  <p class="bg-dark rounded-xl p-2">{{ rulesStore.viewed!.rule.description!.content.text }}</p>
</template>