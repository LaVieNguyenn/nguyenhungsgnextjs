import type { Metadata } from "next";
import Link from "next/link";
import { PageTitle } from "../components/page-title";
import { serviceItems } from "../lib/services";

const featureCards: { title: string; description: string; items: string[] }[] = [
  {
    title: "Chất Lượng & Uy Tín",
    description:
      "Chúng tôi luôn cam kết đem đến những công trình chất lượng cao, được xây dựng với độ chính xác và sự chuyên nghiệp cao nhất. Đội ngũ của Nguyễn Hùng SG luôn đặt uy tín lên hàng đầu, mang đến sự hài lòng cho từng khách hàng.",
    items: ["Đảm bảo đúng tiến độ.", "Cam kết chất lượng vượt trội.", "Đội ngũ kỹ thuật lành nghề."],
  },
  {
    title: "Kinh Nghiệm Lâu Năm",
    description:
      "Với nhiều năm kinh nghiệm trong ngành xây dựng, chúng tôi đã thực hiện thành công hàng loạt dự án lớn nhỏ, góp phần kiến tạo nên các công trình bền vững và hiện đại.",
    items: [
      "Hơn 400 dự án đã tham gia.",
      "Đội ngũ quản lý dự án chuyên nghiệp.",
      "Kinh nghiệm xử lý các dự án phức tạp.",
    ],
  },
  {
    title: "Công Nghệ Hiện Đại",
    description:
      "Nguyễn Hùng SG luôn cập nhật và áp dụng công nghệ xây dựng tiên tiến, giúp tối ưu hóa quy trình và nâng cao chất lượng công trình, đảm bảo an toàn và hiệu quả.",
    items: ["Sử dụng công nghệ xanh.", "Trang thiết bị hiện đại.", "Quy trình giám sát nghiêm ngặt.."],
  },
  {
    title: "Tận Tâm Với Khách Hàng",
    description:
      "Sự hài lòng của khách hàng là mục tiêu hàng đầu của chúng tôi. Nguyễn Hùng SG luôn lắng nghe và hiểu nhu cầu của từng khách hàng, để có thể cung cấp giải pháp tối ưu nhất cho từng dự án.",
    items: ["Hỗ trợ tư vấn nhiệt tình.", "Giải pháp linh hoạt, phù hợp.", "Hậu mãi chu đáo và tận tâm."],
  },
];

export const metadata: Metadata = {
  title: "Dịch vụ | Nguyễn Hùng SG Construction",
  description: "Lĩnh vực hoạt động và dịch vụ xây dựng",
};

export default function ServicesPage() {
  return (
    <main className="main">
      <PageTitle title="Services" current="Services" />

      <section id="services" className="services section light-background">
        <div className="container section-title" data-aos="fade-up">
          <h2>Dịch Vụ</h2>
        </div>

        <div className="container">
          <div className="row gy-4">
            {serviceItems.map((item, index) => (
              <div key={item.title} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={`${(index + 1) * 100}`}>
                <div className="service-item position-relative">
                  <div className="icon">
                    <i className={item.icon} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <Link
                    href={`/services/${item.slug}`}
                    className="readmore stretched-link"
                    aria-label={`Xem chi tiết ${item.title}`}
                  >
                    <span>Xem chi tiết</span> <i className="bi bi-arrow-right" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features-cards" className="features-cards section">
        <div className="container">
          <div className="row gy-4">
            {featureCards.map((card, index) => (
              <div key={card.title} className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={`${(index + 1) * 100}`}>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <ul className="list-unstyled">
                  {card.items.map((item) => (
                    <li key={item}>
                      <i className="bi bi-check2" /> <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
