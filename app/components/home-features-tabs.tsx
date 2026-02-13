"use client";

import { useState } from "react";

type FeatureTab = {
  id: string;
  label: string;
  title: string;
  content: string[];
  image: string;
};

const tabs: FeatureTab[] = [
  {
    id: "features-tab-1",
    label: "Tín Nhiệm",
    title: "Dịch Vụ Chuyên Nghiệp Và Uy Tín",
    content: [
      "Với nhiều năm kinh nghiệm trong ngành xây dựng, chúng tôi luôn mang đến những công trình chất lượng, đáp ứng tiêu chuẩn an toàn và yêu cầu khắt khe của khách hàng. Đội ngũ kỹ thuật viên của chúng tôi không ngừng cải tiến và áp dụng công nghệ tiên tiến để đảm bảo mỗi dự án đều hoàn thành đúng tiến độ và đạt hiệu quả cao nhất.",
      "Độ chính xác: Cam kết về độ chính xác cao trong mọi quy trình xây dựng, đảm bảo tiến độ và chất lượng theo đúng yêu cầu của dự án.",
      "Sáng tạo và khác biệt: Không ngừng đổi mới trong thiết kế và thi công để tạo nên những công trình độc đáo, bền vững với thời gian.",
      "An toàn tuyệt đối: Mỗi công trình đều được thực hiện với tiêu chuẩn an toàn cao nhất, bảo vệ sức khỏe và sự an toàn cho mọi người.",
    ],
    image: "/assets/img/features-1.jpg",
  },
  {
    id: "features-tab-2",
    label: "Chất Lượng",
    title: "Thi Công An Toàn Và Chuyên Nghiệp",
    content: [
      "Chúng tôi luôn đặt chất lượng lên hàng đầu, từ khâu thiết kế, lập kế hoạch đến thi công hoàn thiện. Mỗi dự án đều được đội ngũ chuyên gia của chúng tôi giám sát chặt chẽ nhằm đảm bảo tính toàn vẹn của công trình và sự hài lòng của khách hàng.",
      "Tiêu chuẩn quốc tế: Các công trình xây dựng của chúng tôi tuân thủ nghiêm ngặt theo tiêu chuẩn quốc tế, đảm bảo an toàn và chất lượng vượt trội.",
      "Khả năng thực hiện: Khả năng thực hiện các dự án từ quy mô nhỏ đến lớn với tính chính xác và hiệu quả cao, đảm bảo tiến độ và chi phí hợp lý.",
      "An toàn lao động: Chúng tôi không chỉ chú trọng vào chất lượng công trình mà còn đảm bảo môi trường làm việc an toàn cho toàn bộ nhân viên.",
    ],
    image: "/assets/img/features-2.jpg",
  },
  {
    id: "features-tab-3",
    label: "An Toàn",
    title: "Đội Ngũ Kỹ Sư Và Chuyên Gia Tài Năng",
    content: [
      "Đội ngũ kỹ sư và chuyên gia của chúng tôi là những người có nhiều năm kinh nghiệm trong lĩnh vực xây dựng, luôn nỗ lực nghiên cứu và áp dụng những công nghệ mới nhất nhằm mang lại hiệu quả cao nhất cho dự án.",
      "Sự chuyên nghiệp: Mỗi thành viên trong đội ngũ của chúng tôi đều được đào tạo bài bản, có khả năng xử lý những thách thức phức tạp và mang lại những giải pháp xây dựng tối ưu.",
      "Tinh thần sáng tạo: Chúng tôi luôn khuyến khích sự sáng tạo và khác biệt trong công việc, mang lại những công trình có giá trị thẩm mỹ cao và tiện ích vượt trội.",
      "Tận tâm với công việc: Với tinh thần làm việc tận tâm, đội ngũ của chúng tôi luôn cam kết hoàn thành dự án đúng thời gian và đáp ứng mọi yêu cầu của khách hàng.",
      "Hãy để chúng tôi là người đồng hành đáng tin cậy trong hành trình xây dựng công trình của bạn.",
    ],
    image: "/assets/img/features-3.jpg",
  },
  {
    id: "features-tab-4",
    label: "Dịch Vụ",
    title: "Giải Pháp Xây Dựng Toàn Diện",
    content: [
      "Với phương châm \"Xây dựng giá trị bền vững\", chúng tôi luôn đồng hành cùng khách hàng từ khâu ý tưởng đến khi hoàn thành dự án. Mỗi bước đi đều được thực hiện với sự tận tâm và chuyên nghiệp.",
      "Tư vấn chuyên sâu: Đội ngũ kỹ sư và chuyên gia của chúng tôi luôn sẵn sàng tư vấn, cung cấp các giải pháp phù hợp nhất với nhu cầu và ngân sách của khách hàng.",
      "Tiêu chuẩn quốc tế: Chúng tôi luôn chú trọng đến việc tối ưu hóa thiết kế để mang lại công năng sử dụng tốt nhất và giá trị thẩm mỹ cao nhất cho mỗi công trình.",
      "Tiêu chuẩn quốc tế: Mỗi dự án đều được thiết kế và thi công với tầm nhìn phát triển bền vững, mang lại giá trị lâu dài cho khách hàng và xã hội.",
    ],
    image: "/assets/img/features-4.jpg",
  },
];

export function HomeFeaturesTabs() {
  const [activeTabId, setActiveTabId] = useState(tabs[0].id);
  const activeTab = tabs.find((tab) => tab.id === activeTabId) ?? tabs[0];

  return (
    <section id="features" className="features section">
      <div className="container">
        <ul className="nav nav-tabs row g-2 d-flex" data-aos="fade-up" data-aos-delay="100" role="tablist">
          {tabs.map((tab) => (
            <li key={tab.id} className="nav-item col-3" role="presentation">
              <button
                type="button"
                className={`nav-link ${tab.id === activeTab.id ? "active show" : ""}`}
                onClick={() => setActiveTabId(tab.id)}
              >
                <h4>{tab.label}</h4>
              </button>
            </li>
          ))}
        </ul>

        <div className="tab-content" data-aos="fade-up" data-aos-delay="200">
          <div className="tab-pane fade active show" role="tabpanel">
            <div className="row">
              <div className="col-lg-6 order-2 order-lg-1 mt-3 mt-lg-0 d-flex flex-column justify-content-center">
                <h3>{activeTab.title}</h3>
                <p className="fst-italic">{activeTab.content[0]}</p>
                <ul>
                  {activeTab.content.slice(1, -1).map((item) => (
                    <li key={item}>
                      <i className="bi bi-check2-all" /> <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {activeTab.content.length > 3 ? <p className="fst-italic">{activeTab.content.at(-1)}</p> : null}
              </div>
              <div className="col-lg-6 order-1 order-lg-2 text-center">
                <img src={activeTab.image} alt={activeTab.label} className="img-fluid" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
