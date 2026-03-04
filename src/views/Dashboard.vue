<template>
  <div class="container my-5">

    <!-- HEADER -->
    <div class="mb-5 text-center">
      <h2 class="fw-bold mb-1">Reverse Logistics Dashboard</h2>
      <p class="text-muted mb-0">
        Theo dõi hiệu quả xử lý chất thải và hỗ trợ ra quyết định vận hành
      </p>
    </div>

    <!-- KPI -->
    <div class="row g-3 mb-4">
      <div class="col-md-4" v-for="kpi in kpis" :key="kpi.label">
        <div class="card border-0 shadow-sm h-100">
          <div class="card-body d-flex justify-content-between align-items-center">
            <div>
              <div class="text-muted small">{{ kpi.label }}</div>
              <div class="fs-4 fw-bold">{{ kpi.value }}</div>
            </div>
            <div class="fs-3 text-success opacity-25">●</div>
          </div>
        </div>
      </div>
    </div>

    <!-- STATUS -->
    <div
      class="alert d-flex align-items-start mb-4"
      :class="
        recycleRate >= 70
          ? 'alert-success'
          : recycleRate >= 50
            ? 'alert-warning'
            : 'alert-danger'
      "
    >
      <div class="me-3 fs-4">●</div>
      <div>
        <div class="fw-bold">Trạng thái vận hành</div>
        <div class="small">
          {{
            recycleRate >= 70
              ? 'Tỷ lệ tái chế cao. Hệ thống Reverse Logistics đang hoạt động hiệu quả.'
              : recycleRate >= 50
                ? 'Hiệu quả ở mức trung bình. Cần tăng tỷ lệ tái chế.'
                : 'Hiệu quả thấp. Nên xem xét lại phương án xử lý.'
          }}
        </div>
      </div>
    </div>

    <!-- CHART + TABLE -->
    <div class="row g-4">

      <!-- CHART -->
      <div class="col-md-4">
        <div class="card border-0 shadow-sm h-100">
          <div class="card-body text-center">
            <h6 class="fw-bold mb-3">Cơ cấu xử lý chất thải (kg)</h6>
            <canvas ref="chartRef" style="max-width: 220px; margin: 0 auto"></canvas>
            <div class="text-muted small mt-3">
              So sánh khối lượng tái chế và xử lý
            </div>
          </div>
        </div>
      </div>

      <!-- TABLE -->
      <div class="col-md-8">
        <div class="card border-0 shadow-sm h-100">
          <div class="card-body">
            <h6 class="fw-bold mb-3">Quyết định xử lý theo loại chất thải</h6>

            <table class="table table-sm align-middle">
              <thead class="table-light">
                <tr>
                  <th>Loại chất thải</th>
                  <th>Khối lượng (kg)</th>
                  <th>Phương án</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in decisions" :key="item.type">
                  <td>{{ item.type }}</td>
                  <td>{{ item.weight }}</td>
                  <td>
                    <span
                      class="badge px-3"
                      :class="item.action === 'Tái chế'
                        ? 'bg-success'
                        : 'bg-danger'"
                    >
                      {{ item.action }}
                    </span>
                  </td>
                </tr>
                <tr v-if="!decisions.length">
                  <td colspan="3" class="text-center text-muted small">
                    Chưa có dữ liệu khai báo
                  </td>
                </tr>
              </tbody>
            </table>

          </div>
        </div>
      </div>

    </div>

  </div>
</template>


<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue'
import Chart from 'chart.js/auto'
import { auth, db } from '@/firebase'
import { collection, onSnapshot } from 'firebase/firestore'
import { onAuthStateChanged } from 'firebase/auth'

/* ================== STATE ================== */
const wastes = ref([])

/* ================== LOAD DATA ================== */
onMounted(() => {
  onAuthStateChanged(auth, (user) => {
    if (!user) {
      wastes.value = []
      return
    }

    const colRef = collection(db, 'waste_declarations')

    onSnapshot(colRef, (snapshot) => {
      wastes.value = snapshot.docs.map(doc => {
        const d = doc.data()
        return {
          id: doc.id,
          type: d.type || '',
          level: d.level || '',
          weight: Number(d.weight) || 0
        }
      })
    })
  })
})

/* ================== KPI ================== */
const totalWeight = computed(() =>
  wastes.value.reduce((s, w) => s + w.weight, 0)
)

const recycleWeight = computed(() =>
  wastes.value.filter(w => w.level !== 'Cao')
              .reduce((s, w) => s + w.weight, 0)
)

const recycleRate = computed(() =>
  totalWeight.value > 0
    ? Math.round((recycleWeight.value / totalWeight.value) * 100)
    : 0
)

const kpis = computed(() => [
  { label: 'Tổng chất thải (kg)', value: totalWeight.value },
  { label: 'Tỷ lệ tái chế', value: recycleRate.value + '%' },
  { label: 'Tỷ lệ xử lý', value: (100 - recycleRate.value) + '%' }
])

/* ================== TABLE ================== */
const decisions = computed(() =>
  wastes.value.map(w => ({
    type: w.type,
    weight: w.weight,
    action: w.level === 'Cao' ? 'Xử lý' : 'Tái chế'
  }))
)

/* ================== CHART ================== */
const chartRef = ref(null)
let chartInstance = null

const chartData = computed(() => [
  recycleWeight.value,
  totalWeight.value - recycleWeight.value
])

onMounted(async () => {
  await nextTick()

  if (!chartRef.value) return

  chartInstance = new Chart(chartRef.value, {
    type: 'pie',
    data: {
      labels: ['Tái chế', 'Xử lý'],
      datasets: [{ data: chartData.value }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'bottom' }
      }
    }
  })
})

watch(chartData, (val) => {
  if (!chartInstance) return
  chartInstance.data.datasets[0].data = val
  chartInstance.update()
})
</script>

