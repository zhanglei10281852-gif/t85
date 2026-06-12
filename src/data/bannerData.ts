import type { BannerItem } from "@/types";

export const bannerData: BannerItem[] = [
  {
    id: "banner1",
    title: "千年文脉 薪火相传",
    subtitle: "探索中华非物质文化遗产的璀璨世界",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=" +
      encodeURIComponent(
        "中国非遗文化主题巨幅海报，多种非遗元素融合，剪纸皮影苏绣景泰蓝交织，水墨风格，大气磅礴，红色主色调，民族文化自豪感，宽幅banner设计",
      ) +
      "&image_size=landscape_16_9",
    heritageId: "jianzhi",
  },
  {
    id: "banner2",
    title: "匠心独运 技艺传承",
    subtitle: "走近八大非遗项目，聆听匠人的故事",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=" +
      encodeURIComponent(
        "中国传统匠人创作场景，双手特写，刺绣雕刻陶艺交织，温暖光线，工匠精神，文化传承氛围，宽幅banner",
      ) +
      "&image_size=landscape_16_9",
    heritageId: "zishahu",
  },
  {
    id: "banner3",
    title: "互动学习 答题闯关",
    subtitle: "知识测试加深理解，成为非遗文化达人",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=" +
      encodeURIComponent(
        "年轻人学习非遗文化场景，答题互动，书本与传统器物，现代与传统融合，积极活力，教育科技感，宽幅banner设计",
      ) +
      "&image_size=landscape_16_9",
    heritageId: "suxiu",
  },
];
