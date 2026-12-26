export default function PageTitle({ title, lead }: { title: string; lead?: string }) {
  return (
    <section className="bg-beet px-5 py-12 text-white md:py-16">
      <div className="wrap">
        <h1 className="anim-up max-w-3xl text-4xl md:text-5xl">{title}</h1>
        {lead && <p className="anim-up delay-1 mt-4 max-w-2xl text-lg text-white/85">{lead}</p>}
      </div>
    </section>
  );
}
