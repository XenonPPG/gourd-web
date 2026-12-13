import {defineStore} from "pinia";
import {ref} from "vue";
import type {Rule} from "@/stores/client.ts";

export const useRulesStore = defineStore('rules', () => {
    const viewed = ref<Rule | null>(null);

    return {viewed};
});