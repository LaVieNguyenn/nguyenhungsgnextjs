import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTitle } from "../../components/page-title";
import { getServiceBySlug, serviceItems } from "../../lib/services";

type ServiceDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return serviceItems.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Không tìm thấy dịch vụ | Nguyễn Hùng SG Construction",
    };
  }

  return {
    title: `${service.title} | Nguyễn Hùng SG Construction`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <main className="main">
      <PageTitle title={service.title} current="Service Detail" />

      <section className="section">
        <div className="container" data-aos="fade-up">
          <div className="row gy-4">
            <div className="col-lg-8">
              <h3>{service.detailTitle}</h3>
              {service.detailDescription.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}

              <ul>
                {service.detailBullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <Link href="/services" className="readmore d-inline-flex align-items-center mt-2">
                <span>Quay lại danh sách dịch vụ</span> <i className="bi bi-arrow-right" />
              </Link>
            </div>
            <div className="col-lg-4">
              <img src={service.image} className="img-fluid rounded-2" alt={service.title} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
