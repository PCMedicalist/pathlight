export type MunicipalEntry = {
  city: string;
  agency: string;
  url: string;
  phone?: string;
  address?: string;
  note: string;
  verifiedOn: string;
};

export const municipalDirectory: MunicipalEntry[] = [
  {
    city: "Baltimore, Maryland",
    agency: "Baltimore City Health Department",
    url: "https://health.baltimorecity.gov/",
    phone: "(410) 396-4398",
    address: "1001 E. Fayette Street, Baltimore, MD 21202",
    note: "Department main line. Use 311 for city services. For crisis help, use 988 or 911.",
    verifiedOn: "2026-12-17",
  },
  {
    city: "Chicago, Illinois",
    agency: "Chicago Department of Public Health",
    url: "https://www.chicago.gov/city/en/depts/cdph.html",
    phone: "(312) 747-9884",
    note: "Main public health line. 311 is the city's 24-hour assistance line. For crisis help, use 988 or 911.",
    verifiedOn: "2026-12-17",
  },
  {
    city: "Houston, Texas",
    agency: "Houston Health Department",
    url: "https://www.houstonhealth.org/",
    phone: "(832) 393-4220",
    note: "HHD call center for service questions. For crisis help, use 988 or 911.",
    verifiedOn: "2026-12-17",
  },
  {
    city: "Los Angeles, California",
    agency: "Los Angeles County Department of Public Health",
    url: "http://publichealth.lacounty.gov/",
    phone: "(833) 540-0473",
    note: "Public Health Infoline, 8:00 a.m. to 8:00 p.m. seven days a week. For crisis help, use 988 or 911.",
    verifiedOn: "2026-12-17",
  },
  {
    city: "New York, New York",
    agency: "NYC Health",
    url: "https://www.nyc.gov/site/doh/",
    note: "NYC Health programs and information. Health311/311 can connect you to city services. For crisis help, use 988 or 911.",
    verifiedOn: "2026-12-17",
  },
  {
    city: "Philadelphia, Pennsylvania",
    agency: "Philadelphia Department of Public Health",
    url: "https://www.phila.gov/departments/department-of-public-health/",
    phone: "(215) 686-5200",
    note: "Department main line. For crisis help, use 988 or 911.",
    verifiedOn: "2026-12-17",
  },
  {
    city: "Seattle, Washington",
    agency: "Public Health – Seattle & King County",
    url: "https://kingcounty.gov/en/dept/dph",
    phone: "(206) 296-4600",
    address: "401 5th Ave, Suite 1140, Seattle, WA 98104",
    note: "King County public health department, which includes the City of Seattle. General department line. For crisis help, use 988 or 911.",
    verifiedOn: "2026-12-17",
  },
  {
    city: "Albuquerque, New Mexico",
    agency: "Bernalillo County Health and Public Safety",
    url: "https://www.bernco.gov/health-and-public-safety/",
    phone: "(505) 468-7000",
    address: "One Civic Plaza NW, Albuquerque, NM 87102",
    note: "County health and public safety division, including Behavioral Health Services. General line. For crisis help, use 988 or 911.",
    verifiedOn: "2026-12-17",
  },
  {
    city: "Denver, Colorado",
    agency: "Denver Department of Public Health & Environment",
    url: "https://www.denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Public-Health-Environment",
    phone: "(720) 865-5484",
    address: "201 W. Colfax Ave., 8th Floor, Denver, CO 80202",
    note: "City and county public health and environmental department. General line. For crisis help, use 988 or 911.",
    verifiedOn: "2026-12-17",
  },
  {
    city: "San Francisco, California",
    agency: "San Francisco Department of Public Health",
    url: "https://www.sf.gov/departments--department-public-health",
    phone: "(415) 554-2500",
    address: "1145 Market Street, San Francisco, CA 94103",
    note: "City and county public health department. General line, Monday–Friday 8:00 a.m.–5:00 p.m. For crisis help, use 988 or 911.",
    verifiedOn: "2026-12-17",
  },
];