import HeroSection from "@/components/homepage/heroSection";
import AboutIaupSection from "@/components/homepage/aboutIaupSection";
import AboutDiuSection from "@/components/homepage/aboutDiuSection";
import Iaup2026Section from "@/components/homepage/iaup2026Section";
import WelcomeMessagesSection from "@/components/homepage/welcomeMessagesSection";
import AboutDhakaSection from "@/components/homepage/aboutDhakaSection";
import ImportantDatesSection from "@/components/homepage/importantDatesSection";
// import TentativeProgramSection from "@/components/homepage/tentativeProgramSection";
import PostEventSection from "@/components/homepage/postEventSection";
import RegistrationSection from "@/components/homepage/registrationSection";
import VenuesSection from "@/components/homepage/venuesSection";
import AccommodationSection from "@/components/homepage/accommodationSection";
import PartnerSection from "@/components/homepage/partnerSection";
import ContactSection from "@/components/homepage/contactSection";
import CtaSection from "@/components/homepage/ctaSection";
import HighlightsSection from "@/components/homepage/highlightsSection";
import ParticipantsMapSection from "@/components/homepage/participantsMapSection";

const homeSections = [
  { id: "hero", Component: HeroSection },
  { id: "highlights", Component: HighlightsSection },
  { id: "about-iaup", Component: AboutIaupSection },
  { id: "about-diu", Component: AboutDiuSection },
  { id: "iaup-2026", Component: Iaup2026Section },
  { id: "welcome-messages", Component: WelcomeMessagesSection },
  { id: "about-dhaka", Component: AboutDhakaSection },
  // { id: "tentative-program", Component: TentativeProgramSection },
  { id: "post-event", Component: PostEventSection },
  { id: "important-dates", Component: ImportantDatesSection },
  { id: "registration", Component: RegistrationSection },
  { id: "venues", Component: VenuesSection },
  { id: "accommodation", Component: AccommodationSection },
  { id: "partner", Component: PartnerSection },
  { id: "contact", Component: ContactSection },
  { id: "cta", Component: CtaSection },
  { id: "participants-map", Component: ParticipantsMapSection },
];

export default homeSections;