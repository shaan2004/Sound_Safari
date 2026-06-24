export interface CoursePillar {
  title: string;
  description: string;
  icon: string;
  color: string;
  href: string;
  linkColor: string;
  linkHoverColor: string;
}

export interface CourseData {
  slug: string;
  duration?: string;
  metadata: {
    title: string;
    description: string;
  };
  schema: {
    name: string;
    description: string;
    provider: string;
    level: string;
    audience: string;
    topics: string[];
  };
  hero: {
    levelText: string;
    highlightText: string;
    suffixText: string;
    description: string;
    themeColor: string;
    highlightColor: string;
    bgGradientFrom: string;
    mascotSrc: string;
    mascotAlt: string;
    mascotStyle: string;
  };
  whatIs: {
    title: string;
    description: string;
    bgColor: string;
    titleColor: string;
    textColor: string;
  };
  whyIsNeeded: {
    title: string;
    bullets: { bold: string; text: string }[];
    bgColor: string;
    titleColor: string;
    bulletColor: string;
    textColor: string;
  };
  whatWeLearn: {
    title: string;
    titleColor: string;
    description: string;
    pillars: CoursePillar[];
    btnColor: string;
    btnHoverColor: string;
    hangingMascot?: {
      src: string;
      alt: string;
      width: number;
      height: number;
      containerClass: string;
      className: string;
      animation: 'none' | 'bounce' | 'wiggle';
    };
  };
  assessment: {
    title: string;
    description: string;
    btnText: string;
  };
}
