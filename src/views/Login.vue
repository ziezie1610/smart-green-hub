<template>
  <div class="container d-flex justify-content-center align-items-center" style="min-height:100vh">
    <div class="card shadow-sm border-0" style="max-width:420px;width:100%">
      <div class="card-body p-4">

        <h4 class="fw-bold text-center mb-2">
          Quản lý doanh nghiệp
        </h4>
        <p class="text-muted text-center mb-4">
          Đăng nhập hệ thống quản lý chất thải & EPR
        </p>

        <!-- ALERT -->
        <div v-if="alert.show" :class="`alert alert-${alert.type}`">
          {{ alert.message }}
        </div>

        <div class="mb-3">
          <label class="form-label">Email</label>
          <input v-model.trim="email" type="email" class="form-control" placeholder="company@email.com" />
        </div>

        <div class="mb-3">
          <label class="form-label">Mật khẩu</label>
          <input v-model.trim="password" type="password" class="form-control" placeholder="••••••••" />
        </div>

        <div class="mb-3">
          <label class="form-label">
            Tên doanh nghiệp
            <span class="text-muted">(chỉ khi đăng ký)</span>
          </label>
          <input v-model="companyName" class="form-control" placeholder="Công ty ABC" />
        </div>

        <div class="d-grid gap-2 mt-4">
          <button class="btn btn-success" @click="login">
            Đăng nhập
          </button>
          <button class="btn btn-outline-secondary" @click="register">
            Đăng ký doanh nghiệp
          </button>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue"
import { auth, db } from "@/firebase"
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "firebase/auth"
import { doc, setDoc } from "firebase/firestore"
import { useRouter } from "vue-router"


const email = ref("")
const password = ref("")
const companyName = ref("")

const router = useRouter()


const alert = reactive({
  show: false,
  type: "success", // success | danger | warning
  message: ""
})

function showAlert(type, message) {
  alert.type = type
  alert.message = message
  alert.show = true
}

const validatePassword = () => {
  if (password.value.length < 6) {
    showAlert("warning", "Mật khẩu phải có ít nhất 6 ký tự")
    return false
  }
  return true
}

const register = async () => {
  if (!validatePassword()) return

  try {
    const res = await createUserWithEmailAndPassword(
      auth,
      email.value,
      password.value
    )

    await setDoc(doc(db, "companies", res.user.uid), {
      name: companyName.value,
      createdAt: new Date()
    })

    showAlert("success", "Đăng ký thành công. Chuyển sang khai báo chất thải...")

    setTimeout(() => {
      router.push("/register-waste")
    }, 1000)

  } catch (err) {
    showAlert("danger", err.message)
  }
}

const login = async () => {
  if (!validatePassword()) return

  try {
    await signInWithEmailAndPassword(
      auth,
      email.value,
      password.value
    )

    showAlert("success", "Đăng nhập thành công. Đang vào Dashboard...")

    setTimeout(() => {
      router.push("/dashboard")
    }, 500)

  } catch (err) {
    showAlert("danger", err.message)
  }
}
</script>
