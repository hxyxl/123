
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Check, ArrowRight } from "lucide-react";
import { useState } from "react";

/**
 * Modern Corporate Elegance Design
 * Color Scheme: Deep Blue (#1a3a52) + Gold (#d4af37) + Ivory (#f9f7f4)
 * Typography: Playfair Display (headings) + Lato (body)
 * Layout: Asymmetric, high-end B2B aesthetic with premium photography
 */

export default function Home() {
  const [activeTab, setActiveTab] = useState<"products" | "solutions">("products");

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <img src="/images/图片1.png" alt="Chengpu Logo" className="h-10 w-auto" />
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-foreground hover:text-primary transition-colors text-sm font-medium">
              Home
            </a>
            <a href="#products" className="text-foreground hover:text-primary transition-colors text-sm font-medium">
              Products
            </a>
            <a href="#projects" className="text-foreground hover:text-primary transition-colors text-sm font-medium">
              Projects
            </a>
            <a href="#certifications" className="text-foreground hover:text-primary transition-colors text-sm font-medium">
              Certifications
            </a>
            <a href="#about" className="text-foreground hover:text-primary transition-colors text-sm font-medium">
              About
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors text-sm font-medium">
              Contact
            </a>
          </nav>

          <Button className="bg-primary hover:bg-primary/90 text-white">
            Get Quote
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-factory-production.jpg"
            alt="Factory Production"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/70 to-primary/30"></div>
        </div>

        <div className="container relative z-10 max-w-6xl">
          <div className="max-w-2xl">
            <div className="mb-6 inline-block">
              <span className="text-accent font-semibold text-sm tracking-widest uppercase">
                Premium Textile Solutions
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Excellence in Every Thread
            </h1>
            <p className="text-lg text-white/90 mb-8 max-w-xl leading-relaxed">
              Chengpu specializes in high-end wool blends, linen fabrics, and knitting materials for discerning global buyers. 100% factory direct, uncompromising quality.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button className="bg-accent hover:bg-accent/90 text-primary px-8 py-6 text-base font-semibold">
                Explore Products <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-6 text-base font-semibold">
                Request Samples
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/20">
              <div>
                <div className="text-2xl font-bold text-accent mb-1">100%</div>
                <p className="text-sm text-white/80">Quality Inspection</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent mb-1">100%</div>
                <p className="text-sm text-white/80">Factory Direct</p>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent mb-1">5-8%</div>
                <p className="text-sm text-white/80">Below Market Price</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-20 bg-white">
        <div className="container max-w-6xl">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/10">
                  <Check className="h-6 w-6 text-accent" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-primary mb-2">Rigorous Quality Control</h3>
                <p className="text-muted-foreground">Every batch undergoes 100% inspection with international standards compliance including OEKO-TEX and GRS certifications.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/10">
                  <Check className="h-6 w-6 text-accent" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-primary mb-2">Direct Factory Pricing</h3>
                <p className="text-muted-foreground">Eliminate middlemen. Purchase directly from our state-of-the-art facilities at 5-8% below market rates.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/10">
                  <Check className="h-6 w-6 text-accent" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-primary mb-2">Reliable Delivery</h3>
                <p className="text-muted-foreground">Consistent on-time shipments with flexible order quantities. Proven track record with international buyers.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-24 bg-gradient-to-b from-white to-muted/20">
        <div className="container max-w-6xl">
          <div className="text-center mb-16">
            <span className="text-accent font-semibold text-sm tracking-widest uppercase">Our Expertise</span>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mt-4 mb-4">Premium Product Lines</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Specialized in high-end textiles for fashion, home furnishings, and industrial applications
            </p>
          </div>

          {/* Product Tabs */}
          <div className="flex gap-4 mb-12 border-b border-border">
            <button
              onClick={() => setActiveTab("products")}
              className={`pb-4 px-2 font-semibold transition-colors ${
                activeTab === "products"
                  ? "text-primary border-b-2 border-accent"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Product Catalog
            </button>
            <button
              onClick={() => setActiveTab("solutions")}
              className={`pb-4 px-2 font-semibold transition-colors ${
                activeTab === "solutions"
                  ? "text-primary border-b-2 border-accent"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Solutions
            </button>
          </div>

          {activeTab === "products" && (
            <div>
              {/* FABRIC Category */}
              <h3 className="text-2xl font-bold text-primary mb-6">FABRIC</h3>
              <div className="grid md:grid-cols-3 gap-8 mb-12">
                {/* Wool Blend */}
                <div className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-lg mb-4 h-80 bg-muted">
                    <img
                      src="/images/图片3.jpg"
                      alt="Wool Blend Fabrics"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <h3 className="text-xl font-semibold text-primary mb-2">Wool Blend Fabrics</h3>
                  <p className="text-muted-foreground">
                    Premium wool blends with polyester, featuring superior drape and durability. Available in various weights and finishes.
                  </p>
                </div>

                {/* Linen */}
                <div className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-lg mb-4 h-80 bg-muted">
                    <img
                      src="/images/图片4.jpg"
                      alt="Linen Fabrics"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <h3 className="text-xl font-semibold text-primary mb-2">Linen Fabrics</h3>
                  <p className="text-muted-foreground">
                    Pure and blended linen for luxury apparel and home textiles. Breathable, durable, and eco-friendly.
                  </p>
                </div>

                {/* Knitted Fabric */}
                <div className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-lg mb-4 h-80 bg-muted">
                    <img
                      src="/images/图片5.jpg"
                      alt="Knitted Fabric"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <h3 className="text-xl font-semibold text-primary mb-2">Knitted Fabric</h3>
                  <p className="text-muted-foreground">
                    Premium knitted fabrics crafted for comfort, flexibility, and lasting quality—soft textures, refined structure, and versatile performance, designed to elevate modern apparel across seasons and styles.
                  </p>
                </div>
              </div>

              {/* YARN Category */}
              <h3 className="text-2xl font-bold text-primary mb-6">YARN</h3>
              <div className="grid md:grid-cols-2 gap-8">
                {/* DTY */}
                <div className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-lg mb-4 h-80 bg-muted">
                    <img
                      src="/images/图片6.jpg"
                      alt="DTY Yarn"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <h3 className="text-xl font-semibold text-primary mb-2">DTY</h3>
                  <p className="text-muted-foreground">
                    High-performance DTY yarn offering excellent elasticity, uniform dyeing, and consistent quality—ideal for knitting and weaving applications that demand comfort, durability, and reliable performance.
                  </p>
                </div>

                {/* FDY */}
                <div className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-lg mb-4 h-80 bg-muted">
                    <img
                      src="/images/图片7.jpg"
                      alt="FDY Yarn"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <h3 className="text-xl font-semibold text-primary mb-2">FDY</h3>
                  <p className="text-muted-foreground">
                    Premium FDY yarn featuring smooth surface, high strength, and excellent dimensional stability—ideal for weaving and knitting applications requiring durability, uniformity, and superior fabric appearance.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "solutions" && (
            <div className="grid md:grid-cols-2 gap-12">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent text-white font-bold">
                    1
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-3">Custom Fabric Development</h3>
                  <p className="text-muted-foreground mb-4">
                    Work with our technical team to develop bespoke fabrics tailored to your specifications. From fiber selection to final finishing.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>✓ Fiber composition optimization</li>
                    <li>✓ Weight and texture customization</li>
                    <li>✓ Dyeing and finishing options</li>
                    <li>✓ Minimum order quantities from 500kg</li>
                  </ul>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent text-white font-bold">
                    2
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-3">Sample & Testing Program</h3>
                  <p className="text-muted-foreground mb-4">
                    Request samples with detailed technical specifications. Full testing reports available including tensile strength and shrinkage.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>✓ Free sample provision (up to 5 samples)</li>
                    <li>✓ Technical data sheets included</li>
                    <li>✓ Electronic color cards available</li>
                    <li>✓ 48-hour sample turnaround</li>
                  </ul>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent text-white font-bold">
                    3
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-3">Quality Assurance</h3>
                  <p className="text-muted-foreground mb-4">
                    Comprehensive quality control at every stage. Third-party testing available for international compliance.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>✓ OEKO-TEX certification</li>
                    <li>✓ GRS (Global Recycled Standard)</li>
                    <li>✓ ISO 9001 compliance</li>
                    <li>✓ Batch testing reports</li>
                  </ul>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent text-white font-bold">
                    4
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-3">Logistics & Support</h3>
                  <p className="text-muted-foreground mb-4">
                    Flexible shipping options and dedicated account management for seamless ordering and delivery.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>✓ FOB, CIF, and DDP terms</li>
                    <li>✓ Flexible payment options</li>
                    <li>✓ Dedicated logistics support</li>
                    <li>✓ Real-time shipment tracking</li>
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Latest Projects Section */}
      <section id="projects" className="py-24 bg-white">
        <div className="container max-w-6xl">
          <div className="text-center mb-16">
            <span className="text-accent font-semibold text-sm tracking-widest uppercase">Proven Track Record</span>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mt-4 mb-4">Latest Projects</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Showcasing our production capabilities and successful deliveries to international clients
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Project 1 */}
            <div className="group">
              <div className="relative overflow-hidden rounded-lg mb-6 h-80 bg-muted">
                <img
                  src="/images/hero-fabric-close-up.jpg"
                  alt="Premium Wool Blend Production"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-2xl font-semibold text-primary mb-3">Premium Wool Blend Production</h3>
              <p className="text-muted-foreground mb-4">
                Large-scale production of 80% wool, 20% polyester blend for European fashion brand. 50,000 meters delivered on schedule with zero defects.
              </p>
              <div className="flex gap-6 text-sm">
                <div>
                  <p className="font-semibold text-primary">Quantity</p>
                  <p className="text-muted-foreground">50,000 meters</p>
                </div>
                <div>
                  <p className="font-semibold text-primary">Specification</p>
                  <p className="text-muted-foreground">280 gsm, 150cm width</p>
                </div>
                <div>
                  <p className="font-semibold text-primary">Timeline</p>
                  <p className="text-muted-foreground">6 weeks</p>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="group">
              <div className="relative overflow-hidden rounded-lg mb-6 h-80 bg-muted">
                <img
                  src="/images/hero-linen-fabric.jpg"
                  alt="Sustainable Linen Initiative"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-2xl font-semibold text-primary mb-3">Sustainable Linen Initiative</h3>
              <p className="text-muted-foreground mb-4">
                Eco-friendly linen production with GRS certification for sustainable fashion brand. 30,000 meters of 100% organic linen delivered.
              </p>
              <div className="flex gap-6 text-sm">
                <div>
                  <p className="font-semibold text-primary">Quantity</p>
                  <p className="text-muted-foreground">30,000 meters</p>
                </div>
                <div>
                  <p className="font-semibold text-primary">Specification</p>
                  <p className="text-muted-foreground">200 gsm, 140cm width</p>
                </div>
                <div>
                  <p className="font-semibold text-primary">Certification</p>
                  <p className="text-muted-foreground">GRS, OEKO-TEX</p>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="group">
              <div className="relative overflow-hidden rounded-lg mb-6 h-80 bg-muted">
                <img
                  src="/images/hero-factory-production.jpg"
                  alt="Industrial Yarn Supply"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-2xl font-semibold text-primary mb-3">Industrial Yarn Supply</h3>
              <p className="text-muted-foreground mb-4">
                Continuous supply of high-specification knitting yarns for major textile manufacturer. Monthly orders of 100+ tons with consistent quality.
              </p>
              <div className="flex gap-6 text-sm">
                <div>
                  <p className="font-semibold text-primary">Monthly Volume</p>
                  <p className="text-muted-foreground">100+ tons</p>
                </div>
                <div>
                  <p className="font-semibold text-primary">Yarn Count</p>
                  <p className="text-muted-foreground">40s-80s</p>
                </div>
                <div>
                  <p className="font-semibold text-primary">Duration</p>
                  <p className="text-muted-foreground">Ongoing</p>
                </div>
              </div>
            </div>

            {/* Project 4 */}
            <div className="group">
              <div className="relative overflow-hidden rounded-lg mb-6 h-80 bg-muted">
                <img
                  src="/images/product-yarn-spool.jpg"
                  alt="Custom Blend Development"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-2xl font-semibold text-primary mb-3">Custom Blend Development</h3>
              <p className="text-muted-foreground mb-4">
                Bespoke fabric development for luxury home furnishings brand. 60% wool, 30% linen, 10% silk blend with custom finishing.
              </p>
              <div className="flex gap-6 text-sm">
                <div>
                  <p className="font-semibold text-primary">Composition</p>
                  <p className="text-muted-foreground">60% Wool, 30% Linen, 10% Silk</p>
                </div>
                <div>
                  <p className="font-semibold text-primary">Quantity</p>
                  <p className="text-muted-foreground">15,000 meters</p>
                </div>
                <div>
                  <p className="font-semibold text-primary">Status</p>
                  <p className="text-muted-foreground">Completed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-24 bg-gradient-to-b from-muted/20 to-white">
        <div className="container max-w-6xl">
          <div className="text-center mb-16">
            <span className="text-accent font-semibold text-sm tracking-widest uppercase">Industry Standards</span>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mt-4 mb-4">Certifications & Compliance</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Meeting and exceeding international quality and sustainability standards
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center p-8 rounded-lg bg-white border border-border hover:border-accent transition-colors">
              <div className="text-4xl font-bold text-accent mb-3">✓</div>
              <h3 className="font-semibold text-primary mb-2">OEKO-TEX</h3>
              <p className="text-sm text-muted-foreground">Certified safe for human contact and environmentally responsible production</p>
            </div>

            <div className="text-center p-8 rounded-lg bg-white border border-border hover:border-accent transition-colors">
              <div className="text-4xl font-bold text-accent mb-3">✓</div>
              <h3 className="font-semibold text-primary mb-2">GRS</h3>
              <p className="text-sm text-muted-foreground">Global Recycled Standard certification for sustainable material sourcing</p>
            </div>

            <div className="text-center p-8 rounded-lg bg-white border border-border hover:border-accent transition-colors">
              <div className="text-4xl font-bold text-accent mb-3">✓</div>
              <h3 className="font-semibold text-primary mb-2">ISO 9001</h3>
              <p className="text-sm text-muted-foreground">Quality management system certification ensuring consistent excellence</p>
            </div>

            <div className="text-center p-8 rounded-lg bg-white border border-border hover:border-accent transition-colors">
              <div className="text-4xl font-bold text-accent mb-3">✓</div>
              <h3 className="font-semibold text-primary mb-2">ISO 14001</h3>
              <p className="text-sm text-muted-foreground">Environmental management system for sustainable operations</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="container max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-accent font-semibold text-sm tracking-widest uppercase">About Us</span>
              <h2 className="text-4xl md:text-5xl font-bold text-primary mt-4 mb-6">Decades of Textile Excellence</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Chengpu Import & Export Trade Co., Ltd. is a leading textile supplier based in Shaoxing, Zhejiang—China's premier textile hub. With over two decades of industry experience, we've built a reputation for uncompromising quality and reliable partnerships.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Our state-of-the-art facilities combine traditional craftsmanship with modern technology, enabling us to produce premium fabrics and yarns that meet the most demanding international standards.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-3xl font-bold text-accent mb-2">500+</p>
                  <p className="text-muted-foreground">International Clients</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-accent mb-2">10+</p>
                  <p className="text-muted-foreground">Years Experience</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/images/hero-factory-production.jpg"
                alt="Our Factory"
                className="rounded-lg shadow-lg"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent rounded-lg opacity-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary to-primary/90">
        <div className="container max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Partner with Us?</h2>
          <p className="text-xl text-white/90 mb-10 leading-relaxed">
            Discover how Chengpu can deliver premium textiles at unbeatable prices. Request samples, get quotes, or discuss custom solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-accent hover:bg-accent/90 text-primary px-8 py-6 text-base font-semibold">
              Request Samples
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-6 text-base font-semibold">
              Get a Quote
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="container max-w-6xl">
          <div className="text-center mb-16">
            <span className="text-accent font-semibold text-sm tracking-widest uppercase">Get in Touch</span>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mt-4 mb-4">Contact Information</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Phone className="w-8 h-8 text-accent" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-primary mb-2">Phone</h3>
              <p className="text-muted-foreground">+86 186 0675 5716</p>
              <p className="text-sm text-muted-foreground mt-2">Available Monday-Friday, 9AM-6PM CST</p>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Mail className="w-8 h-8 text-accent" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-primary mb-2">Email</h3>
              <p className="text-muted-foreground">office@chengpultd.com</p>
              <p className="text-sm text-muted-foreground mt-2">Response within 24 hours</p>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-lg bg-accent/10 flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-accent" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-primary mb-2">Address</h3>
              <p className="text-muted-foreground">Building 3-7, Lechuang Times Logistics Center</p>
              <p className="text-muted-foreground">Keqiao, Shaoxing, Zhejiang, China</p>
            </div>
          </div>

          {/* Newsletter */}
          <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg p-8 md:p-12 text-center border border-border">
            <h3 className="text-2xl font-semibold text-primary mb-4">Stay Updated</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Subscribe to our newsletter for product updates, industry insights, and exclusive offers.
            </p>
            <div className="flex gap-2 max-w-md mx-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 rounded-lg border border-border bg-white text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <Button className="bg-accent hover:bg-accent/90 text-primary px-6 py-3 font-semibold">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-12">
        <div className="container max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-accent rounded-sm flex items-center justify-center">
                  <span className="text-primary font-bold text-lg">CP</span>
                </div>
                <span className="font-bold">CHENGPU</span>
              </div>
              <p className="text-sm text-white/70">Premium textile solutions for global buyers</p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Products</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#products" className="hover:text-white transition-colors">Wool Blends</a></li>
                <li><a href="#products" className="hover:text-white transition-colors">Linen Fabrics</a></li>
                <li><a href="#products" className="hover:text-white transition-colors">Knitted Fabric</a></li>
                <li><a href="#products" className="hover:text-white transition-colors">DTY</a></li>
                <li><a href="#products" className="hover:text-white transition-colors">FDY</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#projects" className="hover:text-white transition-colors">Projects</a></li>
                <li><a href="#certifications" className="hover:text-white transition-colors">Certifications</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li>Phone: +86 186 0675 5716</li>
                <li>Email: office@chengpultd.com</li>
                <li>Location: Shaoxing, Zhejiang</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-white/70">© 2024 Chengpu Import & Export Trade Co., Ltd. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0 text-sm text-white/70">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
