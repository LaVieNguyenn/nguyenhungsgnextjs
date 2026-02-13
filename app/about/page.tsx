import type { Metadata } from "next";
import { PageTitle } from "../components/page-title";
import { StatsCounterInitializer } from "../components/stats-counter";

export const metadata: Metadata = {
  title: "Giới thiệu | Nguyễn Hùng SG Construction",
  description: "Thông tin về Nguyễn Hùng SG Construction",
};

export default function AboutPage() {
  return (
    <main className="main">
      <StatsCounterInitializer />
      <PageTitle title="Giới Thiệu" current="Giới Thiệu" />

      <section id="about" className="about section">
        <div className="container">
          <div className="row position-relative">
            <div className="col-lg-7 about-img" data-aos="zoom-out" data-aos-delay="200">
              <img src="/assets/img/about.svg" alt="Về chúng tôi" />
            </div>

            <div className="col-lg-7" data-aos="fade-up" data-aos-delay="100">
              <h2 className="inner-title" />
              <div className="our-story">
                <h3>VỀ CHÚNG TÔI</h3>
                <p>
                  XÂY DỰNG NGUYỄN HÙNG SG được thành lập bởi đội ngũ nhân sự là các Kỹ sư có năng lực chuyên môn cao,
                  nhiều năm kinh nghiệm trong lĩnh vực chuyên môn. Với cam kết mang lại những công trình chất lượng,
                  chúng tôi đã luôn nỗ lực không ngừng để đáp ứng mọi yêu cầu của khách hàng, từ các dự án quy mô nhỏ
                  đến những dự án lớn có yêu cầu kỹ thuật cao.
                </p>
                <h4>Chúng tôi cam kết:</h4>
                <ul>
                  <li>
                    <i className="bi bi-check-circle" /> <span>Sử dụng những vật liệu xây dựng tốt nhất để đảm bảo sự bền vững cho mỗi công trình.</span>
                  </li>
                  <li>
                    <i className="bi bi-check-circle" /> <span>Tuân thủ nghiêm ngặt các quy định về an toàn lao động.</span>
                  </li>
                  <li>
                    <i className="bi bi-check-circle" /> <span>Cung cấp dịch vụ hậu mãi chuyên nghiệp, đáp ứng nhanh chóng mọi nhu cầu của khách hàng.</span>
                  </li>
                </ul>
                <p>
                  Chúng tôi luôn tin rằng sự hài lòng của khách hàng chính là động lực lớn nhất để chúng tôi không ngừng
                  phấn đấu và hoàn thiện.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="stats-counter" className="stats-counter section">
        <div className="container section-title" data-aos="fade-up">
          <h2>Thống kê</h2>
          <p>
            Tại Nguyễn Hùng SG Construction, chúng tôi luôn đặt chất lượng và sự hài lòng của khách hàng lên hàng đầu.
            Dưới đây là những con số ấn tượng thể hiện cam kết và thành quả của chúng tôi qua từng dự án.
          </p>
        </div>

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row gy-4">
            {[
              ["bi bi-emoji-smile color-blue", "300", "Khách hàng tin cậy"],
              ["bi bi-journal-richtext color-orange", "500", "Dự án hoàn thành"],
              ["bi bi-headset color-green", "2000", "Giờ hỗ trợ dự án"],
              ["bi bi-people color-pink", "100", "Đội ngũ chuyên nghiệp"],
            ].map(([icon, value, label]) => (
              <div key={label} className="col-lg-3 col-md-6">
                <div className="stats-item d-flex align-items-center w-100 h-100">
                  <i className={`${icon} flex-shrink-0`} />
                  <div>
                    <span data-purecounter-start="0" data-purecounter-end={value} data-purecounter-duration="1" className="purecounter">
                      0
                    </span>
                    <p>{label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
