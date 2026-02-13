import type { Metadata } from "next";
import { ContactForm } from "./components/contact-form";
import { HeroCarousel } from "./components/hero-carousel";
import { HomeFeaturesTabs } from "./components/home-features-tabs";
import { ProjectGallery } from "./components/project-gallery";

export const metadata: Metadata = {
  title: "Trang chủ | Nguyễn Hùng SG Construction",
  description: "Xây dựng niềm tin, dựng xây tương lai",
};

export default function Home() {
  return (
    <main className="main">
      <section id="hero" className="hero section dark-background">
        <div className="info d-flex align-items-center">
          <div className="container">
            <div className="row justify-content-center" data-aos="fade-up" data-aos-delay="100">
              <div className="text-center fixPositon">
                <h4 className="justify-content-between">Chào mừng đến với</h4>
                <h2 className="justify-content-between">Nguyễn Hùng SG</h2>
                <p>Xây dựng niềm tin, dựng xây tương lai</p>
                <a href="#get-started" className="btn-get-started">
                  Bắt đầu
                </a>
              </div>
            </div>
          </div>
        </div>

        <HeroCarousel />
      </section>

      <section id="get-started" className="get-started section">
        <div className="container">
          <div className="row justify-content-between gy-4">
            <div className="col-lg-6 d-flex align-items-center" data-aos="zoom-out" data-aos-delay="100">
              <div className="content">
                <h3>Đưa dự án của bạn đến thành công.</h3>
                <p>
                  Hãy để chúng tôi giúp bạn xây dựng ước mơ của mình. Đội ngũ chuyên nghiệp của chúng tôi sẵn sàng hỗ
                  trợ từ khâu tư vấn đến hoàn thiện. Liên hệ ngay để nhận báo giá nhanh chóng và chính xác.
                </p>
              </div>
            </div>

            <div className="col-lg-5" data-aos="zoom-out" data-aos-delay="200">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section id="constructions" className="constructions section">
        <div className="container section-title" data-aos="fade-up">
          <h2>Tầm nhìn - Sứ mệnh</h2>
          <p>An toàn đi trước, tiếp bước thành công</p>
        </div>

        <div className="container">
          <div className="row gy-4">
            {[
              ["/assets/img/constructions-1.jpg", "Tận Tâm Sáng Tạo.", "Chúng tôi cam kết mang đến những giải pháp xây dựng sáng tạo và hiệu quả, từ khâu thiết kế đến thi công, đảm bảo chất lượng và tiến độ công trình."],
              ["/assets/img/constructions-2.jpg", "Chuyên Nghiệp và Đáng Tin Cậy", "Đội ngũ kỹ sư và công nhân của chúng tôi luôn làm việc với tinh thần chuyên nghiệp, cam kết hoàn thành dự án đúng hạn và đạt tiêu chuẩn cao nhất."],
              ["/assets/img/constructions-3.jpg", "Hiệu Quả và An Toàn", "Chúng tôi không chỉ tập trung vào hiệu quả xây dựng mà còn luôn đặt yếu tố an toàn lao động lên hàng đầu trong mọi dự án."],
              ["/assets/img/constructions-4.jpg", "Giải Pháp Tối Ưu", "Với kinh nghiệm dày dặn trong ngành xây dựng, chúng tôi mang đến những giải pháp tối ưu, giúp tiết kiệm chi phí mà vẫn đảm bảo chất lượng vượt trội."],
            ].map(([image, title, description], index) => (
              <div key={title} className="col-lg-6" data-aos="fade-up" data-aos-delay={`${(index + 1) * 100}`}>
                <div className="card-item">
                  <div className="row">
                    <div className="col-xl-5">
                      <div className="card-bg">
                        <img src={image} alt={title} />
                      </div>
                    </div>
                    <div className="col-xl-7 d-flex align-items-center">
                      <div className="card-body">
                        <h4 className="card-title">{title}</h4>
                        <p>{description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="services section light-background">
        <div className="container section-title" data-aos="fade-up">
          <h2>Dịch Vụ</h2>
        </div>

        <div className="container">
          <div className="row gy-4">
            {[
              ["fa-solid fa-mountain-city", "Tư Vấn Thiết Kế", "Chúng tôi cung cấp dịch vụ tư vấn thiết kế chuyên nghiệp, giúp bạn hiện thực hóa ý tưởng kiến trúc thành những công trình bền vững và thẩm mỹ."],
              ["fa-solid fa-arrow-up-from-ground-water", "Thi Công Xây Dựng", "Đội ngũ thi công giàu kinh nghiệm của chúng tôi cam kết mang đến những công trình chất lượng, đúng tiến độ và an toàn."],
              ["fa-solid fa-compass-drafting", "Cải Tạo & Sửa Chữa", "Dịch vụ cải tạo và sửa chữa của chúng tôi đảm bảo nâng cấp không gian sống và làm việc theo yêu cầu, với chi phí hợp lý."],
              ["fa-solid fa-trowel-bricks", "Quản Lý Dự Án", "Chúng tôi quản lý dự án từ khâu lập kế hoạch đến giám sát thi công, đảm bảo mọi giai đoạn đều diễn ra suôn sẻ và hiệu quả."],
              ["fa-solid fa-helmet-safety", "Kiểm Định Chất Lượng", "Dịch vụ kiểm định chất lượng của chúng tôi giúp đảm bảo công trình của bạn đáp ứng các tiêu chuẩn an toàn và chất lượng cao nhất."],
              ["fa-solid fa-arrow-up-from-ground-water", "Tư Vấn Pháp Lý", "Chúng tôi cung cấp dịch vụ tư vấn pháp lý trong lĩnh vực xây dựng, giúp bạn giải quyết các thủ tục pháp lý một cách nhanh chóng và chính xác."],
            ].map(([icon, title, description], index) => (
              <div key={title} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={`${(index + 1) * 100}`}>
                <div className="service-item position-relative">
                  <div className="icon">
                    <i className={icon} />
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HomeFeaturesTabs />
      <ProjectGallery />

      <section className="section">
        <div className="container section-title" data-aos="fade-up" data-aos-delay="400">
          <h2>ĐỐI TÁC TIÊU BIỂU</h2>
        </div>

        <div className="container" data-aos="fade-up" data-aos-delay="400">
          <div className="logo-slider position-relative container">
            <div className="logos position-relative">
              {[
                "central.png",
                "Coteccons_Logo.png",
                "datXanhGroup.webp",
                "logo-fbv-moi.png",
                "logo-hoa-binh.webp",
                "Logo-Newtecons-Sl.webp",
                "logo-phu-my-hung-2.png",
                "Logo-Ricons-Te.webp",
                "logo-wealthcons.png",
                "PhuocThanh.png",
                "QuocCuongGiaLai.png",
                "SOL_EnC-Logo(RGB).png",
                "thuanVietLogo.png",
              ].map((logo) => (
                <img key={logo} src={`/assets/img/logo-contract/${logo}`} alt={logo} />
              ))}
            </div>
            <div className="logos position-relative" aria-hidden="true">
              {[
                "central.png",
                "Coteccons_Logo.png",
                "datXanhGroup.webp",
                "logo-fbv-moi.png",
                "logo-hoa-binh.webp",
                "Logo-Newtecons-Sl.webp",
                "logo-phu-my-hung-2.png",
                "Logo-Ricons-Te.webp",
                "logo-wealthcons.png",
                "PhuocThanh.png",
                "QuocCuongGiaLai.png",
                "SOL_EnC-Logo(RGB).png",
                "thuanVietLogo.png",
              ].map((logo) => (
                <img key={`dup-${logo}`} src={`/assets/img/logo-contract/${logo}`} alt={logo} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
