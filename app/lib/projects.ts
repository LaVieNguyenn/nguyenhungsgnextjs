export type ProjectCategory = "all" | "remodeling" | "construction" | "repairs" | "design";

export type ProjectItem = {
  image: string;
  category: Exclude<ProjectCategory, "all">;
  preview?: boolean;
};

export const projectFilters: { key: ProjectCategory; label: string }[] = [
  { key: "all", label: "Tất cả" },
  { key: "remodeling", label: "Công Trình Thương Mại" },
  { key: "construction", label: "Công Trình Công Nghiệp" },
  { key: "repairs", label: "Sửa Chữa & Bảo Trì" },
  { key: "design", label: "Cải Tạo & Tân Trang" },
];

export const projects: ProjectItem[] = [
  { image: "/assets/img/projects/Asset2.svg", category: "remodeling" },
  { image: "/assets/img/projects/Asset4.svg", category: "remodeling" },
  { image: "/assets/img/projects/Asset5.svg", category: "remodeling" },
  { image: "/assets/img/projects/Asset8.svg", category: "remodeling" },
  { image: "/assets/img/projects/Asset9.svg", category: "remodeling" },
  { image: "/assets/img/projects/Asset16.svg", category: "remodeling" },
  { image: "/assets/img/projects/Asset20.svg", category: "remodeling" },
  { image: "/assets/img/projects/Asset41.svg", category: "remodeling" },
  { image: "/assets/img/projects/Asset61.svg", category: "remodeling" },
  { image: "/assets/img/projects/Asset65.svg", category: "remodeling" },
  { image: "/assets/img/projects/Asset73.svg", category: "remodeling" },
  { image: "/assets/img/projects/Asset77.svg", category: "remodeling" },
  { image: "/assets/img/projects/Asset3.svg", category: "construction", preview: true },
  { image: "/assets/img/projects/Asset6.svg", category: "construction", preview: true },
  { image: "/assets/img/projects/Asset14.svg", category: "construction", preview: true },
  { image: "/assets/img/projects/Asset24.svg", category: "repairs", preview: true },
  { image: "/assets/img/projects/Asset28.svg", category: "repairs", preview: true },
  { image: "/assets/img/projects/Asset32.svg", category: "repairs", preview: true },
  { image: "/assets/img/projects/Asset39.svg", category: "repairs", preview: true },
  { image: "/assets/img/projects/Asset75.svg", category: "repairs", preview: true },
  { image: "/assets/img/projects/Asset7.svg", category: "design", preview: true },
  { image: "/assets/img/projects/Asset47.svg", category: "design", preview: true },
  { image: "/assets/img/projects/Asset71.svg", category: "design", preview: true },
];
