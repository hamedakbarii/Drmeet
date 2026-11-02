interface Center {
  description: string | null;
}

const About = ({ center }: { center: Center }) => {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="flex flex-col-reverse lg:flex-row items-center">
        <img src="/images/about.png" alt="about" width={500} />

        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full" />
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
              درباره مرکز
            </h2>
          </div>
          <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-100">
            <p className="text-slate-600 leading-relaxed text-base md:text-lg text-justify">
              {center.description || "توضیحاتی برای این مرکز ثبت نشده است."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
