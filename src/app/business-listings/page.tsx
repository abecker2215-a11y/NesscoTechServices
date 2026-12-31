import { Metadata } from "next";
import { siteConfig } from "@/lib/config";
import { JsonLd } from "@/components/layout/JsonLd";
import { breadcrumbSchema } from "@/lib/schemas";
import { pageTitle, metaDescription } from "@/lib/meta";

export const metadata: Metadata = {
  title: pageTitle("Business Identity & Citation Hub"),
  description: metaDescription("Directory of Nessco Tech Services online presence: business directories, social media profiles, review platforms, industry directories, and local business associations."),
  alternates: { canonical: "/business-listings" },
  openGraph: {
    title: pageTitle("Business Identity & Citation Hub"),
    description: metaDescription("Directory of Nessco Tech Services online presence: business directories, social media profiles, review platforms, industry directories, and local business associations."),
    url: "https://nesscotech.com/business-listings",
  },
};

const CATEGORY_ORDER = [
  "Business directories",
  "Social media",
  "Review platforms",
  "Technology industry directories",
  "Local business associations",
];

export default function BusinessListingsPage() {
  const listings = siteConfig.businessListings ?? [];
  const categories = CATEGORY_ORDER.map((label) => ({
    label,
    listings: listings.filter((listing) => listing.category === label),
  })).filter((category) => category.listings.length > 0);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Business Identity & Citation Hub", path: "/business-listings" },
        ])}
      />
      <section className="py-16 lg:py-24" aria-labelledby="business-listings-heading">
        <div className="container">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h1 id="business-listings-heading" className="mb-4 text-4xl font-bold tracking-tight text-foreground lg:text-5xl">
              Business Identity & Citation Hub
            </h1>
            <p className="text-lg text-muted-foreground">
              Nessco Tech Services online presence: business directories, social media profiles, review
              platforms, industry directories, and local business associations. Each listing opens in a
              new tab.
            </p>
          </div>
          {categories.map((category) => (
            <div key={category.label} className="mb-10">
              <h2 className="text-2xl font-bold text-foreground mb-4">{category.label}</h2>
              <ul className="space-y-3" role="list">
                {category.listings.map((listing) => (
                  <li key={listing.name}>
                    <a
                      href={listing.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {listing.name}
                    </a>
                    <p className="text-sm text-muted-foreground/80">{listing.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
