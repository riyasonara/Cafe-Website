import { TeamMember } from "@/types";
import { AVATARS } from "@/lib/images";

export const teamMembers: TeamMember[] = [
  {
    id: "tm1",
    name: "Elena Rodriguez",
    role: "Founder & Head Roaster",
    image: AVATARS.a01,
    bio: "With over 15 years of roasting experience, Elena travels the globe to source our premium single-origin lots and oversees the roasting profiles that define the Velvet Roast signature taste.",
    social: {
      instagram: "https://instagram.com/elena_roasts",
      linkedin: "https://linkedin.com/in/elena-rodriguez"
    }
  },
  {
    id: "tm2",
    name: "James Chen",
    role: "Head Barista",
    image: AVATARS.a02,
    bio: "An award-winning latte artist and brewing specialist, James manages our bar team, calibrates our machinery, and designs our rotating menu of innovative seasonal signature drinks.",
    social: {
      instagram: "https://instagram.com/james_brews",
      twitter: "https://twitter.com/james_chen"
    }
  },
  {
    id: "tm3",
    name: "Sophie Laurent",
    role: "Pastry Chef",
    image: AVATARS.a03,
    bio: "Trained in Paris, Sophie brings her classical pastry skills to Velvet Roast. She bakes our croissants, cheesecakes, and organic tarts fresh in the café kitchen every morning.",
    social: {
      instagram: "https://instagram.com/sophie_bakes",
      linkedin: "https://linkedin.com/in/sophie-laurent"
    }
  },
  {
    id: "tm4",
    name: "Marcus Williams",
    role: "Operations Manager",
    image: AVATARS.a04,
    bio: "Marcus ensures everything runs seamlessly, managing supply chains, direct-trade partnerships, and coordinating our private corporate and community events.",
    social: {
      linkedin: "https://linkedin.com/in/marcus-williams",
      twitter: "https://twitter.com/marcus_ops"
    }
  }
];
