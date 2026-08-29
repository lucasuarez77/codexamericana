const files = [
    {
        name: "The Tlatelolco Stele",
        tags: ["tlatelolco", "white brigade", "dirty war", "olympics"],
        link: "./assets/tlatelolco.jpg",
        author: "Ralf Roletschek",
        year: "1966",
        location: "Plaza de las Tres Culturas, Mexico City",
        locationTag: "Mexico City",
        description: "A monument erected in the Plaza de las Tres Culturas to honor those killed in the Tlatelolco Massacre. Only 20 names are engraved on its surface, despite the estimated death toll ranging somewhere between 300 and 400. The exact number of victims remains unknown. In the background, the Church of Santiago, and to the right, the Tlatelolco Archaeological Zone.",
        source: "Unknown",
        image: "./assets/tlatelolco.jpg"
    },
    {
        name: "Brigada Blanca (White Brigade) Emblem",
        tags: ["white brigade", "dirty war", "olympics", "paramilitary", "death flight", "litempo"],
        link: "./assets/brigadablanca.jpg",
        author: "Gobierno de Mexico",
        year: "Unknown",
        location: "Unknown",
        locationTag: "Unknown",
        description: "The insignia of the White Brigade, a paramilitary unit led by Miguel Nazar Haro (LITEMPO-12) which carried out covert acts of state terrorism against left-wing militias such as the Party of the Poor (PdlP), La Iglesia del Tercer Milenio (IDTM), and La Liga Comunista 23 de Septiembre (LC23S) on behalf of the Dirección Federal de Seguridad (DFS) and the Mexican government.",
        source: "Sitios de Memoria",
        image: "./assets/brigadablanca.jpg"
    },
    {
        name: "Dirección Federal de Seguridad (DFS) Fabric Patch",
        tags: ["white brigade", "dirty war", "olympics", "paramilitary", "death flight"],
        link: "./assets/fabricpatch.jpg",
        author: "Gobierno de Mexico",
        year: "Unknown",
        location: "Unknown",
        locationTag: "Unknown",
        description: "A cloth patch belonging to an agent of the Dirección Federal de Seguridad (DFS). The perimeter text reads: “Do not fear where you go; you are meant to die where you must.”",
        source: "Sitios de Memoria",
        image: "./assets/fabricpatch.jpg"
    },
    {
        name: "21-438-71, L-1H-10",
        tags: ["dirty war", "olympics", "paramilitary", "disappearances", "LC23S"],
        link: "./assets/21-438-71.pdf",
        author: "Gobierno de Mexico",
        year: "1966",
        location: "Unknown",
        locationTag: "Unknown",
        description: "Identifications of alleged members of the Liga Comunista 23 de Septiembre (LC23S).",
        source: "Sitios de Memoria",
        image: "./assets/placeholder.png"
    },
    {
        name: "Ex 21-438-71 H-2 L-1",
        tags: ["dirty war", "olympics", "disappearances", "halcones", "DFS"],
        link: "./assets/ex-21-438-71.pdf",
        author: "Gobierno de Mexico",
        year: "1966",
        location: "Unknown",
        locationTag: "Unknown",
        description: "Follow-up to a statement from Gabriel Millan Arellano. Halcones were employed by the DFS.",
        source: "Sitios de Memoria",
        image: "./assets/placeholder.png"
    },
    {
        name: "Exp. 100-18-1-78 H-159 L-65",
        tags: ["dirty war", "olympics", "disappearances", "halcones", "DFS"],
        link: "./assets/exp-100-18-1-78.pdf",
        author: "Gobierno de Mexico",
        year: "1965",
        location: "Oaxaca de Juárez, Oaxaca, Mexico",
        locationTag: "Oaxaca",
        description: "Kidnapping of a Medical Student from UABJO.",
        source: "Sitios de Memoria",
        image: "./assets/placeholder.png"
    },
    {
        name: "File of the Special Brigade of the Dirección Federal de Seguridad (DFS)",
        tags: ["dirty war", "olympics", "disappearances", "halcones", "DFS", "LC23S", "litempo", "white brigade"],
        link: "./assets/dfs.pdf",
        author: "Gobierno de Mexico",
        year: "1965",
        location: "Circular de Morelia No. 8, Colonia Roma, DF",
        locationTag: "Mexico City",
        description: "A letter addressed to Miguel Nazar Haro, Deputy Director of the DFS regarding the activities of the Liga Comunista 23 de Septiembre (LC23S).",
        source: "Unknown",
        image: "./assets/placeholder.png"
    },
    {
        name: "1-A",
        tags: ["corpus christi", "halcones", "paramilitary"],
        link: "./assets/1a.jpg",
        author: "Unknown",
        year: "1966-06-10",
        location: "Mexico City, Mexico",
        locationTag: "Mexico City",
        description: "Enrique Bordes Mangel photographing the approaching Halcones.",
        source: "General Directorate Fund for Political and Social Research, Box 1266B, exp. 4.",
        image: "./assets/1a.jpg"
    },
    {
        name: "Diagram of Transferred Potential (TP)",
        tags: ["syntergic theory", "lattices", "parapsychology"],
        link: "./assets/diagram-tp.jpg",
        author: "Jacobo Grinberg-Zylberbaum",
        year: "1965",
        location: "Sierra Madre del Sur, Guerrero",
        locationTag: "Guerrero",
        description: "Found alongside encrypted text in the notes of J. Grinberg: “i) Brain activity exists outside the skull. ii) This extra-skull activity establishes a functional connection between different brains and unites them. iii) Space is a component in our brain's perceptual construction of reality. iv) A fundamental energetic matrix exists behind every material object and physical manifestation. v) The feeling of individuality can be transcended to gain access to perception of unity.”",
        source: "“Psychophysiological Correlates of Communication, Gravitation and Unity: The Syntergic Theory”",
        image: "./assets/diagram-tp.jpg"
    },
    {
        name: "CIA-RDP96-00792R000700130002-5",
        tags: ["pemex", "aztec doodlebug", "psionic devices", "ufo", "cobalt-60"],
        link: "./assets/CIA-RDP96-00792R000700130002-5.jpg",
        author: "United States Federal Government",
        year: "1965-03-24",
        location: "Aztec, New Mexico",
        locationTag: "New Mexico",
        description: "A detailed photograph of the “Aztec Doodlebug” sold by Silas Newton and Leonard GeBauer to Petróleos Mexicanos (Pemex) in 1965.",
        source: "Unknown",
        image: "./assets/CIA-RDP96-00792R000700130002-5.jpg"
    },
    {
        name: "CIA-RDP79-00752A000300120171-2",
        tags: ["aztec doodlebug", "ufo", "cobalt-60"],
        link: "./assets/CIA-RDP79-00752A000300120171-2.jpg",
        author: "United States Federal Government",
        year: "1965-03-13",
        location: "Aztec, New Mexico",
        locationTag: "New Mexico",
        description: "Necropsy performed on creature of unknown origin.",
        source: "Unknown",
        image: "./assets/CIA-RDP79-00752A000300120171-2.jpg"
    },
    {
        name: "CIA-RDP96-00788R001200030002-5",
        tags: ["ufo", "cobalt-60", "psionic devices", "athena rtv"],
        link: "./assets/CIA-RDP96-00788R001200030002-5.jpg",
        author: "United States Federal Government",
        year: "1966-06-06",
        location: "White Sands Missile Range, New Mexico",
        locationTag: "New Mexico",
        description: "Early psionic missile prototype constructed using traces of cobalt-60 found at an excavation site near Aztec, New Mexico.",
        source: "Unknown",
        image: "./assets/CIA-RDP96-00788R001200030002-5.jpg"
    },
    {
        name: "“Little Men Due Soon: Flying Saucer Landing Forecast”",
        tags: ["aztec doodlebug", "psionic devices"],
        link: "./assets/little-men-landing.png",
        author: "David Mathias",
        year: "1965-09-13",
        location: "Denver, Colorado",
        locationTag: "Colorado",
        description: "Author Frank Scully (right) and oil prospector Silas Newton (center) demonstrate ideas about magnetism and earth's orbit using Scully's book Behind the Flying Saucers (1950) to represent a flying saucer and a bowl held by KMYR radio salesman George Koehler (left) to represent the earth.",
        source: "The Denver Post",
        image: "./assets/little-men-landing.png"
    },
    {
        name: "Silas M. Newton Case File",
        tags: ["aztec doodlebug", "psionic devices", "FBI"],
        link: "./assets/newton-case-file.pdf",
        author: "United States Federal Government",
        year: "1965-04-24",
        location: "Washington, D.C.",
        locationTag: "District of Columbia",
        description: "FBI case file opened on Silas M. Newton after his claims of owning a gadget that could detect minerals and oil were published in the Denver Post. Two months later, he was added to the FBI’s Most Wanted list on charges of espionage, treason, supporting the production of foreign psionic weapons, and aiding suspected narco-satanist organizations.",
        source: "Federal Bureau of Investigation (FBI)",
        image: "./assets/placeholder.png"
    },
    {
        name: "“Doodlebug Role In Alleged Swindle of Flader Probed”",
        tags: ["aztec doodlebug", "psionic devices"],
        link: "./assets/doodlebug-flader-probed.jpg",
        author: "Charles Roos",
        year: "1965-10-17",
        location: "Denver, Colorado",
        locationTag: "Colorado",
        description: "Headline of an article from the Denver Post reporting on the prosecution of Silas M. Newton and Leonard GeBauer for allegedly defrauding Herman A. Flader of $50,000 through his investment in GeBauer’s Colorado Geophysics & Development company, which failed to meet its projected earnings.",
        source: "The Denver Post",
        image: "./assets/doodlebug-flader-probed.jpg"
    },
    {
        name: "“Oil Tycoons Flee to Mexico”",
        tags: ["aztec doodlebug", "psionic devices", "FBI"],
        link: "./assets/oil-tycoons-mexico.png",
        author: "J. P. Cahn",
        year: "1965-10-21",
        location: "New York City, New York",
        locationTag: "New York",
        description: "Images of Silas M. Newton and Leo A. GeBauer published in an article covering their flight across the border to evade U.S. authorities.",
        source: "True, The Man's Magazine",
        image: "./assets/oil-tycoons-mexico.png"
    },
    {
        name: "“Jumbo”",
        tags: ["trinity test", "nuclear weapons", "radiation"],
        link: "./assets/jumbo.jpg",
        author: "Berlyn Brixner",
        year: "1945-07-15",
        location: "Socorro, New Mexico",
        locationTag: "New Mexico",
        description: "Photograph of “Jumbo” taken 35 miles southwest of Socorro, New Mexico (now part of White Sands Missile Range) during its transport from Ohio to the Trinity test site.",
        source: "Los Alamos National Laboratory",
        image: "./assets/jumbo.jpg"
    },
    {
        name: "Map of Reported UFO Incidents, New Mexico, 1964-1966",
        tags: ["ufo", "aztec doodlebug", "lonnie zamora", "hobbs burn", "silent zone"],
        link: "./assets/ufos-nm.png",
        author: "Cartography Division & OBI",
        year: "1966-09-03",
        location: "Washington, D.C.",
        locationTag: "District of Columbia",
        description: "Annotated map of New Mexico highlighting geographical connections between reported anomalous phenomena and key military bases.",
        source: "U.S. Air Force, Project Blue Book",
        image: "./assets/ufos-nm.png"
    },
    {
        name: "Operation Sand Patch",
        tags: ["silent zone", "radiation"],
        links: "./assets/operation-sandpatch.png",
        author: "Guillermo Asunsolo",
        year: "1966",
        location: "Mapimí, Durango",
        locationTag: "Durango",
        description: "Photograph of U.S. military railcars in a Juarez railyard, published in a Mexican newspaper with the following caption: “Seventeen units including tank cars, platforms, vans and Pullman cars, make up the train that transports personnel and equipment of the U.S. Aeronautical and Space Administration, which last night at 11:35 p.m., guarded by Mexican federal police agents, entered national territory. Heavy machinery, trucks, electric power generating plants, refrigeration units and sleeping cars with their respective Red Cross symbols. All vehicles and equipment are carefully covered with serial numbers and identification. All are apparently property of the neighboring country’s army. The final destination is the radiation zone near Ceballos, Durango.”",
        source: "El Heraldo",
        image: "./assets/operation-sandpatch.png"
    },
    {
        name: "Operation Teapot",
        tags: ["nuclear weapons", "radiation"],
        link: "./assets/operation-teapot.jpg",
        author: "International News Photo",
        year: "1955-03-29",
        location: "White Sands Missile Range, New Mexico",
        locationTag: "New Mexico",
        description: "Technical photographers recording the blast from an atomic bomb test at the White Sands Missile Range (WSMR).",
        source: "National Nuclear Security Administration",
        image: "./assets/operation-teapot.jpg"
    },
    {
        name: "PROJECT(Classified) NO. 12 18-22 MARCH 1966",
        tags: ["tecolutla monster", "ixtoc i", "radiation", "chicxulub crater", "cobalt-60"],
        link: "./assets/no.12-8-2-MARCH_1966.png",
        author: "Chief, Special Projects Division",
        year: "1966-03-26",
        location: "Veracruz, Mexico",
        locationTag: "Veracruz",
        description: "Internal CIA memorandum regarding the dissection and tissue analysis of a foreign lifeform discovered in Veracruz, Mexico on March 14, 1966. Despite publicly discrediting the specimen as merely the partially-decomposed remains of a sei whale, internal documents and declassified memos identify the entity as ”an anomalous organism of unknown origins.”",
        source: "Central Intelligence Agency (CIA)",
        image: "./assets/no.12-8-2-MARCH_1966.png"
    },
    {
        name: "19.408333°N 92.325°W",
        tags: ["tecolutla monster", "ixtoc i", "radiation"],
        link: "./assets/19.408333°N 92.325°W.png",
        author: "Unknown",
        year: "1966-07-02",
        location: "Bay of Campeche, Gulf of Mexico",
        locationTag: "Campeche",
        description: "Photograph of an unidentified carcass recovered by PEMEX personnel aboard the Ixotc I drilling platform off the coast of Campeche.",
        source: "Petróleos Mexicanos (PEMEX)",
        image: "./assets/19.408333°N 92.325°W.png"
    },
    {
        name: "Trinitite Samples 01",
        tags: ["trinity test", "trinitite"],
        link: "./assets/trinitite-samples01.png",
        author: "Crocker Laboratory, UC Berkeley",
        location: "Alamogordo, New Mexico",
        locationTag: "New Mexico",
        year: "1946-02-18",
        description: "Samples of Trinitite (also referred to as Atomsite or Alamogordo Glass) formed by the Trinity test at White Sands Missile Range on July 16, 1945.",
        source: "The U.S. National Archives",
        image: "./assets/trinitite-samples01.png"
    },
    {
        name: "Trinitite Samples 02",
        tags: ["trinity test", "trinitite"],
        link: "./assets/trinitite-samples02.png",
        author: "Crocker Laboratory, UC Berkeley",
        location: "Alamogordo, New Mexico",
        locationTag: "New Mexico",
        year: "1946-02-18",
        description: "Full array of Trinitite samples formed at the Trinity test site on July 16, 1945.",
        source: "The U.S. National Archives",
        image: "./assets/trinitite-samples02.png"
    },
    {
        name: "1706113388884-1",
        tags: ["ufo", "cobalt-60"],
        link: "./assets/1706113388884-1.jpg",
        author: "Neil Armstrong",
        location: "The Moon/Unknown",
        locationTag: "Unknown",
        year: "1966-03-16",
        description: "Unidentified celestial object photographed by the Gemini VIII crew on March 16, 1966, shortly before a fatal thruster malfunction caused the spacecraft to begin spinning out of control before crashing into the Pacific Ocean, killing all of its occupants instantaneously.",
        source: "National Aeronautics and Space Administration (NASA)",
        image: "./assets/1706113388884-1.jpg"
    },
    {
        name: "Project Blue Book - Alamogordo, New Mexico",
        tags: ["ufo", "project blue book"],
        link: "./assets/341-PBB-472.jpg",
        author: "U.S. Air Force",
        location: "Alamogordo, New Mexico",
        locationTag: "New Mexico",
        year: "1957-10-16",
        description: "Photographic materials produced under Project Blue Book for undisclosed purposes.",
        source: "Record Group 341, Item #472 in the United States Air Force Headquarters",
        image: "./assets/341-PBB-472.jpg"
    },
    {
        name: "Project Blue Book - Snohomish, Washington",
        tags: ["ufo", "trinitite", "project blue book"],
        link: "./assets/341-PBB-614.jpg",
        author: "U.S. Air Force",
        location: "Snohomish, Washington",
        locationTag: "Snohomish",
        year: "1962-09-05",
        description: "Fragments of Trinitite recovered from the crash site of an extraterrestrial object in Snohomish, Washington.",
        source: "Record Group 341, Item #614 in the United States Air Force Headquarters",
        image: "./assets/341-PBB-614.jpg"
    },
    {
        name: "Report 1962-09-6977030",
        tags: ["ufo", "trinitite", "project blue book"],
        link: "./assets/placeholder.png",
        author: "U.S. Air Force",
        location: "Snohomish, Washington",
        locationTag: "Snohomish",
        year: "1962-09-07",
        description: "U.S. Air Force report documenting the discovery of Trinite glass at a suspected UFO crash site in Snohomish, Washington.",
        source: "Record Group 345, Item #113 of the United States Air Force Headquarters",
        image: "./assets/placeholder.png"
    },
    {
        name: "“Possible Remnant of Soviet Sputnik Found at Manitowoc”",
        tags: ["sputnik iv", "moonwatch"],
        link: "./assets/placeholder.png",
        author: "George “Packy” MacFarlane",
        location: "Manitowoc, Wisconsin",
        locationTag: "Manitowoc",
        year: "1962-09-06",
        description: "Newspaper article documenting the 20-pound chunk of Sputnik IV that reentered Earth's atmosphere on September 5, 1962 and was found embedded in the asphalt of North 8th Street in Manitowoc, Wisconsin.",
        source: "The Manitowoc Herald Times",
        image: "./assets/placeholder.png"
    },
    {
        name: "“Death of Sputnik IV: Main Street, U.S.A”",
        tags: ["sputnik iv", "moonwatch"],
        link: "./assets/placeholder.png",
        author: "James C. Spry",
        location: "Manitowoc, Wisconsin",
        locationTag: "Manitowoc",
        year: "1963-06-15",
        description: "Civic Service Journal article detailing the elaborate operation carried out by the Milwaukee Moonwatchers to recover the remains of Sputnik IV.",
        source: "Civil Service Journal, Vol. 3, No. 4",
        image: "./assets/placeholder.png"
    },
    {
        name: "Sputnik IV Fragment 01",
        tags: ["sputnik iv", "moonwatch", "trinitite"],
        link: "./assets/MAS_Halbach_160_Sep_1962.jpg",
        author: "Ed Halbach, Chief Moonwatcher",
        location: "Manitowoc, Wisconsin",
        locationTag: "Manitowoc",
        year: "1962-09-05",
        description: "A possible fragment of Sputnik IV containing trace amounts of Trinitite found in Manitowoc, Wisconsin. MAS photo by Ed Halbach.",
        source: "Milwaukee Astronomical Society",
        image: "./assets/MAS_Halbach_160_Sep_1962.jpg"
    },
    {
        name: "Sputnik IV Fragment 02",
        tags: ["sputnik iv", "moonwatch", "trinitite"],
        link: "./assets/MAS_Halbach_164_Sep_1962.jpg",
        author: "Ed Halbach, Chief Moonwatcher",
        location: "Manitowoc, Wisconsin",
        locationTag: "Manitowoc",
        year: "1962-09-05",
        description: "Another view of the possible fragment. MAS photo by Ed Halbach.",
        source: "Milwaukee Astronomical Society",
        image: "./assets/MAS_Halbach_164_Sep_1962.jpg"
    },
    {
        name: "Sputnik IV Trinitite 01",
        tags: ["sputnik iv", "moonwatch", "trinitite"],
        link: "./assets/MAS_Halbach_161_Sep_1962.jpg",
        author: "Ed Halbach, Chief Moonwatcher",
        location: "Manitowoc, Wisconsin",
        locationTag: "Manitowoc",
        year: "1962-09-05",
        description: "Shards of Trinitite discovered near the Sputnik IV crash site. MAS photo by Ed Halbach.",
        source: "Milwaukee Astronomical Society",
        image: "./assets/MAS_Halbach_161_Sep_1962.jpg"
    },
    {
        name: "Sputnik IV Impact Site 01",
        tags: ["sputnik iv", "moonwatch"],
        link: "./assets/MAS_Halbach_147_Sep_1962.jpg",
        author: "Ed Halbach, Chief Moonwatcher",
        location: "Manitowoc, Wisconsin",
        locationTag: "Manitowoc",
        year: "1962-09-05",
        description: "Hole left in the street after fragment was removed. Pen for scale. MAS photo by Ed Halbach.",
        source: "Milwaukee Astronomical Society",
        image: "./assets/MAS_Halbach_147_Sep_1962.jpg"
    },
    {
        name: "Sputnik IV Impact Site 02",
        tags: ["sputnik iv", "moonwatch"],
        link: "./assets/MAS_Halbach_149_Sep_1962.jpg",
        author: "Ed Halbach, Chief Moonwatcher",
        location: "Manitowoc, Wisconsin",
        locationTag: "Manitowoc",
        year: "1962-09-05",
        description: "Another angle of the hole left in the street after fragment was removed. MAS photo by Ed Halbach.",
        source: "Milwaukee Astronomical Society",
        image: "./assets/MAS_Halbach_147_Sep_1962.jpg"
    },
    {
        name: "“U.S. Analysis Reveals Sputnik 4 Fabrication Techniques”",
        tags: ["sputnik iv", "moonwatch"],
        link: "./assets/placeholder.png",
        author: "Warren C. Wetmore",
        location: "New York City, New York",
        locationTag: "New York",
        year: "1962-12-03",
        description: "Article published in Aviation Week & Space Technology analyzing U.S. findings on fragments of Sputnik IV discovered in cities across Wisconsin, Canada, and parts of Washington.",
        source: "Aviation Week & Space Technology",
        image: "./assets/placeholder.png"
    },
    {
        name: "“Allende”",
        tags: ["allende meteorite"],
        link: "./assets/jerry-armstrong-allende.jpg",
        author: "Jerry Armstrong",
        location: "Bolsón de Mapimí",
        locationTag: "Mapimí",
        year: "1945-07-19",
        description: "Painting created by Socorro, New Mexico-based artist Jerry Armstrong on July 19, 1945 as part of his “Falling Rocks” collection. The series was reportedly inspired by a number of recurring nightmares he had in which the sky “opened up and the heavens [fell] through.”",
        source: "The Collection of David & Nancy Hardy",
        image: "./assets/jerry-armstrong-allende.jpg"
    },
    {,
        name: "“Athena”",
        tags: ["athena rtx", "silent zone"],
        link: "./assets/jerry-armstrong-athena.jpg",
        author: "Jerry Armstrong",
        location: "Mapimí, Durango",
        locationTag: "Mapimí",
        year: "1945-07-25",
        description: "Painting created by Socorro, New Mexico-based artist Jerry Armstrong on July 25, 1945 as part of his “Falling Rocks” collection. The series was reportedly inspired by a number of recurring nightmares he had in which the sky “opened up and the heavens [fell] through.”",
        source: "The Falling Rocks Collection",
        image: "./assets/jerry-armstrong-athen.jpg"
    },
    {
        name: "“Snohomish”",
        tags: ["project blue book"],
        link: "./assets/jerry-armstrong-snohomish.jpg",
        author: "Jerry Armstrong",
        location: "Snohomish, Washington",
        locationTag: "Snohomish",
        year: "1945-07-23",
        description: "Painting created by Socorro, New Mexico-based artist Jerry Armstrong on July 23, 1945 as part of his “Falling Rocks” collection. The series was reportedly inspired by a number of recurring nightmares he had in which the sky “opened up and the heavens [fell] through.”",
        source: "Burkhead Art Center",
        image: "./assets/jerry-armstrong-snohomish.jpg"
    },
    {
        name: "“Manitowoc”",
        tags: ["sputnik iv"],
        link: "./assets/jerry-armstrong-manitowoc.jpg",
        author: "Jerry Armstrong",
        location: "Manitowoc, Wisconsin",
        locationTag: "Manitowoc",
        year: "1945-07-21",
        description: "Painting created by Socorro, New Mexico-based artist Jerry Armstrong on July 21, 1945 as part of his “Falling Rocks” collection. The series was reportedly inspired by a number of recurring nightmares he had in which the sky “opened up and the heavens [fell] through.”",
        source: "The Rahr-West Art Museum",
        image: "./assets/jerry-armstrong-snohomish.jpg"
    },
    {
        name: "“Chicxulub”",
        tags: ["chicxulub crater"],
        link: "./assets/jerry-armstrong-chicxulub.jpg",
        author: "Jerry Armstrong",
        location: "Bay of Campeche, Mexico",
        locationTag: "Campeche",
        year: "1945-07-17",
        description: "Painting created by Socorro, New Mexico-based artist Jerry Armstrong on July 17, 1945 as part of his “Falling Rocks” collection. The series was reportedly inspired by a number of recurring nightmares he had in which the sky “opened up and the heavens [fell] through.”",
        source: "Pemex Km 4.5 Complex",
        image: "./assets/jerry-armstrong-chicxulub.jpg"
    },      
];

