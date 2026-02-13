import type { Metadata } from "next";
import { PageTitle } from "../components/page-title";
import { ProjectGallery } from "../components/project-gallery";

export const metadata: Metadata = {
  title: "Dự án | Nguyễn Hùng SG Construction",
  description: "Danh mục các dự án tiêu biểu",
};

export default function ProjectsPage() {
  return (
    <main className="main">
      <PageTitle title="Dự Án" current="Projects" />
      <ProjectGallery />
    </main>
  );
}
