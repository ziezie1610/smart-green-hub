<template>
  <div class="container mt-5">
    <!-- OVERVIEW -->
    <section class="mb-5 text-center">
      <h2 class="fw-bold">Báo cáo môi trường & Reverse Logistics</h2>
      <p class="text-muted">
        Báo cáo tổng hợp dữ liệu chất thải phát sinh nhằm đánh giá mức độ tuân thủ EPR,
        hiệu quả Reverse Logistics và đóng góp vào mục tiêu Net Zero của doanh nghiệp.
      </p>
    </section>

    <!-- KPI -->
    <div class="row g-3 mb-3">
      <div class="col-md-3">
        <div class="card shadow-sm text-center">
          <div class="card-body">
            <h6 class="text-muted">Tỷ lệ tái chế</h6>
            <h2 class="fw-bold text-success">{{ recycleRate }}%</h2>
          </div>
        </div>
      </div>

      <div class="col-md-3">
        <div class="card shadow-sm text-center">
          <div class="card-body">
            <h6 class="text-muted">Tuân thủ EPR</h6>
            <h2 class="fw-bold" :class="recycleRate >= 50 ? 'text-success' : 'text-danger'">
              {{ recycleRate >= 50 ? 'Đạt' : 'Chưa đạt' }}
            </h2>
          </div>
        </div>
      </div>

      <div class="col-md-3">
        <div class="card shadow-sm text-center">
          <div class="card-body">
            <h6 class="text-muted">Đóng góp Net Zero</h6>
            <h2 class="fw-bold text-success">
              {{ recycleRate >= 70 ? 'Tích cực' : 'Cần cải thiện' }}
            </h2>
          </div>
        </div>
      </div>

      <div class="col-md-3">
        <div class="card shadow-sm h-100 text-center">
          <div class="card-body">
            <div class="text-muted small">So với kỳ trước</div>
            <div class="fs-2 fw-bold" :class="trend >= 0 ? 'text-success' : 'text-danger'">
              {{ trend >= 0 ? '+' : '' }}{{ trend }}%
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- PHÂN TÍCH -->
    <div class="card shadow-sm mb-3">
      <div class="card-body">
        <h5 class="fw-bold mb-3">Phân tích & đánh giá</h5>
        <ul>
          <li>
            <strong>Môi trường:</strong>
            Giảm chôn lấp thông qua tăng tỷ lệ tái chế, hạn chế phát thải khí nhà kính.
          </li>
          <li>
            <strong>Kinh tế:</strong>
            Tận dụng nguyên liệu thứ cấp giúp giảm chi phí xử lý chất thải.
          </li>
          <li>
            <strong>Quản lý:</strong>
            Dữ liệu tập trung hỗ trợ lập báo cáo EPR và ra quyết định logistics ngược.
          </li>
          <li>
            <strong>Xu hướng:</strong>
            Tỷ lệ tái chế
            {{ trend >= 0 ? 'tăng' : 'giảm' }}
            {{ Math.abs(trend) }}% so với kỳ trước.
          </li>
        </ul>
      </div>
    </div>

    <!-- KIẾN NGHỊ -->
    <div class="card shadow-sm">
      <div class="card-body">
        <h5 class="fw-bold mb-3">Kiến nghị cải tiến</h5>
        <ul>
          <li>Ưu tiên tái chế các nhóm chất thải có khối lượng lớn</li>
          <li>Kiểm soát chặt chất thải nguy hại phát sinh</li>
          <li>Tối ưu quy trình Reverse Logistics nhằm nâng tỷ lệ tái chế</li>
        </ul>
      </div>
    </div>
    <div class="d-flex justify-content-end my-4">
      <button class="btn btn-outline-success btn-sm" @click="exportPDF">
        Xuất báo cáo PDF
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { wasteStore } from '../store/wasteStore'

/* ================== DATA ================== */
const wastes = computed(() => wasteStore.wastes)

/* ================== CHIA THEO KỲ ================== */
const periods = computed(() => {
  const set = new Set(wastes.value.map(w => w.period))
  return Array.from(set).sort()
})

const currentPeriod = computed(() =>
  periods.value[periods.value.length - 1]
)

const previousPeriod = computed(() =>
  periods.value.length >= 2
    ? periods.value[periods.value.length - 2]
    : null
)

function calcRecycleRate(period) {
  const list = wastes.value.filter(w => w.period === period)
  const total = list.reduce((s, w) => s + Number(w.weight || 0), 0)
  const recycle = list
    .filter(w => w.level !== 'Cao')
    .reduce((s, w) => s + Number(w.weight || 0), 0)

  return total ? Math.round((recycle / total) * 100) : 0
}

/* ================== KPI ================== */
const recycleRate = computed(() =>
  currentPeriod.value ? calcRecycleRate(currentPeriod.value) : 0
)

const lastRecycleRate = computed(() =>
  previousPeriod.value ? calcRecycleRate(previousPeriod.value) : 0
)

const trend = computed(() =>
  previousPeriod.value
    ? recycleRate.value - lastRecycleRate.value
    : 0
)

/* ================== EXPORT ================== */
function exportPDF() {
  window.print()
}
</script>
