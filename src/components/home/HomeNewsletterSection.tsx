export function HomeNewsletterSection() {
  return (
    <section
      className="newsletter-wrap"
      style={{
        padding: "40px 0 30px",
        textAlign: "left",
        backgroundPosition: "center",
        borderTop: 0,
      }}
      aria-labelledby="home-newsletter-title"
    >
      <div className="home-container mx-auto w-full max-w-[1240px] px-[15px]">
        <h3
          id="home-newsletter-title"
          className="newsletter-title !uppercase"
          style={{
            width: "min(450px, 100%)",
            margin: "0 0 20px",
            paddingTop: "85px",
            backgroundImage: 'url("/assets/theme/images/email.png")',
            backgroundPosition: "center top",
            backgroundRepeat: "no-repeat",
            fontFamily: '"Work Sans", "Work Sans Local", Arial, sans-serif',
            fontSize: "22px",
            lineHeight: "30px",
            textAlign: "center",
          }}
        >
          Subscribe for Newsletter
        </h3>
      </div>
    </section>
  );
}
