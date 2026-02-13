export type ServiceItem = {
  slug: string;
  icon: string;
  title: string;
  description: string;
  detailTitle: string;
  detailDescription: string[];
  detailBullets: string[];
  image: string;
};

export const serviceItems: ServiceItem[] = [
  {
    slug: "tu-van-thiet-ke",
    icon: "fa-solid fa-mountain-city",
    title: "Tư Vấn Thiết Kế",
    description:
      "Chúng tôi cung cấp dịch vụ tư vấn thiết kế chuyên nghiệp, giúp bạn hiện thực hóa ý tưởng kiến trúc thành những công trình bền vững và thẩm mỹ.",
    detailTitle: "Tư vấn thiết kế công trình tối ưu công năng",
    detailDescription: [
      "Đội ngũ kiến trúc sư và kỹ sư của chúng tôi hỗ trợ từ bước khảo sát hiện trạng, lên ý tưởng mặt bằng đến hồ sơ thiết kế kỹ thuật thi công chi tiết.",
      "Mỗi giải pháp đều tập trung vào công năng sử dụng, thẩm mỹ tổng thể và khả năng thi công thực tế, giúp chủ đầu tư giảm rủi ro thay đổi trong quá trình triển khai.",
    ],
    detailBullets: [
      "Khảo sát hiện trạng và phân tích nhu cầu sử dụng.",
      "Đề xuất phương án thiết kế phù hợp ngân sách.",
      "Lập hồ sơ bản vẽ kỹ thuật đồng bộ.",
      "Tư vấn vật liệu và giải pháp bền vững theo vòng đời công trình.",
    ],
    image: "/assets/img/constructions-1.jpg",
  },
  {
    slug: "thi-cong-xay-dung",
    icon: "fa-solid fa-arrow-up-from-ground-water",
    title: "Thi Công Xây Dựng",
    description:
      "Đội ngũ thi công giàu kinh nghiệm của chúng tôi cam kết mang đến những công trình chất lượng, đúng tiến độ và an toàn.",
    detailTitle: "Thi công xây dựng đúng tiến độ, đúng tiêu chuẩn",
    detailDescription: [
      "Chúng tôi triển khai thi công với hệ thống kiểm soát chất lượng theo từng hạng mục, từ phần thô đến hoàn thiện, bảo đảm tuân thủ tiêu chuẩn kỹ thuật.",
      "Kế hoạch thi công được lập chi tiết theo mốc tiến độ để chủ đầu tư dễ theo dõi, đồng thời tối ưu nhân lực và vật tư nhằm giảm phát sinh.",
    ],
    detailBullets: [
      "Lập tiến độ thi công và phân kỳ nguồn lực rõ ràng.",
      "Kiểm soát vật tư đầu vào theo tiêu chuẩn chất lượng.",
      "Giám sát an toàn lao động và vệ sinh công trường.",
      "Nghiệm thu từng giai đoạn trước khi bàn giao.",
    ],
    image: "/assets/img/constructions-2.jpg",
  },
  {
    slug: "cai-tao-sua-chua",
    icon: "fa-solid fa-compass-drafting",
    title: "Cải Tạo & Sửa Chữa",
    description:
      "Dịch vụ cải tạo và sửa chữa của chúng tôi đảm bảo nâng cấp không gian sống và làm việc theo yêu cầu, với chi phí hợp lý.",
    detailTitle: "Cải tạo và sửa chữa nâng cấp công năng sử dụng",
    detailDescription: [
      "Dịch vụ cải tạo của chúng tôi tập trung xử lý triệt để các vấn đề kết cấu, chống thấm, hoàn thiện nội ngoại thất và tối ưu công năng cho không gian hiện hữu.",
      "Phương án thi công được đề xuất theo mức độ ưu tiên để kiểm soát chi phí và hạn chế ảnh hưởng đến hoạt động thường ngày của khách hàng.",
    ],
    detailBullets: [
      "Khảo sát hiện trạng và xác định điểm cần xử lý ưu tiên.",
      "Đề xuất giải pháp cải tạo theo từng gói ngân sách.",
      "Thi công nhanh gọn, giảm tối đa thời gian gián đoạn.",
      "Bảo hành hạng mục sau khi hoàn thiện.",
    ],
    image: "/assets/img/constructions-3.jpg",
  },
  {
    slug: "quan-ly-du-an",
    icon: "fa-solid fa-trowel-bricks",
    title: "Quản Lý Dự Án",
    description:
      "Chúng tôi quản lý dự án từ khâu lập kế hoạch đến giám sát thi công, đảm bảo mọi giai đoạn đều diễn ra suôn sẻ và hiệu quả.",
    detailTitle: "Quản lý dự án toàn diện và minh bạch",
    detailDescription: [
      "Chúng tôi đồng hành cùng chủ đầu tư trong toàn bộ vòng đời dự án: lập kế hoạch, điều phối nhà thầu, kiểm soát tiến độ, chất lượng và ngân sách.",
      "Mô hình quản trị theo báo cáo định kỳ giúp các bên liên quan cập nhật trạng thái dự án nhanh chóng, từ đó ra quyết định kịp thời và chính xác.",
    ],
    detailBullets: [
      "Thiết lập kế hoạch tổng thể và KPI từng giai đoạn.",
      "Điều phối và kiểm soát nhà thầu phụ.",
      "Quản lý hồ sơ pháp lý, nghiệm thu, bàn giao.",
      "Báo cáo tiến độ và rủi ro định kỳ cho chủ đầu tư.",
    ],
    image: "/assets/img/constructions-4.jpg",
  },
  {
    slug: "kiem-dinh-chat-luong",
    icon: "fa-solid fa-helmet-safety",
    title: "Kiểm Định Chất Lượng",
    description:
      "Dịch vụ kiểm định chất lượng của chúng tôi giúp đảm bảo công trình của bạn đáp ứng các tiêu chuẩn an toàn và chất lượng cao nhất.",
    detailTitle: "Kiểm định chất lượng theo tiêu chuẩn an toàn",
    detailDescription: [
      "Chúng tôi thực hiện kiểm tra và đánh giá chất lượng vật liệu, kết cấu và hạng mục thi công để bảo đảm công trình đáp ứng yêu cầu kỹ thuật.",
      "Quy trình kiểm định bám sát tiêu chuẩn hiện hành, giúp chủ đầu tư giảm thiểu rủi ro vận hành và kéo dài tuổi thọ công trình.",
    ],
    detailBullets: [
      "Đánh giá chất lượng vật liệu và cấu kiện xây dựng.",
      "Kiểm tra độ an toàn và độ bền kết cấu.",
      "Lập biên bản kiểm định và khuyến nghị khắc phục.",
      "Hỗ trợ xác nhận chất lượng trước bàn giao.",
    ],
    image: "/assets/img/features-2.jpg",
  },
  {
    slug: "tu-van-phap-ly",
    icon: "fa-solid fa-arrow-up-from-ground-water",
    title: "Tư Vấn Pháp Lý",
    description:
      "Chúng tôi cung cấp dịch vụ tư vấn pháp lý trong lĩnh vực xây dựng, giúp bạn giải quyết các thủ tục pháp lý một cách nhanh chóng và chính xác.",
    detailTitle: "Tư vấn pháp lý xây dựng rõ ràng và đúng quy định",
    detailDescription: [
      "Dịch vụ tư vấn pháp lý hỗ trợ doanh nghiệp và chủ đầu tư xử lý hồ sơ, thủ tục cấp phép và các yêu cầu tuân thủ trong quá trình triển khai dự án.",
      "Chúng tôi giúp rà soát hợp đồng, điều khoản pháp lý và nghĩa vụ các bên nhằm hạn chế tranh chấp, bảo vệ quyền lợi khách hàng.",
    ],
    detailBullets: [
      "Hướng dẫn thủ tục pháp lý theo loại hình dự án.",
      "Rà soát hồ sơ và hợp đồng xây dựng.",
      "Tư vấn tuân thủ quy định an toàn và môi trường.",
      "Hỗ trợ xử lý vướng mắc pháp lý trong quá trình thi công.",
    ],
    image: "/assets/img/features-4.jpg",
  },
];

export function getServiceBySlug(slug: string) {
  return serviceItems.find((service) => service.slug === slug);
}
