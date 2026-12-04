import { useState } from "react";
import "./App.css";

const logoPath = `${import.meta.env.BASE_URL}closer-logo.png`;

const resources = [
  {
    name: "El Pasoans Fighting Hunger Food Bank",
    category: "Food",
    zip: "79927",
    description:
      "Food assistance through the food bank and a network of local pantry and distribution partners.",
    phone: "(915) 298-0353",
    address: "9541 Plaza Circle, El Paso, TX 79927",
    hours: "Tuesday–Friday, 8:30 AM–4:00 PM",
    services: [
      "Food assistance",
      "Food pantry",
      "SNAP assistance",
      "Mobile food distributions",
    ],
    website: "https://www.elpasoansfightinghunger.org/",
    visual: "food",
  },

  {
    name: "Kelly Center for Hunger Relief",
    category: "Food",
    zip: "79902",
    description:
      "Provides food assistance and basic necessities for people experiencing financial hardship.",
    phone: "(915) 261-7499",
    address: "915 N. Florence St., El Paso, TX 79902",
    hours: "Food pantry: Tuesday–Friday, 9:00 AM–2:00 PM",
    services: [
      "Food pantry",
      "Basic necessities",
      "Community support",
    ],
    website: "https://kellyfresh.org/",
    visual: "food",
  },

  {
    name: "Kelly Center for Hunger Relief",
    category: "Clothing",
    zip: "79902",
    description:
      "Offers free clothing for individuals in need, including seasonal and professional clothing.",
    phone: "(915) 261-7499",
    address: "915 N. Florence St., El Paso, TX 79902",
    hours:
      "First and third Tuesday of the month, 9:00 AM–2:00 PM, or by appointment",
    services: [
      "Free clothing",
      "Seasonal clothing",
      "Professional clothing",
    ],
    website: "https://kellyfresh.org/closet/",
    visual: "clothing",
  },

  {
    name: "Opportunity Center for the Homeless",
    category: "Housing",
    zip: "79901",
    description:
      "Provides shelter, coordinated entry, case management, and supportive services for people experiencing homelessness.",
    phone: "(915) 577-0069",
    address: "1208 Myrtle Ave., El Paso, TX 79901",
    hours: "Shelter services available 24/7",
    services: [
      "Emergency shelter",
      "Coordinated entry",
      "Case management",
      "Supportive services",
    ],
    website: "https://homelessopportunitycenter.org/",
    visual: "housing",
  },

  {
    name: "Opportunity Center for the Homeless",
    category: "Clothing",
    zip: "79901",
    description:
      "Provides free clothing and basic necessities for people experiencing homelessness and others in need.",
    phone: "(915) 577-0069",
    address: "1208 Myrtle Ave., El Paso, TX 79901",
    hours:
      "Contact the organization for current clothing closet availability",
    services: [
      "Free clothing",
      "Clothing closet",
      "Basic necessities",
    ],
    website: "https://homelessopportunitycenter.org/clothes-closet",
    visual: "clothing",
  },

  {
    name: "Eastwood Church of Christ",
    category: "Clothing",
    zip: "79925",
    description:
      "Provides free clothing and household items through its community clothing closet.",
    phone: "(915) 593-2772",
    address: "10104 Album Ave., El Paso, TX 79925",
    hours:
      "Second and fourth Saturday of the month, 10:00 AM–2:00 PM",
    services: [
      "Free clothing",
      "Household items",
      "Adult clothing",
      "Children's clothing",
    ],
    website:
      "https://www.eastwoodchurchofchrist.org/test-clothing-closet",
    visual: "clothing",
  },

  {
    name: "Project BRAVO",
    category: "Financial Assistance",
    zip: "79901",
    description:
      "Helps El Paso households with utility assistance, housing support, and other community programs.",
    phone: "(915) 562-4100",
    address: "2000 Texas Ave., El Paso, TX 79901",
    hours: "Hours vary by location",
    services: [
      "Utility assistance",
      "Housing support",
      "Prescription assistance",
      "Community programs",
    ],
    website: "https://www.projectbravo.org/",
    visual: "money",
  },

  {
    name: "United Way El Paso County Center for Resiliency",
    category: "Housing",
    zip: "79905",
    description:
      "Helps households access rental assistance and housing support during financial hardship.",
    phone: "(915) 298-1388",
    address: "6314 Delta Dr., El Paso, TX 79905",
    hours: "Monday–Friday, 9:00 AM–5:00 PM",
    services: [
      "Rental assistance",
      "Arrears assistance",
      "Housing navigation",
      "Eligibility support",
    ],
    website:
      "https://www.unitedwayelpaso.org/center-for-resiliency",
    visual: "housing",
  },

  {
    name: "Emergence Health Network",
    category: "Healthcare",
    zip: "79901",
    description:
      "Provides mental health, behavioral health, substance use, crisis, and supportive services throughout El Paso.",
    phone: "(915) 242-0555",
    address: "201 E. Main St., Suite 600, El Paso, TX 79901",
    hours: "Monday–Friday, 8:00 AM–5:00 PM",
    services: [
      "Mental health services",
      "Behavioral health",
      "Substance use support",
      "Crisis services",
    ],
    website: "https://emergencehealthnetwork.org/",
    visual: "health",
  },

  {
    name: "Reynolds Home",
    category: "Housing",
    zip: "79915",
    description:
      "Provides shelter and supportive services for homeless women and children working toward greater stability.",
    phone: "(915) 274-2598",
    address: "8023 San Jose, El Paso, TX 79915",
    hours: "Contact organization for current availability",
    services: [
      "Emergency shelter",
      "Family support",
      "Employment assistance",
      "Financial stability support",
    ],
    website: "https://reynoldshome.org/",
    visual: "housing",
  },

  {
    name: "Center Against Sexual & Family Violence",
    category: "Other Resources",
    zip: "79915",
    description:
      "Provides crisis intervention, advocacy, emergency shelter, and support for survivors of domestic and sexual violence.",
    phone: "(915) 593-7300",
    address: "580 Giles Rd., El Paso, TX 79915",
    hours: "24/7 crisis hotline",
    services: [
      "24/7 crisis hotline",
      "Crisis intervention",
      "Emergency shelter",
      "Advocacy and support",
    ],
    website: "https://www.casfv.org/",
    visual: "support",
    urgent: true,
  },

  {
    name: "Workforce Solutions Borderplex",
    category: "Employment",
    zip: "79907",
    description:
      "Connects job seekers with employment services, career support, training, and other workforce resources.",
    phone: "(915) 887-2600",
    address: "8825 N. Loop, Suite 122, El Paso, TX 79907",
    hours: "Monday–Friday, 8:00 AM–5:00 PM",
    services: [
      "Job placement",
      "Career counseling",
      "Resume assistance",
      "Job training",
    ],
    website: "https://borderplexjobs.com/",
    visual: "work",
  },

  {
    name: "El Paso County General Assistance",
    category: "Financial Assistance",
    zip: "79905",
    description:
      "Provides financial assistance programs for eligible El Paso County residents experiencing hardship.",
    phone: "(915) 273-3485",
    address: "6314 Delta Dr., El Paso, TX 79905",
    hours: "Contact the county for current hours",
    services: [
      "Emergency assistance",
      "Rent assistance",
      "Mortgage assistance",
      "Utility assistance",
    ],
    website:
      "https://www.epcounty.com/269/General-Assistance",
    visual: "money",
  },

  {
    name: "Temple Mount Sinai",
    category: "Faith-Based Organizations",
    zip: "79902",
    description:
      "A long-standing Reform Jewish congregation in the Mission Hills North area offering in-person and streamed Friday evening and Saturday morning services, community programs, and events.",
    phone: "(915) 532-5959",
    address: "4408 N Stanton St, El Paso, TX 79902",
    hours:
      "Monday–Thursday: 9:00 AM–6:00 PM. Friday: 9:00 AM–12:00 PM. Saturday–Sunday: Closed.",
    services: [
      "Reform Jewish congregation",
      "Worship services",
      "Community programs",
      "Community events",
    ],
    website: "https://www.templemountsinai.com/",
    visual: "support",
  },

  {
    name: "The Islamic Center of El Paso",
    category: "Faith-Based Organizations",
    zip: "79912",
    description:
      "Established in the 1980s as a rented house in downtown El Paso, the Islamic Center moved to its current location on Paragon Lane in 2004. It serves the local Muslim community with congregational prayer and religious activities.",
    phone: "(915) 581-7729",
    fax: "(915) 587-7729",
    email: ["admin@icelpaso.org", "icepemail2@gmail.com"],
    address: "143 Paragon Lane, El Paso, TX 79912",
    hours:
      "Office: Monday–Friday, 9:00 AM–2:00 PM. Mosque: Open during congregational prayer times; closes at 10:30 PM.",
    services: [
      "Congregational prayers",
      "Islamic worship",
      "Religious activities",
      "Community gathering",
    ],
    website: "https://icelpaso.org/",
    visual: "support",
  },

  {
    name: "Vino Nuevo – Campus East",
    category: "Faith-Based Organizations",
    zip: "79907",
    description:
      "A church in East El Paso where individuals and families can experience faith, connect with a community, and participate in worship services and activities for all ages.",
    phone: "(915) 850-0200",
    email: "info@vinonuevo.com",
    address: "988 Kessler Dr, El Paso, TX 79907",
    hours:
      "Sunday services: 9:30 AM, 11:00 AM, and 12:30 PM.",
    services: [
      "Christian worship services",
      "Small groups",
      "Family activities",
      "Online services",
    ],
    website: "https://www.vinonuevo.com/campus-east/",
    visual: "support",
  },

  {
    name: "Dios Es Bueno EP",
    category: "Faith-Based Organizations",
    zip: "79907",
    description:
      "A Christian church in El Paso offering worship services, prayer gatherings, and opportunities for individuals and families to connect through faith.",
    phone: "(915) 706-4706",
    address: "900 Kastrin St, El Paso, TX 79907",
    hours:
      "Prayer: Monday at 7:00 PM. Midweek service: Wednesday at 7:00 PM. Sunday services: 10:00 AM and 12:00 PM. Online services available.",
    services: [
      "Christian worship services",
      "Prayer gatherings",
      "Midweek services",
      "Online services",
    ],
    website: "https://www.diosesbuenoep.com/",
    visual: "support",
  },

  {
    name: "Our Lady of Sorrows Catholic Church",
    category: "Faith-Based Organizations",
    zip: "79915",
    description:
      "A Catholic church located in El Paso that provides a place for worship, prayer, and fellowship for individuals and families in the community.",
    phone: "(915) 433-8694",
    address: "7712 S Rosedale St, El Paso, TX 79915",
    hours:
      "Tuesday–Friday: 9:00 AM–6:00 PM. Sunday: 9:30 AM–12:00 PM. Monday and Saturday: Closed.",
    services: [
      "Catholic worship",
      "Prayer",
      "Sunday services",
      "Community fellowship",
    ],
    website: "",
    visual: "support",
  },
];