let curFiles = files;

const resultBox = document.getElementById("search-results");
const resultCount = document.getElementById("result-count");
const searchField = document.getElementById("searchfield");

const sortButtons = document.querySelectorAll(".sort-type");
const sortNameAsc = document.getElementById("sort-name-asc");
const sortNameDesc = document.getElementById("sort-name-desc");
const sortYearAsc = document.getElementById("sort-year-asc");
const sortYearDesc = document.getElementById("sort-year-desc");

const locationDrop = document.getElementById("loc-filter");

const selectedTags = document.getElementById("selected-tags");

let activeFilters = [];

let currentSort = "name-asc";

function normalizeText(text) {
    return text
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

for (const file of files) {
    file.searchText = normalizeText(
        [
            file.name,
            file.tags.join(","),
            file.author,
            file.description,
            file.year,
            file.location,
            file.locationTag,
            file.source
        ].join(" ")
    );
}

function updateSortButtons() {
    sortButtons.forEach(button => button.classList.remove("active"));

    switch (currentSort) {
        case "name-asc":
            sortNameAsc.classList.add("active");
            break;
        case "name-desc":
            sortNameDesc.classList.add("active");
            break;
        case "year-asc":
            sortYearAsc.classList.add("active");
            break;
        case "year-desc":
            sortYearDesc.classList.add("active");
            break;
        default:
            break;
    }
}

function updateTagButtons() {
    for (const tag of allTags) {
        tagButtons[tag].classList.remove("active");
    }

    for (const filter of activeFilters) {
        if (filter.type === "tag") {
            tagButtons[filter.value].classList.add("active");
        }
    }
}

function renderFiles(fileArray) {
    resultBox.replaceChildren();
    for (const file of fileArray) {
        // make card
        const curFile = document.createElement('div');
        curFile.className = "search-file";

        // fill card with review info
        curFile.innerHTML =
            `<img class="search-thumb" src='${file.image}'/>
            <div>
                <div class="file-name">
                    <a href='${file.link}' target="_blank">${file.name}</a>
                </div>
                <div class="file-data">
                    <span class="file-author">${file.author}</span> | <span class="file-loc">${file.location}</span> | <span class="file-age">${file.year}</span>
                </div>   
                <div class="file-tags">
                    ${file.tags.map(tag => `
                        <span class="file-tag" title="View all ${tag} files">${tag}</span>
                    `).join("")}
                </div>
                <div class="file-desc">
                    ${file.description}
                </div>
                <div class="file-src">
                    Source: <em>${file.source}</em>
                </div>
            </div>`;

        // append to search results
        for (const tag of curFile.querySelectorAll('.file-tag')) {
            tag.addEventListener('mouseup', function () {
                searchField.value = '';
                activeFilters = [{ type: "tag", value: tag.innerHTML }];
                updateResults();
            })
        }
        // for (const loc of curFile.querySelectorAll('.file-loc')) {
        //     loc.addEventListener('mouseup', function () {
        //         searchField.value = '';
        //         activeFilters = [{ type: "location", value: loc.innerHTML.toLowerCase() }];
        //         filterFiles();
        //     })
        // }
        resultBox.appendChild(curFile)
    }
    if (fileArray.length == 1) {
        resultCount.textContent = `${fileArray.length} result`
    } else {
        resultCount.textContent = `${fileArray.length} results`
    }
}

// function searchFiles(fileArray, searchTerm) {
//     const searchTerms = searchTerm.trim().split(/\s+/);
//     curFiles = fileArray.filter(file => searchTerms.every(term =>
//         file.name.toLowerCase().includes(term.toLowerCase()) ||
//         file.tags.join(',').toLowerCase().includes(term.toLowerCase()) ||
//         file.author.toLowerCase().includes(term.toLowerCase()) ||
//         file.description.toLowerCase().includes(term.toLowerCase()) ||
//         file.year.includes(term) ||
//         file.location.toLowerCase().includes(term.toLowerCase()) ||
//         file.source.toLowerCase().includes(term.toLowerCase())
//     ));
//     locationDrop.selectedIndex = 0;
//     activeFilters = [];
//     renderSelectedFilters();
//     return curFiles;
// }

// function filterFiles() {
//     let fileList = files;

//     for (const filter of activeFilters) {
//         switch (filter.type) {
//             case "tag":
//                 fileList = fileList.filter(file => file.tags.includes(filter.value));
//                 break;
//             case "location":
//                 fileList = fileList.filter(file => file.location.toLowerCase().includes(filter.value));
//                 break;
//             default:
//                 break;
//         }
//     }

//     curFiles = fileList;
//     renderFiles(curFiles);
//     renderSelectedFilters();
// }

function updateResults() {
    let fileList = files;

    // Search
    const searchTerm = searchField.value.trim();

    if (searchTerm !== "") {
        const searchTerms = searchTerm.split(/\s+/);

        // fileList = fileList.filter(file =>
        //     searchTerms.every(term =>
        //         file.name.toLowerCase().includes(term.toLowerCase()) ||
        //         file.tags.join(",").toLowerCase().includes(term.toLowerCase()) ||
        //         file.author.toLowerCase().includes(term.toLowerCase()) ||
        //         file.description.toLowerCase().includes(term.toLowerCase()) ||
        //         file.year.includes(term) ||
        //         file.location.toLowerCase().includes(term.toLowerCase()) ||
        //         file.source.toLowerCase().includes(term.toLowerCase())
        //     )
        // );

        fileList = fileList.filter(file =>
            searchTerms.every(term =>
                file.searchText.includes(normalizeText(term))
            )
        );
    }

    // Filters
    for (const filter of activeFilters) {
        switch (filter.type) {
            case "tag":
                fileList = fileList.filter(file =>
                    file.tags.includes(filter.value)
                );
                break;

            case "location":
                fileList = fileList.filter(file =>
                    file.locationTag.toLowerCase().includes(filter.value)
                );
                break;
        }
    }

    curFiles = fileList;

    renderFiles(curFiles);
    renderSelectedFilters();
    updateTagButtons();
}

function sortFiles(fileArray, type, desc) {
    let fileList;
    switch (type) {
        case "name":
            if (desc) {
                fileList = fileArray.sort((a, b) => b.name.localeCompare(a.name));
            } else {
                fileList = fileArray.sort((a, b) => a.name.localeCompare(b.name));
            }
            break;
        case "year":
            fileList = fileArray.sort((a, b) => {
                const aIsNum = !isNaN(new Date(a.year));
                const bIsNum = !isNaN(new Date(b.year));
                if (aIsNum && bIsNum) return (desc ? new Date(b.year) - new Date(a.year) : new Date(a.year) - new Date(b.year));
                if (aIsNum && !bIsNum) return -1;
                if (!aIsNum && bIsNum) return 1;
                return 0;
            });
            break;
        default:
            return;
    }
    curFiles = fileList;
    renderFiles(curFiles);
}

function renderSelectedFilters() {
    selectedTags.replaceChildren();
    if (activeFilters.length > 0) {
        selectedTags.className = "open";
    } else {
        selectedTags.className = "";
    }

    for (const filter of activeFilters) {
        switch (filter.type) {
            case "tag":
                const curTag = document.createElement('span');
                curTag.className = "file-tag";
                curTag.innerHTML = filter.value;
                curTag.addEventListener('mouseup', () => {
                    activeFilters = activeFilters.filter(f => f.type !== "tag" || f.value !== filter.value);
                    updateResults();
                });
                selectedTags.appendChild(curTag);
                break;
            // case "location":
            //     const curLoc = document.createElement('span');
            //     curLoc.className = "file-loc";
            //     curLoc.innerHTML = filter.value;
            //     curLoc.addEventListener('mouseup', () => {
            //         activeFilters = activeFilters.filter(f => f.type !== "location" || f.value !== filter.value);
            //         renderSelectedFilters();
            //         filterFiles();
            //     });
            //     selectedTags.appendChild(curLoc);
            //     break;
            default:
                break;
        }
    }
}

searchField.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        // searchFiles(files, searchField.value);
        // renderFiles(curFiles);
        activeFilters = [];
        updateResults();
    }
});

