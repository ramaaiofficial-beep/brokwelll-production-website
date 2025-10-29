import Header from "@/components/Header";
import Footer from "@/components/Footer";
import wBeamHeroImage from "@/assets/products-w-beam.png";

const WBeamPage = () => {
  return (
    <div className="min-h-screen font-montserrat">
      <Header />
      <main>
        <section className="relative h-[400px] md:h-[500px] overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${wBeamHeroImage})` }}
          >
          </div>
          <div className="relative container mx-auto px-4 h-full flex items-end justify-start pb-8">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white text-left tracking-wider">
              W Beam
            </h1>
          </div>
        </section>

        <section className="py-8 md:py-12 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-left max-w-4xl">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6 font-normal">
                At <strong className="text-foreground font-bold">Brookwell Industries</strong>, we manufacture high-performance <strong className="text-foreground font-bold">W Beam Crash Barriers</strong> designed to enhance roadway safety by absorbing and redirecting impact forces.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed font-normal">
                Our products are built with premium galvanised steel and comply with Indian and international standards for durability, corrosion resistance, and long-term performance across diverse environments.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default WBeamPage;


