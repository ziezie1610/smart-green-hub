<template>
  <div class="container my-5">

    <!-- HERO -->
    <section class="mb-5 text-center">
      <h1 class="fw-bold mb-3">Reverse Logistics Hub</h1>
      <p class="lead text-muted">
        Nền tảng hỗ trợ doanh nghiệp quản lý chất thải công nghiệp,
        tối ưu logistics ngược, tuân thủ EPR và hướng tới mục tiêu Net Zero.
      </p>

      <div class="d-flex gap-3 mt-5 justify-content-center">
        <router-link class="btn btn-success px-4" to="/process">
          Xem quy trình
        </router-link>

        <router-link class="btn btn-outline-secondary px-4" to="/register-waste">
          Khai báo chất thải
        </router-link>
      </div>
    </section>

    <!-- VẤN ĐỀ -->
    <section class="mb-5">
      <h4 class="fw-bold mb-3 ms-3">Thực trạng doanh nghiệp</h4>
      <div class="row g-4">
        <div class="col-md-6">
          <ul class="list-group list-group-flush">
            <li class="list-group-item">Phát sinh nhiều loại chất thải khó kiểm soát</li>
            <li class="list-group-item">Thiếu hệ thống quản lý tập trung</li>
            <li class="list-group-item">Khai báo thủ công, dữ liệu rời rạc</li>
            <li class="list-group-item">Khó đáp ứng yêu cầu EPR và báo cáo môi trường</li>
          </ul>
        </div>
        <div class="col-md-6 text-muted">
          <p>
            Các doanh nghiệp sản xuất đang đối mặt với áp lực ngày càng lớn
            trong quản lý chất thải, chi phí xử lý và yêu cầu tuân thủ pháp luật.
          </p>
          <p>
            Mô hình logistics truyền thống chưa tận dụng được giá trị
            tái chế và nguyên liệu thứ cấp.
          </p>
        </div>
      </div>
    </section>

    <!-- GIẢI PHÁP -->
    <section class="mb-5">
      <h4 class="fw-bold mb-4 ms-3">Giải pháp Reverse Logistics Hub</h4>

      <div class="row g-4">
        <div class="col-md-4">
          <div class="card h-100 border-0 shadow-sm">
            <div class="card-body">
              <h6 class="text-success fw-bold">1. Khai báo & phân loại</h6>
              <p class="text-muted mb-0">
                Doanh nghiệp khai báo chất thải theo loại, khối lượng
                và mức độ nguy hại trên một nền tảng tập trung.
              </p>
            </div>
          </div>
        </div>

        <div class="col-md-4">
          <div class="card h-100 border-0 shadow-sm">
            <div class="card-body">
              <h6 class="text-success fw-bold">2. Phân tích & quyết định</h6>
              <p class="text-muted mb-0">
                Hệ thống hỗ trợ phân tích dữ liệu, đề xuất tái chế
                hoặc xử lý phù hợp theo nguyên tắc logistics ngược.
              </p>
            </div>
          </div>
        </div>

        <div class="col-md-4">
          <div class="card h-100 border-0 shadow-sm">
            <div class="card-body">
              <h6 class="text-success fw-bold">3. Báo cáo & tuân thủ</h6>
              <p class="text-muted mb-0">
                Tổng hợp báo cáo EPR, đánh giá tỷ lệ tái chế
                và đóng góp vào mục tiêu Net Zero.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- DÒNG CHẢY -->
    <section class="mb-5">
      <h4 class="fw-bold mb-3 ms-3">Dòng chảy nghiệp vụ</h4>
      <div class="alert alert-light border text-center">
        Khai báo chất thải
        <span class="mx-2">→</span>
        Phân loại & quyết định xử lý
        <span class="mx-2">→</span>
        Dashboard phân tích
        <span class="mx-2">→</span>
        Báo cáo EPR & Net Zero
      </div>
    </section>

    <!-- GIÁ TRỊ -->
    <section>
      <h4 class="fw-bold mb-4 ms-3">Giá trị mang lại</h4>
      <div class="row g-4">
        <div class="col-md-4">
          <div class="card h-100 border-0 shadow-sm">
            <div class="card-body">
              <h6 class="fw-bold">Kinh tế</h6>
              <p class="text-muted mb-0">
                Giảm chi phí xử lý và khai thác giá trị từ tái chế.
              </p>
            </div>
          </div>
        </div>

        <div class="col-md-4">
          <div class="card h-100 border-0 shadow-sm">
            <div class="card-body">
              <h6 class="fw-bold">Môi trường</h6>
              <p class="text-muted mb-0">
                Giảm chôn lấp, giảm phát thải và bảo vệ môi trường.
              </p>
            </div>
          </div>
        </div>

        <div class="col-md-4">
          <div class="card h-100 border-0 shadow-sm">
            <div class="card-body">
              <h6 class="fw-bold">Quản lý & chính sách</h6>
              <p class="text-muted mb-0">
                Hỗ trợ thực thi Luật BVMT 2020 và cơ chế EPR.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>
