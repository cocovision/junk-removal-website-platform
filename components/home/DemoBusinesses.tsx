import Link from "next/link";
import { MapPin, Phone, Star } from "lucide-react";

const demoBusinesses = [
  {
    id: "quick-clean",
    name: "Quick Clean Junk Removal",
    slug: "quick-clean",
    description: "Fast, reliable junk removal service in downtown area. Same-day pickup available.",
    city: "Austin",
    state: "TX",
    phone: "(512) 555-0123",
    rating: 4.8,
    reviewCount: 47,
    services: ["Furniture Removal", "Appliance Pickup", "Construction Debris"]
  },
  {
    id: "green-haul",
    name: "Green Haul Solutions", 
    slug: "green-haul",
    description: "Eco-friendly junk removal with 90% recycling rate. Licensed and insured.",
    city: "Denver",
    state: "CO", 
    phone: "(303) 555-0456",
    rating: 4.9,
    reviewCount: 89,
    services: ["Residential Cleanouts", "Office Furniture", "Yard Waste"]
  },
  {
    id: "swift-removal",
    name: "Swift Removal Co",
    slug: "swift-removal", 
    description: "Professional junk removal for homes and businesses. Free estimates.",
    city: "Phoenix",
    state: "AZ",
    phone: "(602) 555-0789", 
    rating: 4.7,
    reviewCount: 34,
    services: ["Estate Cleanouts", "Hot Tub Removal", "Garage Cleanouts"]
  }
];

export function DemoBusinesses() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Featured Junk Removal Services
          </h2>
          <p className="text-lg text-gray-600">
            Professional, reliable, and eco-friendly junk removal in your area
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {demoBusinesses.map((business) => (
            <div key={business.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold text-gray-900">{business.name}</h3>
                <div className="flex items-center space-x-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium text-gray-700">
                    {business.rating}
                  </span>
                </div>
              </div>

              <div className="flex items-center text-gray-600 mb-3">
                <MapPin className="h-4 w-4 mr-2" />
                <span className="text-sm">{business.city}, {business.state}</span>
              </div>

              <div className="flex items-center text-gray-600 mb-4">
                <Phone className="h-4 w-4 mr-2" />
                <span className="text-sm">{business.phone}</span>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {business.description}
              </p>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Services:</h4>
                <div className="flex flex-wrap gap-2">
                  {business.services.slice(0, 3).map((service, index) => (
                    <span
                      key={index}
                      className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href={`/business/${business.slug}`}
                className="block w-full bg-green-600 text-white text-center py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
              >
                View Details
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-green-50 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Start Your Junk Removal Business Website?
            </h3>
            <p className="text-gray-600 mb-6">
              Get a professional website with CMS for easy content management.
            </p>
            <button className="inline-flex items-center px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors">
              Get Started Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}