const categories = [
  { name: "All Resources", icon: "all" },
  { name: "Food", icon: "food" },
  { name: "Housing", icon: "housing" },
  { name: "Healthcare", icon: "health" },
  { name: "Clothing", icon: "clothing" },
  { name: "Financial Assistance", icon: "money" },
  { name: "Employment", icon: "work" },
  { name: "Other Resources", icon: "support" },
  { name: "Faith-Based Organizations", icon: "support" },
];

function CategoryIcon({ type }) {
  const paths = {
    all: (
      <>
        <path d="M12 3v18M3 12h18" />
        <circle cx="12" cy="12" r="8" />
      </>
    ),

    food: (
      <>
        <path d="M7 3v7" />
        <path d="M4.5 3v4.5a2.5 2.5 0 0 0 5 0V3" />
        <path d="M7 10v11" />
        <path d="M16 3c-1.7 2.2-2.5 4.2-2.5 6.2 0 1.5.8 2.4 2 2.4h1.5V21" />
      </>
    ),

    housing: (
      <>
        <path d="m3 11 9-8 9 8" />
        <path d="M5 10v10h14V10" />
        <path d="M9 20v-6h6v6" />
      </>
    ),

    health: (
      <>
        <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
        <path d="M12 8v5M9.5 10.5h5" />
      </>
    ),

    clothing: (
      <>
        <path d="m8 5 4 3 4-3 4 3-3 5-2-1v8H9v-8l-2 1-3-5 4-3Z" />
      </>
    ),

    money: (
      <>
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <circle cx="12" cy="12" r="3" />
        <path d="M7 9h.01M17 15h.01" />
      </>
    ),

    work: (
      <>
        <rect x="3" y="7" width="18" height="12" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        <path d="M3 12h18" />
      </>
    ),

    support: (
      <>
        <path d="M20 11a8 8 0 0 1-8 8H7l-4 2 1.5-4A8 8 0 1 1 20 11Z" />
        <path d="M8 11h.01M12 11h.01M16 11h.01" />
      </>
    ),
  };

  return (
    <svg
      className="icon-svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[type]}
    </svg>
  );
}

