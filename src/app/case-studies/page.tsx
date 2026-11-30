import type { Metadata } from "next";
import { Button, Reveal } from "@/components/ui";
import { JsonLd } from "@/components/layout/JsonLd";
import { ArrowRight } from "lucide-react";
import { metaDescription } from "@/lib/meta";

export const metadata: Metadata = {
  title: "Case Studies",
  description: metaDescription("How Nessco Tech Services approaches IT problems for Tampa Bay businesses. Detailed client outcomes are published as clients approve them."),
  alternates: { canonical: "/case-studies" },
  openGraph: {
    title: "Case Studies",
    description: metaDescription("How Nessco Tech Services approaches IT problems for Tampa Bay businesses."),
    url: "https://nesscotech.com/case-studies",
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Case Studies",
        description: "Client outcomes published as clients approve them",
      }} />

      <section className="py-16 lg:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground tracking-tight mb-6">
              Client Outcomes
            </h1>
            <p className="text-lg text-muted-foreground">
              We publish detailed case studies once clients approve sharing their information. Check back as we add them.
            </p>
          </div>

          <Reveal>
            <div className="max-w-3xl mx-auto rounded-xl border border-border bg-muted/30 p-8 text-center">
              <p className="text-muted-foreground mb-6">
                Real client outcomes are listed here as they become available. Identifying details and metrics are shared only with client permission.
              </p>
              <p className="text-muted-foreground mb-8">
                Want to know how we would approach your situation? Start with a free assessment.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" href="/free-consultation">
                  Get a Managed IT Assessment
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button size="lg" variant="outline" href="/contact">
                  Contact Us
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}