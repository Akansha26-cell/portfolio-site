export type Testimonial = { quote: string; name: string; role: string };

/**
 * Real quotes only, approved by the person named. The testimonial section on
 * the page stays hidden until this list has at least one entry. Example:
 * { quote: "…", name: "Full name", role: "Role, OroSoft" }
 */
export const testimonials: Testimonial[] = [];
