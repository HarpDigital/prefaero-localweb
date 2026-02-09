// Major international airports data
// Format: { code: "IATA", icao: "ICAO", name: "Airport Name", city: "City", country: "Country Code" }

export interface Airport {
  code: string
  icao: string
  name: string
  city: string
  country: string
  display: string // Full display format: "GB: London Heathrow (LHR / EGLL)"
}

export const airports: Airport[] = [
  // United Kingdom - Commercial
  { code: "LHR", icao: "EGLL", name: "London Heathrow", city: "London", country: "GB", display: "GB: London Heathrow (LHR / EGLL)" },
  { code: "LGW", icao: "EGKK", name: "London Gatwick", city: "London", country: "GB", display: "GB: London Gatwick (LGW / EGKK)" },
  { code: "STN", icao: "EGSS", name: "London Stansted", city: "London", country: "GB", display: "GB: London Stansted (STN / EGSS)" },
  { code: "LTN", icao: "EGGW", name: "London Luton", city: "London", country: "GB", display: "GB: London Luton (LTN / EGGW)" },
  { code: "LCY", icao: "EGLC", name: "London City", city: "London", country: "GB", display: "GB: London City (LCY / EGLC)" },
  { code: "BHX", icao: "EGBB", name: "Birmingham", city: "Birmingham", country: "GB", display: "GB: Birmingham (BHX / EGBB)" },
  { code: "MAN", icao: "EGCC", name: "Manchester", city: "Manchester", country: "GB", display: "GB: Manchester (MAN / EGCC)" },
  { code: "EDI", icao: "EGPH", name: "Edinburgh", city: "Edinburgh", country: "GB", display: "GB: Edinburgh (EDI / EGPH)" },
  { code: "GLA", icao: "EGPF", name: "Glasgow", city: "Glasgow", country: "GB", display: "GB: Glasgow (GLA / EGPF)" },
  { code: "BRS", icao: "EGGD", name: "Bristol", city: "Bristol", country: "GB", display: "GB: Bristol (BRS / EGGD)" },
  { code: "NCL", icao: "EGNT", name: "Newcastle", city: "Newcastle", country: "GB", display: "GB: Newcastle (NCL / EGNT)" },
  { code: "LBA", icao: "EGNM", name: "Leeds Bradford", city: "Leeds", country: "GB", display: "GB: Leeds Bradford (LBA / EGNM)" },
  { code: "BFS", icao: "EGAA", name: "Belfast International", city: "Belfast", country: "GB", display: "GB: Belfast International (BFS / EGAA)" },
  { code: "ABZ", icao: "EGPD", name: "Aberdeen", city: "Aberdeen", country: "GB", display: "GB: Aberdeen (ABZ / EGPD)" },
  
  // United Kingdom - Business Aviation
  { code: "BQH", icao: "EGKB", name: "London Biggin Hill", city: "London", country: "GB", display: "GB: London Biggin Hill (BQH / EGKB)" },
  { code: "FAB", icao: "EGLF", name: "Farnborough", city: "Farnborough", country: "GB", display: "GB: Farnborough (FAB / EGLF)" },
  { code: "NHT", icao: "EGWU", name: "Northolt", city: "London", country: "GB", display: "GB: Northolt (NHT / EGWU)" },
  { code: "BBS", icao: "EGLK", name: "Blackbushe", city: "Yateley", country: "GB", display: "GB: Blackbushe (BBS / EGLK)" },
  { code: "OXF", icao: "EGTK", name: "Oxford Kidlington", city: "Oxford", country: "GB", display: "GB: Oxford Kidlington (OXF / EGTK)" },
  { code: "GLO", icao: "EGBJ", name: "Gloucestershire", city: "Cheltenham", country: "GB", display: "GB: Gloucestershire (GLO / EGBJ)" },
  { code: "LYX", icao: "EGGP", name: "Liverpool John Lennon", city: "Liverpool", country: "GB", display: "GB: Liverpool John Lennon (LYX / EGGP)" },
  { code: "ESH", icao: "EGNR", name: "Shoreham", city: "Brighton", country: "GB", display: "GB: Shoreham (ESH / EGNR)" },
  { code: "CBG", icao: "EGSC", name: "Cambridge", city: "Cambridge", country: "GB", display: "GB: Cambridge (CBG / EGSC)" },
  { code: "NQT", icao: "EGSH", name: "Norwich", city: "Norwich", country: "GB", display: "GB: Norwich (NQT / EGSH)" },
  { code: "BOH", icao: "EGHH", name: "Bournemouth", city: "Bournemouth", country: "GB", display: "GB: Bournemouth (BOH / EGHH)" },
  { code: "BZZ", icao: "EGVN", name: "RAF Brize Norton", city: "Brize Norton", country: "GB", display: "GB: RAF Brize Norton (BZZ / EGVN)" },
  { code: "FFD", icao: "EGVA", name: "RAF Fairford", city: "Fairford", country: "GB", display: "GB: RAF Fairford (FFD / EGVA)" },
  { code: "NWI", icao: "EGNO", name: "Norwich Intl", city: "Norwich", country: "GB", display: "GB: Norwich Intl (NWI / EGNO)" },
  { code: "BLK", icao: "EGTC", name: "Cranfield", city: "Cranfield", country: "GB", display: "GB: Cranfield (BLK / EGTC)" },
  { code: "WYC", icao: "EGDY", name: "Wycombe Air Park", city: "High Wycombe", country: "GB", display: "GB: Wycombe Air Park (WYC / EGDY)" },
  { code: "LPL", icao: "EGGP", name: "Liverpool", city: "Liverpool", country: "GB", display: "GB: Liverpool (LPL / EGGP)" },

  // United States
  { code: "JFK", icao: "KJFK", name: "John F Kennedy Intl", city: "New York", country: "US", display: "US: John F Kennedy Intl (JFK / KJFK)" },
  { code: "LGA", icao: "KLGA", name: "LaGuardia", city: "New York", country: "US", display: "US: LaGuardia (LGA / KLGA)" },
  { code: "EWR", icao: "KEWR", name: "Newark Liberty Intl", city: "Newark", country: "US", display: "US: Newark Liberty Intl (EWR / KEWR)" },
  { code: "LAX", icao: "KLAX", name: "Los Angeles Intl", city: "Los Angeles", country: "US", display: "US: Los Angeles Intl (LAX / KLAX)" },
  { code: "SFO", icao: "KSFO", name: "San Francisco Intl", city: "San Francisco", country: "US", display: "US: San Francisco Intl (SFO / KSFO)" },
  { code: "ORD", icao: "KORD", name: "Chicago O'Hare Intl", city: "Chicago", country: "US", display: "US: Chicago O'Hare Intl (ORD / KORD)" },
  { code: "MIA", icao: "KMIA", name: "Miami Intl", city: "Miami", country: "US", display: "US: Miami Intl (MIA / KMIA)" },
  { code: "DFW", icao: "KDFW", name: "Dallas/Fort Worth Intl", city: "Dallas", country: "US", display: "US: Dallas/Fort Worth Intl (DFW / KDFW)" },
  { code: "ATL", icao: "KATL", name: "Hartsfield-Jackson Atlanta Intl", city: "Atlanta", country: "US", display: "US: Hartsfield-Jackson Atlanta Intl (ATL / KATL)" },
  { code: "BOS", icao: "KBOS", name: "Boston Logan Intl", city: "Boston", country: "US", display: "US: Boston Logan Intl (BOS / KBOS)" },
  { code: "DCA", icao: "KDCA", name: "Ronald Reagan Washington National", city: "Washington", country: "US", display: "US: Ronald Reagan Washington National (DCA / KDCA)" },
  { code: "IAD", icao: "KIAD", name: "Washington Dulles Intl", city: "Washington", country: "US", display: "US: Washington Dulles Intl (IAD / KIAD)" },
  { code: "SEA", icao: "KSEA", name: "Seattle-Tacoma Intl", city: "Seattle", country: "US", display: "US: Seattle-Tacoma Intl (SEA / KSEA)" },
  { code: "LAS", icao: "KLAS", name: "McCarran Intl", city: "Las Vegas", country: "US", display: "US: McCarran Intl (LAS / KLAS)" },
  { code: "PHX", icao: "KPHX", name: "Phoenix Sky Harbor Intl", city: "Phoenix", country: "US", display: "US: Phoenix Sky Harbor Intl (PHX / KPHX)" },
  { code: "DEN", icao: "KDEN", name: "Denver Intl", city: "Denver", country: "US", display: "US: Denver Intl (DEN / KDEN)" },

  // France
  { code: "CDG", icao: "LFPG", name: "Charles de Gaulle", city: "Paris", country: "FR", display: "FR: Charles de Gaulle (CDG / LFPG)" },
  { code: "ORY", icao: "LFPO", name: "Orly", city: "Paris", country: "FR", display: "FR: Orly (ORY / LFPO)" },
  { code: "NCE", icao: "LFMN", name: "Nice Côte d'Azur", city: "Nice", country: "FR", display: "FR: Nice Côte d'Azur (NCE / LFMN)" },
  { code: "LYS", icao: "LFLL", name: "Lyon-Saint Exupéry", city: "Lyon", country: "FR", display: "FR: Lyon-Saint Exupéry (LYS / LFLL)" },
  { code: "MRS", icao: "LFML", name: "Marseille Provence", city: "Marseille", country: "FR", display: "FR: Marseille Provence (MRS / LFML)" },
  { code: "TLS", icao: "LFBO", name: "Toulouse-Blagnac", city: "Toulouse", country: "FR", display: "FR: Toulouse-Blagnac (TLS / LFBO)" },
  { code: "BOD", icao: "LFBD", name: "Bordeaux-Mérignac", city: "Bordeaux", country: "FR", display: "FR: Bordeaux-Mérignac (BOD / LFBD)" },

  // Germany
  { code: "FRA", icao: "EDDF", name: "Frankfurt", city: "Frankfurt", country: "DE", display: "DE: Frankfurt (FRA / EDDF)" },
  { code: "MUC", icao: "EDDM", name: "Munich", city: "Munich", country: "DE", display: "DE: Munich (MUC / EDDM)" },
  { code: "BER", icao: "EDDB", name: "Berlin Brandenburg", city: "Berlin", country: "DE", display: "DE: Berlin Brandenburg (BER / EDDB)" },
  { code: "DUS", icao: "EDDL", name: "Düsseldorf", city: "Düsseldorf", country: "DE", display: "DE: Düsseldorf (DUS / EDDL)" },
  { code: "HAM", icao: "EDDH", name: "Hamburg", city: "Hamburg", country: "DE", display: "DE: Hamburg (HAM / EDDH)" },

  // Spain
  { code: "MAD", icao: "LEMD", name: "Madrid-Barajas", city: "Madrid", country: "ES", display: "ES: Madrid-Barajas (MAD / LEMD)" },
  { code: "BCN", icao: "LEBL", name: "Barcelona-El Prat", city: "Barcelona", country: "ES", display: "ES: Barcelona-El Prat (BCN / LEBL)" },
  { code: "AGP", icao: "LEMG", name: "Málaga-Costa del Sol", city: "Málaga", country: "ES", display: "ES: Málaga-Costa del Sol (AGP / LEMG)" },
  { code: "PMI", icao: "LEPA", name: "Palma de Mallorca", city: "Palma", country: "ES", display: "ES: Palma de Mallorca (PMI / LEPA)" },
  { code: "IBZ", icao: "LEIB", name: "Ibiza", city: "Ibiza", country: "ES", display: "ES: Ibiza (IBZ / LEIB)" },

  // Italy
  { code: "FCO", icao: "LIRF", name: "Leonardo da Vinci-Fiumicino", city: "Rome", country: "IT", display: "IT: Leonardo da Vinci-Fiumicino (FCO / LIRF)" },
  { code: "MXP", icao: "LIMC", name: "Milan Malpensa", city: "Milan", country: "IT", display: "IT: Milan Malpensa (MXP / LIMC)" },
  { code: "LIN", icao: "LIML", name: "Milan Linate", city: "Milan", country: "IT", display: "IT: Milan Linate (LIN / LIML)" },
  { code: "VCE", icao: "LIPZ", name: "Venice Marco Polo", city: "Venice", country: "IT", display: "IT: Venice Marco Polo (VCE / LIPZ)" },
  { code: "NAP", icao: "LIRN", name: "Naples", city: "Naples", country: "IT", display: "IT: Naples (NAP / LIRN)" },

  // Netherlands - Business Aviation
  { code: "AMS", icao: "EHAM", name: "Amsterdam Schiphol", city: "Amsterdam", country: "NL", display: "NL: Amsterdam Schiphol (AMS / EHAM)" },
  { code: "RTM", icao: "EHRD", name: "Rotterdam The Hague", city: "Rotterdam", country: "NL", display: "NL: Rotterdam The Hague (RTM / EHRD)" },
  { code: "EIN", icao: "EHEH", name: "Eindhoven", city: "Eindhoven", country: "NL", display: "NL: Eindhoven (EIN / EHEH)" },
  { code: "MST", icao: "EHBK", name: "Maastricht Aachen", city: "Maastricht", country: "NL", display: "NL: Maastricht Aachen (MST / EHBK)" },
  { code: "GRQ", icao: "EHGG", name: "Groningen Eelde", city: "Groningen", country: "NL", display: "NL: Groningen Eelde (GRQ / EHGG)" },
  { code: "LEY", icao: "EHLE", name: "Lelystad", city: "Lelystad", country: "NL", display: "NL: Lelystad (LEY / EHLE)" },

  // Canada
  { code: "YYZ", icao: "CYYZ", name: "Toronto Pearson Intl", city: "Toronto", country: "CA", display: "CA: Toronto Pearson Intl (YYZ / CYYZ)" },
  { code: "YVR", icao: "CYVR", name: "Vancouver Intl", city: "Vancouver", country: "CA", display: "CA: Vancouver Intl (YVR / CYVR)" },
  { code: "YUL", icao: "CYUL", name: "Montreal-Pierre Elliott Trudeau Intl", city: "Montreal", country: "CA", display: "CA: Montreal-Pierre Elliott Trudeau Intl (YUL / CYUL)" },

  // Austria - Business Aviation
  { code: "VIE", icao: "LOWW", name: "Vienna Intl", city: "Vienna", country: "AT", display: "AT: Vienna Intl (VIE / LOWW)" },
  { code: "SZG", icao: "LOWS", name: "Salzburg", city: "Salzburg", country: "AT", display: "AT: Salzburg (SZG / LOWS)" },
  { code: "INN", icao: "LOWI", name: "Innsbruck", city: "Innsbruck", country: "AT", display: "AT: Innsbruck (INN / LOWI)" },
  { code: "GRZ", icao: "LOWG", name: "Graz", city: "Graz", country: "AT", display: "AT: Graz (GRZ / LOWG)" },
  { code: "LNZ", icao: "LOWL", name: "Linz", city: "Linz", country: "AT", display: "AT: Linz (LNZ / LOWL)" },
  { code: "KLU", icao: "LOWK", name: "Klagenfurt", city: "Klagenfurt", country: "AT", display: "AT: Klagenfurt (KLU / LOWK)" },

  // Belgium - Business Aviation
  { code: "BRU", icao: "EBBR", name: "Brussels", city: "Brussels", country: "BE", display: "BE: Brussels (BRU / EBBR)" },
  { code: "ANR", icao: "EBAW", name: "Antwerp", city: "Antwerp", country: "BE", display: "BE: Antwerp (ANR / EBAW)" },
  { code: "CRL", icao: "EBCI", name: "Brussels South Charleroi", city: "Charleroi", country: "BE", display: "BE: Brussels South Charleroi (CRL / EBCI)" },
  { code: "LGG", icao: "EBLG", name: "Liège", city: "Liège", country: "BE", display: "BE: Liège (LGG / EBLG)" },
  { code: "OST", icao: "EBOS", name: "Ostend-Bruges", city: "Ostend", country: "BE", display: "BE: Ostend-Bruges (OST / EBOS)" },
  { code: "KJK", icao: "EBKT", name: "Kortrijk-Wevelgem", city: "Kortrijk", country: "BE", display: "BE: Kortrijk-Wevelgem (KJK / EBKT)" },

  // Portugal
  { code: "LIS", icao: "LPPT", name: "Lisbon", city: "Lisbon", country: "PT", display: "PT: Lisbon (LIS / LPPT)" },
  { code: "OPO", icao: "LPPR", name: "Porto", city: "Porto", country: "PT", display: "PT: Porto (OPO / LPPR)" },
  { code: "FAO", icao: "LPFR", name: "Faro", city: "Faro", country: "PT", display: "PT: Faro (FAO / LPFR)" },

  // Greece
  { code: "ATH", icao: "LGAV", name: "Athens Intl", city: "Athens", country: "GR", display: "GR: Athens Intl (ATH / LGAV)" },
  { code: "HER", icao: "LGIR", name: "Heraklion", city: "Heraklion", country: "GR", display: "GR: Heraklion (HER / LGIR)" },
  { code: "SKG", icao: "LGTS", name: "Thessaloniki", city: "Thessaloniki", country: "GR", display: "GR: Thessaloniki (SKG / LGTS)" },
  { code: "JMK", icao: "LGMK", name: "Mykonos", city: "Mykonos", country: "GR", display: "GR: Mykonos (JMK / LGMK)" },
  { code: "JTR", icao: "LGSR", name: "Santorini", city: "Santorini", country: "GR", display: "GR: Santorini (JTR / LGSR)" },

  // Turkey
  { code: "IST", icao: "LTFM", name: "Istanbul", city: "Istanbul", country: "TR", display: "TR: Istanbul (IST / LTFM)" },
  { code: "SAW", icao: "LTFJ", name: "Istanbul Sabiha Gökçen", city: "Istanbul", country: "TR", display: "TR: Istanbul Sabiha Gökçen (SAW / LTFJ)" },
  { code: "AYT", icao: "LTAI", name: "Antalya", city: "Antalya", country: "TR", display: "TR: Antalya (AYT / LTAI)" },
  { code: "ESB", icao: "LTAC", name: "Ankara Esenboğa", city: "Ankara", country: "TR", display: "TR: Ankara Esenboğa (ESB / LTAC)" },

  // Ireland
  { code: "DUB", icao: "EIDW", name: "Dublin", city: "Dublin", country: "IE", display: "IE: Dublin (DUB / EIDW)" },
  { code: "ORK", icao: "EICK", name: "Cork", city: "Cork", country: "IE", display: "IE: Cork (ORK / EICK)" },
  { code: "SNN", icao: "EINN", name: "Shannon", city: "Shannon", country: "IE", display: "IE: Shannon (SNN / EINN)" },

  // Scandinavia
  { code: "OSL", icao: "ENGM", name: "Oslo Gardermoen", city: "Oslo", country: "NO", display: "NO: Oslo Gardermoen (OSL / ENGM)" },
  { code: "BGO", icao: "ENBR", name: "Bergen", city: "Bergen", country: "NO", display: "NO: Bergen (BGO / ENBR)" },
  { code: "ARN", icao: "ESSA", name: "Stockholm Arlanda", city: "Stockholm", country: "SE", display: "SE: Stockholm Arlanda (ARN / ESSA)" },
  { code: "GOT", icao: "ESGG", name: "Gothenburg Landvetter", city: "Gothenburg", country: "SE", display: "SE: Gothenburg Landvetter (GOT / ESGG)" },
  { code: "CPH", icao: "EKCH", name: "Copenhagen", city: "Copenhagen", country: "DK", display: "DK: Copenhagen (CPH / EKCH)" },
  { code: "HEL", icao: "EFHK", name: "Helsinki-Vantaa", city: "Helsinki", country: "FI", display: "FI: Helsinki-Vantaa (HEL / EFHK)" },

  // Eastern Europe
  { code: "WAW", icao: "EPWA", name: "Warsaw Chopin", city: "Warsaw", country: "PL", display: "PL: Warsaw Chopin (WAW / EPWA)" },
  { code: "PRG", icao: "LKPR", name: "Prague Václav Havel", city: "Prague", country: "CZ", display: "CZ: Prague Václav Havel (PRG / LKPR)" },
  { code: "BUD", icao: "LHBP", name: "Budapest Ferenc Liszt", city: "Budapest", country: "HU", display: "HU: Budapest Ferenc Liszt (BUD / LHBP)" },
  { code: "SVO", icao: "UUEE", name: "Moscow Sheremetyevo", city: "Moscow", country: "RU", display: "RU: Moscow Sheremetyevo (SVO / UUEE)" },
  { code: "DME", icao: "UUDD", name: "Moscow Domodedovo", city: "Moscow", country: "RU", display: "RU: Moscow Domodedovo (DME / UUDD)" },

  // Middle East - Complete List
  // UAE
  { code: "DXB", icao: "OMDB", name: "Dubai Intl", city: "Dubai", country: "AE", display: "AE: Dubai Intl (DXB / OMDB)" },
  { code: "DWC", icao: "OMDW", name: "Dubai Al Maktoum Intl", city: "Dubai", country: "AE", display: "AE: Dubai Al Maktoum Intl (DWC / OMDW)" },
  { code: "AUH", icao: "OMAA", name: "Abu Dhabi Intl", city: "Abu Dhabi", country: "AE", display: "AE: Abu Dhabi Intl (AUH / OMAA)" },
  { code: "SHJ", icao: "OMSJ", name: "Sharjah Intl", city: "Sharjah", country: "AE", display: "AE: Sharjah Intl (SHJ / OMSJ)" },
  { code: "RKT", icao: "OMRK", name: "Ras Al Khaimah Intl", city: "Ras Al Khaimah", country: "AE", display: "AE: Ras Al Khaimah Intl (RKT / OMRK)" },
  { code: "AAN", icao: "OMAD", name: "Al Ain Intl", city: "Al Ain", country: "AE", display: "AE: Al Ain Intl (AAN / OMAD)" },
  { code: "FJR", icao: "OMFJ", name: "Fujairah Intl", city: "Fujairah", country: "AE", display: "AE: Fujairah Intl (FJR / OMFJ)" },
  
  // Saudi Arabia
  { code: "RUH", icao: "OERK", name: "Riyadh King Khalid Intl", city: "Riyadh", country: "SA", display: "SA: Riyadh King Khalid Intl (RUH / OERK)" },
  { code: "JED", icao: "OEJN", name: "Jeddah King Abdulaziz Intl", city: "Jeddah", country: "SA", display: "SA: Jeddah King Abdulaziz Intl (JED / OEJN)" },
  { code: "DMM", icao: "OEDF", name: "Dammam King Fahd Intl", city: "Dammam", country: "SA", display: "SA: Dammam King Fahd Intl (DMM / OEDF)" },
  { code: "MED", icao: "OEMA", name: "Madinah Prince Mohammad bin Abdulaziz", city: "Madinah", country: "SA", display: "SA: Madinah Prince Mohammad bin Abdulaziz (MED / OEMA)" },
  { code: "TUU", icao: "OETB", name: "Tabuk", city: "Tabuk", country: "SA", display: "SA: Tabuk (TUU / OETB)" },
  { code: "AHB", icao: "OEAB", name: "Abha", city: "Abha", country: "SA", display: "SA: Abha (AHB / OEAB)" },
  { code: "GIZ", icao: "OEGN", name: "Jizan", city: "Jizan", country: "SA", display: "SA: Jizan (GIZ / OEGN)" },
  { code: "ELQ", icao: "OEGS", name: "Gassim", city: "Buraidah", country: "SA", display: "SA: Gassim (ELQ / OEGS)" },
  { code: "AQI", icao: "OEAO", name: "Al-Qaisumah", city: "Al-Qaisumah", country: "SA", display: "SA: Al-Qaisumah (AQI / OEAO)" },
  { code: "HOF", icao: "OEHL", name: "Hofuf Al-Ahsa", city: "Hofuf", country: "SA", display: "SA: Hofuf Al-Ahsa (HOF / OEHL)" },
  
  // Qatar
  { code: "DOH", icao: "OTHH", name: "Doha Hamad Intl", city: "Doha", country: "QA", display: "QA: Doha Hamad Intl (DOH / OTHH)" },
  
  // Oman
  { code: "MCT", icao: "OOMS", name: "Muscat Intl", city: "Muscat", country: "OM", display: "OM: Muscat Intl (MCT / OOMS)" },
  { code: "SLL", icao: "OOSA", name: "Salalah", city: "Salalah", country: "OM", display: "OM: Salalah (SLL / OOSA)" },
  
  // Kuwait
  { code: "KWI", icao: "OKBK", name: "Kuwait Intl", city: "Kuwait City", country: "KW", display: "KW: Kuwait Intl (KWI / OKBK)" },
  
  // Bahrain
  { code: "BAH", icao: "OBBI", name: "Bahrain Intl", city: "Manama", country: "BH", display: "BH: Bahrain Intl (BAH / OBBI)" },
  
  // Israel
  { code: "TLV", icao: "LLBG", name: "Tel Aviv Ben Gurion", city: "Tel Aviv", country: "IL", display: "IL: Tel Aviv Ben Gurion (TLV / LLBG)" },
  { code: "VDA", icao: "LLOV", name: "Ovda", city: "Ovda", country: "IL", display: "IL: Ovda (VDA / LLOV)" },
  { code: "ETH", icao: "LLET", name: "Eilat Ramon", city: "Eilat", country: "IL", display: "IL: Eilat Ramon (ETH / LLET)" },
  
  // Jordan
  { code: "AMM", icao: "OJAI", name: "Amman Queen Alia", city: "Amman", country: "JO", display: "JO: Amman Queen Alia (AMM / OJAI)" },
  { code: "AQJ", icao: "OJAQ", name: "Aqaba King Hussein", city: "Aqaba", country: "JO", display: "JO: Aqaba King Hussein (AQJ / OJAQ)" },
  
  // Lebanon
  { code: "BEY", icao: "OLBA", name: "Beirut Rafic Hariri", city: "Beirut", country: "LB", display: "LB: Beirut Rafic Hariri (BEY / OLBA)" },
  
  // Iraq
  { code: "BGW", icao: "ORBI", name: "Baghdad Intl", city: "Baghdad", country: "IQ", display: "IQ: Baghdad Intl (BGW / ORBI)" },
  { code: "EBL", icao: "ORER", name: "Erbil Intl", city: "Erbil", country: "IQ", display: "IQ: Erbil Intl (EBL / ORER)" },
  { code: "BSR", icao: "ORMM", name: "Basra Intl", city: "Basra", country: "IQ", display: "IQ: Basra Intl (BSR / ORMM)" },
  
  // Iran
  { code: "IKA", icao: "OIIE", name: "Tehran Imam Khomeini Intl", city: "Tehran", country: "IR", display: "IR: Tehran Imam Khomeini Intl (IKA / OIIE)" },
  { code: "THR", icao: "OIII", name: "Tehran Mehrabad", city: "Tehran", country: "IR", display: "IR: Tehran Mehrabad (THR / OIII)" },
  { code: "KIH", icao: "OIKK", name: "Kish Island", city: "Kish Island", country: "IR", display: "IR: Kish Island (KIH / OIKK)" },
  { code: "MHD", icao: "OIMM", name: "Mashhad Intl", city: "Mashhad", country: "IR", display: "IR: Mashhad Intl (MHD / OIMM)" },
  { code: "IFN", icao: "OIFM", name: "Isfahan Shahid Beheshti Intl", city: "Isfahan", country: "IR", display: "IR: Isfahan Shahid Beheshti Intl (IFN / OIFM)" },
  { code: "SYZ", icao: "OISS", name: "Shiraz Shahid Dastgheib Intl", city: "Shiraz", country: "IR", display: "IR: Shiraz Shahid Dastgheib Intl (SYZ / OISS)" },
  
  // Yemen
  { code: "ADE", icao: "OYAA", name: "Aden Intl", city: "Aden", country: "YE", display: "YE: Aden Intl (ADE / OYAA)" },
  { code: "SAH", icao: "OYSN", name: "Sana'a Intl", city: "Sana'a", country: "YE", display: "YE: Sana'a Intl (SAH / OYSN)" },

  // Asia - Complete List
  // India
  { code: "DEL", icao: "VIDP", name: "New Delhi Indira Gandhi Intl", city: "New Delhi", country: "IN", display: "IN: New Delhi Indira Gandhi Intl (DEL / VIDP)" },
  { code: "BOM", icao: "VABB", name: "Mumbai Chhatrapati Shivaji", city: "Mumbai", country: "IN", display: "IN: Mumbai Chhatrapati Shivaji (BOM / VABB)" },
  { code: "BLR", icao: "VOBL", name: "Bangalore Kempegowda Intl", city: "Bangalore", country: "IN", display: "IN: Bangalore Kempegowda Intl (BLR / VOBL)" },
  { code: "MAA", icao: "VOMM", name: "Chennai", city: "Chennai", country: "IN", display: "IN: Chennai (MAA / VOMM)" },
  { code: "HYD", icao: "VOHS", name: "Hyderabad Rajiv Gandhi", city: "Hyderabad", country: "IN", display: "IN: Hyderabad Rajiv Gandhi (HYD / VOHS)" },
  { code: "CCU", icao: "VECC", name: "Kolkata Netaji Subhas Chandra Bose", city: "Kolkata", country: "IN", display: "IN: Kolkata Netaji Subhas Chandra Bose (CCU / VECC)" },
  { code: "GOI", icao: "VAGO", name: "Goa Dabolim", city: "Goa", country: "IN", display: "IN: Goa Dabolim (GOI / VAGO)" },
  { code: "COK", icao: "VOCI", name: "Kochi Cochin Intl", city: "Kochi", country: "IN", display: "IN: Kochi Cochin Intl (COK / VOCI)" },
  { code: "AMD", icao: "VAAH", name: "Ahmedabad Sardar Vallabhbhai Patel", city: "Ahmedabad", country: "IN", display: "IN: Ahmedabad Sardar Vallabhbhai Patel (AMD / VAAH)" },
  { code: "PNQ", icao: "VAPO", name: "Pune", city: "Pune", country: "IN", display: "IN: Pune (PNQ / VAPO)" },
  { code: "JAI", icao: "VIJP", name: "Jaipur", city: "Jaipur", country: "IN", display: "IN: Jaipur (JAI / VIJP)" },
  { code: "IXC", icao: "VOCI", name: "Chandigarh", city: "Chandigarh", country: "IN", display: "IN: Chandigarh (IXC / VOCI)" },
  { code: "LKO", icao: "VILK", name: "Lucknow Chaudhary Charan Singh", city: "Lucknow", country: "IN", display: "IN: Lucknow Chaudhary Charan Singh (LKO / VILK)" },
  { code: "TRV", icao: "VOTV", name: "Trivandrum", city: "Trivandrum", country: "IN", display: "IN: Trivandrum (TRV / VOTV)" },
  { code: "BBI", icao: "VEBS", name: "Bhubaneswar", city: "Bhubaneswar", country: "IN", display: "IN: Bhubaneswar (BBI / VEBS)" },
  { code: "VNS", icao: "VEBN", name: "Varanasi", city: "Varanasi", country: "IN", display: "IN: Varanasi (VNS / VEBN)" },
  { code: "IXB", icao: "VEBD", name: "Bagdogra", city: "Bagdogra", country: "IN", display: "IN: Bagdogra (IXB / VEBD)" },
  { code: "GAU", icao: "VEGT", name: "Guwahati Lokpriya Gopinath Bordoloi", city: "Guwahati", country: "IN", display: "IN: Guwahati Lokpriya Gopinath Bordoloi (GAU / VEGT)" },
  { code: "IMF", icao: "VEIM", name: "Imphal", city: "Imphal", country: "IN", display: "IN: Imphal (IMF / VEIM)" },
  { code: "IXJ", icao: "VIJU", name: "Jammu", city: "Jammu", country: "IN", display: "IN: Jammu (IXJ / VIJU)" },
  { code: "SXR", icao: "VISR", name: "Srinagar", city: "Srinagar", country: "IN", display: "IN: Srinagar (SXR / VISR)" },
  { code: "IXL", icao: "VILH", name: "Leh Kushok Bakula Rimpochee", city: "Leh", country: "IN", display: "IN: Leh Kushok Bakula Rimpochee (IXL / VILH)" },
  { code: "IXU", icao: "VAUD", name: "Aurangabad", city: "Aurangabad", country: "IN", display: "IN: Aurangabad (IXU / VAUD)" },
  { code: "NAG", icao: "VANP", name: "Nagpur Dr. Babasaheb Ambedkar", city: "Nagpur", country: "IN", display: "IN: Nagpur Dr. Babasaheb Ambedkar (NAG / VANP)" },
  { code: "UDR", icao: "VAUD", name: "Udaipur Maharana Pratap", city: "Udaipur", country: "IN", display: "IN: Udaipur Maharana Pratap (UDR / VAUD)" },
  { code: "JDH", icao: "VIJO", name: "Jodhpur", city: "Jodhpur", country: "IN", display: "IN: Jodhpur (JDH / VIJO)" },
  
  // China
  { code: "PEK", icao: "ZBAA", name: "Beijing Capital Intl", city: "Beijing", country: "CN", display: "CN: Beijing Capital Intl (PEK / ZBAA)" },
  { code: "PKX", icao: "ZBAD", name: "Beijing Daxing Intl", city: "Beijing", country: "CN", display: "CN: Beijing Daxing Intl (PKX / ZBAD)" },
  { code: "PVG", icao: "ZSPD", name: "Shanghai Pudong Intl", city: "Shanghai", country: "CN", display: "CN: Shanghai Pudong Intl (PVG / ZSPD)" },
  { code: "SHA", icao: "ZSSS", name: "Shanghai Hongqiao Intl", city: "Shanghai", country: "CN", display: "CN: Shanghai Hongqiao Intl (SHA / ZSSS)" },
  { code: "CAN", icao: "ZGGG", name: "Guangzhou Baiyun Intl", city: "Guangzhou", country: "CN", display: "CN: Guangzhou Baiyun Intl (CAN / ZGGG)" },
  { code: "SZX", icao: "ZGSZ", name: "Shenzhen Bao'an Intl", city: "Shenzhen", country: "CN", display: "CN: Shenzhen Bao'an Intl (SZX / ZGSZ)" },
  { code: "CTU", icao: "ZUUU", name: "Chengdu Shuangliu Intl", city: "Chengdu", country: "CN", display: "CN: Chengdu Shuangliu Intl (CTU / ZUUU)" },
  { code: "KMG", icao: "ZPPP", name: "Kunming Changshui Intl", city: "Kunming", country: "CN", display: "CN: Kunming Changshui Intl (KMG / ZPPP)" },
  { code: "XIY", icao: "ZLXY", name: "Xi'an Xianyang Intl", city: "Xi'an", country: "CN", display: "CN: Xi'an Xianyang Intl (XIY / ZLXY)" },
  { code: "CKG", icao: "ZUCK", name: "Chongqing Jiangbei Intl", city: "Chongqing", country: "CN", display: "CN: Chongqing Jiangbei Intl (CKG / ZUCK)" },
  { code: "HGH", icao: "ZSHC", name: "Hangzhou Xiaoshan Intl", city: "Hangzhou", country: "CN", display: "CN: Hangzhou Xiaoshan Intl (HGH / ZSHC)" },
  { code: "NKG", icao: "ZSNJ", name: "Nanjing Lukou Intl", city: "Nanjing", country: "CN", display: "CN: Nanjing Lukou Intl (NKG / ZSNJ)" },
  { code: "WUH", icao: "ZHHH", name: "Wuhan Tianhe Intl", city: "Wuhan", country: "CN", display: "CN: Wuhan Tianhe Intl (WUH / ZHHH)" },
  { code: "CSX", icao: "ZSCN", name: "Changsha Huanghua Intl", city: "Changsha", country: "CN", display: "CN: Changsha Huanghua Intl (CSX / ZSCN)" },
  { code: "FOC", icao: "ZSFZ", name: "Fuzhou Changle Intl", city: "Fuzhou", country: "CN", display: "CN: Fuzhou Changle Intl (FOC / ZSFZ)" },
  { code: "XMN", icao: "ZSAM", name: "Xiamen Gaoqi Intl", city: "Xiamen", country: "CN", display: "CN: Xiamen Gaoqi Intl (XMN / ZSAM)" },
  { code: "TAO", icao: "ZSQD", name: "Qingdao Liuting Intl", city: "Qingdao", country: "CN", display: "CN: Qingdao Liuting Intl (TAO / ZSQD)" },
  { code: "DLC", icao: "ZYTL", name: "Dalian Zhoushuizi Intl", city: "Dalian", country: "CN", display: "CN: Dalian Zhoushuizi Intl (DLC / ZYTL)" },
  { code: "SHE", icao: "ZYTX", name: "Shenyang Taoxian Intl", city: "Shenyang", country: "CN", display: "CN: Shenyang Taoxian Intl (SHE / ZYTX)" },
  { code: "HRB", icao: "ZYHB", name: "Harbin Taiping Intl", city: "Harbin", country: "CN", display: "CN: Harbin Taiping Intl (HRB / ZYHB)" },
  
  // Japan
  { code: "NRT", icao: "RJAA", name: "Tokyo Narita", city: "Tokyo", country: "JP", display: "JP: Tokyo Narita (NRT / RJAA)" },
  { code: "HND", icao: "RJTT", name: "Tokyo Haneda", city: "Tokyo", country: "JP", display: "JP: Tokyo Haneda (HND / RJTT)" },
  { code: "KIX", icao: "RJBB", name: "Osaka Kansai", city: "Osaka", country: "JP", display: "JP: Osaka Kansai (KIX / RJBB)" },
  { code: "ITM", icao: "RJOO", name: "Osaka Itami", city: "Osaka", country: "JP", display: "JP: Osaka Itami (ITM / RJOO)" },
  { code: "NGO", icao: "RJGG", name: "Nagoya Chubu Centrair", city: "Nagoya", country: "JP", display: "JP: Nagoya Chubu Centrair (NGO / RJGG)" },
  { code: "FUK", icao: "RJFF", name: "Fukuoka", city: "Fukuoka", country: "JP", display: "JP: Fukuoka (FUK / RJFF)" },
  { code: "CTS", icao: "RJCC", name: "Sapporo New Chitose", city: "Sapporo", country: "JP", display: "JP: Sapporo New Chitose (CTS / RJCC)" },
  { code: "OKA", icao: "ROAH", name: "Okinawa Naha", city: "Okinawa", country: "JP", display: "JP: Okinawa Naha (OKA / ROAH)" },
  { code: "KMQ", icao: "RJFT", name: "Komatsu", city: "Komatsu", country: "JP", display: "JP: Komatsu (KMQ / RJFT)" },
  { code: "HIJ", icao: "RJOA", name: "Hiroshima", city: "Hiroshima", country: "JP", display: "JP: Hiroshima (HIJ / RJOA)" },
  { code: "TAK", icao: "RJOT", name: "Takamatsu", city: "Takamatsu", country: "JP", display: "JP: Takamatsu (TAK / RJOT)" },
  { code: "KOJ", icao: "RJFK", name: "Kagoshima", city: "Kagoshima", country: "JP", display: "JP: Kagoshima (KOJ / RJFK)" },
  { code: "NGS", icao: "RJFU", name: "Nagasaki", city: "Nagasaki", country: "JP", display: "JP: Nagasaki (NGS / RJFU)" },
  { code: "MYJ", icao: "RJOM", name: "Matsuyama", city: "Matsuyama", country: "JP", display: "JP: Matsuyama (MYJ / RJOM)" },
  { code: "AOJ", icao: "RJSA", name: "Aomori", city: "Aomori", country: "JP", display: "JP: Aomori (AOJ / RJSA)" },
  { code: "SDJ", icao: "RJSS", name: "Sendai", city: "Sendai", country: "JP", display: "JP: Sendai (SDJ / RJSS)" },
  
  // South Korea
  { code: "ICN", icao: "RKSI", name: "Seoul Incheon Intl", city: "Seoul", country: "KR", display: "KR: Seoul Incheon Intl (ICN / RKSI)" },
  { code: "GMP", icao: "RKSS", name: "Seoul Gimpo Intl", city: "Seoul", country: "KR", display: "KR: Seoul Gimpo Intl (GMP / RKSS)" },
  { code: "PUS", icao: "RKPK", name: "Busan Gimhae Intl", city: "Busan", country: "KR", display: "KR: Busan Gimhae Intl (PUS / RKPK)" },
  { code: "CJU", icao: "RKPC", name: "Jeju Intl", city: "Jeju", country: "KR", display: "KR: Jeju Intl (CJU / RKPC)" },
  { code: "TAE", icao: "RKTN", name: "Daegu Intl", city: "Daegu", country: "KR", display: "KR: Daegu Intl (TAE / RKTN)" },
  
  // Thailand
  { code: "BKK", icao: "VTBS", name: "Bangkok Suvarnabhumi", city: "Bangkok", country: "TH", display: "TH: Bangkok Suvarnabhumi (BKK / VTBS)" },
  { code: "DMK", icao: "VTBD", name: "Bangkok Don Mueang", city: "Bangkok", country: "TH", display: "TH: Bangkok Don Mueang (DMK / VTBD)" },
  { code: "HKT", icao: "VTSP", name: "Phuket Intl", city: "Phuket", country: "TH", display: "TH: Phuket Intl (HKT / VTSP)" },
  { code: "CNX", icao: "VTCC", name: "Chiang Mai Intl", city: "Chiang Mai", country: "TH", display: "TH: Chiang Mai Intl (CNX / VTCC)" },
  { code: "USM", icao: "VTSS", name: "Koh Samui", city: "Koh Samui", country: "TH", display: "TH: Koh Samui (USM / VTSS)" },
  { code: "HHQ", icao: "VTPH", name: "Hua Hin", city: "Hua Hin", country: "TH", display: "TH: Hua Hin (HHQ / VTPH)" },
  { code: "HDY", icao: "VTCT", name: "Hat Yai Intl", city: "Hat Yai", country: "TH", display: "TH: Hat Yai Intl (HDY / VTCT)" },
  { code: "KBV", icao: "VTSG", name: "Krabi", city: "Krabi", country: "TH", display: "TH: Krabi (KBV / VTSG)" },
  { code: "CEI", icao: "VTCT", name: "Chiang Rai", city: "Chiang Rai", country: "TH", display: "TH: Chiang Rai (CEI / VTCT)" },
  { code: "UTP", icao: "VTBU", name: "U-Tapao Pattaya", city: "Pattaya", country: "TH", display: "TH: U-Tapao Pattaya (UTP / VTBU)" },
  
  // Malaysia
  { code: "KUL", icao: "WMKK", name: "Kuala Lumpur Intl", city: "Kuala Lumpur", country: "MY", display: "MY: Kuala Lumpur Intl (KUL / WMKK)" },
  { code: "SZB", icao: "WMSA", name: "Kuala Lumpur Subang", city: "Kuala Lumpur", country: "MY", display: "MY: Kuala Lumpur Subang (SZB / WMSA)" },
  { code: "PEN", icao: "WMKP", name: "Penang Intl", city: "Penang", country: "MY", display: "MY: Penang Intl (PEN / WMKP)" },
  { code: "JHB", icao: "WMKJ", name: "Johor Bahru Senai", city: "Johor Bahru", country: "MY", display: "MY: Johor Bahru Senai (JHB / WMKJ)" },
  { code: "KCH", icao: "WBGG", name: "Kuching Intl", city: "Kuching", country: "MY", display: "MY: Kuching Intl (KCH / WBGG)" },
  { code: "BKI", icao: "WBKK", name: "Kota Kinabalu Intl", city: "Kota Kinabalu", country: "MY", display: "MY: Kota Kinabalu Intl (BKI / WBKK)" },
  { code: "LGK", icao: "WMKL", name: "Langkawi Intl", city: "Langkawi", country: "MY", display: "MY: Langkawi Intl (LGK / WMKL)" },
  
  // Singapore
  { code: "SIN", icao: "WSSS", name: "Singapore Changi", city: "Singapore", country: "SG", display: "SG: Singapore Changi (SIN / WSSS)" },
  { code: "XSP", icao: "WSSL", name: "Singapore Seletar", city: "Singapore", country: "SG", display: "SG: Singapore Seletar (XSP / WSSL)" },
  
  // Indonesia
  { code: "CGK", icao: "WIII", name: "Jakarta Soekarno-Hatta", city: "Jakarta", country: "ID", display: "ID: Jakarta Soekarno-Hatta (CGK / WIII)" },
  { code: "DPS", icao: "WADD", name: "Bali Ngurah Rai", city: "Bali", country: "ID", display: "ID: Bali Ngurah Rai (DPS / WADD)" },
  { code: "SUB", icao: "WARR", name: "Surabaya Juanda", city: "Surabaya", country: "ID", display: "ID: Surabaya Juanda (SUB / WARR)" },
  { code: "UPG", icao: "WAAA", name: "Makassar Sultan Hasanuddin", city: "Makassar", country: "ID", display: "ID: Makassar Sultan Hasanuddin (UPG / WAAA)" },
  { code: "BDO", icao: "WICC", name: "Bandung Husein Sastranegara", city: "Bandung", country: "ID", display: "ID: Bandung Husein Sastranegara (BDO / WICC)" },
  { code: "SOC", icao: "WAHI", name: "Solo Adisumarmo", city: "Solo", country: "ID", display: "ID: Solo Adisumarmo (SOC / WAHI)" },
  { code: "JOG", icao: "WARJ", name: "Yogyakarta Adisucipto", city: "Yogyakarta", country: "ID", display: "ID: Yogyakarta Adisucipto (JOG / WARJ)" },
  { code: "MDC", icao: "WIIM", name: "Manado Sam Ratulangi", city: "Manado", country: "ID", display: "ID: Manado Sam Ratulangi (MDC / WIIM)" },
  { code: "BTH", icao: "WIDD", name: "Batam Hang Nadim", city: "Batam", country: "ID", display: "ID: Batam Hang Nadim (BTH / WIDD)" },
  { code: "PKU", icao: "WIBB", name: "Pekanbaru Sultan Syarif Kasim II", city: "Pekanbaru", country: "ID", display: "ID: Pekanbaru Sultan Syarif Kasim II (PKU / WIBB)" },
  { code: "PLM", icao: "WIPP", name: "Palembang Sultan Mahmud Badaruddin II", city: "Palembang", country: "ID", display: "ID: Palembang Sultan Mahmud Badaruddin II (PLM / WIPP)" },
  { code: "BPN", icao: "WALL", name: "Balikpapan Sepinggan", city: "Balikpapan", country: "ID", display: "ID: Balikpapan Sepinggan (BPN / WALL)" },
  { code: "LOP", icao: "WRRL", name: "Lombok Praya Intl", city: "Lombok", country: "ID", display: "ID: Lombok Praya Intl (LOP / WRRL)" },
  
  // Philippines
  { code: "MNL", icao: "RPLL", name: "Manila Ninoy Aquino Intl", city: "Manila", country: "PH", display: "PH: Manila Ninoy Aquino Intl (MNL / RPLL)" },
  { code: "CEB", icao: "RPVM", name: "Cebu Mactan-Cebu Intl", city: "Cebu", country: "PH", display: "PH: Cebu Mactan-Cebu Intl (CEB / RPVM)" },
  { code: "DVO", icao: "RPMD", name: "Davao Francisco Bangoy Intl", city: "Davao", country: "PH", display: "PH: Davao Francisco Bangoy Intl (DVO / RPMD)" },
  { code: "CRK", icao: "RPLC", name: "Clark Intl", city: "Clark", country: "PH", display: "PH: Clark Intl (CRK / RPLC)" },
  { code: "ILO", icao: "RPVI", name: "Iloilo Intl", city: "Iloilo", country: "PH", display: "PH: Iloilo Intl (ILO / RPVI)" },
  { code: "KLO", icao: "RPVK", name: "Kalibo Intl", city: "Kalibo", country: "PH", display: "PH: Kalibo Intl (KLO / RPVK)" },
  { code: "TAG", icao: "RPVT", name: "Tagbilaran", city: "Tagbilaran", country: "PH", display: "PH: Tagbilaran (TAG / RPVT)" },
  { code: "MPH", icao: "RPVP", name: "Caticlan Malay", city: "Boracay", country: "PH", display: "PH: Caticlan Malay (MPH / RPVP)" },
  { code: "BCD", icao: "RPVB", name: "Bacolod-Silay Intl", city: "Bacolod", country: "PH", display: "PH: Bacolod-Silay Intl (BCD / RPVB)" },
  { code: "PPS", icao: "RPVP", name: "Puerto Princesa", city: "Puerto Princesa", country: "PH", display: "PH: Puerto Princesa (PPS / RPVP)" },
  
  // Vietnam
  { code: "HAN", icao: "VVNB", name: "Hanoi Noi Bai Intl", city: "Hanoi", country: "VN", display: "VN: Hanoi Noi Bai Intl (HAN / VVNB)" },
  { code: "SGN", icao: "VVTS", name: "Ho Chi Minh City Tan Son Nhat", city: "Ho Chi Minh City", country: "VN", display: "VN: Ho Chi Minh City Tan Son Nhat (SGN / VVTS)" },
  { code: "DAD", icao: "VVDN", name: "Da Nang Intl", city: "Da Nang", country: "VN", display: "VN: Da Nang Intl (DAD / VVDN)" },
  { code: "CXR", icao: "VVCR", name: "Cam Ranh Intl", city: "Nha Trang", country: "VN", display: "VN: Cam Ranh Intl (CXR / VVCR)" },
  { code: "PQC", icao: "VVPQ", name: "Phu Quoc Intl", city: "Phu Quoc", country: "VN", display: "VN: Phu Quoc Intl (PQC / VVPQ)" },
  { code: "HUI", icao: "VVPB", name: "Hue Phu Bai Intl", city: "Hue", country: "VN", display: "VN: Hue Phu Bai Intl (HUI / VVPB)" },
  { code: "VII", icao: "VVVH", name: "Vinh", city: "Vinh", country: "VN", display: "VN: Vinh (VII / VVVH)" },
  { code: "DLI", icao: "VVDL", name: "Dalat Lien Khuong", city: "Dalat", country: "VN", display: "VN: Dalat Lien Khuong (DLI / VVDL)" },
  
  // Taiwan
  { code: "TPE", icao: "RCTP", name: "Taipei Taoyuan", city: "Taipei", country: "TW", display: "TW: Taipei Taoyuan (TPE / RCTP)" },
  { code: "TSA", icao: "RCSS", name: "Taipei Songshan", city: "Taipei", country: "TW", display: "TW: Taipei Songshan (TSA / RCSS)" },
  { code: "KHH", icao: "RCKH", name: "Kaohsiung Intl", city: "Kaohsiung", country: "TW", display: "TW: Kaohsiung Intl (KHH / RCKH)" },
  { code: "RMQ", icao: "RCMQ", name: "Taichung", city: "Taichung", country: "TW", display: "TW: Taichung (RMQ / RCMQ)" },
  { code: "TNN", icao: "RCNN", name: "Tainan", city: "Tainan", country: "TW", display: "TW: Tainan (TNN / RCNN)" },
  
  // Hong Kong & Macau
  { code: "HKG", icao: "VHHH", name: "Hong Kong Intl", city: "Hong Kong", country: "HK", display: "HK: Hong Kong Intl (HKG / VHHH)" },
  { code: "MFM", icao: "VMMC", name: "Macau Intl", city: "Macau", country: "MO", display: "MO: Macau Intl (MFM / VMMC)" },
  
  // Sri Lanka
  { code: "CMB", icao: "VCBI", name: "Colombo Bandaranaike Intl", city: "Colombo", country: "LK", display: "LK: Colombo Bandaranaike Intl (CMB / VCBI)" },
  { code: "RML", icao: "VCRI", name: "Colombo Ratmalana", city: "Colombo", country: "LK", display: "LK: Colombo Ratmalana (RML / VCRI)" },
  { code: "HRI", icao: "VCCJ", name: "Hambantota Mattala Rajapaksa", city: "Hambantota", country: "LK", display: "LK: Hambantota Mattala Rajapaksa (HRI / VCCJ)" },
  
  // Maldives
  { code: "MLE", icao: "VRMM", name: "Malé Velana Intl", city: "Malé", country: "MV", display: "MV: Malé Velana Intl (MLE / VRMM)" },
  { code: "GAN", icao: "VRMG", name: "Gan Intl", city: "Gan", country: "MV", display: "MV: Gan Intl (GAN / VRMG)" },
  
  // Nepal
  { code: "KTM", icao: "VNKT", name: "Kathmandu Tribhuvan Intl", city: "Kathmandu", country: "NP", display: "NP: Kathmandu Tribhuvan Intl (KTM / VNKT)" },
  { code: "PKR", icao: "VNPK", name: "Pokhara", city: "Pokhara", country: "NP", display: "NP: Pokhara (PKR / VNPK)" },
  
  // Pakistan
  { code: "KHI", icao: "OPKC", name: "Karachi Jinnah Intl", city: "Karachi", country: "PK", display: "PK: Karachi Jinnah Intl (KHI / OPKC)" },
  { code: "LHE", icao: "OPLA", name: "Lahore Allama Iqbal Intl", city: "Lahore", country: "PK", display: "PK: Lahore Allama Iqbal Intl (LHE / OPLA)" },
  { code: "ISB", icao: "OPRN", name: "Islamabad Intl", city: "Islamabad", country: "PK", display: "PK: Islamabad Intl (ISB / OPRN)" },
  { code: "PEW", icao: "OPPS", name: "Peshawar Bacha Khan Intl", city: "Peshawar", country: "PK", display: "PK: Peshawar Bacha Khan Intl (PEW / OPPS)" },
  
  // Bangladesh
  { code: "DAC", icao: "VGHS", name: "Dhaka Hazrat Shahjalal Intl", city: "Dhaka", country: "BD", display: "BD: Dhaka Hazrat Shahjalal Intl (DAC / VGHS)" },
  { code: "CGP", icao: "VGEG", name: "Chittagong Shah Amanat Intl", city: "Chittagong", country: "BD", display: "BD: Chittagong Shah Amanat Intl (CGP / VGEG)" },
  
  // Myanmar
  { code: "RGN", icao: "VYYY", name: "Yangon Intl", city: "Yangon", country: "MM", display: "MM: Yangon Intl (RGN / VYYY)" },
  { code: "MDL", icao: "VYMD", name: "Mandalay Intl", city: "Mandalay", country: "MM", display: "MM: Mandalay Intl (MDL / VYMD)" },
  { code: "NYU", icao: "VYBG", name: "Bagan Nyaung U", city: "Bagan", country: "MM", display: "MM: Bagan Nyaung U (NYU / VYBG)" },
  
  // Cambodia
  { code: "PNH", icao: "VDPP", name: "Phnom Penh Intl", city: "Phnom Penh", country: "KH", display: "KH: Phnom Penh Intl (PNH / VDPP)" },
  { code: "REP", icao: "VDSR", name: "Siem Reap Angkor Intl", city: "Siem Reap", country: "KH", display: "KH: Siem Reap Angkor Intl (REP / VDSR)" },
  
  // Laos
  { code: "VTE", icao: "VLVT", name: "Vientiane Wattay Intl", city: "Vientiane", country: "LA", display: "LA: Vientiane Wattay Intl (VTE / VLVT)" },
  { code: "LPQ", icao: "VLLB", name: "Luang Prabang Intl", city: "Luang Prabang", country: "LA", display: "LA: Luang Prabang Intl (LPQ / VLLB)" },
  
  // Brunei
  { code: "BWN", icao: "WBSB", name: "Brunei Intl", city: "Bandar Seri Begawan", country: "BN", display: "BN: Brunei Intl (BWN / WBSB)" },

  // South America - Complete List
  // Brazil
  { code: "GRU", icao: "SBGR", name: "São Paulo Guarulhos", city: "São Paulo", country: "BR", display: "BR: São Paulo Guarulhos (GRU / SBGR)" },
  { code: "GIG", icao: "SBGL", name: "Rio de Janeiro Galeão", city: "Rio de Janeiro", country: "BR", display: "BR: Rio de Janeiro Galeão (GIG / SBGL)" },
  { code: "CGH", icao: "SBSP", name: "São Paulo Congonhas", city: "São Paulo", country: "BR", display: "BR: São Paulo Congonhas (CGH / SBSP)" },
  { code: "BSB", icao: "SBBR", name: "Brasília Intl", city: "Brasília", country: "BR", display: "BR: Brasília Intl (BSB / SBBR)" },
  { code: "SDU", icao: "SBRJ", name: "Rio de Janeiro Santos Dumont", city: "Rio de Janeiro", country: "BR", display: "BR: Rio de Janeiro Santos Dumont (SDU / SBRJ)" },
  { code: "FOR", icao: "SBFZ", name: "Fortaleza Pinto Martins", city: "Fortaleza", country: "BR", display: "BR: Fortaleza Pinto Martins (FOR / SBFZ)" },
  { code: "REC", icao: "SBRF", name: "Recife Guararapes", city: "Recife", country: "BR", display: "BR: Recife Guararapes (REC / SBRF)" },
  { code: "SSA", icao: "SBSV", name: "Salvador Deputado Magalhães", city: "Salvador", country: "BR", display: "BR: Salvador Deputado Magalhães (SSA / SBSV)" },
  { code: "CWB", icao: "SBCT", name: "Curitiba Afonso Pena", city: "Curitiba", country: "BR", display: "BR: Curitiba Afonso Pena (CWB / SBCT)" },
  { code: "POA", icao: "SBPA", name: "Porto Alegre Salgado Filho", city: "Porto Alegre", country: "BR", display: "BR: Porto Alegre Salgado Filho (POA / SBPA)" },
  { code: "BEL", icao: "SBBE", name: "Belém Val de Cans", city: "Belém", country: "BR", display: "BR: Belém Val de Cans (BEL / SBBE)" },
  { code: "MAO", icao: "SBEG", name: "Manaus Eduardo Gomes", city: "Manaus", country: "BR", display: "BR: Manaus Eduardo Gomes (MAO / SBEG)" },
  { code: "VCP", icao: "SBKP", name: "Campinas Viracopos", city: "Campinas", country: "BR", display: "BR: Campinas Viracopos (VCP / SBKP)" },
  { code: "FLN", icao: "SBFL", name: "Florianópolis Hercílio Luz", city: "Florianópolis", country: "BR", display: "BR: Florianópolis Hercílio Luz (FLN / SBFL)" },
  { code: "NAT", icao: "SBSG", name: "Natal São Gonçalo do Amarante", city: "Natal", country: "BR", display: "BR: Natal São Gonçalo do Amarante (NAT / SBSG)" },
  { code: "CGB", icao: "SBCY", name: "Cuiabá Marechal Rondon", city: "Cuiabá", country: "BR", display: "BR: Cuiabá Marechal Rondon (CGB / SBCY)" },
  { code: "VIX", icao: "SBVT", name: "Vitória Eurico Sales", city: "Vitória", country: "BR", display: "BR: Vitória Eurico Sales (VIX / SBVT)" },
  
  // Argentina
  { code: "EZE", icao: "SAEZ", name: "Buenos Aires Ezeiza", city: "Buenos Aires", country: "AR", display: "AR: Buenos Aires Ezeiza (EZE / SAEZ)" },
  { code: "AEP", icao: "SABE", name: "Buenos Aires Aeroparque", city: "Buenos Aires", country: "AR", display: "AR: Buenos Aires Aeroparque (AEP / SABE)" },
  { code: "COR", icao: "SACO", name: "Córdoba Pajas Blancas", city: "Córdoba", country: "AR", display: "AR: Córdoba Pajas Blancas (COR / SACO)" },
  { code: "MDZ", icao: "SAME", name: "Mendoza El Plumerillo", city: "Mendoza", country: "AR", display: "AR: Mendoza El Plumerillo (MDZ / SAME)" },
  { code: "IGR", icao: "SARI", name: "Iguazú Intl", city: "Iguazú", country: "AR", display: "AR: Iguazú Intl (IGR / SARI)" },
  { code: "BRC", icao: "SAZS", name: "San Carlos de Bariloche", city: "Bariloche", country: "AR", display: "AR: San Carlos de Bariloche (BRC / SAZS)" },
  { code: "USH", icao: "SAWH", name: "Ushuaia Malvinas Argentinas", city: "Ushuaia", country: "AR", display: "AR: Ushuaia Malvinas Argentinas (USH / SAWH)" },
  { code: "SLA", icao: "SASA", name: "Salta Martín Miguel de Güemes", city: "Salta", country: "AR", display: "AR: Salta Martín Miguel de Güemes (SLA / SASA)" },
  
  // Chile
  { code: "SCL", icao: "SCEL", name: "Santiago Arturo Merino Benítez", city: "Santiago", country: "CL", display: "CL: Santiago Arturo Merino Benítez (SCL / SCEL)" },
  { code: "IPC", icao: "SCFA", name: "Easter Island Mataveri", city: "Easter Island", country: "CL", display: "CL: Easter Island Mataveri (IPC / SCFA)" },
  { code: "PUQ", icao: "SCCI", name: "Punta Arenas Carlos Ibáñez", city: "Punta Arenas", country: "CL", display: "CL: Punta Arenas Carlos Ibáñez (PUQ / SCCI)" },
  { code: "ANF", icao: "SCFA", name: "Antofagasta Cerro Moreno", city: "Antofagasta", country: "CL", display: "CL: Antofagasta Cerro Moreno (ANF / SCFA)" },
  { code: "CCP", icao: "SCIE", name: "Concepción Carriel Sur", city: "Concepción", country: "CL", display: "CL: Concepción Carriel Sur (CCP / SCIE)" },
  
  // Colombia
  { code: "BOG", icao: "SKBO", name: "Bogotá El Dorado", city: "Bogotá", country: "CO", display: "CO: Bogotá El Dorado (BOG / SKBO)" },
  { code: "MDE", icao: "SKRG", name: "Medellín José María Córdova", city: "Medellín", country: "CO", display: "CO: Medellín José María Córdova (MDE / SKRG)" },
  { code: "CLO", icao: "SKCL", name: "Cali Alfonso Bonilla Aragón", city: "Cali", country: "CO", display: "CO: Cali Alfonso Bonilla Aragón (CLO / SKCL)" },
  { code: "CTG", icao: "SKCG", name: "Cartagena Rafael Núñez", city: "Cartagena", country: "CO", display: "CO: Cartagena Rafael Núñez (CTG / SKCG)" },
  { code: "BAQ", icao: "SKBQ", name: "Barranquilla Ernesto Cortissoz", city: "Barranquilla", country: "CO", display: "CO: Barranquilla Ernesto Cortissoz (BAQ / SKBQ)" },
  
  // Peru
  { code: "LIM", icao: "SPJC", name: "Lima Jorge Chávez", city: "Lima", country: "PE", display: "PE: Lima Jorge Chávez (LIM / SPJC)" },
  { code: "CUZ", icao: "SPZO", name: "Cusco Alejandro Velasco Astete", city: "Cusco", country: "PE", display: "PE: Cusco Alejandro Velasco Astete (CUZ / SPZO)" },
  { code: "AQP", icao: "SPQU", name: "Arequipa Rodríguez Ballón", city: "Arequipa", country: "PE", display: "PE: Arequipa Rodríguez Ballón (AQP / SPQU)" },
  
  // Ecuador
  { code: "UIO", icao: "SEQM", name: "Quito Mariscal Sucre", city: "Quito", country: "EC", display: "EC: Quito Mariscal Sucre (UIO / SEQM)" },
  { code: "GYE", icao: "SEGU", name: "Guayaquil José Joaquín de Olmedo", city: "Guayaquil", country: "EC", display: "EC: Guayaquil José Joaquín de Olmedo (GYE / SEGU)" },
  { code: "GPS", icao: "SEGS", name: "Galápagos Seymour", city: "Galápagos", country: "EC", display: "EC: Galápagos Seymour (GPS / SEGS)" },
  
  // Venezuela
  { code: "CCS", icao: "SVMI", name: "Caracas Simón Bolívar", city: "Caracas", country: "VE", display: "VE: Caracas Simón Bolívar (CCS / SVMI)" },
  { code: "MAR", icao: "SVMC", name: "Maracaibo La Chinita", city: "Maracaibo", country: "VE", display: "VE: Maracaibo La Chinita (MAR / SVMC)" },
  
  // Uruguay
  { code: "MVD", icao: "SUMU", name: "Montevideo Carrasco", city: "Montevideo", country: "UY", display: "UY: Montevideo Carrasco (MVD / SUMU)" },
  { code: "PDP", icao: "SULS", name: "Punta del Este Laguna del Sauce", city: "Punta del Este", country: "UY", display: "UY: Punta del Este Laguna del Sauce (PDP / SULS)" },
  
  // Paraguay
  { code: "ASU", icao: "SGAS", name: "Asunción Silvio Pettirossi", city: "Asunción", country: "PY", display: "PY: Asunción Silvio Pettirossi (ASU / SGAS)" },
  
  // Bolivia
  { code: "LPB", icao: "SLLP", name: "La Paz El Alto", city: "La Paz", country: "BO", display: "BO: La Paz El Alto (LPB / SLLP)" },
  { code: "VVI", icao: "SLVR", name: "Santa Cruz Viru Viru", city: "Santa Cruz", country: "BO", display: "BO: Santa Cruz Viru Viru (VVI / SLVR)" },
  
  // Mexico (moved from earlier)
  { code: "MEX", icao: "MMMX", name: "Mexico City Intl", city: "Mexico City", country: "MX", display: "MX: Mexico City Intl (MEX / MMMX)" },

  // Africa - Complete List
  // South Africa
  { code: "JNB", icao: "FAOR", name: "Johannesburg O.R. Tambo", city: "Johannesburg", country: "ZA", display: "ZA: Johannesburg O.R. Tambo (JNB / FAOR)" },
  { code: "CPT", icao: "FACT", name: "Cape Town Intl", city: "Cape Town", country: "ZA", display: "ZA: Cape Town Intl (CPT / FACT)" },
  { code: "DUR", icao: "FALE", name: "Durban King Shaka", city: "Durban", country: "ZA", display: "ZA: Durban King Shaka (DUR / FALE)" },
  { code: "PLZ", icao: "FAPE", name: "Port Elizabeth", city: "Port Elizabeth", country: "ZA", display: "ZA: Port Elizabeth (PLZ / FAPE)" },
  { code: "GRJ", icao: "FAGG", name: "George", city: "George", country: "ZA", display: "ZA: George (GRJ / FAGG)" },
  { code: "ELS", icao: "FAEL", name: "East London", city: "East London", country: "ZA", display: "ZA: East London (ELS / FAEL)" },
  { code: "BFN", icao: "FABL", name: "Bloemfontein", city: "Bloemfontein", country: "ZA", display: "ZA: Bloemfontein (BFN / FABL)" },
  { code: "HLA", icao: "FALA", name: "Lanseria", city: "Johannesburg", country: "ZA", display: "ZA: Lanseria (HLA / FALA)" },
  { code: "KIM", icao: "FAKM", name: "Kimberley", city: "Kimberley", country: "ZA", display: "ZA: Kimberley (KIM / FAKM)" },
  { code: "MQP", icao: "FAMM", name: "Kruger Mpumalanga", city: "Nelspruit", country: "ZA", display: "ZA: Kruger Mpumalanga (MQP / FAMM)" },
  { code: "HDS", icao: "FAHS", name: "Hoedspruit", city: "Hoedspruit", country: "ZA", display: "ZA: Hoedspruit (HDS / FAHS)" },
  { code: "SZK", icao: "FASK", name: "Skukuza", city: "Skukuza", country: "ZA", display: "ZA: Skukuza (SZK / FASK)" },
  
  // Egypt
  { code: "CAI", icao: "HECA", name: "Cairo Intl", city: "Cairo", country: "EG", display: "EG: Cairo Intl (CAI / HECA)" },
  { code: "SSH", icao: "HESH", name: "Sharm el-Sheikh", city: "Sharm el-Sheikh", country: "EG", display: "EG: Sharm el-Sheikh (SSH / HESH)" },
  { code: "HRG", icao: "HEGN", name: "Hurghada", city: "Hurghada", country: "EG", display: "EG: Hurghada (HRG / HEGN)" },
  { code: "LXR", icao: "HELX", name: "Luxor", city: "Luxor", country: "EG", display: "EG: Luxor (LXR / HELX)" },
  { code: "ASW", icao: "HESN", name: "Aswan", city: "Aswan", country: "EG", display: "EG: Aswan (ASW / HESN)" },
  { code: "HBE", icao: "HEBA", name: "Alexandria Borg El Arab", city: "Alexandria", country: "EG", display: "EG: Alexandria Borg El Arab (HBE / HEBA)" },
  
  // Morocco
  { code: "CMN", icao: "GMMN", name: "Casablanca Mohammed V", city: "Casablanca", country: "MA", display: "MA: Casablanca Mohammed V (CMN / GMMN)" },
  { code: "RAK", icao: "GMMX", name: "Marrakech Menara", city: "Marrakech", country: "MA", display: "MA: Marrakech Menara (RAK / GMMX)" },
  { code: "AGA", icao: "GMAD", name: "Agadir Al Massira", city: "Agadir", country: "MA", display: "MA: Agadir Al Massira (AGA / GMAD)" },
  { code: "FEZ", icao: "GMFF", name: "Fez Saïss", city: "Fez", country: "MA", display: "MA: Fez Saïss (FEZ / GMFF)" },
  { code: "TNG", icao: "GMTT", name: "Tangier Ibn Battouta", city: "Tangier", country: "MA", display: "MA: Tangier Ibn Battouta (TNG / GMTT)" },
  { code: "ESU", icao: "GMMI", name: "Essaouira Mogador", city: "Essaouira", country: "MA", display: "MA: Essaouira Mogador (ESU / GMMI)" },
  
  // Kenya
  { code: "NBO", icao: "HKJK", name: "Nairobi Jomo Kenyatta", city: "Nairobi", country: "KE", display: "KE: Nairobi Jomo Kenyatta (NBO / HKJK)" },
  { code: "MBA", icao: "HKMO", name: "Mombasa Moi Intl", city: "Mombasa", country: "KE", display: "KE: Mombasa Moi Intl (MBA / HKMO)" },
  { code: "WIL", icao: "HKNW", name: "Nairobi Wilson", city: "Nairobi", country: "KE", display: "KE: Nairobi Wilson (WIL / HKNW)" },
  { code: "MYD", icao: "HKML", name: "Malindi", city: "Malindi", country: "KE", display: "KE: Malindi (MYD / HKML)" },
  { code: "NUU", icao: "HKNU", name: "Nakuru", city: "Nakuru", country: "KE", display: "KE: Nakuru (NUU / HKNU)" },
  
  // Tanzania
  { code: "DAR", icao: "HTDA", name: "Dar es Salaam Julius Nyerere", city: "Dar es Salaam", country: "TZ", display: "TZ: Dar es Salaam Julius Nyerere (DAR / HTDA)" },
  { code: "JRO", icao: "HTKJ", name: "Kilimanjaro", city: "Kilimanjaro", country: "TZ", display: "TZ: Kilimanjaro (JRO / HTKJ)" },
  { code: "ZNZ", icao: "HTZA", name: "Zanzibar Abeid Amani Karume", city: "Zanzibar", country: "TZ", display: "TZ: Zanzibar Abeid Amani Karume (ZNZ / HTZA)" },
  { code: "ARK", icao: "HTAR", name: "Arusha", city: "Arusha", country: "TZ", display: "TZ: Arusha (ARK / HTAR)" },
  
  // Nigeria
  { code: "LOS", icao: "DNMM", name: "Lagos Murtala Muhammed", city: "Lagos", country: "NG", display: "NG: Lagos Murtala Muhammed (LOS / DNMM)" },
  { code: "ABV", icao: "DNAA", name: "Abuja Nnamdi Azikiwe", city: "Abuja", country: "NG", display: "NG: Abuja Nnamdi Azikiwe (ABV / DNAA)" },
  { code: "KAN", icao: "DNKN", name: "Kano Mallam Aminu", city: "Kano", country: "NG", display: "NG: Kano Mallam Aminu (KAN / DNKN)" },
  { code: "PHC", icao: "DNPO", name: "Port Harcourt", city: "Port Harcourt", country: "NG", display: "NG: Port Harcourt (PHC / DNPO)" },
  
  // Ethiopia
  { code: "ADD", icao: "HAAB", name: "Addis Ababa Bole", city: "Addis Ababa", country: "ET", display: "ET: Addis Ababa Bole (ADD / HAAB)" },
  
  // Ghana
  { code: "ACC", icao: "DGAA", name: "Accra Kotoka", city: "Accra", country: "GH", display: "GH: Accra Kotoka (ACC / DGAA)" },
  
  // Mauritius
  { code: "MRU", icao: "FIMP", name: "Mauritius Sir Seewoosagur Ramgoolam", city: "Mauritius", country: "MU", display: "MU: Mauritius Sir Seewoosagur Ramgoolam (MRU / FIMP)" },
  
  // Seychelles
  { code: "SEZ", icao: "FSIA", name: "Seychelles Intl", city: "Mahé", country: "SC", display: "SC: Seychelles Intl (SEZ / FSIA)" },
  
  // Botswana
  { code: "GBE", icao: "FBSK", name: "Gaborone Sir Seretse Khama", city: "Gaborone", country: "BW", display: "BW: Gaborone Sir Seretse Khama (GBE / FBSK)" },
  { code: "MUB", icao: "FBMN", name: "Maun", city: "Maun", country: "BW", display: "BW: Maun (MUB / FBMN)" },
  { code: "KAS", icao: "FBKE", name: "Kasane", city: "Kasane", country: "BW", display: "BW: Kasane (KAS / FBKE)" },
  
  // Namibia
  { code: "WDH", icao: "FYWH", name: "Windhoek Hosea Kutako", city: "Windhoek", country: "NA", display: "NA: Windhoek Hosea Kutako (WDH / FYWH)" },
  { code: "WVB", icao: "FYWB", name: "Walvis Bay", city: "Walvis Bay", country: "NA", display: "NA: Walvis Bay (WVB / FYWB)" },
  
  // Zimbabwe
  { code: "HRE", icao: "FVHA", name: "Harare Robert Mugabe", city: "Harare", country: "ZW", display: "ZW: Harare Robert Mugabe (HRE / FVHA)" },
  { code: "VFA", icao: "FVFA", name: "Victoria Falls", city: "Victoria Falls", country: "ZW", display: "ZW: Victoria Falls (VFA / FVFA)" },
  
  // Zambia
  { code: "LUN", icao: "FLLS", name: "Lusaka Kenneth Kaunda", city: "Lusaka", country: "ZM", display: "ZM: Lusaka Kenneth Kaunda (LUN / FLLS)" },
  { code: "LVI", icao: "FLLI", name: "Livingstone", city: "Livingstone", country: "ZM", display: "ZM: Livingstone (LVI / FLLI)" },
  
  // Tunisia
  { code: "TUN", icao: "DTTA", name: "Tunis Carthage", city: "Tunis", country: "TN", display: "TN: Tunis Carthage (TUN / DTTA)" },
  { code: "DJE", icao: "DTTJ", name: "Djerba Zarzis", city: "Djerba", country: "TN", display: "TN: Djerba Zarzis (DJE / DTTJ)" },
  
  // Senegal
  { code: "DSS", icao: "GOBD", name: "Dakar Blaise Diagne", city: "Dakar", country: "SN", display: "SN: Dakar Blaise Diagne (DSS / GOBD)" },
  
  // Uganda
  { code: "EBB", icao: "HUEN", name: "Entebbe", city: "Entebbe", country: "UG", display: "UG: Entebbe (EBB / HUEN)" },
  
  // Rwanda
  { code: "KGL", icao: "HRYR", name: "Kigali", city: "Kigali", country: "RW", display: "RW: Kigali (KGL / HRYR)" },
  
  // Madagascar
  { code: "TNR", icao: "FMMI", name: "Antananarivo Ivato", city: "Antananarivo", country: "MG", display: "MG: Antananarivo Ivato (TNR / FMMI)" },
  { code: "NOS", icao: "FMNN", name: "Nosy Be Fascene", city: "Nosy Be", country: "MG", display: "MG: Nosy Be Fascene (NOS / FMNN)" },

  // New Zealand - Complete List
  { code: "AKL", icao: "NZAA", name: "Auckland", city: "Auckland", country: "NZ", display: "NZ: Auckland (AKL / NZAA)" },
  { code: "CHC", icao: "NZCH", name: "Christchurch", city: "Christchurch", country: "NZ", display: "NZ: Christchurch (CHC / NZCH)" },
  { code: "WLG", icao: "NZWN", name: "Wellington", city: "Wellington", country: "NZ", display: "NZ: Wellington (WLG / NZWN)" },
  { code: "ZQN", icao: "NZQN", name: "Queenstown", city: "Queenstown", country: "NZ", display: "NZ: Queenstown (ZQN / NZQN)" },
  { code: "DUD", icao: "NZDN", name: "Dunedin", city: "Dunedin", country: "NZ", display: "NZ: Dunedin (DUD / NZDN)" },
  { code: "NPL", icao: "NZNP", name: "New Plymouth", city: "New Plymouth", country: "NZ", display: "NZ: New Plymouth (NPL / NZNP)" },
  { code: "NPE", icao: "NZNR", name: "Napier-Hastings", city: "Napier", country: "NZ", display: "NZ: Napier-Hastings (NPE / NZNR)" },
  { code: "NSN", icao: "NZNS", name: "Nelson", city: "Nelson", country: "NZ", display: "NZ: Nelson (NSN / NZNS)" },
  { code: "PMR", icao: "NZPM", name: "Palmerston North", city: "Palmerston North", country: "NZ", display: "NZ: Palmerston North (PMR / NZPM)" },
  { code: "ROT", icao: "NZRO", name: "Rotorua", city: "Rotorua", country: "NZ", display: "NZ: Rotorua (ROT / NZRO)" },
  { code: "TRG", icao: "NZTG", name: "Tauranga", city: "Tauranga", country: "NZ", display: "NZ: Tauranga (TRG / NZTG)" },
  { code: "HLZ", icao: "NZHN", name: "Hamilton", city: "Hamilton", country: "NZ", display: "NZ: Hamilton (HLZ / NZHN)" },
  { code: "WHK", icao: "NZWK", name: "Whakatane", city: "Whakatane", country: "NZ", display: "NZ: Whakatane (WHK / NZWK)" },
  { code: "TUO", icao: "NZTU", name: "Taupo", city: "Taupo", country: "NZ", display: "NZ: Taupo (TUO / NZTU)" },
  { code: "BHE", icao: "NZWB", name: "Woodbourne", city: "Blenheim", country: "NZ", display: "NZ: Woodbourne (BHE / NZWB)" },
  { code: "IVC", icao: "NZNV", name: "Invercargill", city: "Invercargill", country: "NZ", display: "NZ: Invercargill (IVC / NZNV)" },
  { code: "WAG", icao: "NZWU", name: "Wanganui", city: "Wanganui", country: "NZ", display: "NZ: Wanganui (WAG / NZWU)" },
  { code: "GIS", icao: "NZGS", name: "Gisborne", city: "Gisborne", country: "NZ", display: "NZ: Gisborne (GIS / NZGS)" },
  { code: "KKE", icao: "NZKI", name: "Kerikeri", city: "Kerikeri", country: "NZ", display: "NZ: Kerikeri (KKE / NZKI)" },
  { code: "WRE", icao: "NZWR", name: "Whangarei", city: "Whangarei", country: "NZ", display: "NZ: Whangarei (WRE / NZWR)" },
  { code: "TEU", icao: "NZAP", name: "Manapouri", city: "Te Anau", country: "NZ", display: "NZ: Manapouri (TEU / NZAP)" },

  // Australia - Complete List
  { code: "SYD", icao: "YSSY", name: "Sydney Kingsford Smith", city: "Sydney", country: "AU", display: "AU: Sydney Kingsford Smith (SYD / YSSY)" },
  { code: "MEL", icao: "YMML", name: "Melbourne", city: "Melbourne", country: "AU", display: "AU: Melbourne (MEL / YMML)" },
  { code: "BNE", icao: "YBBN", name: "Brisbane", city: "Brisbane", country: "AU", display: "AU: Brisbane (BNE / YBBN)" },
  { code: "PER", icao: "YPPH", name: "Perth", city: "Perth", country: "AU", display: "AU: Perth (PER / YPPH)" },
  { code: "ADL", icao: "YPAD", name: "Adelaide", city: "Adelaide", country: "AU", display: "AU: Adelaide (ADL / YPAD)" },
  { code: "DRW", icao: "YPDN", name: "Darwin", city: "Darwin", country: "AU", display: "AU: Darwin (DRW / YPDN)" },
  { code: "CNS", icao: "YBCS", name: "Cairns", city: "Cairns", country: "AU", display: "AU: Cairns (CNS / YBCS)" },
  { code: "CBR", icao: "YSCB", name: "Canberra", city: "Canberra", country: "AU", display: "AU: Canberra (CBR / YSCB)" },
  { code: "HBA", icao: "YMHB", name: "Hobart", city: "Hobart", country: "AU", display: "AU: Hobart (HBA / YMHB)" },
  { code: "OOL", icao: "YBCG", name: "Gold Coast", city: "Gold Coast", country: "AU", display: "AU: Gold Coast (OOL / YBCG)" },
  { code: "TSV", icao: "YBTL", name: "Townsville", city: "Townsville", country: "AU", display: "AU: Townsville (TSV / YBTL)" },
  { code: "ASP", icao: "YBAS", name: "Alice Springs", city: "Alice Springs", country: "AU", display: "AU: Alice Springs (ASP / YBAS)" },
  { code: "LST", icao: "YMLT", name: "Launceston", city: "Launceston", country: "AU", display: "AU: Launceston (LST / YMLT)" },
  { code: "MCY", icao: "YBSU", name: "Sunshine Coast", city: "Sunshine Coast", country: "AU", display: "AU: Sunshine Coast (MCY / YBSU)" },
  { code: "BDB", icao: "YBUD", name: "Bundaberg", city: "Bundaberg", country: "AU", display: "AU: Bundaberg (BDB / YBUD)" },
  { code: "HTI", icao: "YBHM", name: "Hamilton Island", city: "Hamilton Island", country: "AU", display: "AU: Hamilton Island (HTI / YBHM)" },
  { code: "PPP", icao: "YBPN", name: "Whitsunday Coast", city: "Proserpine", country: "AU", display: "AU: Whitsunday Coast (PPP / YBPN)" },
  { code: "ROK", icao: "YBRK", name: "Rockhampton", city: "Rockhampton", country: "AU", display: "AU: Rockhampton (ROK / YBRK)" },
  { code: "MKY", icao: "YBMK", name: "Mackay", city: "Mackay", country: "AU", display: "AU: Mackay (MKY / YBMK)" },
  { code: "NTL", icao: "YWLM", name: "Newcastle", city: "Newcastle", country: "AU", display: "AU: Newcastle (NTL / YWLM)" },
  { code: "ABX", icao: "YMAY", name: "Albury", city: "Albury", country: "AU", display: "AU: Albury (ABX / YMAY)" },
  { code: "ARM", icao: "YARM", name: "Armidale", city: "Armidale", country: "AU", display: "AU: Armidale (ARM / YARM)" },
  { code: "BWT", icao: "YBWP", name: "Burnie", city: "Burnie", country: "AU", display: "AU: Burnie (BWT / YBWP)" },
  { code: "DBO", icao: "YSDU", name: "Dubbo", city: "Dubbo", country: "AU", display: "AU: Dubbo (DBO / YSDU)" },
  { code: "TMW", icao: "YSTW", name: "Tamworth", city: "Tamworth", country: "AU", display: "AU: Tamworth (TMW / YSTW)" },
  { code: "WGA", icao: "YSWG", name: "Wagga Wagga", city: "Wagga Wagga", country: "AU", display: "AU: Wagga Wagga (WGA / YSWG)" },
  { code: "BHS", icao: "YBTH", name: "Bathurst", city: "Bathurst", country: "AU", display: "AU: Bathurst (BHS / YBTH)" },
  { code: "OAG", icao: "YORG", name: "Orange", city: "Orange", country: "AU", display: "AU: Orange (OAG / YORG)" },
  { code: "PQQ", icao: "YPMP", name: "Port Macquarie", city: "Port Macquarie", country: "AU", display: "AU: Port Macquarie (PQQ / YPMP)" },
  { code: "CFS", icao: "YCFS", name: "Coffs Harbour", city: "Coffs Harbour", country: "AU", display: "AU: Coffs Harbour (CFS / YCFS)" },
  { code: "BNK", icao: "YBBK", name: "Ballina Byron Gateway", city: "Ballina", country: "AU", display: "AU: Ballina Byron Gateway (BNK / YBBK)" },
  { code: "MIM", icao: "YMMI", name: "Merimbula", city: "Merimbula", country: "AU", display: "AU: Merimbula (MIM / YMMI)" },
  { code: "MQL", icao: "YMMQ", name: "Mildura", city: "Mildura", country: "AU", display: "AU: Mildura (MQL / YMMQ)" },
  { code: "MRZ", icao: "YMMB", name: "Moree", city: "Moree", country: "AU", display: "AU: Moree (MRZ / YMMB)" },
  { code: "NAA", icao: "YNRB", name: "Narrabri", city: "Narrabri", country: "AU", display: "AU: Narrabri (NAA / YNRB)" },
  { code: "PPI", icao: "YPPI", name: "Port Pirie", city: "Port Pirie", country: "AU", display: "AU: Port Pirie (PPI / YPPI)" },
  { code: "WHY", icao: "YPWY", name: "Whyalla", city: "Whyalla", country: "AU", display: "AU: Whyalla (WHY / YPWY)" },
  { code: "KGI", icao: "YPKG", name: "Kalgoorlie", city: "Kalgoorlie", country: "AU", display: "AU: Kalgoorlie (KGI / YPKG)" },
  { code: "BME", icao: "YBRM", name: "Broome", city: "Broome", country: "AU", display: "AU: Broome (BME / YBRM)" },
  { code: "KTA", icao: "YPKA", name: "Karratha", city: "Karratha", country: "AU", display: "AU: Karratha (KTA / YPKA)" },
  { code: "PHE", icao: "YPPD", name: "Port Hedland", city: "Port Hedland", country: "AU", display: "AU: Port Hedland (PHE / YPPD)" },

  // Additional US Airports
  { code: "SAN", icao: "KSAN", name: "San Diego Intl", city: "San Diego", country: "US", display: "US: San Diego Intl (SAN / KSAN)" },
  { code: "IAH", icao: "KIAH", name: "Houston George Bush", city: "Houston", country: "US", display: "US: Houston George Bush (IAH / KIAH)" },
  { code: "MSP", icao: "KMSP", name: "Minneapolis-St Paul", city: "Minneapolis", country: "US", display: "US: Minneapolis-St Paul (MSP / KMSP)" },
  { code: "DTW", icao: "KDTW", name: "Detroit Metropolitan", city: "Detroit", country: "US", display: "US: Detroit Metropolitan (DTW / KDTW)" },
  { code: "PHL", icao: "KPHL", name: "Philadelphia Intl", city: "Philadelphia", country: "US", display: "US: Philadelphia Intl (PHL / KPHL)" },
  { code: "CLT", icao: "KCLT", name: "Charlotte Douglas Intl", city: "Charlotte", country: "US", display: "US: Charlotte Douglas Intl (CLT / KCLT)" },
  { code: "MCO", icao: "KMCO", name: "Orlando Intl", city: "Orlando", country: "US", display: "US: Orlando Intl (MCO / KMCO)" },
  { code: "TPA", icao: "KTPA", name: "Tampa Intl", city: "Tampa", country: "US", display: "US: Tampa Intl (TPA / KTPA)" },
  { code: "BNA", icao: "KBNA", name: "Nashville Intl", city: "Nashville", country: "US", display: "US: Nashville Intl (BNA / KBNA)" },
  { code: "SLC", icao: "KSLC", name: "Salt Lake City Intl", city: "Salt Lake City", country: "US", display: "US: Salt Lake City Intl (SLC / KSLC)" },

  // Additional Canada
  { code: "YYC", icao: "CYYC", name: "Calgary Intl", city: "Calgary", country: "CA", display: "CA: Calgary Intl (YYC / CYYC)" },
  { code: "YOW", icao: "CYOW", name: "Ottawa Macdonald-Cartier", city: "Ottawa", country: "CA", display: "CA: Ottawa Macdonald-Cartier (YOW / CYOW)" },
  { code: "YHZ", icao: "CYHZ", name: "Halifax Stanfield", city: "Halifax", country: "CA", display: "CA: Halifax Stanfield (YHZ / CYHZ)" },
  { code: "YWG", icao: "CYWG", name: "Winnipeg Richardson", city: "Winnipeg", country: "CA", display: "CA: Winnipeg Richardson (YWG / CYWG)" },
  { code: "YEG", icao: "CYEG", name: "Edmonton Intl", city: "Edmonton", country: "CA", display: "CA: Edmonton Intl (YEG / CYEG)" },

  // More UK Regional
  { code: "SOU", icao: "EGHI", name: "Southampton", city: "Southampton", country: "GB", display: "GB: Southampton (SOU / EGHI)" },
  { code: "EXT", icao: "EGTE", name: "Exeter", city: "Exeter", country: "GB", display: "GB: Exeter (EXT / EGTE)" },
  { code: "CAX", icao: "EGFF", name: "Cardiff", city: "Cardiff", country: "GB", display: "GB: Cardiff (CAX / EGFF)" },
  { code: "BHD", icao: "EGAC", name: "Belfast City George Best", city: "Belfast", country: "GB", display: "GB: Belfast City George Best (BHD / EGAC)" },
  { code: "INV", icao: "EGPE", name: "Inverness", city: "Inverness", country: "GB", display: "GB: Inverness (INV / EGPE)" },
  { code: "NQY", icao: "EGHQ", name: "Newquay Cornwall", city: "Newquay", country: "GB", display: "GB: Newquay Cornwall (NQY / EGHQ)" },
  { code: "DSA", icao: "EGCN", name: "Doncaster Sheffield", city: "Doncaster", country: "GB", display: "GB: Doncaster Sheffield (DSA / EGCN)" },
  { code: "EMA", icao: "EGNX", name: "East Midlands", city: "Nottingham", country: "GB", display: "GB: East Midlands (EMA / EGNX)" },
  { code: "HUY", icao: "EGNH", name: "Humberside", city: "Humberside", country: "GB", display: "GB: Humberside (HUY / EGNH)" },

  // France Regional & Business Aviation
  { code: "BIA", icao: "LFMD", name: "Bastia Poretta", city: "Bastia", country: "FR", display: "FR: Bastia Poretta (BIA / LFMD)" },
  { code: "AJA", icao: "LFKJ", name: "Ajaccio Napoleon Bonaparte", city: "Ajaccio", country: "FR", display: "FR: Ajaccio Napoleon Bonaparte (AJA / LFKJ)" },
  { code: "FSC", icao: "LFKF", name: "Figari Sud-Corse", city: "Figari", country: "FR", display: "FR: Figari Sud-Corse (FSC / LFKF)" },
  { code: "CLY", icao: "LFMV", name: "Calvi-Sainte-Catherine", city: "Calvi", country: "FR", display: "FR: Calvi-Sainte-Catherine (CLY / LFMV)" },
  { code: "LBG", icao: "LFPB", name: "Paris Le Bourget", city: "Paris", country: "FR", display: "FR: Paris Le Bourget (LBG / LFPB)" },
  { code: "BVA", icao: "LFOB", name: "Paris Beauvais", city: "Paris", country: "FR", display: "FR: Paris Beauvais (BVA / LFOB)" },
  { code: "POX", icao: "LFPT", name: "Paris Pontoise", city: "Paris", country: "FR", display: "FR: Paris Pontoise (POX / LFPT)" },
  { code: "VIY", icao: "LFPV", name: "Paris Villacoublay", city: "Paris", country: "FR", display: "FR: Paris Villacoublay (VIY / LFPV)" },
  { code: "TNF", icao: "LFTH", name: "Paris Toussus-le-Noble", city: "Paris", country: "FR", display: "FR: Paris Toussus-le-Noble (TNF / LFTH)" },
  { code: "NTE", icao: "LFRS", name: "Nantes Atlantique", city: "Nantes", country: "FR", display: "FR: Nantes Atlantique (NTE / LFRS)" },
  { code: "LIL", icao: "LFQQ", name: "Lille", city: "Lille", country: "FR", display: "FR: Lille (LIL / LFQQ)" },
  { code: "SXB", icao: "LFST", name: "Strasbourg", city: "Strasbourg", country: "FR", display: "FR: Strasbourg (SXB / LFST)" },
  { code: "BIQ", icao: "LFBZ", name: "Biarritz", city: "Biarritz", country: "FR", display: "FR: Biarritz (BIQ / LFBZ)" },
  { code: "CFR", icao: "LFLB", name: "Caen", city: "Caen", country: "FR", display: "FR: Caen (CFR / LFLB)" },
  { code: "EGC", icao: "LFBE", name: "Bergerac", city: "Bergerac", country: "FR", display: "FR: Bergerac (EGC / LFBE)" },
  { code: "LRT", icao: "LFRO", name: "Lorient", city: "Lorient", country: "FR", display: "FR: Lorient (LRT / LFRO)" },
  { code: "MPL", icao: "LFMT", name: "Montpellier", city: "Montpellier", country: "FR", display: "FR: Montpellier (MPL / LFMT)" },
  { code: "PGF", icao: "LFMP", name: "Perpignan", city: "Perpignan", country: "FR", display: "FR: Perpignan (PGF / LFMP)" },
  { code: "CMF", icao: "LFLP", name: "Chambéry", city: "Chambéry", country: "FR", display: "FR: Chambéry (CMF / LFLP)" },
  { code: "CVF", icao: "LFKC", name: "Courchevel", city: "Courchevel", country: "FR", display: "FR: Courchevel (CVF / LFKC)" },
  { code: "NCY", icao: "LFMH", name: "Annecy", city: "Annecy", country: "FR", display: "FR: Annecy (NCY / LFMH)" },
  { code: "GNB", icao: "LFLS", name: "Grenoble", city: "Grenoble", country: "FR", display: "FR: Grenoble (GNB / LFLS)" },
  { code: "MQC", icao: "LFBM", name: "Megève", city: "Megève", country: "FR", display: "FR: Megève (MQC / LFBM)" },
  { code: "CMR", icao: "LFMZ", name: "Cannes Mandelieu", city: "Cannes", country: "FR", display: "FR: Cannes Mandelieu (CMR / LFMZ)" },
  { code: "CTT", icao: "LFMQ", name: "Le Castellet", city: "Le Castellet", country: "FR", display: "FR: Le Castellet (CTT / LFMQ)" },
  { code: "BAE", icao: "LFKB", name: "Barcelonnette-Saint-Pons", city: "Barcelonnette", country: "FR", display: "FR: Barcelonnette-Saint-Pons (BAE / LFKB)" },
  { code: "DLE", icao: "LFGJ", name: "Dôle-Jura", city: "Dôle", country: "FR", display: "FR: Dôle-Jura (DLE / LFGJ)" },
  { code: "LDE", icao: "LFBT", name: "Tarbes-Lourdes-Pyrénées", city: "Lourdes", country: "FR", display: "FR: Tarbes-Lourdes-Pyrénées (LDE / LFBT)" },
  { code: "DCM", icao: "LFMK", name: "Castres-Mazamet", city: "Castres", country: "FR", display: "FR: Castres-Mazamet (DCM / LFMK)" },
  { code: "RNE", icao: "LFRN", name: "Rennes-Saint-Jacques", city: "Rennes", country: "FR", display: "FR: Rennes-Saint-Jacques (RNE / LFRN)" },
  { code: "PIS", icao: "LFBI", name: "Poitiers-Biard", city: "Poitiers", country: "FR", display: "FR: Poitiers-Biard (PIS / LFBI)" },
  { code: "QXB", icao: "LFAQ", name: "Aix-en-Provence", city: "Aix-en-Provence", country: "FR", display: "FR: Aix-en-Provence (QXB / LFAQ)" },
  { code: "CCF", icao: "LFMN", name: "Carcassonne", city: "Carcassonne", country: "FR", display: "FR: Carcassonne (CCF / LFMK)" },

  // Italy Regional & Business Aviation
  { code: "CIA", icao: "LIRA", name: "Rome Ciampino", city: "Rome", country: "IT", display: "IT: Rome Ciampino (CIA / LIRA)" },
  { code: "BGY", icao: "LIME", name: "Milan Bergamo", city: "Milan", country: "IT", display: "IT: Milan Bergamo (BGY / LIME)" },
  { code: "PSA", icao: "LIRP", name: "Pisa", city: "Pisa", country: "IT", display: "IT: Pisa (PSA / LIRP)" },
  { code: "FLR", icao: "LIRQ", name: "Florence", city: "Florence", country: "IT", display: "IT: Florence (FLR / LIRQ)" },
  { code: "BLQ", icao: "LIPE", name: "Bologna", city: "Bologna", country: "IT", display: "IT: Bologna (BLQ / LIPE)" },
  { code: "TRN", icao: "LIMF", name: "Turin", city: "Turin", country: "IT", display: "IT: Turin (TRN / LIMF)" },
  { code: "GOA", icao: "LIMJ", name: "Genoa", city: "Genoa", country: "IT", display: "IT: Genoa (GOA / LIMJ)" },
  { code: "VRN", icao: "LIPX", name: "Verona", city: "Verona", country: "IT", display: "IT: Verona (VRN / LIPX)" },
  { code: "TSF", icao: "LIPH", name: "Treviso", city: "Treviso", country: "IT", display: "IT: Treviso (TSF / LIPH)" },
  { code: "BRI", icao: "LIBD", name: "Bari", city: "Bari", country: "IT", display: "IT: Bari (BRI / LIBD)" },
  { code: "CTA", icao: "LICC", name: "Catania", city: "Catania", country: "IT", display: "IT: Catania (CTA / LICC)" },
  { code: "PMO", icao: "LICJ", name: "Palermo", city: "Palermo", country: "IT", display: "IT: Palermo (PMO / LICJ)" },
  { code: "OLB", icao: "LIEO", name: "Olbia", city: "Olbia", country: "IT", display: "IT: Olbia (OLB / LIEO)" },
  { code: "CAG", icao: "LIEE", name: "Cagliari", city: "Cagliari", country: "IT", display: "IT: Cagliari (CAG / LIEE)" },
  { code: "AOI", icao: "LIPY", name: "Ancona Falconara", city: "Ancona", country: "IT", display: "IT: Ancona Falconara (AOI / LIPY)" },
  { code: "CRV", icao: "LICT", name: "Crotone", city: "Crotone", country: "IT", display: "IT: Crotone (CRV / LICT)" },
  { code: "PEG", icao: "LIRZ", name: "Perugia San Francesco", city: "Perugia", country: "IT", display: "IT: Perugia San Francesco (PEG / LIRZ)" },
  { code: "EBA", icao: "LIRJ", name: "Marina di Campo", city: "Elba", country: "IT", display: "IT: Marina di Campo (EBA / LIRJ)" },
  { code: "BDS", icao: "LIBR", name: "Brindisi", city: "Brindisi", country: "IT", display: "IT: Brindisi (BDS / LIBR)" },
  { code: "SUF", icao: "LIQW", name: "Lamezia Terme", city: "Lamezia Terme", country: "IT", display: "IT: Lamezia Terme (SUF / LIQW)" },
  { code: "CUF", icao: "LIBC", name: "Cuneo Levaldigi", city: "Cuneo", country: "IT", display: "IT: Cuneo Levaldigi (CUF / LIBC)" },
  { code: "AHO", icao: "LIEA", name: "Alghero", city: "Alghero", country: "IT", display: "IT: Alghero (AHO / LIEA)" },
  { code: "RAN", icao: "LIDR", name: "Ravenna", city: "Ravenna", country: "IT", display: "IT: Ravenna (RAN / LIDR)" },
  { code: "TPS", icao: "LICT", name: "Trapani Birgi", city: "Trapani", country: "IT", display: "IT: Trapani Birgi (TPS / LICT)" },
  { code: "REG", icao: "LICR", name: "Reggio Calabria", city: "Reggio Calabria", country: "IT", display: "IT: Reggio Calabria (REG / LICR)" },
  { code: "TAR", icao: "LIBG", name: "Taranto-Grottaglie", city: "Taranto", country: "IT", display: "IT: Taranto-Grottaglie (TAR / LIBG)" },
  { code: "LCV", icao: "LIMZ", name: "Lucca-Tassignano", city: "Lucca", country: "IT", display: "IT: Lucca-Tassignano (LCV / LIMZ)" },

  // Spain Regional & Business Aviation
  { code: "ALC", icao: "LEAL", name: "Alicante", city: "Alicante", country: "ES", display: "ES: Alicante (ALC / LEAL)" },
  { code: "VLC", icao: "LEVC", name: "Valencia", city: "Valencia", country: "ES", display: "ES: Valencia (VLC / LEVC)" },
  { code: "SVQ", icao: "LEZL", name: "Seville", city: "Seville", country: "ES", display: "ES: Seville (SVQ / LEZL)" },
  { code: "BIO", icao: "LEBB", name: "Bilbao", city: "Bilbao", country: "ES", display: "ES: Bilbao (BIO / LEBB)" },
  { code: "SDR", icao: "LEXJ", name: "Santander", city: "Santander", country: "ES", display: "ES: Santander (SDR / LEXJ)" },
  { code: "SCQ", icao: "LEST", name: "Santiago de Compostela", city: "Santiago", country: "ES", display: "ES: Santiago de Compostela (SCQ / LEST)" },
  { code: "GRX", icao: "LEGR", name: "Granada", city: "Granada", country: "ES", display: "ES: Granada (GRX / LEGR)" },
  { code: "LPA", icao: "GCLP", name: "Gran Canaria", city: "Gran Canaria", country: "ES", display: "ES: Gran Canaria (LPA / GCLP)" },
  { code: "TFS", icao: "GCTS", name: "Tenerife South", city: "Tenerife", country: "ES", display: "ES: Tenerife South (TFS / GCTS)" },
  { code: "ACE", icao: "GCRR", name: "Lanzarote", city: "Lanzarote", country: "ES", display: "ES: Lanzarote (ACE / GCRR)" },
  { code: "MAH", icao: "LEMH", name: "Menorca", city: "Menorca", country: "ES", display: "ES: Menorca (MAH / LEMH)" },
  { code: "XRY", icao: "LEJR", name: "Jerez", city: "Jerez", country: "ES", display: "ES: Jerez (XRY / LEJR)" },
  { code: "VIT", icao: "LEVT", name: "Vitoria", city: "Vitoria", country: "ES", display: "ES: Vitoria (VIT / LEVT)" },
  { code: "PNA", icao: "LEPP", name: "Pamplona", city: "Pamplona", country: "ES", display: "ES: Pamplona (PNA / LEPP)" },
  { code: "ZAZ", icao: "LEZG", name: "Zaragoza", city: "Zaragoza", country: "ES", display: "ES: Zaragoza (ZAZ / LEZG)" },
  { code: "RGS", icao: "LEBG", name: "Burgos", city: "Burgos", country: "ES", display: "ES: Burgos (RGS / LEBG)" },
  { code: "VLL", icao: "LEVD", name: "Valladolid", city: "Valladolid", country: "ES", display: "ES: Valladolid (VLL / LEVD)" },
  { code: "BJZ", icao: "LEBZ", name: "Badajoz", city: "Badajoz", country: "ES", display: "ES: Badajoz (BJZ / LEBZ)" },
  { code: "SLM", icao: "LESA", name: "Salamanca", city: "Salamanca", country: "ES", display: "ES: Salamanca (SLM / LESA)" },
  { code: "LCG", icao: "LECO", name: "A Coruña", city: "A Coruña", country: "ES", display: "ES: A Coruña (LCG / LECO)" },
  { code: "OVD", icao: "LEAS", name: "Asturias", city: "Oviedo", country: "ES", display: "ES: Asturias (OVD / LEAS)" },
  { code: "LEU", icao: "LEDA", name: "La Seu d'Urgell", city: "La Seu d'Urgell", country: "ES", display: "ES: La Seu d'Urgell (LEU / LEDA)" },
  { code: "RJL", icao: "LELO", name: "Logroño-Agoncillo", city: "Logroño", country: "ES", display: "ES: Logroño-Agoncillo (RJL / LELO)" },
  { code: "TOJ", icao: "LETO", name: "Madrid Torrejón", city: "Madrid", country: "ES", display: "ES: Madrid Torrejón (TOJ / LETO)" },
  { code: "ABC", icao: "LEAB", name: "Albacete", city: "Albacete", country: "ES", display: "ES: Albacete (ABC / LEAB)" },
  { code: "RMU", icao: "LEMR", name: "Murcia-San Javier", city: "Murcia", country: "ES", display: "ES: Murcia-San Javier (RMU / LEMR)" },
  { code: "FUE", icao: "GCFV", name: "Fuerteventura", city: "Fuerteventura", country: "ES", display: "ES: Fuerteventura (FUE / GCFV)" },
  { code: "VDE", icao: "GCHI", name: "El Hierro", city: "El Hierro", country: "ES", display: "ES: El Hierro (VDE / GCHI)" },
  { code: "SPC", icao: "GCLA", name: "La Palma", city: "La Palma", country: "ES", display: "ES: La Palma (SPC / GCLA)" },
  { code: "GMZ", icao: "GCGM", name: "La Gomera", city: "La Gomera", country: "ES", display: "ES: La Gomera (GMZ / GCGM)" },

  // Germany Regional & Business Aviation
  { code: "STR", icao: "EDDS", name: "Stuttgart", city: "Stuttgart", country: "DE", display: "DE: Stuttgart (STR / EDDS)" },
  { code: "CGN", icao: "EDDK", name: "Cologne Bonn", city: "Cologne", country: "DE", display: "DE: Cologne Bonn (CGN / EDDK)" },
  { code: "NUE", icao: "EDDN", name: "Nuremberg", city: "Nuremberg", country: "DE", display: "DE: Nuremberg (NUE / EDDN)" },
  { code: "HAJ", icao: "EDDV", name: "Hannover", city: "Hannover", country: "DE", display: "DE: Hannover (HAJ / EDDV)" },
  { code: "LEJ", icao: "EDDP", name: "Leipzig/Halle", city: "Leipzig", country: "DE", display: "DE: Leipzig/Halle (LEJ / EDDP)" },
  { code: "DRS", icao: "EDDC", name: "Dresden", city: "Dresden", country: "DE", display: "DE: Dresden (DRS / EDDC)" },
  { code: "FMO", icao: "EDDG", name: "Münster Osnabrück", city: "Münster", country: "DE", display: "DE: Münster Osnabrück (FMO / EDDG)" },
  { code: "FKB", icao: "EDSB", name: "Karlsruhe/Baden-Baden", city: "Baden-Baden", country: "DE", display: "DE: Karlsruhe/Baden-Baden (FKB / EDSB)" },
  { code: "FDH", icao: "EDNY", name: "Friedrichshafen", city: "Friedrichshafen", country: "DE", display: "DE: Friedrichshafen (FDH / EDNY)" },
  { code: "PAD", icao: "EDLP", name: "Paderborn Lippstadt", city: "Paderborn", country: "DE", display: "DE: Paderborn Lippstadt (PAD / EDLP)" },
  { code: "BRE", icao: "EDDW", name: "Bremen", city: "Bremen", country: "DE", display: "DE: Bremen (BRE / EDDW)" },
  { code: "ERF", icao: "EDDE", name: "Erfurt-Weimar", city: "Erfurt", country: "DE", display: "DE: Erfurt-Weimar (ERF / EDDE)" },
  { code: "SXF", icao: "EDDI", name: "Berlin Schönefeld", city: "Berlin", country: "DE", display: "DE: Berlin Schönefeld (SXF / EDDI)" },
  { code: "MGL", icao: "EDLN", name: "Mönchengladbach", city: "Mönchengladbach", country: "DE", display: "DE: Mönchengladbach (MGL / EDLN)" },
  { code: "ZQW", icao: "EDFZ", name: "Zweibrücken", city: "Zweibrücken", country: "DE", display: "DE: Zweibrücken (ZQW / EDFZ)" },
  { code: "BBJ", icao: "EDKB", name: "Bitburg", city: "Bitburg", country: "DE", display: "DE: Bitburg (BBJ / EDKB)" },
  { code: "ESS", icao: "EDLE", name: "Essen/Mülheim", city: "Essen", country: "DE", display: "DE: Essen/Mülheim (ESS / EDLE)" },
  { code: "SCN", icao: "EDDR", name: "Saarbrücken", city: "Saarbrücken", country: "DE", display: "DE: Saarbrücken (SCN / EDDR)" },
  { code: "KSF", icao: "EDVK", name: "Kassel-Calden", city: "Kassel", country: "DE", display: "DE: Kassel-Calden (KSF / EDVK)" },
  { code: "HOQ", icao: "EDQM", name: "Hof-Plauen", city: "Hof", country: "DE", display: "DE: Hof-Plauen (HOQ / EDQM)" },
  { code: "RLG", icao: "EDUR", name: "Rostock-Laage", city: "Rostock", country: "DE", display: "DE: Rostock-Laage (RLG / EDUR)" },
  { code: "FNB", icao: "EDNY", name: "Neubrandenburg", city: "Neubrandenburg", country: "DE", display: "DE: Neubrandenburg (FNB / EDNY)" },
  { code: "LBC", icao: "EDHL", name: "Lübeck", city: "Lübeck", country: "DE", display: "DE: Lübeck (LBC / EDHL)" },
  { code: "AGE", icao: "EDAD", name: "Wangerooge", city: "Wangerooge", country: "DE", display: "DE: Wangerooge (AGE / EDAD)" },
  { code: "BMK", icao: "EDAW", name: "Borkum", city: "Borkum", country: "DE", display: "DE: Borkum (BMK / EDAW)" },
  { code: "GWT", icao: "EDWG", name: "Westerland Sylt", city: "Sylt", country: "DE", display: "DE: Westerland Sylt (GWT / EDWG)" },
  { code: "ZMU", icao: "EDAZ", name: "München-Oberpfaffenhofen", city: "Munich", country: "DE", display: "DE: München-Oberpfaffenhofen (ZMU / EDAZ)" },
  { code: "QEF", icao: "EDJA", name: "Frankfurt-Egelsbach", city: "Frankfurt", country: "DE", display: "DE: Frankfurt-Egelsbach (QEF / EDJA)" },
  { code: "ZQC", icao: "EDFH", name: "Frankfurt-Hahn", city: "Frankfurt", country: "DE", display: "DE: Frankfurt-Hahn (ZQC / EDFH)" },

  // Switzerland - Business Aviation Hub
  { code: "BSL", icao: "LFSB", name: "Basel-Mulhouse", city: "Basel", country: "CH", display: "CH: Basel-Mulhouse (BSL / LFSB)" },
  { code: "BRN", icao: "LSZB", name: "Bern", city: "Bern", country: "CH", display: "CH: Bern (BRN / LSZB)" },
  { code: "LUG", icao: "LSZA", name: "Lugano", city: "Lugano", country: "CH", display: "CH: Lugano (LUG / LSZA)" },
  { code: "SMV", icao: "LSZS", name: "Samedan St. Moritz", city: "St. Moritz", country: "CH", display: "CH: Samedan St. Moritz (SMV / LSZS)" },
  { code: "ACH", icao: "LSZR", name: "St. Gallen-Altenrhein", city: "St. Gallen", country: "CH", display: "CH: St. Gallen-Altenrhein (ACH / LSZR)" },
  { code: "BXO", icao: "LSZC", name: "Buochs", city: "Buochs", country: "CH", display: "CH: Buochs (BXO / LSZC)" },
  { code: "SIR", icao: "LSGS", name: "Sion", city: "Sion", country: "CH", display: "CH: Sion (SIR / LSGS)" },
  { code: "GVA", icao: "LSGG", name: "Geneva Cointrin", city: "Geneva", country: "CH", display: "CH: Geneva Cointrin (GVA / LSGG)" },
  { code: "ZRH", icao: "LSZH", name: "Zurich", city: "Zurich", country: "CH", display: "CH: Zurich (ZRH / LSZH)" },

  // US Business Aviation Hubs & FBOs
  // New York/New Jersey Area
  { code: "TEB", icao: "KTEB", name: "Teterboro", city: "Teterboro", country: "US", display: "US: Teterboro (TEB / KTEB)" },
  { code: "HPN", icao: "KHPN", name: "Westchester County", city: "White Plains", country: "US", display: "US: Westchester County (HPN / KHPN)" },
  { code: "CDW", icao: "KCDW", name: "Caldwell Essex County", city: "Caldwell", country: "US", display: "US: Caldwell Essex County (CDW / KCDW)" },
  { code: "MMU", icao: "KMMU", name: "Morristown Municipal", city: "Morristown", country: "US", display: "US: Morristown Municipal (MMU / KMMU)" },
  { code: "FRG", icao: "KFRG", name: "Republic", city: "Farmingdale", country: "US", display: "US: Republic (FRG / KFRG)" },
  { code: "ISP", icao: "KISP", name: "Long Island MacArthur", city: "Islip", country: "US", display: "US: Long Island MacArthur (ISP / KISP)" },
  { code: "BDR", icao: "KBDR", name: "Igor I. Sikorsky Memorial", city: "Bridgeport", country: "US", display: "US: Igor I. Sikorsky Memorial (BDR / KBDR)" },
  { code: "HTO", icao: "KHTO", name: "East Hampton", city: "East Hampton", country: "US", display: "US: East Hampton (HTO / KHTO)" },
  { code: "FOK", icao: "KFOK", name: "Francis S. Gabreski", city: "Westhampton Beach", country: "US", display: "US: Francis S. Gabreski (FOK / KFOK)" },
  
  // Boston Area
  { code: "BED", icao: "KBED", name: "Bedford Hanscom Field", city: "Bedford", country: "US", display: "US: Bedford Hanscom Field (BED / KBED)" },
  { code: "BVY", icao: "KBVY", name: "Beverly Municipal", city: "Beverly", country: "US", display: "US: Beverly Municipal (BVY / KBVY)" },
  { code: "MVY", icao: "KMVY", name: "Martha's Vineyard", city: "Martha's Vineyard", country: "US", display: "US: Martha's Vineyard (MVY / KMVY)" },
  { code: "ACK", icao: "KACK", name: "Nantucket Memorial", city: "Nantucket", country: "US", display: "US: Nantucket Memorial (ACK / KACK)" },
  { code: "PVC", icao: "KPVC", name: "Provincetown Municipal", city: "Provincetown", country: "US", display: "US: Provincetown Municipal (PVC / KPVC)" },
  { code: "LWM", icao: "KLWM", name: "Lawrence Municipal", city: "Lawrence", country: "US", display: "US: Lawrence Municipal (LWM / KLWM)" },
  
  // Washington DC Area
  { code: "VKX", icao: "KVKX", name: "Potomac Airfield", city: "Fort Washington", country: "US", display: "US: Potomac Airfield (VKX / KVKX)" },
  { code: "HEF", icao: "KHEF", name: "Manassas Regional", city: "Manassas", country: "US", display: "US: Manassas Regional (HEF / KHEF)" },
  { code: "GAI", icao: "KGAI", name: "Montgomery County Airpark", city: "Gaithersburg", country: "US", display: "US: Montgomery County Airpark (GAI / KGAI)" },
  { code: "JYO", icao: "KJYO", name: "Leesburg Executive", city: "Leesburg", country: "US", display: "US: Leesburg Executive (JYO / KJYO)" },
  
  // Los Angeles/Southern California
  { code: "VNY", icao: "KVNY", name: "Van Nuys", city: "Los Angeles", country: "US", display: "US: Van Nuys (VNY / KVNY)" },
  { code: "SNA", icao: "KSNA", name: "John Wayne Orange County", city: "Orange County", country: "US", display: "US: John Wayne Orange County (SNA / KSNA)" },
  { code: "SMO", icao: "KSMO", name: "Santa Monica", city: "Santa Monica", country: "US", display: "US: Santa Monica (SMO / KSMO)" },
  { code: "BUR", icao: "KBUR", name: "Bob Hope Burbank", city: "Burbank", country: "US", display: "US: Bob Hope Burbank (BUR / KBUR)" },
  { code: "LGB", icao: "KLGB", name: "Long Beach", city: "Long Beach", country: "US", display: "US: Long Beach (LGB / KLGB)" },
  { code: "SBD", icao: "KSBD", name: "San Bernardino Intl", city: "San Bernardino", country: "US", display: "US: San Bernardino Intl (SBD / KSBD)" },
  { code: "TOA", icao: "KTOA", name: "Torrance", city: "Torrance", country: "US", display: "US: Torrance (TOA / KTOA)" },
  { code: "CRQ", icao: "KCRQ", name: "McClellan-Palomar", city: "Carlsbad", country: "US", display: "US: McClellan-Palomar (CRQ / KCRQ)" },
  { code: "CNO", icao: "KCNO", name: "Chino", city: "Chino", country: "US", display: "US: Chino (CNO / KCNO)" },
  { code: "PMD", icao: "KPMD", name: "Palmdale Regional", city: "Palmdale", country: "US", display: "US: Palmdale Regional (PMD / KPMD)" },
  { code: "PSP", icao: "KPSP", name: "Palm Springs Intl", city: "Palm Springs", country: "US", display: "US: Palm Springs Intl (PSP / KPSP)" },
  { code: "TRM", icao: "KTRM", name: "Jacqueline Cochran Regional", city: "Thermal", country: "US", display: "US: Jacqueline Cochran Regional (TRM / KTRM)" },
  
  // San Francisco Bay Area
  { code: "SQL", icao: "KSQL", name: "San Carlos", city: "San Carlos", country: "US", display: "US: San Carlos (SQL / KSQL)" },
  { code: "PAO", icao: "KPAO", name: "Palo Alto", city: "Palo Alto", country: "US", display: "US: Palo Alto (PAO / KPAO)" },
  { code: "HWD", icao: "KHWD", name: "Hayward Executive", city: "Hayward", country: "US", display: "US: Hayward Executive (HWD / KHWD)" },
  { code: "LVK", icao: "KLVK", name: "Livermore Municipal", city: "Livermore", country: "US", display: "US: Livermore Municipal (LVK / KLVK)" },
  { code: "MRY", icao: "KMRY", name: "Monterey Regional", city: "Monterey", country: "US", display: "US: Monterey Regional (MRY / KMRY)" },
  { code: "STS", icao: "KSTS", name: "Charles M. Schulz Sonoma County", city: "Santa Rosa", country: "US", display: "US: Charles M. Schulz Sonoma County (STS / KSTS)" },
  
  // Florida - Major Business Aviation Hub
  { code: "OPF", icao: "KOPF", name: "Opa-locka", city: "Miami", country: "US", display: "US: Opa-locka (OPF / KOPF)" },
  { code: "FXE", icao: "KFXE", name: "Fort Lauderdale Executive", city: "Fort Lauderdale", country: "US", display: "US: Fort Lauderdale Executive (FXE / KFXE)" },
  { code: "FLL", icao: "KFLL", name: "Fort Lauderdale-Hollywood", city: "Fort Lauderdale", country: "US", display: "US: Fort Lauderdale-Hollywood (FLL / KFLL)" },
  { code: "PBI", icao: "KPBI", name: "Palm Beach Intl", city: "West Palm Beach", country: "US", display: "US: Palm Beach Intl (PBI / KPBI)" },
  { code: "BCT", icao: "KBCT", name: "Boca Raton", city: "Boca Raton", country: "US", display: "US: Boca Raton (BCT / KBCT)" },
  { code: "TMB", icao: "KTMB", name: "Kendall-Tamiami Executive", city: "Miami", country: "US", display: "US: Kendall-Tamiami Executive (TMB / KTMB)" },
  { code: "APF", icao: "KAPF", name: "Naples Municipal", city: "Naples", country: "US", display: "US: Naples Municipal (APF / KAPF)" },
  { code: "PGD", icao: "KPGD", name: "Punta Gorda", city: "Punta Gorda", country: "US", display: "US: Punta Gorda (PGD / KPGD)" },
  { code: "SPG", icao: "KSPG", name: "Albert Whitted", city: "St. Petersburg", country: "US", display: "US: Albert Whitted (SPG / KSPG)" },
  { code: "PIE", icao: "KPIE", name: "St. Pete-Clearwater Intl", city: "St. Petersburg", country: "US", display: "US: St. Pete-Clearwater Intl (PIE / KPIE)" },
  { code: "MCF", icao: "KMCF", name: "MacDill Air Force Base", city: "Tampa", country: "US", display: "US: MacDill Air Force Base (MCF / KMCF)" },
  { code: "ORL", icao: "KORL", name: "Orlando Executive", city: "Orlando", country: "US", display: "US: Orlando Executive (ORL / KORL)" },
  { code: "SFB", icao: "KSFB", name: "Orlando Sanford Intl", city: "Sanford", country: "US", display: "US: Orlando Sanford Intl (SFB / KSFB)" },
  { code: "MLB", icao: "KMLB", name: "Melbourne Orlando Intl", city: "Melbourne", country: "US", display: "US: Melbourne Orlando Intl (MLB / KMLB)" },
  { code: "FPR", icao: "KFPR", name: "St. Lucie County Intl", city: "Fort Pierce", country: "US", display: "US: St. Lucie County Intl (FPR / KFPR)" },
  { code: "SRQ", icao: "KSRQ", name: "Sarasota-Bradenton", city: "Sarasota", country: "US", display: "US: Sarasota-Bradenton (SRQ / KSRQ)" },
  { code: "RSW", icao: "KRSW", name: "Southwest Florida Intl", city: "Fort Myers", country: "US", display: "US: Southwest Florida Intl (RSW / KRSW)" },
  { code: "JAX", icao: "KJAX", name: "Jacksonville Intl", city: "Jacksonville", country: "US", display: "US: Jacksonville Intl (JAX / KJAX)" },
  { code: "SAV", icao: "KSAV", name: "Savannah/Hilton Head", city: "Savannah", country: "US", display: "US: Savannah/Hilton Head (SAV / KSAV)" },
  { code: "CHS", icao: "KCHS", name: "Charleston Intl", city: "Charleston", country: "US", display: "US: Charleston Intl (CHS / KCHS)" },
  { code: "HHH", icao: "KHXD", name: "Hilton Head", city: "Hilton Head", country: "US", display: "US: Hilton Head (HHH / KHXD)" },
  { code: "RDU", icao: "KRDU", name: "Raleigh-Durham", city: "Raleigh", country: "US", display: "US: Raleigh-Durham (RDU / KRDU)" },
  { code: "RIC", icao: "KRIC", name: "Richmond Intl", city: "Richmond", country: "US", display: "US: Richmond Intl (RIC / KRIC)" },
  { code: "BWI", icao: "KBWI", name: "Baltimore/Washington", city: "Baltimore", country: "US", display: "US: Baltimore/Washington (BWI / KBWI)" },
  
  // Chicago Area Business Aviation
  { code: "PWK", icao: "KPWK", name: "Chicago Executive", city: "Chicago", country: "US", display: "US: Chicago Executive (PWK / KPWK)" },
  { code: "MDW", icao: "KMDW", name: "Chicago Midway", city: "Chicago", country: "US", display: "US: Chicago Midway (MDW / KMDW)" },
  { code: "DPA", icao: "KDPA", name: "DuPage", city: "Chicago", country: "US", display: "US: DuPage (DPA / KDPA)" },
  { code: "UGN", icao: "KUGN", name: "Waukegan National", city: "Waukegan", country: "US", display: "US: Waukegan National (UGN / KUGN)" },
  { code: "GYY", icao: "KGYY", name: "Gary Chicago Intl", city: "Gary", country: "US", display: "US: Gary Chicago Intl (GYY / KGYY)" },
  
  // Texas Business Aviation
  { code: "ADS", icao: "KADS", name: "Addison", city: "Dallas", country: "US", display: "US: Addison (ADS / KADS)" },
  { code: "DAL", icao: "KDAL", name: "Dallas Love Field", city: "Dallas", country: "US", display: "US: Dallas Love Field (DAL / KDAL)" },
  { code: "FTW", icao: "KFTW", name: "Fort Worth Meacham", city: "Fort Worth", country: "US", display: "US: Fort Worth Meacham (FTW / KFTW)" },
  { code: "GKY", icao: "KGKY", name: "Arlington Municipal", city: "Arlington", country: "US", display: "US: Arlington Municipal (GKY / KGKY)" },
  { code: "RBD", icao: "KRBD", name: "Dallas Executive", city: "Dallas", country: "US", display: "US: Dallas Executive (RBD / KRBD)" },
  { code: "HOU", icao: "KHOU", name: "Houston Hobby", city: "Houston", country: "US", display: "US: Houston Hobby (HOU / KHOU)" },
  { code: "IWS", icao: "KIWS", name: "West Houston", city: "Houston", country: "US", display: "US: West Houston (IWS / KIWS)" },
  { code: "EFD", icao: "KEFD", name: "Ellington Field", city: "Houston", country: "US", display: "US: Ellington Field (EFD / KEFD)" },
  { code: "SGR", icao: "KSGR", name: "Sugar Land Regional", city: "Sugar Land", country: "US", display: "US: Sugar Land Regional (SGR / KSGR)" },
  { code: "CLL", icao: "KCLL", name: "Easterwood", city: "College Station", country: "US", display: "US: Easterwood (CLL / KCLL)" },
  
  // Denver/Colorado Business Aviation
  { code: "APA", icao: "KAPA", name: "Centennial", city: "Denver", country: "US", display: "US: Centennial (APA / KAPA)" },
  { code: "BJC", icao: "KBJC", name: "Rocky Mountain Metropolitan", city: "Denver", country: "US", display: "US: Rocky Mountain Metropolitan (BJC / KBJC)" },
  { code: "FNL", icao: "KFNL", name: "Fort Collins-Loveland", city: "Fort Collins", country: "US", display: "US: Fort Collins-Loveland (FNL / KFNL)" },
  { code: "COS", icao: "KCOS", name: "Colorado Springs", city: "Colorado Springs", country: "US", display: "US: Colorado Springs (COS / KCOS)" },
  
  // Arizona Business Aviation
  { code: "SDL", icao: "KSDL", name: "Scottsdale", city: "Scottsdale", country: "US", display: "US: Scottsdale (SDL / KSDL)" },
  { code: "DVT", icao: "KDVT", name: "Phoenix Deer Valley", city: "Phoenix", country: "US", display: "US: Phoenix Deer Valley (DVT / KDVT)" },
  { code: "CHD", icao: "KCHD", name: "Chandler Municipal", city: "Chandler", country: "US", display: "US: Chandler Municipal (CHD / KCHD)" },
  { code: "FFZ", icao: "KFFZ", name: "Falcon Field", city: "Mesa", country: "US", display: "US: Falcon Field (FFZ / KFFZ)" },
  { code: "GYR", icao: "KGYR", name: "Phoenix Goodyear", city: "Goodyear", country: "US", display: "US: Phoenix Goodyear (GYR / KGYR)" },
  { code: "IWA", icao: "KIWA", name: "Phoenix-Mesa Gateway", city: "Mesa", country: "US", display: "US: Phoenix-Mesa Gateway (IWA / KIWA)" },
  
  // Nevada Business Aviation
  { code: "HSH", icao: "KHND", name: "Henderson Executive", city: "Las Vegas", country: "US", display: "US: Henderson Executive (HSH / KHND)" },
  { code: "VGT", icao: "KVGT", name: "North Las Vegas", city: "Las Vegas", country: "US", display: "US: North Las Vegas (VGT / KVGT)" },
  { code: "RNO", icao: "KRNO", name: "Reno-Tahoe Intl", city: "Reno", country: "US", display: "US: Reno-Tahoe Intl (RNO / KRNO)" },
  { code: "TVL", icao: "KTVL", name: "Lake Tahoe", city: "Lake Tahoe", country: "US", display: "US: Lake Tahoe (TVL / KTVL)" },
  
  // Seattle/Pacific Northwest Business Aviation
  { code: "BFI", icao: "KBFI", name: "Boeing Field", city: "Seattle", country: "US", display: "US: Boeing Field (BFI / KBFI)" },
  { code: "RNT", icao: "KRNT", name: "Renton Municipal", city: "Renton", country: "US", display: "US: Renton Municipal (RNT / KRNT)" },
  { code: "PAE", icao: "KPAE", name: "Snohomish County", city: "Everett", country: "US", display: "US: Snohomish County (PAE / KPAE)" },
  { code: "PDX", icao: "KPDX", name: "Portland Intl", city: "Portland", country: "US", display: "US: Portland Intl (PDX / KPDX)" },
  { code: "TTD", icao: "KTTD", name: "Portland Troutdale", city: "Troutdale", country: "US", display: "US: Portland Troutdale (TTD / KTTD)" },
  { code: "HIO", icao: "KHIO", name: "Portland Hillsboro", city: "Hillsboro", country: "US", display: "US: Portland Hillsboro (HIO / KHIO)" },
  
  // Atlanta Business Aviation
  { code: "PDK", icao: "KPDK", name: "DeKalb-Peachtree", city: "Atlanta", country: "US", display: "US: DeKalb-Peachtree (PDK / KPDK)" },
  { code: "FTY", icao: "KFTY", name: "Fulton County", city: "Atlanta", country: "US", display: "US: Fulton County (FTY / KFTY)" },
  { code: "RYY", icao: "KRYY", name: "Cobb County-McCollum Field", city: "Atlanta", country: "US", display: "US: Cobb County-McCollum Field (RYY / KRYY)" },
  { code: "PIT", icao: "KPIT", name: "Pittsburgh Intl", city: "Pittsburgh", country: "US", display: "US: Pittsburgh Intl (PIT / KPIT)" },
  { code: "CLE", icao: "KCLE", name: "Cleveland Hopkins", city: "Cleveland", country: "US", display: "US: Cleveland Hopkins (CLE / KCLE)" },
  { code: "CMH", icao: "KCMH", name: "Columbus Intl", city: "Columbus", country: "US", display: "US: Columbus Intl (CMH / KCMH)" },
  { code: "IND", icao: "KIND", name: "Indianapolis Intl", city: "Indianapolis", country: "US", display: "US: Indianapolis Intl (IND / KIND)" },
  { code: "CVG", icao: "KCVG", name: "Cincinnati/Northern Kentucky", city: "Cincinnati", country: "US", display: "US: Cincinnati/Northern Kentucky (CVG / KCVG)" },
  { code: "STL", icao: "KSTL", name: "St. Louis Lambert", city: "St. Louis", country: "US", display: "US: St. Louis Lambert (STL / KSTL)" },
  { code: "MCI", icao: "KMCI", name: "Kansas City Intl", city: "Kansas City", country: "US", display: "US: Kansas City Intl (MCI / KMCI)" },
  { code: "MKE", icao: "KMKE", name: "Milwaukee Mitchell", city: "Milwaukee", country: "US", display: "US: Milwaukee Mitchell (MKE / KMKE)" },
  { code: "OMA", icao: "KOMA", name: "Omaha Eppley Airfield", city: "Omaha", country: "US", display: "US: Omaha Eppley Airfield (OMA / KOMA)" },
  { code: "MEM", icao: "KMEM", name: "Memphis Intl", city: "Memphis", country: "US", display: "US: Memphis Intl (MEM / KMEM)" },
  { code: "MSY", icao: "KMSY", name: "New Orleans Louis Armstrong", city: "New Orleans", country: "US", display: "US: New Orleans Louis Armstrong (MSY / KMSY)" },
  { code: "AUS", icao: "KAUS", name: "Austin-Bergstrom", city: "Austin", country: "US", display: "US: Austin-Bergstrom (AUS / KAUS)" },
  { code: "SAT", icao: "KSAT", name: "San Antonio Intl", city: "San Antonio", country: "US", display: "US: San Antonio Intl (SAT / KSAT)" },
  { code: "ELP", icao: "KELP", name: "El Paso Intl", city: "El Paso", country: "US", display: "US: El Paso Intl (ELP / KELP)" },
  { code: "ABQ", icao: "KABQ", name: "Albuquerque Intl", city: "Albuquerque", country: "US", display: "US: Albuquerque Intl (ABQ / KABQ)" },
  { code: "TUS", icao: "KTUS", name: "Tucson Intl", city: "Tucson", country: "US", display: "US: Tucson Intl (TUS / KTUS)" },
  { code: "OAK", icao: "KOAK", name: "Oakland Intl", city: "Oakland", country: "US", display: "US: Oakland Intl (OAK / KOAK)" },
  { code: "SJC", icao: "KSJC", name: "San Jose Intl", city: "San Jose", country: "US", display: "US: San Jose Intl (SJC / KSJC)" },
  { code: "SMF", icao: "KSMF", name: "Sacramento Intl", city: "Sacramento", country: "US", display: "US: Sacramento Intl (SMF / KSMF)" },
  { code: "BOI", icao: "KBOI", name: "Boise", city: "Boise", country: "US", display: "US: Boise (BOI / KBOI)" },
  { code: "BZN", icao: "KBZN", name: "Bozeman Yellowstone", city: "Bozeman", country: "US", display: "US: Bozeman Yellowstone (BZN / KBZN)" },
  { code: "SUN", icao: "KSUN", name: "Sun Valley Friedman Memorial", city: "Sun Valley", country: "US", display: "US: Sun Valley Friedman Memorial (SUN / KSUN)" },
  { code: "JAC", icao: "KJAC", name: "Jackson Hole", city: "Jackson Hole", country: "US", display: "US: Jackson Hole (JAC / KJAC)" },
  { code: "ASE", icao: "KASE", name: "Aspen-Pitkin County", city: "Aspen", country: "US", display: "US: Aspen-Pitkin County (ASE / KASE)" },
  { code: "EGE", icao: "KEGE", name: "Eagle County Regional", city: "Vail", country: "US", display: "US: Eagle County Regional (EGE / KEGE)" },
  { code: "HDN", icao: "KHDN", name: "Yampa Valley", city: "Steamboat Springs", country: "US", display: "US: Yampa Valley (HDN / KHDN)" },
  { code: "MTJ", icao: "KMTJ", name: "Montrose Regional", city: "Montrose", country: "US", display: "US: Montrose Regional (MTJ / KMTJ)" },
  { code: "ANC", icao: "PANC", name: "Anchorage Ted Stevens", city: "Anchorage", country: "US", display: "US: Anchorage Ted Stevens (ANC / PANC)" },
  { code: "HNL", icao: "PHNL", name: "Honolulu Daniel K. Inouye", city: "Honolulu", country: "US", display: "US: Honolulu Daniel K. Inouye (HNL / PHNL)" },
  { code: "OGG", icao: "PHOG", name: "Kahului", city: "Maui", country: "US", display: "US: Kahului (OGG / PHOG)" },
  { code: "LIH", icao: "PHLI", name: "Lihue", city: "Kauai", country: "US", display: "US: Lihue (LIH / PHLI)" },
  { code: "KOA", icao: "PHKO", name: "Kona Intl", city: "Kona", country: "US", display: "US: Kona Intl (KOA / PHKO)" },

  // Caribbean & Central America
  { code: "NAS", icao: "MYNN", name: "Nassau Lynden Pindling", city: "Nassau", country: "BS", display: "BS: Nassau Lynden Pindling (NAS / MYNN)" },
  { code: "GCM", icao: "MWCR", name: "Grand Cayman Owen Roberts", city: "Grand Cayman", country: "KY", display: "KY: Grand Cayman Owen Roberts (GCM / MWCR)" },
  { code: "MBJ", icao: "MKJS", name: "Montego Bay Sangster", city: "Montego Bay", country: "JM", display: "JM: Montego Bay Sangster (MBJ / MKJS)" },
  { code: "KIN", icao: "MKJP", name: "Kingston Norman Manley", city: "Kingston", country: "JM", display: "JM: Kingston Norman Manley (KIN / MKJP)" },
  { code: "SXM", icao: "TNCM", name: "St. Maarten Princess Juliana", city: "St. Maarten", country: "SX", display: "SX: St. Maarten Princess Juliana (SXM / TNCM)" },
  { code: "ANU", icao: "TAPA", name: "Antigua V.C. Bird", city: "Antigua", country: "AG", display: "AG: Antigua V.C. Bird (ANU / TAPA)" },
  { code: "BGI", icao: "TBPB", name: "Barbados Grantley Adams", city: "Barbados", country: "BB", display: "BB: Barbados Grantley Adams (BGI / TBPB)" },
  { code: "UVF", icao: "TLPC", name: "St. Lucia Hewanorra", city: "St. Lucia", country: "LC", display: "LC: St. Lucia Hewanorra (UVF / TLPC)" },
  { code: "SJU", icao: "TJSJ", name: "San Juan Luis Muñoz Marín", city: "San Juan", country: "PR", display: "PR: San Juan Luis Muñoz Marín (SJU / TJSJ)" },
  { code: "PUJ", icao: "MDPC", name: "Punta Cana Intl", city: "Punta Cana", country: "DO", display: "DO: Punta Cana Intl (PUJ / MDPC)" },
  { code: "SDQ", icao: "MDSD", name: "Santo Domingo Las Américas", city: "Santo Domingo", country: "DO", display: "DO: Santo Domingo Las Américas (SDQ / MDSD)" },
  { code: "CUN", icao: "MMUN", name: "Cancún Intl", city: "Cancún", country: "MX", display: "MX: Cancún Intl (CUN / MMUN)" },
  { code: "PVR", icao: "MMPR", name: "Puerto Vallarta Ordaz", city: "Puerto Vallarta", country: "MX", display: "MX: Puerto Vallarta Ordaz (PVR / MMPR)" },
  { code: "CZM", icao: "MMCZ", name: "Cozumel Intl", city: "Cozumel", country: "MX", display: "MX: Cozumel Intl (CZM / MMCZ)" },
  { code: "SJD", icao: "MMSD", name: "Los Cabos Intl", city: "Los Cabos", country: "MX", display: "MX: Los Cabos Intl (SJD / MMSD)" },
  { code: "GDL", icao: "MMGL", name: "Guadalajara Miguel Hidalgo", city: "Guadalajara", country: "MX", display: "MX: Guadalajara Miguel Hidalgo (GDL / MMGL)" },
  { code: "MTY", icao: "MMMY", name: "Monterrey Gen. Mariano Escobedo", city: "Monterrey", country: "MX", display: "MX: Monterrey Gen. Mariano Escobedo (MTY / MMMY)" },
  { code: "PTY", icao: "MPTO", name: "Panama City Tocumen", city: "Panama City", country: "PA", display: "PA: Panama City Tocumen (PTY / MPTO)" },
  { code: "SJO", icao: "MROC", name: "San José Juan Santamaría", city: "San José", country: "CR", display: "CR: San José Juan Santamaría (SJO / MROC)" },

  // Pacific Islands
  { code: "NAN", icao: "NFFN", name: "Nadi Intl", city: "Nadi", country: "FJ", display: "FJ: Nadi Intl (NAN / NFFN)" },
  { code: "SUV", icao: "NFNA", name: "Suva Nausori", city: "Suva", country: "FJ", display: "FJ: Suva Nausori (SUV / NFNA)" },
  { code: "PPT", icao: "NTAA", name: "Papeete Tahiti Faa'a", city: "Papeete", country: "PF", display: "PF: Papeete Tahiti Faa'a (PPT / NTAA)" },
  { code: "BOB", icao: "NTTB", name: "Bora Bora Motu Mute", city: "Bora Bora", country: "PF", display: "PF: Bora Bora Motu Mute (BOB / NTTB)" },
  { code: "MOZ", icao: "NTTM", name: "Moorea Temae", city: "Moorea", country: "PF", display: "PF: Moorea Temae (MOZ / NTTM)" },
  { code: "NOU", icao: "NWWW", name: "Nouméa La Tontouta", city: "Nouméa", country: "NC", display: "NC: Nouméa La Tontouta (NOU / NWWW)" },
  { code: "VLI", icao: "NVVV", name: "Port Vila Bauerfield", city: "Port Vila", country: "VU", display: "VU: Port Vila Bauerfield (VLI / NVVV)" },
  { code: "RAR", icao: "NCRG", name: "Rarotonga", city: "Rarotonga", country: "CK", display: "CK: Rarotonga (RAR / NCRG)" },
  { code: "APW", icao: "NSAP", name: "Apia Faleolo", city: "Apia", country: "WS", display: "WS: Apia Faleolo (APW / NSAP)" },
  { code: "TBU", icao: "NFTF", name: "Nuku'alofa Fua'amotu", city: "Nuku'alofa", country: "TO", display: "TO: Nuku'alofa Fua'amotu (TBU / NFTF)" },
  { code: "GUM", icao: "PGUM", name: "Guam Antonio B. Won Pat", city: "Guam", country: "GU", display: "GU: Guam Antonio B. Won Pat (GUM / PGUM)" },
  { code: "SPN", icao: "PGSN", name: "Saipan Intl", city: "Saipan", country: "MP", display: "MP: Saipan Intl (SPN / PGSN)" },
  { code: "PPG", icao: "NSTU", name: "Pago Pago Intl", city: "Pago Pago", country: "AS", display: "AS: Pago Pago Intl (PPG / NSTU)" },
  { code: "TRW", icao: "PGWT", name: "Tarawa Bonriki", city: "Tarawa", country: "KI", display: "KI: Tarawa Bonriki (TRW / PGWT)" },
  { code: "MAJ", icao: "PKMJ", name: "Majuro Marshall Islands", city: "Majuro", country: "MH", display: "MH: Majuro Marshall Islands (MAJ / PKMJ)" },
  { code: "PNI", icao: "PTPN", name: "Pohnpei Intl", city: "Pohnpei", country: "FM", display: "FM: Pohnpei Intl (PNI / PTPN)" },
  { code: "ROR", icao: "PTRO", name: "Palau Intl", city: "Koror", country: "PW", display: "PW: Palau Intl (ROR / PTRO)" },
  { code: "YAP", icao: "PTYA", name: "Yap Intl", city: "Yap", country: "FM", display: "FM: Yap Intl (YAP / PTYA)" },
  { code: "TRK", icao: "PTKK", name: "Chuuk Intl", city: "Chuuk", country: "FM", display: "FM: Chuuk Intl (TRK / PTKK)" },
  { code: "KSA", icao: "PTSA", name: "Kosrae Intl", city: "Kosrae", country: "FM", display: "FM: Kosrae Intl (KSA / PTSA)" },

  // Nordic & Baltic
  { code: "TRF", icao: "ENVA", name: "Oslo Sandefjord Torp", city: "Sandefjord", country: "NO", display: "NO: Oslo Sandefjord Torp (TRF / ENVA)" },
  { code: "TRD", icao: "ENVA", name: "Trondheim Værnes", city: "Trondheim", country: "NO", display: "NO: Trondheim Værnes (TRD / ENVA)" },
  { code: "MMX", icao: "ESMS", name: "Malmö", city: "Malmö", country: "SE", display: "SE: Malmö (MMX / ESMS)" },
  { code: "RIX", icao: "EVRA", name: "Riga Intl", city: "Riga", country: "LV", display: "LV: Riga Intl (RIX / EVRA)" },
  { code: "TLL", icao: "EETN", name: "Tallinn", city: "Tallinn", country: "EE", display: "EE: Tallinn (TLL / EETN)" },
  { code: "VNO", icao: "EYVI", name: "Vilnius", city: "Vilnius", country: "LT", display: "LT: Vilnius (VNO / EYVI)" },

  // Eastern Europe & Balkans
  { code: "BEG", icao: "LYBE", name: "Belgrade Nikola Tesla", city: "Belgrade", country: "RS", display: "RS: Belgrade Nikola Tesla (BEG / LYBE)" },
  { code: "ZAG", icao: "LDZA", name: "Zagreb", city: "Zagreb", country: "HR", display: "HR: Zagreb (ZAG / LDZA)" },
  { code: "SPU", icao: "LDSP", name: "Split", city: "Split", country: "HR", display: "HR: Split (SPU / LDSP)" },
  { code: "DBV", icao: "LDDU", name: "Dubrovnik", city: "Dubrovnik", country: "HR", display: "HR: Dubrovnik (DBV / LDDU)" },
  { code: "SOF", icao: "LBSF", name: "Sofia", city: "Sofia", country: "BG", display: "BG: Sofia (SOF / LBSF)" },
  { code: "OTP", icao: "LROP", name: "Bucharest Henri Coandă", city: "Bucharest", country: "RO", display: "RO: Bucharest Henri Coandă (OTP / LROP)" },
]

