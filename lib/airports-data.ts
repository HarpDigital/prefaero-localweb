/**
 * Airport data with IATA codes suitable for private jet operations
 * Formatted as: { code, name, city, country, countryCode }
 */

export interface Airport {
  code: string // IATA 3-letter code
  name: string
  city: string
  country: string
  countryCode: string // ISO 3166-1 alpha-2 country code for flag emoji
}

export const airports: Airport[] = [
  // United Kingdom
  { code: "LTN", name: "London Luton Airport", city: "London", country: "United Kingdom", countryCode: "GB" },
  { code: "LHR", name: "London Heathrow Airport", city: "London", country: "United Kingdom", countryCode: "GB" },
  { code: "LGW", name: "London Gatwick Airport", city: "London", country: "United Kingdom", countryCode: "GB" },
  { code: "STN", name: "London Stansted Airport", city: "London", country: "United Kingdom", countryCode: "GB" },
  { code: "LCY", name: "London City Airport", city: "London", country: "United Kingdom", countryCode: "GB" },
  { code: "BQH", name: "London Biggin Hill Airport", city: "London", country: "United Kingdom", countryCode: "GB" },
  { code: "FAB", name: "Farnborough Airport", city: "Farnborough", country: "United Kingdom", countryCode: "GB" },
  { code: "MAN", name: "Manchester Airport", city: "Manchester", country: "United Kingdom", countryCode: "GB" },
  { code: "BHX", name: "Birmingham Airport", city: "Birmingham", country: "United Kingdom", countryCode: "GB" },
  { code: "EDI", name: "Edinburgh Airport", city: "Edinburgh", country: "United Kingdom", countryCode: "GB" },
  { code: "GLA", name: "Glasgow Airport", city: "Glasgow", country: "United Kingdom", countryCode: "GB" },
  { code: "BRS", name: "Bristol Airport", city: "Bristol", country: "United Kingdom", countryCode: "GB" },
  { code: "NCL", name: "Newcastle Airport", city: "Newcastle", country: "United Kingdom", countryCode: "GB" },
  { code: "LBA", name: "Leeds Bradford Airport", city: "Leeds", country: "United Kingdom", countryCode: "GB" },
  { code: "EMA", name: "East Midlands Airport", city: "Nottingham", country: "United Kingdom", countryCode: "GB" },
  { code: "ABZ", name: "Aberdeen Airport", city: "Aberdeen", country: "United Kingdom", countryCode: "GB" },
  { code: "BFS", name: "Belfast International Airport", city: "Belfast", country: "United Kingdom", countryCode: "GB" },
  { code: "SOU", name: "Southampton Airport", city: "Southampton", country: "United Kingdom", countryCode: "GB" },
  
  // France
  { code: "NCE", name: "Nice Côte d'Azur Airport", city: "Nice", country: "France", countryCode: "FR" },
  { code: "CDG", name: "Paris Charles de Gaulle Airport", city: "Paris", country: "France", countryCode: "FR" },
  { code: "ORY", name: "Paris Orly Airport", city: "Paris", country: "France", countryCode: "FR" },
  { code: "LBG", name: "Paris Le Bourget Airport", city: "Paris", country: "France", countryCode: "FR" },
  { code: "MRS", name: "Marseille Provence Airport", city: "Marseille", country: "France", countryCode: "FR" },
  { code: "LYS", name: "Lyon-Saint Exupéry Airport", city: "Lyon", country: "France", countryCode: "FR" },
  { code: "TLS", name: "Toulouse-Blagnac Airport", city: "Toulouse", country: "France", countryCode: "FR" },
  { code: "BOD", name: "Bordeaux-Mérignac Airport", city: "Bordeaux", country: "France", countryCode: "FR" },
  { code: "NTE", name: "Nantes Atlantique Airport", city: "Nantes", country: "France", countryCode: "FR" },
  { code: "BSL", name: "EuroAirport Basel-Mulhouse-Freiburg", city: "Basel/Mulhouse", country: "France", countryCode: "FR" },
  { code: "SXB", name: "Strasbourg Airport", city: "Strasbourg", country: "France", countryCode: "FR" },
  { code: "BIA", name: "Bastia – Poretta Airport", city: "Bastia", country: "France", countryCode: "FR" },
  { code: "AJA", name: "Ajaccio Napoleon Bonaparte Airport", city: "Ajaccio", country: "France", countryCode: "FR" },
  { code: "CFE", name: "Clermont-Ferrand Auvergne Airport", city: "Clermont-Ferrand", country: "France", countryCode: "FR" },
  { code: "CMF", name: "Chambéry Airport", city: "Chambéry", country: "France", countryCode: "FR" },
  { code: "CVF", name: "Courchevel Altiport", city: "Courchevel", country: "France", countryCode: "FR" },
  
  // United States
  { code: "JFK", name: "John F. Kennedy International Airport", city: "New York", country: "United States", countryCode: "US" },
  { code: "LGA", name: "LaGuardia Airport", city: "New York", country: "United States", countryCode: "US" },
  { code: "EWR", name: "Newark Liberty International Airport", city: "Newark", country: "United States", countryCode: "US" },
  { code: "TEB", name: "Teterboro Airport", city: "Teterboro", country: "United States", countryCode: "US" },
  { code: "LAX", name: "Los Angeles International Airport", city: "Los Angeles", country: "United States", countryCode: "US" },
  { code: "VNY", name: "Van Nuys Airport", city: "Los Angeles", country: "United States", countryCode: "US" },
  { code: "BUR", name: "Hollywood Burbank Airport", city: "Burbank", country: "United States", countryCode: "US" },
  { code: "SNA", name: "John Wayne Airport", city: "Orange County", country: "United States", countryCode: "US" },
  { code: "MIA", name: "Miami International Airport", city: "Miami", country: "United States", countryCode: "US" },
  { code: "FLL", name: "Fort Lauderdale-Hollywood International Airport", city: "Fort Lauderdale", country: "United States", countryCode: "US" },
  { code: "OPF", name: "Opa-locka Executive Airport", city: "Miami", country: "United States", countryCode: "US" },
  { code: "ORD", name: "Chicago O'Hare International Airport", city: "Chicago", country: "United States", countryCode: "US" },
  { code: "MDW", name: "Chicago Midway International Airport", city: "Chicago", country: "United States", countryCode: "US" },
  { code: "DFW", name: "Dallas/Fort Worth International Airport", city: "Dallas", country: "United States", countryCode: "US" },
  { code: "DAL", name: "Dallas Love Field", city: "Dallas", country: "United States", countryCode: "US" },
  { code: "LAS", name: "Harry Reid International Airport", city: "Las Vegas", country: "United States", countryCode: "US" },
  { code: "VGT", name: "North Las Vegas Airport", city: "Las Vegas", country: "United States", countryCode: "US" },
  { code: "SFO", name: "San Francisco International Airport", city: "San Francisco", country: "United States", countryCode: "US" },
  { code: "SJC", name: "Norman Y. Mineta San José International Airport", city: "San Jose", country: "United States", countryCode: "US" },
  { code: "SEA", name: "Seattle-Tacoma International Airport", city: "Seattle", country: "United States", countryCode: "US" },
  { code: "BOS", name: "Boston Logan International Airport", city: "Boston", country: "United States", countryCode: "US" },
  { code: "BED", name: "Hanscom Field", city: "Bedford", country: "United States", countryCode: "US" },
  { code: "DCA", name: "Ronald Reagan Washington National Airport", city: "Washington", country: "United States", countryCode: "US" },
  { code: "IAD", name: "Washington Dulles International Airport", city: "Washington", country: "United States", countryCode: "US" },
  { code: "PHX", name: "Phoenix Sky Harbor International Airport", city: "Phoenix", country: "United States", countryCode: "US" },
  { code: "ATL", name: "Hartsfield-Jackson Atlanta International Airport", city: "Atlanta", country: "United States", countryCode: "US" },
  { code: "PDK", name: "DeKalb-Peachtree Airport", city: "Atlanta", country: "United States", countryCode: "US" },
  { code: "DEN", name: "Denver International Airport", city: "Denver", country: "United States", countryCode: "US" },
  { code: "APA", name: "Centennial Airport", city: "Denver", country: "United States", countryCode: "US" },
  { code: "HOU", name: "William P. Hobby Airport", city: "Houston", country: "United States", countryCode: "US" },
  { code: "IAH", name: "George Bush Intercontinental Airport", city: "Houston", country: "United States", countryCode: "US" },
  { code: "MCO", name: "Orlando International Airport", city: "Orlando", country: "United States", countryCode: "US" },
  { code: "PBI", name: "Palm Beach International Airport", city: "West Palm Beach", country: "United States", countryCode: "US" },
  { code: "SAN", name: "San Diego International Airport", city: "San Diego", country: "United States", countryCode: "US" },
  { code: "AUS", name: "Austin-Bergstrom International Airport", city: "Austin", country: "United States", countryCode: "US" },
  { code: "MSP", name: "Minneapolis-St. Paul International Airport", city: "Minneapolis", country: "United States", countryCode: "US" },
  
  // Canada
  { code: "YYZ", name: "Toronto Pearson International Airport", city: "Toronto", country: "Canada", countryCode: "CA" },
  { code: "YTZ", name: "Billy Bishop Toronto City Airport", city: "Toronto", country: "Canada", countryCode: "CA" },
  { code: "YVR", name: "Vancouver International Airport", city: "Vancouver", country: "Canada", countryCode: "CA" },
  { code: "YUL", name: "Montréal-Pierre Elliott Trudeau International Airport", city: "Montreal", country: "Canada", countryCode: "CA" },
  { code: "YYC", name: "Calgary International Airport", city: "Calgary", country: "Canada", countryCode: "CA" },
  { code: "YOW", name: "Ottawa Macdonald-Cartier International Airport", city: "Ottawa", country: "Canada", countryCode: "CA" },
  { code: "YEG", name: "Edmonton International Airport", city: "Edmonton", country: "Canada", countryCode: "CA" },
  { code: "YHZ", name: "Halifax Stanfield International Airport", city: "Halifax", country: "Canada", countryCode: "CA" },
  
  // United Arab Emirates
  { code: "DXB", name: "Dubai International Airport", city: "Dubai", country: "United Arab Emirates", countryCode: "AE" },
  { code: "DWC", name: "Al Maktoum International Airport", city: "Dubai", country: "United Arab Emirates", countryCode: "AE" },
  { code: "AUH", name: "Abu Dhabi International Airport", city: "Abu Dhabi", country: "United Arab Emirates", countryCode: "AE" },
  { code: "SHJ", name: "Sharjah International Airport", city: "Sharjah", country: "United Arab Emirates", countryCode: "AE" },
  
  // Switzerland
  { code: "ZRH", name: "Zurich Airport", city: "Zurich", country: "Switzerland", countryCode: "CH" },
  { code: "GVA", name: "Geneva Airport", city: "Geneva", country: "Switzerland", countryCode: "CH" },
  { code: "BRN", name: "Bern Airport", city: "Bern", country: "Switzerland", countryCode: "CH" },
  { code: "LUG", name: "Lugano Airport", city: "Lugano", country: "Switzerland", countryCode: "CH" },
  { code: "SMV", name: "Samedan Airport", city: "St. Moritz", country: "Switzerland", countryCode: "CH" },
  
  // Germany
  { code: "FRA", name: "Frankfurt Airport", city: "Frankfurt", country: "Germany", countryCode: "DE" },
  { code: "MUC", name: "Munich Airport", city: "Munich", country: "Germany", countryCode: "DE" },
  { code: "TXL", name: "Berlin Tegel Airport", city: "Berlin", country: "Germany", countryCode: "DE" },
  { code: "BER", name: "Berlin Brandenburg Airport", city: "Berlin", country: "Germany", countryCode: "DE" },
  { code: "DUS", name: "Düsseldorf Airport", city: "Düsseldorf", country: "Germany", countryCode: "DE" },
  { code: "HAM", name: "Hamburg Airport", city: "Hamburg", country: "Germany", countryCode: "DE" },
  { code: "STR", name: "Stuttgart Airport", city: "Stuttgart", country: "Germany", countryCode: "DE" },
  { code: "CGN", name: "Cologne Bonn Airport", city: "Cologne", country: "Germany", countryCode: "DE" },
  
  // Spain
  { code: "MAD", name: "Adolfo Suárez Madrid-Barajas Airport", city: "Madrid", country: "Spain", countryCode: "ES" },
  { code: "BCN", name: "Barcelona-El Prat Airport", city: "Barcelona", country: "Spain", countryCode: "ES" },
  { code: "PMI", name: "Palma de Mallorca Airport", city: "Palma de Mallorca", country: "Spain", countryCode: "ES" },
  { code: "AGP", name: "Málaga-Costa del Sol Airport", city: "Málaga", country: "Spain", countryCode: "ES" },
  { code: "IBZ", name: "Ibiza Airport", city: "Ibiza", country: "Spain", countryCode: "ES" },
  { code: "VLC", name: "Valencia Airport", city: "Valencia", country: "Spain", countryCode: "ES" },
  { code: "SVQ", name: "Seville Airport", city: "Seville", country: "Spain", countryCode: "ES" },
  { code: "ALC", name: "Alicante-Elche Airport", city: "Alicante", country: "Spain", countryCode: "ES" },
  { code: "BIO", name: "Bilbao Airport", city: "Bilbao", country: "Spain", countryCode: "ES" },
  
  // Italy
  { code: "FCO", name: "Leonardo da Vinci-Fiumicino Airport", city: "Rome", country: "Italy", countryCode: "IT" },
  { code: "CIA", name: "Rome Ciampino Airport", city: "Rome", country: "Italy", countryCode: "IT" },
  { code: "MXP", name: "Milan Malpensa Airport", city: "Milan", country: "Italy", countryCode: "IT" },
  { code: "LIN", name: "Milan Linate Airport", city: "Milan", country: "Italy", countryCode: "IT" },
  { code: "VCE", name: "Venice Marco Polo Airport", city: "Venice", country: "Italy", countryCode: "IT" },
  { code: "NAP", name: "Naples International Airport", city: "Naples", country: "Italy", countryCode: "IT" },
  { code: "PSA", name: "Pisa International Airport", city: "Pisa", country: "Italy", countryCode: "IT" },
  { code: "FLR", name: "Florence Airport", city: "Florence", country: "Italy", countryCode: "IT" },
  { code: "BLQ", name: "Bologna Guglielmo Marconi Airport", city: "Bologna", country: "Italy", countryCode: "IT" },
  { code: "TRN", name: "Turin Airport", city: "Turin", country: "Italy", countryCode: "IT" },
  { code: "CTA", name: "Catania-Fontanarossa Airport", city: "Catania", country: "Italy", countryCode: "IT" },
  
  // Netherlands
  { code: "AMS", name: "Amsterdam Airport Schiphol", city: "Amsterdam", country: "Netherlands", countryCode: "NL" },
  { code: "RTM", name: "Rotterdam The Hague Airport", city: "Rotterdam", country: "Netherlands", countryCode: "NL" },
  { code: "EIN", name: "Eindhoven Airport", city: "Eindhoven", country: "Netherlands", countryCode: "NL" },
  
  // Belgium
  { code: "BRU", name: "Brussels Airport", city: "Brussels", country: "Belgium", countryCode: "BE" },
  { code: "ANR", name: "Antwerp International Airport", city: "Antwerp", country: "Belgium", countryCode: "BE" },
  
  // Austria
  { code: "VIE", name: "Vienna International Airport", city: "Vienna", country: "Austria", countryCode: "AT" },
  { code: "SZG", name: "Salzburg Airport", city: "Salzburg", country: "Austria", countryCode: "AT" },
  { code: "INN", name: "Innsbruck Airport", city: "Innsbruck", country: "Austria", countryCode: "AT" },
  
  // Portugal
  { code: "LIS", name: "Lisbon Portela Airport", city: "Lisbon", country: "Portugal", countryCode: "PT" },
  { code: "OPO", name: "Francisco Sá Carneiro Airport", city: "Porto", country: "Portugal", countryCode: "PT" },
  { code: "FAO", name: "Faro Airport", city: "Faro", country: "Portugal", countryCode: "PT" },
  { code: "FNC", name: "Madeira Airport", city: "Funchal", country: "Portugal", countryCode: "PT" },
  
  // Greece
  { code: "ATH", name: "Athens International Airport", city: "Athens", country: "Greece", countryCode: "GR" },
  { code: "SKG", name: "Thessaloniki Airport", city: "Thessaloniki", country: "Greece", countryCode: "GR" },
  { code: "HER", name: "Heraklion International Airport", city: "Heraklion", country: "Greece", countryCode: "GR" },
  { code: "CFU", name: "Corfu International Airport", city: "Corfu", country: "Greece", countryCode: "GR" },
  { code: "RHO", name: "Rhodes International Airport", city: "Rhodes", country: "Greece", countryCode: "GR" },
  { code: "JMK", name: "Mykonos Airport", city: "Mykonos", country: "Greece", countryCode: "GR" },
  { code: "JTR", name: "Santorini Airport", city: "Santorini", country: "Greece", countryCode: "GR" },
  
  // Monaco
  { code: "MCM", name: "Monaco Heliport", city: "Monaco", country: "Monaco", countryCode: "MC" },
  
  // Ireland
  { code: "DUB", name: "Dublin Airport", city: "Dublin", country: "Ireland", countryCode: "IE" },
  { code: "ORK", name: "Cork Airport", city: "Cork", country: "Ireland", countryCode: "IE" },
  { code: "SNN", name: "Shannon Airport", city: "Shannon", country: "Ireland", countryCode: "IE" },
  
  // Sweden
  { code: "ARN", name: "Stockholm Arlanda Airport", city: "Stockholm", country: "Sweden", countryCode: "SE" },
  { code: "GOT", name: "Gothenburg Landvetter Airport", city: "Gothenburg", country: "Sweden", countryCode: "SE" },
  
  // Norway
  { code: "OSL", name: "Oslo Airport", city: "Oslo", country: "Norway", countryCode: "NO" },
  { code: "BGO", name: "Bergen Airport", city: "Bergen", country: "Norway", countryCode: "NO" },
  
  // Denmark
  { code: "CPH", name: "Copenhagen Airport", city: "Copenhagen", country: "Denmark", countryCode: "DK" },
  { code: "BLL", name: "Billund Airport", city: "Billund", country: "Denmark", countryCode: "DK" },
  
  // Finland
  { code: "HEL", name: "Helsinki-Vantaa Airport", city: "Helsinki", country: "Finland", countryCode: "FI" },
  
  // Poland
  { code: "WAW", name: "Warsaw Chopin Airport", city: "Warsaw", country: "Poland", countryCode: "PL" },
  { code: "KRK", name: "Kraków Airport", city: "Kraków", country: "Poland", countryCode: "PL" },
  
  // Czech Republic
  { code: "PRG", name: "Václav Havel Airport Prague", city: "Prague", country: "Czech Republic", countryCode: "CZ" },
  
  // Turkey
  { code: "IST", name: "Istanbul Airport", city: "Istanbul", country: "Turkey", countryCode: "TR" },
  { code: "SAW", name: "Sabiha Gökçen International Airport", city: "Istanbul", country: "Turkey", countryCode: "TR" },
  { code: "AYT", name: "Antalya Airport", city: "Antalya", country: "Turkey", countryCode: "TR" },
  { code: "ESB", name: "Esenboğa International Airport", city: "Ankara", country: "Turkey", countryCode: "TR" },
  { code: "BJV", name: "Bodrum-Milas Airport", city: "Bodrum", country: "Turkey", countryCode: "TR" },
  
  // Russia
  { code: "SVO", name: "Sheremetyevo International Airport", city: "Moscow", country: "Russia", countryCode: "RU" },
  { code: "DME", name: "Domodedovo International Airport", city: "Moscow", country: "Russia", countryCode: "RU" },
  { code: "VKO", name: "Vnukovo International Airport", city: "Moscow", country: "Russia", countryCode: "RU" },
  { code: "LED", name: "Pulkovo Airport", city: "St. Petersburg", country: "Russia", countryCode: "RU" },
  
  // Middle East
  { code: "TLV", name: "Ben Gurion Airport", city: "Tel Aviv", country: "Israel", countryCode: "IL" },
  { code: "CAI", name: "Cairo International Airport", city: "Cairo", country: "Egypt", countryCode: "EG" },
  { code: "DOH", name: "Hamad International Airport", city: "Doha", country: "Qatar", countryCode: "QA" },
  { code: "BAH", name: "Bahrain International Airport", city: "Manama", country: "Bahrain", countryCode: "BH" },
  { code: "KWI", name: "Kuwait International Airport", city: "Kuwait City", country: "Kuwait", countryCode: "KW" },
  { code: "AMM", name: "Queen Alia International Airport", city: "Amman", country: "Jordan", countryCode: "JO" },
  { code: "BEY", name: "Beirut-Rafic Hariri International Airport", city: "Beirut", country: "Lebanon", countryCode: "LB" },
  
  // Asia
  { code: "HKG", name: "Hong Kong International Airport", city: "Hong Kong", country: "Hong Kong", countryCode: "HK" },
  { code: "SIN", name: "Singapore Changi Airport", city: "Singapore", country: "Singapore", countryCode: "SG" },
  { code: "NRT", name: "Narita International Airport", city: "Tokyo", country: "Japan", countryCode: "JP" },
  { code: "HND", name: "Tokyo Haneda Airport", city: "Tokyo", country: "Japan", countryCode: "JP" },
  { code: "ICN", name: "Incheon International Airport", city: "Seoul", country: "South Korea", countryCode: "KR" },
  { code: "PVG", name: "Shanghai Pudong International Airport", city: "Shanghai", country: "China", countryCode: "CN" },
  { code: "PEK", name: "Beijing Capital International Airport", city: "Beijing", country: "China", countryCode: "CN" },
  { code: "BKK", name: "Suvarnabhumi Airport", city: "Bangkok", country: "Thailand", countryCode: "TH" },
  { code: "KUL", name: "Kuala Lumpur International Airport", city: "Kuala Lumpur", country: "Malaysia", countryCode: "MY" },
  { code: "CGK", name: "Soekarno-Hatta International Airport", city: "Jakarta", country: "Indonesia", countryCode: "ID" },
  { code: "DPS", name: "Ngurah Rai International Airport", city: "Bali", country: "Indonesia", countryCode: "ID" },
  { code: "BOM", name: "Chhatrapati Shivaji Maharaj International Airport", city: "Mumbai", country: "India", countryCode: "IN" },
  { code: "DEL", name: "Indira Gandhi International Airport", city: "Delhi", country: "India", countryCode: "IN" },
  { code: "BLR", name: "Kempegowda International Airport", city: "Bangalore", country: "India", countryCode: "IN" },
  
  // Australia & New Zealand
  { code: "SYD", name: "Sydney Kingsford Smith Airport", city: "Sydney", country: "Australia", countryCode: "AU" },
  { code: "MEL", name: "Melbourne Airport", city: "Melbourne", country: "Australia", countryCode: "AU" },
  { code: "BNE", name: "Brisbane Airport", city: "Brisbane", country: "Australia", countryCode: "AU" },
  { code: "PER", name: "Perth Airport", city: "Perth", country: "Australia", countryCode: "AU" },
  { code: "AKL", name: "Auckland Airport", city: "Auckland", country: "New Zealand", countryCode: "NZ" },
  { code: "CHC", name: "Christchurch Airport", city: "Christchurch", country: "New Zealand", countryCode: "NZ" },
  { code: "ZQN", name: "Queenstown Airport", city: "Queenstown", country: "New Zealand", countryCode: "NZ" },
  
  // South America
  { code: "GRU", name: "São Paulo/Guarulhos International Airport", city: "São Paulo", country: "Brazil", countryCode: "BR" },
  { code: "GIG", name: "Rio de Janeiro/Galeão International Airport", city: "Rio de Janeiro", country: "Brazil", countryCode: "BR" },
  { code: "EZE", name: "Ministro Pistarini International Airport", city: "Buenos Aires", country: "Argentina", countryCode: "AR" },
  { code: "BOG", name: "El Dorado International Airport", city: "Bogotá", country: "Colombia", countryCode: "CO" },
  { code: "LIM", name: "Jorge Chávez International Airport", city: "Lima", country: "Peru", countryCode: "PE" },
  { code: "SCL", name: "Arturo Merino Benítez International Airport", city: "Santiago", country: "Chile", countryCode: "CL" },
  
  // Mexico & Caribbean
  { code: "MEX", name: "Mexico City International Airport", city: "Mexico City", country: "Mexico", countryCode: "MX" },
  { code: "CUN", name: "Cancún International Airport", city: "Cancún", country: "Mexico", countryCode: "MX" },
  { code: "GDL", name: "Guadalajara International Airport", city: "Guadalajara", country: "Mexico", countryCode: "MX" },
  { code: "SJD", name: "Los Cabos International Airport", city: "Los Cabos", country: "Mexico", countryCode: "MX" },
  { code: "NAS", name: "Lynden Pindling International Airport", city: "Nassau", country: "Bahamas", countryCode: "BS" },
  { code: "SXM", name: "Princess Juliana International Airport", city: "St. Maarten", country: "Sint Maarten", countryCode: "SX" },
  { code: "ANU", name: "V.C. Bird International Airport", city: "Antigua", country: "Antigua and Barbuda", countryCode: "AG" },
  { code: "BGI", name: "Grantley Adams International Airport", city: "Bridgetown", country: "Barbados", countryCode: "BB" },
  
  // Africa
  { code: "JNB", name: "O.R. Tambo International Airport", city: "Johannesburg", country: "South Africa", countryCode: "ZA" },
  { code: "CPT", name: "Cape Town International Airport", city: "Cape Town", country: "South Africa", countryCode: "ZA" },
  { code: "DUR", name: "King Shaka International Airport", city: "Durban", country: "South Africa", countryCode: "ZA" },
  { code: "NBO", name: "Jomo Kenyatta International Airport", city: "Nairobi", country: "Kenya", countryCode: "KE" },
  { code: "CMN", name: "Mohammed V International Airport", city: "Casablanca", country: "Morocco", countryCode: "MA" },
  { code: "RAK", name: "Marrakesh Menara Airport", city: "Marrakesh", country: "Morocco", countryCode: "MA" },
  { code: "TUN", name: "Tunis-Carthage International Airport", city: "Tunis", country: "Tunisia", countryCode: "TN" },
]

