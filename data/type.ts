export interface NavLinkItem {
  name: string;
  href: string;
}

export interface HeaderVariantContent {
  logo: string;
  logoAlt: string;
  links: NavLinkItem[];
  button: string;
  buttonHref: string;
}

export interface HeaderSection {
  variants: {
    NexOilGasHeader1: HeaderVariantContent;
  };
}

export interface HeroActionButton {
  text: string;
  href: string;
}

export interface HeroVariantContent {
  eyebrow: string;
  titleLines: string[];
  description: string;
  primaryButton: HeroActionButton;
  secondaryButton: HeroActionButton;
  image: string;
  imageAlt: string;
  decorativeLeafImage: string;
  decorativeLeafAlt: string;
}

export interface HeroSection {
  variants: {
    NexOilGasHero1: HeroVariantContent;
  };
}

export interface AboutStatItem {
  value: string;
  label: string;
  icon: string;
}

export interface AboutVariantContent {
  eyebrow: string;
  titleLines: string[];
  description: string;
  image: string;
  imageAlt: string;
  accentImage: string;
  accentAlt: string;
  stats: AboutStatItem[];
}

export interface AboutSection {
  variants: {
    NexOilGasAbout1: AboutVariantContent;
  };
}

export interface ServiceCardItem {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  overview: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  icon: string;
  linkText: string;
  href: string;
  backLabel: string;
  ctaText: string;
  ctaHref: string;
}

export interface ServicesVariantContent {
  eyebrow: string;
  titleLines: string[];
  description: string;
  backgroundAccentImage: string;
  backgroundAccentAlt: string;
  items: ServiceCardItem[];
}

export interface ServicesSection {
  variants: {
    NexOilGasServices1: ServicesVariantContent;
  };
}

export interface GalleryPhotoItem {
  image: string;
  imageAlt: string;
  caption: string;
  layout: string;
}

export interface GalleryVariantContent {
  eyebrow: string;
  title: string;
  ctaText: string;
  ctaHref: string;
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
  items: GalleryPhotoItem[];
}

export interface GallerySection {
  variants: {
    NexOilGasGallery1: GalleryVariantContent;
  };
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  avatar: string;
  avatarAlt: string;
}

export interface TestimonialsVariantContent {
  eyebrow: string;
  title: string;
  backgroundAccentImage: string;
  backgroundAccentAlt: string;
  previousLabel: string;
  nextLabel: string;
  items: TestimonialItem[];
}

export interface TestimonialsSection {
  variants: {
    NexOilGasTestimonials1: TestimonialsVariantContent;
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqVariantContent {
  eyebrow: string;
  title: string;
  description: string;
  items: FaqItem[];
}

export interface FaqSection {
  variants: {
    NexOilGasFaq1: FaqVariantContent;
  };
}

export interface ContactInfoItem {
  icon: string;
  text: string;
  href: string;
}

export interface ContactFormContent {
  namePlaceholder: string;
  emailPlaceholder: string;
  messagePlaceholder: string;
  submitText: string;
  successMessage: string;
}

export interface ContactVariantContent {
  image: string;
  imageAlt: string;
  overlayLines: string[];
  eyebrow: string;
  title: string;
  description: string;
  infoItems: ContactInfoItem[];
  form: ContactFormContent;
}

export interface ContactSection {
  variants: {
    NexOilGasContact1: ContactVariantContent;
  };
}

export interface SocialLinkItem {
  name: string;
  icon: string;
  href: string;
}

export interface FooterPoweredBy {
  prefix: string;
  name: string;
  href: string;
}

export interface FooterVariantContent {
  logo: string;
  logoAlt: string;
  description: string;
  linksTitle: string;
  links: NavLinkItem[];
  contactTitle: string;
  contactItems: ContactInfoItem[];
  social: SocialLinkItem[];
  copyright: string;
  poweredBy: FooterPoweredBy;
  decorativeLeafImage: string;
  decorativeLeafAlt: string;
}

export interface FooterSection {
  variants: {
    NexOilGasFooter1: FooterVariantContent;
  };
}

export interface SiteSections {
  Header: HeaderSection;
  Hero: HeroSection;
  About: AboutSection;
  Services: ServicesSection;
  Gallery: GallerySection;
  Testimonials: TestimonialsSection;
  FAQ: FaqSection;
  Contact: ContactSection;
  Footer: FooterSection;
}

export interface BrandContent {
  sections: SiteSections;
}

export interface SiteContent {
  NexOilGas: BrandContent;
}
