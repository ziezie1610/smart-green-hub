<template>
  <div class="container my-5">

    <!-- HEADER -->
    <section class="mb-5 text-center">
      <h2 class="fw-bold mb-2">Khai báo chất thải</h2>
      <p class="text-muted">
        Module nhập liệu phục vụ quản lý chất thải công nghiệp,
        phân tích Reverse Logistics và lập báo cáo EPR.
      </p>
    </section>

    <!-- FORM -->
    <section class="mt-5 mb-5">
      <div class="card shadow-sm border-0 py-4">
        <div class="card-body">

          <h5 class="fw-bold mb-4">Thông tin khai báo</h5>

          <form @submit.prevent="submitForm">

            <div class="mb-4">
              <label class="form-label">Loại chất thải</label>
              <select v-model="form.type" class="form-select" required>
                <option disabled value="">-- Chọn loại --</option>
                <option>Kim loại</option>
                <option>Nhựa</option>
                <option>Giấy</option>
                <option>Hóa chất</option>
                <option>Chất thải nguy hại</option>
              </select>
            </div>

            <div class="row">
              <div class="col-md-6 mb-4">
                <label class="form-label">Khối lượng (kg)</label>
                <input
                  v-model.number="form.weight"
                  type="number"
                  min="0"
                  class="form-control"
                  required
                />
              </div>

              <div class="col-md-6 mb-4">
                <label class="form-label">Mức độ nguy hại</label>
                <select v-model="form.level" class="form-select" required>
                  <option>Thấp</option>
                  <option>Trung bình</option>
                  <option>Cao</option>
                </select>
              </div>
            </div>

            <button class="btn btn-success w-100 mt-2" :disabled="loading">
              {{ loading ? 'Đang ghi dữ liệu...' : 'Ghi nhận dữ liệu chất thải' }}
            </button>
          </form>

          <div v-if="error" class="alert alert-danger mt-3">
            {{ error }}
          </div>

          <div v-if="submitted" class="alert alert-success mt-3">
            ✔️ Dữ liệu đã được ghi vào hệ thống
          </div>

        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { auth, db } from '@/firebase'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'

const submitted = ref(false)
const loading = ref(false)
const error = ref('')

const form = reactive({
  type: '',
  weight: null,
  level: 'Thấp'
})

const submitForm = async () => {
  error.value = ''
  submitted.value = false

  if (!auth.currentUser) {
    error.value = 'Bạn chưa đăng nhập'
    return
  }

  if (!form.type || form.weight === null) {
    error.value = 'Vui lòng nhập đầy đủ dữ liệu'
    return
  }

  loading.value = true

  try {
    await addDoc(collection(db, 'waste_declarations'), {
      companyId: auth.currentUser.uid,
      type: form.type,
      weight: form.weight,
      level: form.level,
      status: 'declared',
      createdAt: serverTimestamp()
    })

    submitted.value = true

    form.type = ''
    form.weight = null
    form.level = 'Thấp'

  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

</script>