/**
 * Convert country code to flag emoji
 */
export function getCountryFlag(countryCode: string): string {
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt(0))
  return String.fromCodePoint(...codePoints)
}

/**
 * Search airports by query string
 * Searches through: IATA code, airport name, city, and country
 */
export function searchAirports(query: string, limit: number = 10): Airport[] {
  if (!query || query.trim().length === 0) {
    return []
  }

  const searchTerm = query.toLowerCase().trim()
  
  // Filter and score results
  const scored = airports
    .map((airport) => {
      let score = 0
      const code = airport.code.toLowerCase()
      const name = airport.name.toLowerCase()
      const city = airport.city.toLowerCase()
      const country = airport.country.toLowerCase()

      // Exact IATA code match gets highest priority
      if (code === searchTerm) {
        score = 1000
      }
      // IATA code starts with query
      else if (code.startsWith(searchTerm)) {
        score = 900
      }
      // City starts with query
      else if (city.startsWith(searchTerm)) {
        score = 800
      }
      // Airport name starts with query
      else if (name.startsWith(searchTerm)) {
        score = 700
      }
      // City contains query
      else if (city.includes(searchTerm)) {
        score = 600
      }
      // Airport name contains query
      else if (name.includes(searchTerm)) {
        score = 500
      }
      // Country starts with query
      else if (country.startsWith(searchTerm)) {
        score = 400
      }
      // Country contains query
      else if (country.includes(searchTerm)) {
        score = 300
      }

      return { airport, score }
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)

  return scored.map((item) => item.airport)
}
