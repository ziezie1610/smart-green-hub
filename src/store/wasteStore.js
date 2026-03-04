import { reactive, computed } from 'vue'

export const wasteStore = reactive({
  wastes: JSON.parse(localStorage.getItem('wastes') || '[]')
})

export const totalWeight = computed(() =>
  wasteStore.wastes.reduce((s, w) => s + Number(w.weight || 0), 0)
)

export const recycleWeight = computed(() =>
  wasteStore.wastes
    .filter(w => w.level !== 'Cao')
    .reduce((s, w) => s + Number(w.weight || 0), 0)
)

export const processWeight = computed(() =>
  wasteStore.wastes
    .filter(w => w.level === 'Cao')
    .reduce((s, w) => s + Number(w.weight || 0), 0)
)

export const recycleRate = computed(() =>
  totalWeight.value
    ? Math.round((recycleWeight.value / totalWeight.value) * 100)
    : 0
)
