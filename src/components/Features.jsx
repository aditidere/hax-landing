const features = [
  {
    title: "Real-time Threat Detection",
    description:
      "Continuously monitor your systems and detect security threats the moment they appear.",
  },
  {
    title: "Automated Compliance",
    description:
      "Stay compliant with industry standards through automated security checks and reports.",
  },
  {
    title: "Seamless Integrations",
    description:
      "Easily integrate with your existing cloud infrastructure and DevOps tools.",
  },
];

export default function Features() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center">
          Powerful Security Features
        </h2>

        <div className="grid grid-cols-3 gap-8 mt-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition duration-300"

            >
              <h3 className="text-xl font-semibold mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
