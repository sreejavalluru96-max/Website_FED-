function Treatments() {
  const treatments = [
    {
      title: "Acne Treatment",
      description:
        "Advanced treatment to reduce acne, pimples and acne scars.",
    },
    {
      title: "Skin Brightening",
      description:
        "Improves skin tone and restores natural glow.",
    },
    {
      title: "Anti-Aging Therapy",
      description:
        "Helps reduce wrinkles and fine lines for youthful skin.",
    },
    {
      title: "Chemical Peel",
      description:
        "Removes dead skin cells and improves skin texture.",
    },
    {
      title: "Laser Treatment",
      description:
        "Effective treatment for scars, pigmentation and blemishes.",
    },
    {
      title: "Hydra Facial",
      description:
        "Deep cleansing and hydration for healthy glowing skin.",
    },
  ];

  return (
    <section className="treatments">
      <h2 className="section-title">
        Our Treatments
      </h2>

      <div className="treatment-grid">
        {treatments.map((treatment, index) => (
          <div
            className="treatment-card"
            key={index}
          >
            <h3>{treatment.title}</h3>
            <p>{treatment.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Treatments;