// Country name mappings for search
const countryNames: Record<string, string> = {
  // Europe
  "GB": "United Kingdom",
  "FR": "France",
  "DE": "Germany",
  "ES": "Spain",
  "IT": "Italy",
  "NL": "Netherlands",
  "CH": "Switzerland",
  "AT": "Austria",
  "BE": "Belgium",
  "PT": "Portugal",
  "GR": "Greece",
  "TR": "Turkey",
  "IE": "Ireland",
  "NO": "Norway",
  "SE": "Sweden",
  "DK": "Denmark",
  "FI": "Finland",
  "PL": "Poland",
  "CZ": "Czech Republic",
  "RU": "Russia",
  "HU": "Hungary",
  "RS": "Serbia",
  "HR": "Croatia",
  "BG": "Bulgaria",
  "RO": "Romania",
  "LV": "Latvia",
  "EE": "Estonia",
  "LT": "Lithuania",
  
  // Middle East
  "AE": "United Arab Emirates",
  "SA": "Saudi Arabia",
  "QA": "Qatar",
  "OM": "Oman",
  "KW": "Kuwait",
  "BH": "Bahrain",
  "IL": "Israel",
  "JO": "Jordan",
  "LB": "Lebanon",
  "IQ": "Iraq",
  "IR": "Iran",
  "YE": "Yemen",
  
  // Americas
  "US": "United States",
  "CA": "Canada",
  "MX": "Mexico",
  "BR": "Brazil",
  "AR": "Argentina",
  "CL": "Chile",
  "CO": "Colombia",
  "PE": "Peru",
  "EC": "Ecuador",
  "VE": "Venezuela",
  "UY": "Uruguay",
  "PY": "Paraguay",
  "BO": "Bolivia",
  "PA": "Panama",
  "CR": "Costa Rica",
  "JM": "Jamaica",
  "BS": "Bahamas",
  "KY": "Cayman Islands",
  "SX": "Sint Maarten",
  "AG": "Antigua and Barbuda",
  "BB": "Barbados",
  "LC": "Saint Lucia",
  "PR": "Puerto Rico",
  "DO": "Dominican Republic",
  
  // Asia
  "IN": "India",
  "CN": "China",
  "JP": "Japan",
  "KR": "South Korea",
  "TH": "Thailand",
  "MY": "Malaysia",
  "SG": "Singapore",
  "ID": "Indonesia",
  "PH": "Philippines",
  "VN": "Vietnam",
  "TW": "Taiwan",
  "HK": "Hong Kong",
  "MO": "Macau",
  "LK": "Sri Lanka",
  "MV": "Maldives",
  "NP": "Nepal",
  "PK": "Pakistan",
  "BD": "Bangladesh",
  "MM": "Myanmar",
  "KH": "Cambodia",
  "LA": "Laos",
  "BN": "Brunei",
  
  // Africa
  "ZA": "South Africa",
  "EG": "Egypt",
  "MA": "Morocco",
  "KE": "Kenya",
  "TZ": "Tanzania",
  "NG": "Nigeria",
  "ET": "Ethiopia",
  "GH": "Ghana",
  "MU": "Mauritius",
  "SC": "Seychelles",
  "BW": "Botswana",
  "NA": "Namibia",
  "ZW": "Zimbabwe",
  "ZM": "Zambia",
  "TN": "Tunisia",
  "SN": "Senegal",
  "UG": "Uganda",
  "RW": "Rwanda",
  "MG": "Madagascar",
  
  // Oceania
  "NZ": "New Zealand",
  "AU": "Australia",
  "FJ": "Fiji",
  "PF": "French Polynesia",
  "NC": "New Caledonia",
  "VU": "Vanuatu",
  "CK": "Cook Islands",
  "WS": "Samoa",
  "TO": "Tonga",
  "GU": "Guam",
  "MP": "Northern Mariana Islands",
  "AS": "American Samoa",
  "KI": "Kiribati",
  "MH": "Marshall Islands",
  "FM": "Micronesia",
  "PW": "Palau",
}

export function searchAirports(query: string): Airport[] {
  if (!query || query.length < 2) return []
  
  const searchTerm = query.toLowerCase()
  
  return airports.filter(airport => {
    const countryName = countryNames[airport.country]?.toLowerCase() || ""
    
    return (
      airport.code.toLowerCase().includes(searchTerm) ||
      airport.icao.toLowerCase().includes(searchTerm) ||
      airport.name.toLowerCase().includes(searchTerm) ||
      airport.city.toLowerCase().includes(searchTerm) ||
      airport.country.toLowerCase().includes(searchTerm) ||
      countryName.includes(searchTerm)
    )
  }).slice(0, 15) // Limit to 15 results for better UX
}
