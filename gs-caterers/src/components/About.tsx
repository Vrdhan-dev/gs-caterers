import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap grid gap-8 md:grid-cols-[1fr_1.2fr] md:gap-16">
        <Reveal><h2 className="text-3xl md:text-4xl">Food and planning from one team</h2></Reveal>
        <Reveal delay={0.1} className="space-y-4 text-lg text-mute">
          <p>G.S Caterer & Planner is based in Ambala Cantt and caters weddings, birthdays, anniversaries, engagements and other events across the city.</p>
          <p>You deal with one team for the menu, the service and the arrangements. Tell us what you have in mind, and we will suggest a menu and a plan that fits your guest list and your budget.</p>
          <p>Call or message us with your event date, and we will take it from there.</p>
        </Reveal>
      </div>
    </section>
  );
}
