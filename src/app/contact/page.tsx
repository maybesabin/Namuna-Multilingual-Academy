import TextHeader from "@/components/TextHeader";
import ContactForm from "./components/ContactForm";

export default function Page() {
  return (
    <>

      <div>
        <TextHeader
          title="Send us a message"
          caption="Get in touch"
        />
      </div>

      <div className="w-full flex lg:flex-row flex-col items-start gap-6">
        <ContactForm />

        {/* Map */}
        <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d261.7536065961891!2d82.4752275782113!3d28.032949718746604!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2snp!4v1796445695168!5m2!1sen!2snp" className="border-0 w-full lg:h-120 h-64" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
      </div>

      {/* Card */}
      <div className="w-full rounded-lg bg-blue-600 text-white p-6 flex flex-col items-center gap-2 text-center">
        <h3 className="md:text-2xl text-lg font-semibold">
          Need Immediate Assistance?
        </h3>
        <p className="md:text-sm text-xs text-neutral-200">
          For urgent matters, please call our main office during business hours.
        </p>
        <button className="mt-2 cursor-pointer bg-white text-blue-600 transition-all font-medium rounded-md md:text-sm text-xs px-4 py-2.5">
          Call Now: (+977) 9846569612
        </button>
      </div>
    </>
  );
}
