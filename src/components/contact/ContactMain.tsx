import HeroContact from "./Sections/Hero/HeroContact";
import ContactForm from "./Sections/Form/ContactForm";
import ContactMap from "./Sections/Map/ContactMap";
import CustomerFaqSection from "@/components/shared/CustomerFaqSection";

export default function ContactMain() {
    return (
        <>
            <HeroContact />
            <ContactForm />
            <ContactMap />
            <CustomerFaqSection />
        </>
    );
}