function ResourceVisual({ type }) {
  return (
    <div className={`resource-visual visual-${type}`}>
      <CategoryIcon type={type} />
      <div className="visual-pattern"></div>
    </div>
  );
}

function App() {
  const [searchZip, setSearchZip] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All Resources");
  const [searchPerformed, setSearchPerformed] = useState(false);
  const [selectedResource, setSelectedResource] = useState(null);

  const filteredResources = resources.filter((resource) => {
    const matchesZip =
      !searchZip || resource.zip.includes(searchZip.trim());

    const matchesCategory =
      selectedCategory === "All Resources" ||
      resource.category === selectedCategory;

    return matchesZip && matchesCategory;
  });

  const handleSearch = (e) => {
    e.preventDefault();

    setSearchPerformed(true);

    document.getElementById("resource-results")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleCategory = (category) => {
    setSelectedCategory(category);
    setSearchPerformed(true);

    setTimeout(() => {
      document.getElementById("resource-results")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);
  };

  const clearSearch = () => {
    setSearchZip("");
    setSelectedCategory("All Resources");
    setSearchPerformed(false);
  };

  return (
    <div className="app">

      {/* NAVIGATION */}
      <nav className="navbar">
        <div className="nav-inner">

          <a href="#home" className="logo">
            <img src={logoPath} alt="Closer logo" />
            <span>Closer</span>
          </a>

          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#resources">Resources</a>
            <a href="#about">About</a>
            <a href="#help">Get Help</a>
          </div>

        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">

        <div className="hero-content">

          <div className="hero-badge">
            <span></span>
            EL PASO RESOURCE GUIDE
          </div>

          <h1>
            Find Local Help
            <br />
            <span>Closer</span> to You.
          </h1>

          <p className="hero-description">
            Find food, housing, healthcare, financial assistance,
            employment, clothing, and other local resources in El Paso.
          </p>

          <form className="search-form" onSubmit={handleSearch}>

            <div className="search-input-wrapper">

              <CategoryIcon type="housing" />

              <input
                type="text"
                placeholder="Enter your ZIP code"
                value={searchZip}
                onChange={(e) =>
                  setSearchZip(
                    e.target.value.replace(/\D/g, "")
                  )
                }
                maxLength="5"
                aria-label="ZIP code"
              />

            </div>

            <button type="submit">
              Find Help
              <span>→</span>
            </button>

          </form>

          <p className="search-note">
            Search by ZIP code or browse by category below.
          </p>

        </div>

        <div className="hero-logo">
          <img src={logoPath} alt="" />
        </div>

        <div className="hero-glow"></div>

      </section>
            {/* CATEGORIES */}
            <section className="categories section" id="resources">

<div className="section-inner">

  <div className="section-intro">

    <div>

      <p className="section-label">
        EXPLORE RESOURCES
      </p>

      <h2>
        How can we help?
      </h2>

    </div>

    <p className="section-supporting">
      Choose a category to find organizations that can
      help with everyday needs and difficult situations.
    </p>

  </div>

  <div className="category-grid">

    {categories.map((category) => (

      <button
        key={category.name}
        className={`category-card ${
          selectedCategory === category.name
            ? "active"
            : ""
        }`}
        onClick={() =>
          handleCategory(category.name)
        }
      >

        <div className="category-icon">
          <CategoryIcon type={category.icon} />
        </div>

        <div>

          <span>
            {category.name}
          </span>

          <small>
            {category.name === "All Resources"
              ? "Browse everything"
              : "View local options"}
          </small>

        </div>

        <div className="category-arrow">
          ↗
        </div>

      </button>

    ))}

  </div>

</div>

</section>

{/* RESOURCE RESULTS */}
<section
className="results section"
id="resource-results"
>

<div className="section-inner">

  <div className="results-heading">

    <div>

      <p className="section-label">
        LOCAL RESOURCES
      </p>

      <h2>
        {searchPerformed
          ? `${filteredResources.length} ${
              filteredResources.length === 1
                ? "Resource"
                : "Resources"
            } Found`
          : "Start Here"}
      </h2>

      <p className="results-description">
        {searchPerformed
          ? "These organizations may be able to help with your needs."
          : "Browse trusted local organizations and community services."}
      </p>

    </div>

    {searchPerformed && (
      <button
        className="clear-button"
        onClick={clearSearch}
      >
        Clear Search
      </button>
    )}

  </div>

  {filteredResources.length > 0 ? (

    <div className="resource-grid">

      {filteredResources.map((resource) => (

        <article
          className="resource-card"
          key={`${resource.name}-${resource.category}`}
        >

          <ResourceVisual
            type={resource.visual}
          />

          <div className="resource-content">

            <div className="resource-top">

              <span className="resource-category">
                {resource.category}
              </span>

              <span className="resource-zip">
                ZIP {resource.zip}
              </span>

            </div>

            <h3>
              {resource.name}
            </h3>

            <p>
              {resource.description}
            </p>

            <div className="resource-tags">

              {resource.services
                .slice(0, 2)
                .map((service) => (
                  <span key={service}>
                    {service}
                  </span>
                ))}

            </div>

            <div className="resource-bottom">

              <a
                href={`tel:${resource.phone.replace(
                  /\D/g,
                  ""
                )}`}
              >
                {resource.phone}
              </a>

              <button
                onClick={() =>
                  setSelectedResource(resource)
                }
              >
                View Details
                <span>→</span>
              </button>

            </div>

          </div>

        </article>

      ))}

    </div>

  ) : (

    <div className="empty-state">

      <div className="empty-icon">
        <CategoryIcon type="all" />
      </div>

      <h3>
        No resources found
      </h3>

      <p>
        We couldn't find a matching resource.
        Try another ZIP code or browse all categories.
      </p>

      <button onClick={clearSearch}>
        Reset Search
      </button>

    </div>

  )}

</div>

</section>

{/* ABOUT */}
<section
className="about section"
id="about"
>

<div className="about-inner">

  <div className="about-text">

    <p className="section-label">
      WHY CLOSER
    </p>

    <h2>
      Finding help
      <br />
      shouldn't feel
      <br />
      complicated.
    </h2>

    <p>
      Closer brings local community resources together
      in one simple place, making it easier to understand
      where to go when you need support.
    </p>

  </div>

  <div className="about-points">

    <div className="about-point">

      <div className="about-number">
        01
      </div>

      <div>
        <strong>
          Simple
        </strong>

        <span>
          Easy to search and understand
        </span>
      </div>

    </div>

    <div className="about-point">

      <div className="about-number">
        02
      </div>

      <div>
        <strong>
          Local
        </strong>

        <span>
          Focused specifically on El Paso
        </span>
      </div>

    </div>

    <div className="about-point">

      <div className="about-number">
        03
      </div>

      <div>
        <strong>
          Accessible
        </strong>

        <span>
          Clear information without unnecessary steps
        </span>
      </div>

    </div>

  </div>

</div>

</section>

{/* GET HELP */}
<section
className="help section"
id="help"
>

<div className="help-inner">

  <div>

    <p className="section-label">
      NEED SUPPORT?
    </p>

    <h2>
      Start with your ZIP code.
    </h2>

    <p>
      Search local organizations by area or browse
      the categories above to find a place to start.
    </p>

  </div>

  <a
    href="#home"
    className="help-button"
  >
    Find Local Help
    <span>→</span>
  </a>

</div>

</section>

{/* FOOTER */}
<footer className="footer">

<div className="footer-inner">

  <div className="footer-logo">

    <img
      src={logoPath}
      alt="Closer logo"
    />

    <span>
      Closer
    </span>

  </div>

  <p>
    Local resources. Real support. A stronger community.
  </p>

  <span>
    © 2026 Closer
  </span>

</div>

</footer>
      {/* RESOURCE DETAILS MODAL */}
      {selectedResource && (

<div
  className="modal-overlay"
  onClick={() =>
    setSelectedResource(null)
  }
>

  <div
    className="resource-modal"
    onClick={(e) =>
      e.stopPropagation()
    }
  >

    <button
      className="modal-close"
      onClick={() =>
        setSelectedResource(null)
      }
      aria-label="Close details"
    >
      ×
    </button>

    <ResourceVisual
      type={selectedResource.visual}
    />

    <div className="modal-content">

      <div className="resource-top">

        <span className="resource-category">
          {selectedResource.category}
        </span>

        <span className="resource-zip">
          ZIP {selectedResource.zip}
        </span>

      </div>

      <h2>
        {selectedResource.name}
      </h2>

      {selectedResource.urgent && (

        <div className="urgent-notice">

          <strong>
            24/7 Crisis Support
          </strong>

          <span>
            Call the crisis hotline if you
            need immediate support.
          </span>

        </div>

      )}

      <p className="modal-description">
        {selectedResource.description}
      </p>

      <div className="detail-list">

        <div className="detail-item">
          <span>PHONE</span>
          <a
            href={`tel:${selectedResource.phone.replace(/\D/g, "")}`}
          >
            {selectedResource.phone}
          </a>
        </div>

        {selectedResource.fax && (
          <div className="detail-item">
            <span>FAX</span>
            <p>{selectedResource.fax}</p>
          </div>
        )}

        <div className="detail-item">
          <span>ADDRESS</span>
          <p>{selectedResource.address}</p>
        </div>

        <div className="detail-item">
          <span>HOURS</span>
          <p>{selectedResource.hours}</p>
        </div>

        {selectedResource.email && (
          <div className="detail-item">
            <span>EMAIL</span>
            <div className="service-list">
              {(Array.isArray(selectedResource.email)
                ? selectedResource.email
                : [selectedResource.email]
              ).map((email) => (
                <a key={email} href={`mailto:${email}`}>
                  {email}
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="detail-item">
          <span>SERVICES</span>
          <div className="service-list">
            {selectedResource.services.map((service) => (
              <span key={service}>{service}</span>
            ))}
          </div>
        </div>

      </div>

      {selectedResource.website && (
        <a
          className="website-button"
          href={selectedResource.website}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit Organization Website
          <span>↗</span>
        </a>
      )}

    </div>

  </div>

</div>

)}

</div>
);
}

export default App;