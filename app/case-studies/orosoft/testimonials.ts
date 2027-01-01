export type Testimonial = { quote: string; name: string; role: string };

/**
 * Quotes from a call with each person, edited for clarity. Keep them to what
 * the person said and agreed to. The section stays hidden if this is empty.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Working with Akansha was so much fun, and the handoff was really smooth.",
    name: "Faizan Thange",
    role: "Project Coordinator, OroSoft",
  },
  {
    quote:
      "Akansha explained each and every detail to us: the interactions, the transitions, how the layout shifts. It fast-tracked the whole engineering process.",
    name: "Ankit Kumar",
    role: "Full-stack Engineer, OroSoft",
  },
];
