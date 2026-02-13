import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "../../components/page-title";

export const metadata: Metadata = {
  title: "Chi tiết dự án | Nguyễn Hùng SG Construction",
  description: "Thông tin chi tiết dự án tiêu biểu",
};

export default function ProjectDetailPage() {
  return (
    <main className="main">
      <PageTitle title="Chi Tiết Dự Án" current="Project Detail" />

      <section className="section">
        <div className="container" data-aos="fade-up">
          <div className="row gy-4">
            <div className="col-lg-8">
              <h3>Dự án tiêu biểu</h3>
              <p>
                Dự án được triển khai theo mô hình quản lý tiến độ chặt chẽ, kết hợp giải pháp thi công phù hợp điều
                kiện thực tế tại công trường và yêu cầu của chủ đầu tư.
              </p>
              <p>
                Từ giai đoạn chuẩn bị đến khi bàn giao, chúng tôi tập trung vào an toàn, chất lượng và hiệu quả vận
                hành sau thi công, bảo đảm giá trị dài hạn cho công trình.
              </p>
              <Link href="/projects" className="readmore d-inline-flex align-items-center mt-2">
                <span>Quay lại danh sách dự án</span> <i className="bi bi-arrow-right" />
              </Link>
            </div>
            <div className="col-lg-4">
              <img src="/assets/img/projects/Asset2.svg" className="img-fluid rounded-2" alt="Chi tiết dự án" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