sortNameAsc.addEventListener('click', function () {
    currentSort = "name-asc";
    updateSortButtons();
    sortFiles(curFiles, "name", false);
})
sortNameDesc.addEventListener('click', function () {
    currentSort = "name-desc";
    updateSortButtons();
    sortFiles(curFiles, "name", true);
})
sortYearAsc.addEventListener('click', function () {
    currentSort = "year-asc";
    updateSortButtons();
    sortFiles(curFiles, "year", false);
})
sortYearDesc.addEventListener('click', function () {
    currentSort = "year-desc";
    updateSortButtons();
    sortFiles(curFiles, "year", true);
})

const tagFilters = document.getElementById("tag-filters");

let allTags = [];
for (const file of files) {
    for (const tag of file.tags) {
        if (!allTags.includes(tag)) {
            allTags.push(tag);
        }
    }
}

const tagButtons = {};

for (const tag of allTags) {
    const curTag = document.createElement('div');
    curTag.className = "file-tag";
    curTag.innerHTML = tag;
    curTag.addEventListener('mouseup', function () {
        const index = activeFilters.findIndex(
            f => f.type === "tag" && f.value === tag
        );
        if (index === -1) {
            activeFilters.push({
                type: "tag",
                value: tag
            });
        } else {
            activeFilters.splice(index, 1);
        }
        updateResults();
    })
    tagFilters.appendChild(curTag);
    tagButtons[tag] = curTag;
}

const allLocs = {};
for (const file of files) {
    if (file.locationTag in allLocs) {
        allLocs[file.locationTag] = allLocs[file.locationTag] + 1;

    } else {
        allLocs[file.locationTag] = 1;
    }
}

for (const item of Object.keys(allLocs)) {
    // if (allLocs[item] > 1) {
    const newOption = document.createElement('option');
    newOption.value = item.toLowerCase();
    newOption.text = item;
    locationDrop.appendChild(newOption);
    // }
};

locationDrop.addEventListener('change', (event) => {
    const selectedValue = event.target.value;
    activeFilters = activeFilters.filter(f => f.type !== "location");
    if (!activeFilters.some(f => f.type === "location" && f.value === selectedValue)) {
        activeFilters.push({ type: "location", value: selectedValue });
    }
    updateResults();
});

updateResults();
sortFiles(files, "name", false);
