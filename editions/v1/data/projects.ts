export interface Project {
  id: number;
  slug: string;
  name: string;
  place: string;
  category: string;
  scope: string;
  scale: string;
  developer: string;
  status: "Completed" | "Ongoing in profile";
  page: number;
  summary: string;
  alt: string;
  image: string;
  width: number;
  height: number;
  impression: boolean;
}

// IDs follow the order of project plates in the supplied company profile.
// Use a stable ID for the image and keep the slug independent of display copy.
const records: Omit<Project, "image">[] = [
  {
    width: 1152, height: 864,
    id: 1, slug: "hiranandani-palace-gardens", name: "Hiranandani Palace Gardens",
    place: "Panvel, Navi Mumbai", category: "Residential", status: "Completed", page: 8,
    scope: "Civil work, Base + 2 podium + 30 Storey", scale: "12,00,000 sq ft",
    developer: "Hiranandani Construction", impression: false,
    summary: "Arav carried out the civil work for Hiranandani Construction’s residential towers in Panvel, including the base, two podiums and 30 storeys.",
    alt: "A row of pale residential towers rising above the gardens in Panvel"
  },
  {
    width: 825, height: 825,
    id: 2, slug: "sheth-fiona", name: "Sheth Fiona",
    place: "Thane", category: "Residential", status: "Completed", page: 8,
    scope: "Civil work, Gr + 12 Floor", scale: "70,000 sq ft",
    developer: "Ashwin Sheth Group", impression: false,
    summary: "Arav completed civil work on the ground level and 12 floors of Sheth Fiona, a residential building in Thane for Ashwin Sheth Group.",
    alt: "Sheth Fiona in the foreground with the Thane skyline beyond"
  },
  {
    width: 1152, height: 864,
    id: 3, slug: "palm-beach-residency", name: "Palm Beach Residency",
    place: "Nerul, Navi Mumbai", category: "Residential", status: "Completed", page: 9,
    scope: "Civil work, Gr + 3 podium + 27 Storey", scale: "2,70,000 sq ft",
    developer: "The Wadhwa Group", impression: true,
    summary: "At Palm Beach Residency in Nerul, Arav’s civil contract covered the ground level, three podiums and 27 storeys for The Wadhwa Group.",
    alt: "Evening view of Palm Beach Residency along a sweeping waterfront road"
  },
  {
    width: 1242, height: 953,
    id: 4, slug: "monterossa", name: "Monterossa",
    place: "Ghatkopar", category: "Commercial", status: "Completed", page: 9,
    scope: "Lock & Key, Gr + 6 Floor", scale: "30,000 sq ft",
    developer: "Gandhi Group", impression: true,
    summary: "Arav delivered Monterossa, a commercial building in Ghatkopar, under a lock-and-key contract for Gandhi Group.",
    alt: "Monterossa’s glazed street frontage framed by light exterior walls"
  },
  {
    width: 1241, height: 954,
    id: 5, slug: "gagan-unnatii", name: "Gagan Unnatii",
    place: "Katraj-Kondhwa, Pune", category: "Residential", status: "Completed", page: 10,
    scope: "Civil work, 2 Base + Gr + 20 Storey", scale: "4,60,000 sq ft",
    developer: "Gagan Properties", impression: true,
    summary: "Arav’s civil work at Gagan Unnatii in Pune extended from two base levels through the ground floor and 20 storeys.",
    alt: "Gagan Unnatii’s long residential elevation with alternating rows of balconies"
  },
  {
    width: 1241, height: 942,
    id: 6, slug: "nav-durga", name: "Nav Durga",
    place: "Chembur", category: "Residential", status: "Completed", page: 10,
    scope: "Civil work, Base + Gr + 14 Storey", scale: "85,000 sq ft",
    developer: "Charisma Builders", impression: true,
    summary: "Arav undertook civil construction for Charisma Builders at Nav Durga in Chembur, from the base and ground level through 14 storeys.",
    alt: "White arches and ochre panels on the facade of Nav Durga"
  },
  {
    width: 932, height: 725,
    id: 7, slug: "casa-rio-gold-and-casa-rio", name: "Casa Rio Gold & Casa Rio",
    place: "Dombivali, Thane", category: "Residential", status: "Completed", page: 11,
    scope: "Civil work, Gr + 7 Floor", scale: "1,64,000 sq ft (Gold) · 1,75,000 sq ft (Casa Rio)",
    developer: "Lodha Group", impression: false,
    summary: "Arav completed civil work for Lodha Group at Casa Rio Gold and Casa Rio in Dombivali, covering ground level and seven floors.",
    alt: "Casa Rio apartment blocks seen across a landscaped green"
  },
  {
    width: 1242, height: 954,
    id: 8, slug: "gagan-nu-life-amenity", name: "Gagan Nu-Life Amenity Building",
    place: "Kamshet, Lonavala", category: "Amenities", status: "Completed", page: 11,
    scope: "Civil work, 2 Base + Gr + 5 Floors", scale: "1,18,000 sq ft",
    developer: "Gagan Properties", impression: true,
    summary: "At Gagan Nu-Life in Kamshet, Arav’s civil work for the amenity building covered two base levels, the ground floor and five upper floors.",
    alt: "Street-level view of the Gagan Nu-Life amenity building and its glazed frontage"
  },
  {
    width: 1431, height: 1099,
    id: 9, slug: "gagan-nu-life", name: "Gagan Nu-Life, Phases I & II",
    place: "Kamshet, Lonavala", category: "Residential", status: "Completed", page: 12,
    scope: "Civil work, Gr + 10 Floor", scale: "8,10,000 sq ft",
    developer: "Gagan Properties", impression: true,
    summary: "Arav carried out civil work across both residential phases of Gagan Nu-Life in Kamshet, with a combined project area of 8,10,000 sq ft.",
    alt: "Aerial perspective of the two residential phases at Gagan Nu-Life"
  },
  {
    width: 1241, height: 941,
    id: 10, slug: "mentor-graphics", name: "Mentor Graphics",
    place: "Noida, Uttar Pradesh", category: "Fabrication", status: "Completed", page: 12,
    scope: "Fabrication & Erection", scale: "",
    developer: "Shapoorji Pallonji", impression: false,
    summary: "Arav handled fabrication and erection for Shapoorji Pallonji at the Mentor Graphics project in Noida, Uttar Pradesh.",
    alt: "Scaffolding and exposed framework at the Mentor Graphics site"
  },
  {
    width: 863, height: 671,
    id: 11, slug: "solaris", name: "Solaris",
    place: "Saki Vihar, Andheri", category: "Commercial", status: "Completed", page: 13,
    scope: "Civil work, Base + Gr + 11 Floor", scale: "1,15,000 sq ft",
    developer: "Kamala Group", impression: false,
    summary: "Arav completed civil work on Solaris for Kamala Group in Andheri, covering the base, ground floor and 11 upper floors.",
    alt: "Horizontal bands of glazing around the corner of Solaris in Andheri"
  },
  {
    width: 1024, height: 1024,
    id: 12, slug: "jindal-steel-structure-division", name: "Jindal Steel Structure Division",
    place: "Punjipathra, Chhattisgarh", category: "Fabrication", status: "Completed", page: 13,
    scope: "Fabrication", scale: "300 tons per month",
    developer: "Jindal Steel & Power", impression: false,
    summary: "Arav’s fabrication work at Jindal Steel Structure Division in Punjipathra recorded a production rate of 300 tons per month.",
    alt: "Workers assembling a steel member inside the Jindal fabrication shop"
  },
  {
    width: 825, height: 827,
    id: 13, slug: "mlcp-tmc", name: "MLCP – TMC",
    place: "Thane", category: "Parking", status: "Completed", page: 13,
    scope: "Civil work, Gr + 10 Storey", scale: "6,00,000 sq ft",
    developer: "Ashwin Sheth Group", impression: true,
    summary: "Arav completed the civil work for a multi-level parking structure in Thane, covering the ground level and ten storeys for Ashwin Sheth Group.",
    alt: "Open-sided parking decks at MLCP – TMC, Thane"
  },
  {
    width: 1448, height: 1086,
    id: 14, slug: "kundali-toll-plaza", name: "Kundali Toll Plaza",
    place: "Sonepat, Haryana", category: "Infrastructure", status: "Completed", page: 14,
    scope: "Steel Structure, 55 m Height", scale: "55 m",
    developer: "Sadbhav Engineering Ltd.", impression: false,
    summary: "Arav’s work on the Eastern Peripheral Expressway in Haryana included the 55-metre steel structure at Kundali Toll Plaza.",
    alt: "Tall central steel structure above the lanes at Kundali Toll Plaza"
  },
  {
    width: 1024, height: 1024,
    id: 15, slug: "indiana", name: "Indiana",
    place: "Jejuri, Pune", category: "Fabrication", status: "Completed", page: 14,
    scope: "Fabrication, October 2019 to December 2020", scale: "2,500 tons",
    developer: "Indiana Gratings Pvt. Ltd.", impression: false,
    summary: "Arav’s fabrication work for Indiana Gratings in Jejuri produced 2,500 tons between October 2019 and December 2020.",
    alt: "Long steel components on the floor of the Indiana fabrication facility"
  },
  {
    width: 864, height: 663,
    id: 16, slug: "crest", name: "Crest",
    place: "Vile Parle, Mumbai", category: "Residential", status: "Completed", page: 14,
    scope: "Lock & Key, 2 Base + Gr + 10 Floor", scale: "1,04,000 sq ft",
    developer: "Sayaji Realty", impression: true,
    summary: "Arav completed the lock-and-key contract for Sayaji Realty’s Crest in Vile Parle, covering two base levels, ground and ten floors.",
    alt: "Corner elevation of the dark residential facade of Crest in Vile Parle"
  },
  {
    width: 825, height: 825,
    id: 17, slug: "ghodawat-skystar", name: "Ghodawat Skystar",
    place: "Goregaon West, Mumbai", category: "Mixed use", status: "Ongoing in profile", page: 15,
    scope: "Civil work, 2 Base + Gr + 23 Floors", scale: "1,68,000 sq ft",
    developer: "Sanjay Ghodawat Group & Unnati World", impression: true,
    summary: "Arav’s scope at Ghodawat Skystar in Goregaon West covers civil work on a mixed-use building with two base levels, ground and 23 floors.",
    alt: "Low-angle view of the mixed-use Ghodawat Skystar tower"
  },
  {
    width: 864, height: 1152,
    id: 18, slug: "shanti-luxuria", name: "Shanti Luxuria",
    place: "Shilphata, Thane", category: "Residential", status: "Ongoing in profile", page: 15,
    scope: "Civil work, Gr + 30 Storey", scale: "3,30,000 sq ft",
    developer: "RDP Realtors", impression: true,
    summary: "At Shanti Luxuria in Thane, Arav’s scope for RDP Realtors includes civil work on the ground level and 30 storeys.",
    alt: "Vertical facade bands on the Shanti Luxuria tower in Shilphata"
  },
  {
    width: 864, height: 659,
    id: 19, slug: "shantprabha-chs", name: "Shantprabha CHS",
    place: "Goregaon East, Mumbai", category: "Residential", status: "Ongoing in profile", page: 15,
    scope: "Lock & Key, Stilt + 3 Podiums + 19 Floors", scale: "89,000 sq ft",
    developer: "ShantPrabha CHS", impression: true,
    summary: "Arav’s lock-and-key scope for Shantprabha CHS in Goregaon East covers a stilt level, three podiums and 19 floors.",
    alt: "Elevated view of Shantprabha CHS and its podium"
  },
  {
    width: 1239, height: 965,
    id: 20, slug: "27-east", name: "27 East",
    place: "Dombivali", category: "Residential", status: "Ongoing in profile", page: 16,
    scope: "Civil work, Stilt + 29 storey", scale: "1,12,000 sq ft",
    developer: "Rashi Developers", impression: true,
    summary: "Arav’s civil contract for Rashi Developers at 27 East in Dombivali covers the stilt level and 29 storeys.",
    alt: "A street view of the 27 East residential building in Dombivali"
  },
  {
    width: 864, height: 1152,
    id: 21, slug: "72-west", name: "72 West",
    place: "Andheri, Mumbai", category: "Residential", status: "Ongoing in profile", page: 16,
    scope: "Civil Work, 3 Base + 4 Podium + 36 Storey", scale: "4,50,000 sq ft",
    developer: "Ashwin Sheth Group", impression: true,
    summary: "At 72 West in Andheri, Arav’s civil work for Ashwin Sheth Group spans three base levels, four podiums and 36 storeys.",
    alt: "A full-height view of the white residential tower at 72 West"
  },
  {
    width: 660, height: 954,
    id: 22, slug: "sea-bliss", name: "Sea Bliss",
    place: "Versova, Mumbai", category: "Residential", status: "Ongoing in profile", page: 17,
    scope: "Civil work, Stilt + 23 storey", scale: "1,13,000 sq ft",
    developer: "Asshna Developers", impression: true,
    summary: "Arav’s civil work for Asshna Developers at Sea Bliss in Versova covers the stilt level and 23 storeys.",
    alt: "Street-level view of Sea Bliss rising above the Versova streetscape"
  },
  {
    width: 840, height: 948,
    id: 23, slug: "sayaji-elvira", name: "Sayaji Elvira",
    place: "Vile Parle, Mumbai", category: "Residential", status: "Ongoing in profile", page: 17,
    scope: "Civil Work, Stilt + 1 Podium + 9 Storey", scale: "67,000 sq ft",
    developer: "Sayaji Realty", impression: true,
    summary: "Arav’s scope for Sayaji Realty at Sayaji Elvira in Vile Parle covers civil work on the stilt, one podium and nine storeys.",
    alt: "Corner view of the Sayaji Elvira residential building in daylight"
  },
  {
    width: 776, height: 949,
    id: 24, slug: "sankalp-heights", name: "Sankalp Heights",
    place: "Malad West", category: "Residential", status: "Ongoing in profile", page: 18,
    scope: "Civil work", scale: "36,000 sq ft",
    developer: "Status Group", impression: true,
    summary: "Arav’s scope for Status Group at Sankalp Heights in Malad West is civil construction, with a documented project area of 36,000 sq ft.",
    alt: "White balconies along the full height of Sankalp Heights"
  },
  {
    width: 756, height: 1344,
    id: 25, slug: "shanti-luxuria-phase-ii", name: "Shanti Luxuria Phase II",
    place: "Shil Phata, Thane", category: "Residential", status: "Ongoing in profile", page: 18,
    scope: "Lock & Key with Basement + Stilt + 36 Floor", scale: "3,80,000 sq ft",
    developer: "Raunak Group", impression: true,
    summary: "For Raunak Group’s second phase of Shanti Luxuria in Thane, Arav’s lock-and-key scope includes the basement, stilt and 36 floors.",
    alt: "Illuminated residential tower of Shanti Luxuria Phase II at dusk"
  }
];

export const projects: Project[] = records.map(record => ({
  ...record, image: `/v1/work/${record.id}.webp`
}));
