
      // 1. نظام إدارة الصفحات والتبديل
      const navLinks = document.querySelectorAll(".nav-link");
      const pages = document.querySelectorAll(".page-content");

      navLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          const targetPage = link.getAttribute("data-page");

          // إزالة النشاط من الروابط
          navLinks.forEach((l) => l.classList.remove("active"));
          link.classList.add("active");

          // إظهار الصفحة المستهدفة
          pages.forEach((page) => {
            page.classList.remove("active");
            if (page.id === `${targetPage}-page`) {
              page.classList.add("active");
            }
          });

          // إغلاق القائمة الجانبية في الموبايل عند الضغط
          if (window.innerWidth <= 768) {
            document.getElementById("sidebar").classList.remove("active");
          }
        });
      });

      // 2. التحكم في القائمة الجانبية (Sidebar Toggle)
      const menuToggle = document.getElementById("menuToggle");
      const sidebar = document.getElementById("sidebar");

      menuToggle.addEventListener("click", () => {
        sidebar.classList.toggle("active");
      });

      // 3. تهيئة الرسم البياني (Chart.js)
      document.addEventListener("DOMContentLoaded", function () {
        const ctx = document.getElementById("salesChart").getContext("2d");

        // إنشاء تدرج لوني للخلفية
        const gradient = ctx.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, "rgba(37, 99, 235, 0.4)");
        gradient.addColorStop(1, "rgba(37, 99, 235, 0)");

        const salesChart = new Chart(ctx, {
          type: "line",
          data: {
            labels: [
              "السبت",
              "الأحد",
              "الاثنين",
              "الثلاثاء",
              "الأربعاء",
              "الخميس",
              "الجمعة",
            ],
            datasets: [
              {
                label: "المبيعات ($)",
                data: [1200, 1900, 1500, 2500, 2200, 3000, 2800],
                borderColor: "#2563eb",
                borderWidth: 3,
                fill: true,
                backgroundColor: gradient,
                tension: 0.4,
                pointBackgroundColor: "#2563eb",
                pointBorderColor: "#fff",
                pointHoverRadius: 6,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: {
                backgroundColor: "#1e293b",
                titleFont: { family: "Cairo", size: 14 },
                bodyFont: { family: "Cairo", size: 13 },
                rtl: true,
                padding: 12,
                displayColors: false,
              },
            },
            scales: {
              y: {
                grid: { color: "#334155", drawBorder: false },
                ticks: {
                  color: "#94a3b8",
                  font: { family: "Cairo" },
                  callback: function (value) {
                    return "$" + value;
                  },
                },
              },
              x: {
                grid: { display: false },
                ticks: { color: "#94a3b8", font: { family: "Cairo" } },
              },
            },
          },
        });
      });

      // 4. وظيفة نسخ الرابط
      function copyReferralLink() {
        const input = document.querySelector(".referral-link input");
        input.select();
        document.execCommand("copy");
        alert("تم نسخ الرابط بنجاح!");
      }
