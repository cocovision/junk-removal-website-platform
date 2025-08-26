import { notFound } from "next/navigation";
import { MapPin, Phone, Star, Clock, Truck } from "lucide-react";

const demoBusinesses = {
  "quick-clean": {
    name: "Quick Clean Junk Removal",
    description: "Fast, reliable junk removal service in downtown area. Same-day pickup available for most items.",
    phone: "(512) 555-0123",
    email: "info@quickcleanjunk.com",
    address: "1234 Main St",
    city: "Austin",
    state: "TX",
    zipCode: "78701",
    rating: 4.8,
    reviewCount: 47,
    services: [
      { name: "Furniture Removal", price: "Starting at $150", description: "Sofas, chairs, tables, and all types of furniture pickup" },
      { name: "Appliance Pickup", price: "Starting at $75", description: "Refrigerators, washers, dryers, and small appliances" },
      { name: "Construction Debris", price: "Starting at $300", description: "Drywall, flooring, tiles, and renovation waste" }
    ],
    reviews: [
      { name: "Sarah M.", rating: 5, comment: "Excellent service! They arrived on time and cleaned up everything perfectly.", date: "2024-01-15" },
      { name: "Mike R.", rating: 5, comment: "Very professional and affordable. Highly recommend for furniture removal.", date: "2024-01-20" }
    ]
  }
};

export default function BusinessPage({ params }: { params: { slug: string } }) {
  const business = demoBusinesses[params.slug as keyof typeof demoBusinesses];
  
  if (!business) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-600 to-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">{business.name}</h1>
            
            <div className="flex items-center justify-center mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(business.rating)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-400'
                    }`}
                  />
                ))}
              </div>
              <span className="ml-2 text-lg">
                {business.rating} ({business.reviewCount} reviews)
              </span>
            </div>

            <p className="text-xl md:text-2xl mb-8 text-gray-100 max-w-3xl mx-auto">
              {business.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <MapPin className="h-6 w-6 mr-3 text-white" />
                <div>
                  <div className="font-medium">Location</div>
                  <div className="text-sm text-gray-200">
                    {business.address}, {business.city}, {business.state} {business.zipCode}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <Phone className="h-6 w-6 mr-3 text-white" />
                <div>
                  <div className="font-medium">Phone</div>
                  <div className="text-sm text-gray-200">
                    <a href={`tel:${business.phone}`} className="hover:underline">
                      {business.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <Clock className="h-6 w-6 mr-3 text-white" />
                <div>
                  <div className="font-medium">Hours</div>
                  <div className="text-sm text-gray-200">
                    Mon-Sat 8AM-6PM
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-lg text-gray-600">Professional junk removal services tailored to your needs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {business.services.map((service, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start mb-4">
                  <div className="bg-green-100 p-3 rounded-lg mr-4">
                    <Truck className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.name}</h3>
                    <div className="text-lg font-medium text-green-600 mb-3">{service.price}</div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Customer Reviews</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {business.reviews.map((review, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md">
                <div className="flex items-center mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-600">{review.date}</span>
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed">"{review.comment}"</p>
                <div className="text-sm font-medium text-gray-900">— {review.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="bg-green-50 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Get Started?</h3>
            <p className="text-gray-600 mb-6">
              Call us today for a free, no-obligation estimate on your junk removal needs.
            </p>
            <a
              href={`tel:${business.phone}`}
              className="inline-flex items-center px-8 py-4 bg-green-600 text-white font-semibold text-lg rounded-lg hover:bg-green-700 transition-colors"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call Now: {business.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}