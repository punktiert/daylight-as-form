window.CATALOGUE = [
 {
  "slug": "abstandsflaechen",
  "title": "Abstandsflächen",
  "source": "German state building codes (Länder Bauordnungen)",
  "location": "Germany",
  "period": "in force (modern descendants of 19th-c. spacing rules)",
  "part": "III",
  "operation": "2 Setback / stepping",
  "family": "additive",
  "culture": "harvest",
  "style": "axon",
  "what": "The modern German spacing law: every wall must project an Abstandsfläche — a clear strip on the ground in front of it — of 0.4 × its own height in residential and mixed zones, 0.2 × height in commercial zones, with an absolute minimum of 3 m; some Länder require more (verify by Bauordnung). The rule is explicitly justified by daylight, ventilation, fire, and social distance at once. The taller the wall, the more ground it must keep free: height is priced in land.",
  "numbers": [
   "Setback 0.4 × wall height in residential/mixed zones",
   "0.2 × wall height in commercial zones",
   "Absolute minimum 3 m; some Länder require more — verify by Bauordnung",
   "Justified simultaneously by daylight, ventilation, fire, and social distance"
  ],
  "studio": "A rule that couples height to ground consumption is a massing generator: the envelope is not a box but the intersection of every facade's 0.4H cone — and four justifications in one number means no single one can be optimized.",
  "img": "images/abstandsflaechen.jpg",
  "portrait": "images/abstandsflaechen_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the 9.6 m gap the law keeps open between two 12 m Berlin apartment walls, cut open at noon in late June; furnishing and figures illustrative. At the year's highest sun the whole facing facade and a strip of lawn stand lit — the one season in which the 0.4H minimum actually delivers the daylight it is justified by.",
  "instrument": "images/abstandsflaechen_instrument.svg",
  "instrument_caption": "Two 12 m walls at the 0.4H + 0.4H spacing (9.6 m clear): at June noon (61°) the facing facade is lit to the ground and a 3 m strip of ground catches sun, but already at equinox noon (38°) the ground-floor window band receives 0.0 m² of direct sun, and at winter noon (14°) the shadow line rises to 9.6 m on the facade — the spacing law guarantees summer sun and concedes the whole heating season. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Berlin 52.5°N · N–S section, south at left · two 12 m walls, each projecting 0.4H → 9.6 m clear between · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 61,
     "color": "#EFCB8A",
     "m2": 122.5
    },
    {
     "label": "equinox noon",
     "deg": 38,
     "color": "#E3993E",
     "m2": 83.2
    },
    {
     "label": "Dec 21 noon",
     "deg": 14,
     "color": "#B85331",
     "m2": 58.7
    }
   ]
  }
 },
 {
  "slug": "cbdm-metrics",
  "title": "Climate-Based Daylight Modelling — sDA and ASE",
  "source": "Mardaljevic; IES LM-83; Radiance (Ward, LBNL)",
  "location": "international practice",
  "period": "2005 to today",
  "part": "III",
  "operation": "1 Extrusion (baseline)",
  "family": "subtractive",
  "culture": "harvest",
  "style": "axon",
  "what": "The computational successor to the Daylight Factor: instead of one sunless\nstandard sky, a full year of real skies (~8,760 hours from a local weather\nfile) is ray-traced through the design with Radiance. The result is the metric\npair that now governs certification and, increasingly, design judgement — a\nsufficiency measure (sDA) and an excess measure (ASE). The pair is the\npedagogy: sufficiency alone rewards a glass box; only sufficiency and excess\ntogether force the shading, depth, and carving decisions that make\narchitecture.",
  "numbers": [
   "sDA₃₀₀/₅₀% = % of floor area receiving ≥300 lux from daylight alone for ≥50% of annual occupied hours (typically 08:00–18:00)",
   "ASE₁₀₀₀,₂₅₀ₕ = % of floor area receiving >1,000 lux of direct sun for >250 h/year, modelled without blinds — the glare and overheating proxy",
   "LEED v4/v4.1: 2 points at sDA ≥55%, 3 points at sDA ≥75%, with ASE ≤10% expected",
   "Supporting vocabulary: UDI bins useful light at 100–3,000 lux; DGP rates glare from imperceptible (<35%) to intolerable (>45%)",
   "Old baseline for contrast: Daylight Factor <2% needs permanent supplement, >5% well daylit — orientation-blind, climate-blind, being retired"
  ],
  "studio": "Run the pair, not the single number: the scheme that maximizes sDA will fail\nASE, and resolving that tension — with the aperture, the reveal, the screen —\nis where the design happens.",
  "img": "images/cbdm-metrics.jpg",
  "portrait": "images/cbdm-metrics_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a standard 8 m side-lit test room cut open at noon in mid-December, low southern sun; furnishing and figures illustrative. The winter beam rakes past the window head almost to the back wall: the over-lit wedge is exactly what ASE counts as excess, while the gray rear corners are what sDA flags as insufficient — the metric pair visible in one section.",
  "instrument": "images/cbdm-metrics_instrument.svg",
  "instrument_caption": "The same 8 m room under three noons: at June noon (62°) the direct patch stops 1.0 m from the window; at winter noon (15°) it rakes from 3.0 m depth to the 8 m back wall — 4.9 m of floor in direct beam, the excess ASE polices, at the very depth diffuse sufficiency never reaches. Sufficiency and excess arrive through the same window, at different angles. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "London 51.5°N · side-lit test room 8 m deep, south window wall at left (sill 0.85, head 2.5) · noon profile angles per season · direct beam = the ASE story · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 62,
     "color": "#EFCB8A",
     "m2": 11.2
    },
    {
     "label": "equinox noon",
     "deg": 38,
     "color": "#E3993E",
     "m2": 13.2
    },
    {
     "label": "Dec 21 noon",
     "deg": 15,
     "color": "#B85331",
     "m2": 19.8
    }
   ]
  }
 },
 {
  "slug": "en-17037",
  "title": "EN 17037 — Daylight in Buildings",
  "source": "European Committee for Standardization (CEN)",
  "location": "Europe",
  "period": "2018, amended 2021",
  "part": "III",
  "operation": "1 Extrusion (baseline)",
  "family": "subtractive",
  "culture": "harvest",
  "style": "axon",
  "what": "The current European daylight standard replaces the fixed overcast-sky Daylight\nFactor with climate-based targets assessed over the year, and — uniquely among\nstandards — ties **view-out geometry** directly to urban form: sight angles and\nsightline distances that no narrow court can satisfy. Its four assessments\n(daylight provision, sunlight exposure, view out, glare protection) turn \"good\nlight\" into measurable tiers that shape floor-plate depth, court width, and\nsetback long before a facade is drawn.",
  "numbers": [
   "Daylight provision (climate-based route): minimum 300 lux over 50% of the plane + 100 lux over 95%, for ≥50% of daylight hours; medium 500/300 lux; high 750/500 lux (upper tiers reconstructed from secondary documentation — verify before quoting (unverified))",
   "Sunlight exposure: ≥1.5 h direct sun (minimum) up to 3–4 h (medium/high) on a reference date, commonly 21 March",
   "View out, three tiers: horizontal sight angle ≥14° / 28° / 54°; outside sightline distance ≥6 m / 20 m / 50 m; layers seen (landscape → +1 layer → sky + ground + landscape)",
   "Glare: DGP-based, three tiers",
   "The sleeper clause: a 54° sight angle and a 50 m sightline are urban dimensions — they cannot be met by carving a 6 m courtyard"
  ],
  "studio": "Test any scheme against the view-out tiers and you will rediscover why the\nperimeter block, the open block, and the through-view slot exist: the standard\nis a covert theory of urban form.",
  "img": "images/en-17037.jpg",
  "portrait": "images/en-17037_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a ground-floor room behind a 6 m court and an 18 m obstruction, Brussels, cut open at equinox noon; furnishing and figures illustrative. No direct sun ever crosses the court: the room lives on the thin wash of sky falling down the shaft, brightest at the glass and gone within three meters — the condition the standard's tiers are written to forbid.",
  "instrument": "images/en-17037_instrument.svg",
  "instrument_caption": "Across the 6 m court the 18 m obstruction leaves the window plane and the room floor at 0.0 m² of direct sun at all three noons — even June's 63° cannot clear a 70° obstruction angle. The ≥1.5 h equinox sunlight criterion is unmeetable from the start, and the 54° view-out angle more so: the court fails as urban form before the facade is drawn. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Brussels 50.8°N · N–S section, south at left · 18 m obstruction across a 6 m court, ground-floor room behind (window head 2.1 m) · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 63,
     "color": "#EFCB8A",
     "m2": 141.6
    },
    {
     "label": "equinox noon (EN 17037 reference)",
     "deg": 39,
     "color": "#E3993E",
     "m2": 79.9
    },
    {
     "label": "Dec 21 noon",
     "deg": 16,
     "color": "#B85331",
     "m2": 43.5
    }
   ]
  }
 },
 {
  "slug": "china-gb50180",
  "title": "GB 50180 Sunlight-Hour Spacing",
  "source": "GB 50180-2018, Standard for Urban Residential Area Planning and Design",
  "location": "China (national; stricter values for Tianjin, Changsha, Chongqing)",
  "period": "2018 edition, in force",
  "part": "III",
  "operation": "1 Extrusion (baseline)",
  "family": "additive",
  "culture": "harvest",
  "style": "axon",
  "what": "The clearest living example of a sunlight-hours code mechanically producing urban form. GB 50180 mandates a minimum duration of direct sun on the lowest habitable window, varying by climate zone and city size: typically 1 hour on the winter solstice for large cities in temperate/warm zones, up to 2–3 hours on \"Great Cold\" day (大寒, ~20 Jan) for cities such as Tianjin, Changsha and Chongqing, and a stricter 2-hour winter-solstice minimum for elderly housing nationally. Municipalities convert the hour requirement into spacing-to-height (间距/高度) ratio formulas that developers use directly to set slab spacing — the sun rule arrives on site as a distance.",
  "numbers": [
   "1 h direct sun on the winter solstice at the lowest habitable window — large cities, temperate/warm zones",
   "2–3 h on \"Great Cold\" day (大寒, ~20 Jan) for cities such as Tianjin, Changsha, Chongqing",
   "Elderly housing: 2 h winter-solstice minimum, nationally",
   "Municipal spacing-to-height (间距/高度) ratio formulas translate hours into slab spacing used directly by developers"
  ],
  "studio": "Run the comparative-code week: comply with GB 50180's spacing formula on the European block and compare the resulting mass to the local envelope — the fastest way to make a code feel like a design decision rather than a fact of nature.",
  "img": "images/china-gb50180.jpg",
  "portrait": "images/china-gb50180_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the 30 m gap between two 18 m Beijing slabs, cut open around noon on Great Cold day in late January; furnishing and figures illustrative. The low beam grazes the southern slab and just reaches the lowest habitable window of the northern block — the single grazing contact the spacing formula is engineered to produce.",
  "instrument": "images/china-gb50180_instrument.svg",
  "instrument_caption": "Two 18 m slabs at ~1.7H (30.6 m clear): at Great Cold noon (profile 30°) the lowest window band at 0.9 m sill is fully lit (0.27 of 0.27 m²), while at winter-solstice noon (27°) the same band receives 0.0 m² — the spacing is cut to the exact day the code names, and three degrees of sun altitude is the whole difference between compliance and darkness. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Beijing 39.9°N · N–S section, south at left · two 18 m slabs, 30.6 m clear (≈1.7H) · lowest habitable window sill 0.9 m on the north slab · noon profile angles: Jun 73° / Great Cold 30° / winter solstice 27° · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 73,
     "color": "#EFCB8A",
     "m2": 580.3
    },
    {
     "label": "Great Cold (~20 Jan) noon",
     "deg": 30,
     "color": "#E3993E",
     "m2": 349.3
    },
    {
     "label": "Dec 21 noon",
     "deg": 27,
     "color": "#B85331",
     "m2": 317.5
    }
   ]
  }
 },
 {
  "slug": "hilberseimer-spacing",
  "title": "Hilberseimer's Latitude Arithmetic",
  "source": "Ludwig Hilberseimer (after Baumeister); Zeilenbau planning",
  "location": "Berlin, Paris, Moscow (calculated); Frankfurt, Karlsruhe (built Zeilenbau)",
  "period": "1929–1936",
  "part": "III",
  "operation": "1 Extrusion (baseline)",
  "family": "additive",
  "culture": "harvest",
  "style": "axon",
  "what": "Zeilenbau planning turned sun angle into the generator of density: parallel slab rows spaced so every dwelling receives its minimum of direct sun. Hilberseimer began from Baumeister's simple h = b (1:1) ratio — a 45° light-incidence angle — and by 1935–36 made the arithmetic latitude-specific: to give south-facing facades four hours of direct winter-solstice sun between 10:00 and 14:00, slab spacing must be a fixed multiple of building height that grows with latitude. Density is not chosen; it falls out of the sun.",
  "numbers": [
   "Baumeister baseline: h = b (1:1), i.e. a 45° light-incidence angle",
   "Required spacing for 4 h of winter-solstice sun (10:00–14:00): 3.63 × building height in Paris, 4.73 × in Berlin (51.5°N), 6.78 × in Moscow",
   "Minimum two (later four) hours of direct sun per dwelling per day",
   "Consequence: Hilberseimer's later Chicago \"Settlement Unit\" proposals dropped to ~200 people/ha",
   "Frankfurt Zeilenbau ran NNW–SSE, living rooms and kitchens west, bedrooms east; Gropius demonstrated taller-slabs-wider-spacing at Dammerstock, Karlsruhe, 1929 (his exact spacing ratios (unverified))"
  ],
  "studio": "At Innsbruck's latitude the same arithmetic applies: choose a winter sun-hours target and the spacing-to-height ratio of the whole block is already decided — run the numbers before drawing the massing.",
  "img": "images/hilberseimer-spacing.jpg",
  "portrait": "images/hilberseimer-spacing_portrait.jpg",
  "portrait_caption": "Synthetic photograph — two Berlin Zeilenbau rows 47 m apart, cut open at about 10:00 on the winter solstice; furnishing and figures illustrative. The 12° beam clears the first row and grazes the foot of the next: the marginal hour at the start of the required four, with the calculated emptiness between the rows as its price.",
  "instrument": "images/hilberseimer-spacing_instrument.svg",
  "instrument_caption": "At 4.73 H — 47.3 m between 10 m rows — the Dec 21 ~10:00 beam (profile ≈12°) lands 0.3 m short of the facing row and lights its full facade base: the spacing is exactly the length of the winter morning shadow, nothing spare. At equinox and June noon (38°/61°) the gap is sun-filled (lit area 428 → 636 m² across the plate); density here is not chosen but computed from the sun. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Berlin 52.5°N · N–S section, south at left · two 10 m Zeilen rows, 47.3 m clear (4.73 H) · profile angles: Jun noon 61° / equinox noon 38° / Dec 21 ~10:00 ≈12°, the start of the required 4 h window · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 61,
     "color": "#EFCB8A",
     "m2": 635.8
    },
    {
     "label": "equinox noon",
     "deg": 38,
     "color": "#E3993E",
     "m2": 599.5
    },
    {
     "label": "Dec 21 ~10:00",
     "deg": 12,
     "color": "#B85331",
     "m2": 428.3
    }
   ]
  }
 },
 {
  "slug": "hobrecht-mietskaserne",
  "title": "Hobrecht Plan and the Mietskaserne",
  "source": "James Hobrecht, 1862 plan for Berlin",
  "location": "Berlin, Germany",
  "period": "1862–1875 (modern descendants ongoing)",
  "part": "III",
  "operation": "8 Courtyard insertion",
  "family": "subtractive",
  "culture": "harvest",
  "style": "axon",
  "what": "Hobrecht's 1862 plan required every building to be reachable from a rear yard of at least 5.34 × 5.34 m — a dimension set by the turning and operating radius of a horse-drawn fire engine, not by daylight — and capped heights at ~20 m. Regulating only block outlines, minimum court size, and street width, it let speculative builders stack Vorderhaus, Seitenflügel and Hinterhaus around minimal Höfe, producing the Mietskaserne. A life-safety minimum, applied without a parallel habitability minimum, was read by the market as a permission.",
  "numbers": [
   "Minimum rear yard 5.34 × 5.34 m — the turning radius of a horse-drawn fire engine",
   "Height cap ~20 m (1862); densities exceeding 1,000 inhabitants/ha",
   "Berlin Traufhöhe 22 m, dating to an 1875 regulation tied to a mandated 22 m minimum street width",
   "Modern Abstandsflächen: setback of 0.4 × wall height residential/mixed (0.2H commercial, absolute minimum 3 m; some Länder require more)",
   "As of 2019, only ~0.35% of Berlin's ~370,000 buildings exceeded 35 m",
   "DIN 5034 remains the German daylight standard; its current status relative to DIN EN 17037 is (unverified)"
  ],
  "studio": "Every minimum in the given envelope will be read by the scheme as a permission — students should replace the 5.34 m fire-hose court with a daylight-derived court dimension and account for the area they lose.",
  "img": "images/hobrecht-mietskaserne.jpg",
  "portrait": "images/hobrecht-mietskaserne_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a 5.34 m Mietskaserne Hof between 20 m walls, cut open at noon in late June; furnishing and figures illustrative. Even under the year's highest sun the beam touches only the top storeys of the court wall; the cobbles at the bottom of the shaft live in permanent shadow — the fire engine's dimension, read by the market as permission.",
  "instrument": "images/hobrecht-mietskaserne_instrument.svg",
  "instrument_caption": "The 5.34 m court between 20 m walls: the court floor receives 0.0 m² of direct sun at all three noons, and even at June noon (61°) the court facade is lit only above z = 10.4 m — the bottom three storeys never see the sun; by winter noon (14°) the lit band starts at 18.7 m, one storey below the eaves. A life-safety minimum, computed as a daylight sentence. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Berlin 52.5°N · N–S section through a Hof, south at left · Vorderhaus and Seitenflügel 20 m tall, court 5.34 m wide · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 61,
     "color": "#EFCB8A",
     "m2": 52.0
    },
    {
     "label": "equinox noon",
     "deg": 38,
     "color": "#E3993E",
     "m2": 37.4
    },
    {
     "label": "Dec 21 noon",
     "deg": 14,
     "color": "#B85331",
     "m2": 29.8
    }
   ]
  }
 },
 {
  "slug": "japan-shasen",
  "title": "Japanese Shasen Planes",
  "source": "Building Standards Act, Art. 56 and 56-2 (after nisshōken litigation)",
  "location": "Japan",
  "period": "1970s litigation, hardened into current law",
  "part": "III",
  "operation": "4 Shear / oblique slice",
  "family": "subtractive",
  "culture": "harvest",
  "style": "axon",
  "what": "Decades of nisshōken (right-to-sunshine) litigation hardened into geometry: three diagonal planes act simultaneously on every site — a road diagonal rising from the far side of the road, an adjacent-site diagonal starting at a datum height, and the north-side diagonal (kitagawa shasen) starting at just 5 m in low-rise zones with no compliance alternative. This last plane is responsible for the sheared north faces of small Tokyo houses. A parallel shadow-duration rule (nikage kisei) limits cumulative winter-solstice shadow on neighbouring land.",
  "numbers": [
   "Road diagonal plane: gradient ~1:1.25 residential, 1:1.5 commercial/industrial, rising from the far side of the road",
   "Adjacent-site diagonal plane: starting at 20 m (residential, 1:1.25) or 31 m (commercial/industrial, 1:2.5)",
   "North-side diagonal (kitagawa shasen): from 5 m in low-rise zones or 10 m in mid/high-rise zones, gradient 1:1.25, no compliance alternative",
   "Nikage kisei (Art. 56-2): shadow measured at 1.5, 4, or 6.5 m above neighbouring ground along lines 5 m and 10 m from the boundary; typically 3–5 cumulative hours between 08:00 and 16:00 (09:00–15:00 in Hokkaidō), referenced to the winter solstice"
  ],
  "studio": "Rebuilding the Innsbruck block under three simultaneous diagonal planes is the fastest way to feel a code as a design decision — the sheared roof is not a formal preference but a neighbour's sunlight, drawn.",
  "img": "images/japan-shasen.jpg",
  "portrait": "images/japan-shasen_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a small Tokyo house sheared by the kitagawa shasen, cut open at winter-solstice noon; furnishing and figures illustrative. The 31° beam slides down the sheared north face and lands on the neighbour's upper floor, where the futons air in the sun the plane was drawn to protect; the garden between stays cold.",
  "instrument": "images/japan-shasen_instrument.svg",
  "instrument_caption": "Below the 5 m + 1:1.25 north-side plane: at June noon (78°) 3.0 of the neighbour's 4 m garden strip is lit; at equinox noon (54°) sun still holds the foot of their facade; at winter-solstice noon (31°) it retreats up the facade to z = 3.9 m — the upper floor keeps its sun, the ground concedes it to the nikage hour-count. The sheared roof meters exactly what the neighbour keeps, season by season. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Tokyo 35.7°N · N–S section, south at left, lot boundary at x = 10 · house sheared by the north-side plane (5 m at the boundary, rising 1:1.25 inward, capped at 7.5 m) · neighbour's garden and 6 m house beyond · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 78,
     "color": "#EFCB8A",
     "m2": 129.6
    },
    {
     "label": "equinox noon",
     "deg": 54,
     "color": "#E3993E",
     "m2": 123.2
    },
    {
     "label": "Dec 21 noon",
     "deg": 31,
     "color": "#B85331",
     "m2": 110.6
    }
   ]
  }
 },
 {
  "slug": "knowles-solar-envelope",
  "title": "Knowles Solar Envelope",
  "source": "Ralph Knowles (USC); Boulder Revised Code §9-9-17",
  "location": "Los Angeles (USC research); Boulder, Colorado (law)",
  "period": "1974–2006 (Knowles); Boulder ordinance in force",
  "part": "III",
  "operation": "3 Solar carve",
  "family": "subtractive",
  "culture": "harvest",
  "style": "axon",
  "what": "The solar envelope is the buildable volume derived by sweeping cutoff planes defined by the sun's position at specified times on specified dates, such that anything built inside it never shadows a neighbouring site beyond the chosen cutoff period. Projecting those time-based shadow-limit planes inward from every property line simultaneously, their intersection is the maximum buildable form — usually faceted and stepped, never a box. The inverse, the solar fan, is the volume of unobstructed sun access radiating from a target point or facade back toward the sky: what may not be built if a courtyard is to keep its sun.",
  "numbers": [
   "Ralph Knowles (USC, d. 2019): Energy and Form (1974), Sun Rhythm Form (1981), Ritual House (2006)",
   "Example cutoff: no shadow on adjacent property between 09:00 and 15:00 on the winter solstice",
   "The limit is solar-relational, varying with latitude, lot orientation, and chosen access period; Knowles proposed solar access zoning as an actual legal instrument",
   "Built in law: Boulder, Colorado (Boulder Revised Code §9-9-17) defines a \"solar fence\" — an invisible height envelope, varying by Solar Access Area, that new construction may not shadow beyond, tested at 14:00 on 21 December, with a formal Solar Exception process requiring neighbour consent",
   "Built in architecture: Studio Gang's Solar Carve Tower"
  ],
  "studio": "Draw three envelopes on the same Innsbruck parcel at the same scale — the given legal envelope, Knowles's solar envelope for that latitude, and the solar fan protecting the neighbours' windows: the differences between the three are the project.",
  "img": "images/knowles-solar-envelope.jpg",
  "portrait": "images/knowles-solar-envelope_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a stepped building filling Knowles's solar envelope, Boulder, cut open at 9:00 on the winter solstice, sun low in the southeast; furnishing and figures illustrative. The building's shadow stretches exactly to the property line and stops; beyond it the neighbour's yard and panels sit in thin, full winter sun — the cutoff hour, built.",
  "instrument": "images/knowles-solar-envelope_instrument.svg",
  "instrument_caption": "The envelope sloping from 6.5 m down to the property line keeps the protected lot's ground 100% lit at June noon (73°), winter noon (27°) and the 9:00 winter cutoff (≈18°), whose shadow tip lands exactly on the line at x = 20. The envelope is nothing but the outermost shadow of the outermost protected hour, solved for built volume. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Boulder 40.0°N · N–S section, south at left · envelope sloping from 6.5 m down to the north property line at x = 20 · cutoff: no shadow past the line 9:00–15:00 on Dec 21 · profile angles: Jun noon 73° / Dec noon 27° / Dec 9:00 ≈18° · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 73,
     "color": "#EFCB8A",
     "m2": 241.0
    },
    {
     "label": "Dec 21 noon",
     "deg": 27,
     "color": "#E3993E",
     "m2": 241.0
    },
    {
     "label": "Dec 21 9:00 (cutoff)",
     "deg": 18,
     "color": "#B85331",
     "m2": 241.0
    }
   ]
  }
 },
 {
  "slug": "laws-of-the-indies",
  "title": "Laws of the Indies",
  "source": "Philip II, 148 ordinances (1573)",
  "location": "Spanish colonial Americas",
  "period": "1573",
  "part": "III",
  "operation": "11 Tunnelling / passage",
  "family": "additive",
  "culture": "filter",
  "style": "axon",
  "what": "The 148 ordinances of 1573 codified an idealized central plaza of ~600 × 400 ft and — crucially — specified that street width should vary by climate: narrower in hot regions (Cartagena), wider in cool highlands (Antigua). A codified climate rule for urban shading at street level, four centuries before Masdar. At building scale the zaguán leads to one or more patios, with principal rooms opening onto the patio rather than the street.",
  "numbers": [
   "148 ordinances under Philip II, 1573",
   "Idealized central plaza ~600 × 400 ft",
   "Street width varies by climate: narrow in hot regions (Cartagena), wide in cool highlands (Antigua)",
   "Building scale: zaguán → patio sequence; principal rooms face the patio, not the street"
  ],
  "studio": "The oldest proof that street width is a climatic instrument that can be written into law — the shaded street is a designed artefact, not a leftover between buildings.",
  "img": "images/laws-of-the-indies.jpg",
  "portrait": "images/laws-of-the-indies_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a 6 m Cartagena street between whitewashed two-storey houses, cut open at three in the afternoon on an equinox day; furnishing and figures illustrative. The street floor lies wholly in shade while sun clips only the upper balconies — the ordinance's narrowness doing its climatic work through the trading hours.",
  "instrument": "images/laws-of-the-indies_instrument.svg",
  "instrument_caption": "In the 6 m street between 8 m facades at 10.4°N, the ground is fully lit (5.9 of 6 m) only near the zenith noon (89°); by 9:00 and 15:00 (profile 45° from either side) the street floor receives 0.0 m² of sun. Written street width delivers shade for all but the overhead hour — the law is a sundial run in reverse. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Cartagena 10.4°N · E–W section through a N–S street 6 m wide between 8 m facades, west at left · one equinox day: ~9:00 sun from the east (right), noon near zenith, ~15:00 from the west (left) · schematic geometry",
   "hours": [
    {
     "label": "equinox ~12:30",
     "deg": 89,
     "color": "#EFCB8A",
     "m2": 84.9
    },
    {
     "label": "equinox ~15:00",
     "deg": 45,
     "color": "#E3993E",
     "m2": 52.1
    },
    {
     "label": "equinox ~9:00",
     "deg": 45,
     "color": "#B85331",
     "m2": 52.1
    }
   ]
  }
 },
 {
  "slug": "nyc-1916-setback",
  "title": "NYC 1916 Setback Envelope",
  "source": "1916 Zoning Resolution (McAneny, Bassett); Hugh Ferriss \"Four Stages\"",
  "location": "New York City, USA",
  "period": "1915–1961",
  "part": "III",
  "operation": "2 Setback / stepping",
  "family": "subtractive",
  "culture": "harvest",
  "style": "axon",
  "what": "The Equitable Building (120 Broadway, 1915) — 42 storeys at full block coverage with no setbacks, its shadow reported to reach nearly a fifth of a mile — became the public argument for America's first comprehensive zoning code. The 1916 Resolution set setback ratios keyed to street width and confined uncapped towers to 25% of the lot, producing the tiered \"wedding cake\" as the only by-right shape. Hugh Ferriss's \"Four Stages\" charcoals render the raw legal envelope successively carved toward a habitable form — law becoming geometry.",
  "numbers": [
   "Equitable Building, 1915: 42 storeys, full block coverage, shadow reported at nearly a fifth of a mile",
   "1916 Zoning Resolution: setback ratios keyed to street width; uncapped tower confined to 25% of the lot",
   "Ferriss \"Four Stages\" drawn 1922, published in The Metropolis of Tomorrow, 1929",
   "1961 Resolution: setback formulas replaced by FAR and plaza bonuses; the sky exposure plane survives as its descendant; Special Midtown District still requires a formal \"daylight evaluation\""
  ],
  "studio": "The maximum envelope handed to each student is a fossilized daylight rule of exactly this kind — Ferriss's four-stage sequence from legal envelope to habitable form is, almost exactly, the drawing set the studio asks for.",
  "img": "images/nyc-1916-setback.jpg",
  "portrait": "images/nyc-1916-setback_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a 1916-envelope wedding cake on the south side of a 30 m avenue, cut open at noon in late June; furnishing and figures illustrative. The beam clears the tiers and lands as a bright strip on the far sidewalk; the rest of the avenue stays in the envelope's shadow — the law's best hour, and its limit.",
  "instrument": "images/nyc-1916-setback_instrument.svg",
  "instrument_caption": "The tiered envelope on a 30 m street: at June noon (73°) the setbacks let the beam through to light 9.4 m of the far sidewalk; at equinox and winter noon (49°/26°) the street receives 0.0 m² of direct sun. What the wedding cake defends is the sky angle above the street, not the winter beam — Ferriss's charcoal glow is diffuse light, and the computation says so. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "New York 40.7°N · N–S section, south at left · tiered envelope on the south blockfront (street wall 45 m ≈ 1.5× street width), 30 m street to the north (x 18–48) · tower on 25% of the lot to 110 m · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 73,
     "color": "#EFCB8A",
     "m2": 4782.3
    },
    {
     "label": "equinox noon",
     "deg": 49,
     "color": "#E3993E",
     "m2": 2732.6
    },
    {
     "label": "Dec 21 noon",
     "deg": 26,
     "color": "#B85331",
     "m2": 2000.7
    }
   ]
  }
 },
 {
  "slug": "nyc-1961-far",
  "title": "NYC 1961 — FAR and the Tower in the Plaza",
  "source": "New York City Zoning Resolution",
  "location": "New York",
  "period": "1961; Special Midtown District 1982",
  "part": "III",
  "operation": "1 Extrusion (baseline)",
  "family": "additive",
  "culture": "harvest",
  "style": "axon",
  "what": "The second great rewriting of New York's light law: the 1916 setback wedding\ncake is replaced by **Floor Area Ratio** — a single number multiplying the lot\n— plus plaza bonuses that traded ground-level open space for extra height. The\nresult was the freestanding tower in the plaza, and a new descendant of the\nsetback logic, the **sky exposure plane**. The 1982 Special Midtown District\nwent further: a proposed massing is compared computationally against a\nreference daylight-compliance envelope — an early ancestor of today's\nscored, simulation-checked zoning.",
  "numbers": [
   "FAR = gross floor area ÷ lot area: one number replaces the 1916 setback geometry",
   "Plaza bonus: up to 20% extra floor area for ground-level public plazas (the tower-in-the-plaza deal)",
   "Sky exposure plane: an inclined plane rising from the street line that the massing may not pierce",
   "Special Midtown \"daylight evaluation\": proposal scored against a reference envelope (waiver possible with compensating design) (unverified in detail)",
   "Inner-court minimums (ZR §23-352): below 75 ft ≥800 sq ft with no dimension <20 ft; above 75 ft ≥1,200 sq ft, none <30 ft"
  ],
  "studio": "FAR is the abstraction the studio works inside everywhere: the same floor-area\nnumber admits a squat slab or a slender tower with opposite daylight outcomes —\nwhich is exactly why judgement, not compliance, has to decide the form.",
  "img": "images/nyc-1961-far.jpg",
  "portrait": "images/nyc-1961-far_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a midtown block holding equal floor area twice, a squat full-lot slab and a slender plaza tower, cut open at equinox noon in late September; furnishing and figures illustrative. The slab buries its own street in shadow while the tower's plaza sits in full sun — one FAR, two opposite daylight lives.",
  "instrument": "images/nyc-1961-far_instrument.svg",
  "instrument_caption": "Equal floor area, opposite shadows: at equinox noon (49°) the 30 m slab leaves its 30 m street only 4.1 m of sun while the 90 m tower's plaza is 100% lit; at winter noon (26°) the tower drags a 185 m shadow across the blocks to its north. The daylight outcome is decided entirely by the massing FAR's single number cannot see — which is the argument for judgement over compliance. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "New York 40.7°N · N–S section, south at left · equal floor area: 30 m slab on its full lot (x 0–36) vs 90 m tower on a quarter of its lot (x 96–108) behind a plaza (x 66–96) · street between at x 36–66 · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 73,
     "color": "#EFCB8A",
     "m2": 9054.0
    },
    {
     "label": "equinox noon",
     "deg": 49,
     "color": "#E3993E",
     "m2": 8287.2
    },
    {
     "label": "Dec 21 noon",
     "deg": 26,
     "color": "#B85331",
     "m2": 7595.9
    }
   ]
  }
 },
 {
  "slug": "paris-mansard",
  "title": "Paris Mansard Loophole",
  "source": "1783 Paris height limit; 1902 regulation",
  "location": "Paris, France",
  "period": "1783–1902",
  "part": "III",
  "operation": "6 Chamfer / erosion",
  "family": "additive",
  "culture": "harvest",
  "style": "axon",
  "what": "The 1783 height limit fixed roughly 20 m measured only to the cornice, excluding roof volume — a measuring loophole that made the steep mansard roof into free floor area. The 1902 regulation widened the loophole further, permitting up to four additional floors within the roof zone above the cornice datum. The mansard is not a stylistic choice but a legally optimized form: the uncounted volume of the code, built.",
  "numbers": [
   "1783: height limit ~20 m measured only to the cornice, roof volume excluded",
   "1902: up to four additional floors permitted within the roof zone above the cornice datum",
   "The Haussmannian gabarit keyed to street width, and bow windows permitted to project past it, is well established in general histories but (unverified) at primary-source level"
  ],
  "studio": "Every code has an uncounted volume — roof zone, loggia, unheated buffer, below-grade. Find the Innsbruck envelope's uncounted volume and design into it.",
  "img": "images/paris-mansard.jpg",
  "portrait": "images/paris-mansard_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a Haussmannian street wall and its uncounted mansard, cut open at equinox noon in late March; furnishing and figures illustrative. Sun clears the slate roof and lands only on the opposite building above 12 m: the attic floors the loophole created are also the floors that keep the light.",
  "instrument": "images/paris-mansard_instrument.svg",
  "instrument_caption": "At equinox noon (41°) sun crosses the 25 m mansard crown and reaches the opposite facade only above z = 12.0 m; at winter noon (18°) only the roof zone above the 20 m cornice line is lit at all; the street keeps just 2.3 m of sun even at June noon (64°). The uncounted volume trades daylight exclusively with its twin across the street — free floor area, paid for below. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Paris 48.9°N · N–S section, south at left · 20 m cornice + mansard to 25 m (the loophole floors), 12 m street, facing 20 m facade at x = 22 · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 64,
     "color": "#EFCB8A",
     "m2": 309.0
    },
    {
     "label": "equinox noon",
     "deg": 41,
     "color": "#E3993E",
     "m2": 196.8
    },
    {
     "label": "Dec 21 noon",
     "deg": 18,
     "color": "#B85331",
     "m2": 135.5
    }
   ]
  }
 },
 {
  "slug": "uk-right-to-light",
  "title": "The English Right to Light",
  "source": "Prescription Act 1832; Colls v. Home & Colonial Stores (1904); Percy Waldram; BRE 209 (3rd ed. 2022)",
  "location": "England, UK",
  "period": "1832–2022",
  "part": "III",
  "operation": "5 Notch",
  "family": "subtractive",
  "culture": "harvest",
  "style": "axon",
  "what": "Under the Prescription Act 1832, a window that has received daylight uninterrupted for 20 years acquires an easement. Colls v. Home & Colonial Stores (1904) set the test at \"sufficient light according to the ordinary notions of mankind,\" measured by the Waldram diagram: a room is adequately lit if at least 50% of its floor area receives a sky factor of 0.2% — the 50/50 rule. In planning practice, BRE 209 supplies the working screens: the 45° rule in both plan and section, the 25° rule from the lowest affected window, and VSC ≥ 27% on the window plane. A neighbour's existing window becomes a legal notch that must be carved out of your envelope.",
  "numbers": [
   "Prescription Act 1832: 20 years of uninterrupted light creates an easement",
   "Waldram 50/50 rule: ≥50% of floor area with a 0.2% sky factor",
   "BRE 45° rule: cone at 45° from the neighbouring window's centre in both plan and section",
   "BRE 25° rule: anything above 25° from the lowest affected window triggers detailed assessment",
   "VSC ≥ 27% adequacy threshold; a drop below 27% and below 0.8× the former value flags a loss",
   "APSH ≥ 25% of annual probable sunlight hours, including ≥5% in winter (21 Sept – 21 Mar)"
  ],
  "studio": "The neighbour's window projects a cone of protected sky into your site: draw the 45°/25° planes first and the buildable envelope is what remains — the notch is designed by someone else's light.",
  "img": "images/uk-right-to-light.jpg",
  "portrait": "images/uk-right-to-light_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a protected Victorian rear window and the new block built exactly to the BRE 25° line, cut open at winter-solstice noon; furnishing and figures illustrative. The new building takes the whole 15° winter beam on its own face; the easement window that was sunlit through the equinoxes now holds only gray sky light.",
  "instrument": "images/uk-right-to-light_instrument.svg",
  "instrument_caption": "An obstruction built exactly to the 25° screen from the window centre: the protected window band is fully lit at June and equinox noon (62°/38° — 0.18 of 0.18 m²) and receives 0.0 m² at winter noon (15°). The screen secures the equinox sun and forfeits the winter — precisely why APSH carries its separate ≥5% winter clause, and why the notch a neighbour's window cuts from your envelope is deeper than the 25° plane suggests. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "London 51.5°N · N–S section, south at left · new 7.1 m block whose top corner sits on the 25° line from the protected window centre (x = 20, z = 1.5) 12 m away · window band 1.2–1.8 m · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 62,
     "color": "#EFCB8A",
     "m2": 170.3
    },
    {
     "label": "equinox noon",
     "deg": 38,
     "color": "#E3993E",
     "m2": 148.7
    },
    {
     "label": "Dec 21 noon",
     "deg": 15,
     "color": "#B85331",
     "m2": 108.9
    }
   ]
  }
 },
 {
  "slug": "zeilenbau-heliotherapy",
  "title": "Zeilenbau and Heliotherapy",
  "source": "Ernst May (New Frankfurt); CIAM Athens Charter; Beatriz Colomina, X-Ray Architecture (2019)",
  "location": "Frankfurt and Karlsruhe, Germany; Paimio, Finland; Netherlands (Zonnestraal)",
  "period": "1926–1943",
  "part": "III",
  "operation": "1 Extrusion (baseline)",
  "family": "additive",
  "culture": "harvest",
  "style": "axon",
  "what": "The Zeilenbau slab is orientation made into planning doctrine. Frankfurt's preferred orientation ran NNW–SSE with living rooms and kitchens west and bedrooms east — a heliotherapeutic logic, later criticized by Henry Wright for overheating west rooms in summer and under-lighting them in winter. Ernst May built it across New Frankfurt (Westhausen, 1929–31); Gropius demonstrated at Dammerstock (1929) that taller slabs at proportionally wider spacing deliver more dwellings per hectare at equal daylight. CIAM's Athens Charter (1933, published 1943) demanded \"a minimum amount of solar exposure ... in all dwellings,\" high blocks widely spaced, and rejection of the corridor street. Behind it stands tuberculosis: Colomina's X-Ray Architecture argues modernism's flat roofs, terraces, glass walls, white surfaces and ribbon windows come out of TB treatment protocols — Paimio Sanatorium (Aalto, 1929–33) \"a medical instrument in its own right,\" Zonnestraal (Duiker & Bijvoet, 1926–31) the Dutch parallel.",
  "numbers": [
   "Frankfurt orientation NNW–SSE: living rooms and kitchens west, bedrooms east",
   "Westhausen, Ernst May, 1929–31; Dammerstock, Gropius, Karlsruhe, 1929 (exact spacing ratios (unverified) — use Hilberseimer's figures)",
   "CIAM 1933: minimum solar exposure required in all dwellings; high blocks widely spaced",
   "Paimio Sanatorium 1929–33; Zonnestraal 1926–31 — architecture as medical instrument"
  ],
  "studio": "Sun became a prescription before it became a code: the slab, its orientation, and its spacing are one medical argument — and Wright's critique shows a single orientation rule can over- and under-serve the same room in different seasons.",
  "img": "images/zeilenbau-heliotherapy.jpg",
  "portrait": "images/zeilenbau-heliotherapy_portrait.jpg",
  "portrait_caption": "Synthetic photograph — one Westhausen dwelling with its west-facing living room, cut open around 19:00 on a late June evening; furnishing and figures illustrative. The 10° beam enters almost horizontally and floods the room to its back wall: the prescribed daily sun dose and Henry Wright's overheating critique are the same light, at the same hour.",
  "instrument": "images/zeilenbau-heliotherapy_instrument.svg",
  "instrument_caption": "One June afternoon on the west room: at 15:00 (profile 48°) the patch stops 1.8 m in; at 17:00 (27°) it reaches 4.3 m; by 19:00 (10°) the beam overshoots the whole 4.5 m floor and strikes the back wall itself. The heliotherapeutic dose arrives lowest and latest — deepest exactly when it is hottest, and absent from this room every winter afternoon the doctrine was meant to serve. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Frankfurt 50.1°N · E–W section through one Westhausen-type dwelling, west facade at left · living room 4.5 m deep behind a west window (sill 0.85, head 2.35) · June 21 afternoon profile angles: 15:00 ≈48° / 17:00 ≈27° / 19:00 ≈10° · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 15:00",
     "deg": 48,
     "color": "#EFCB8A",
     "m2": 18.0
    },
    {
     "label": "Jun 21 17:00",
     "deg": 27,
     "color": "#E3993E",
     "m2": 20.5
    },
    {
     "label": "Jun 21 19:00",
     "deg": 10,
     "color": "#B85331",
     "m2": 23.0
    }
   ]
  }
 },
 {
  "slug": "amsterdam-canal-house",
  "title": "Amsterdam Canal House",
  "source": "Amsterdam plot ordinances (canal-ring expansions)",
  "location": "Amsterdam, Netherlands",
  "period": "third canal ring 1609–20; fourth expansion 1656–68",
  "part": "II",
  "operation": "7 Coring / light well",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "Plot widths were fixed by ordinance on a deep, narrow, party-walled lot, so the house splits into voorhuis and achterhuis separated by an internal light court, the binnenplaats. Both flanks are blind party walls, so the tall street facade becomes an almost continuous glazing surface — the daylighting demand compressed onto the single permitted elevation, with the binnenplaats lighting the middle of the depth.",
  "numbers": [
   "Herengracht plot width: 30 Amsterdam feet (~8.5 m)",
   "Prinsengracht plot width: 22 feet (~6.2 m)",
   "Plot depths up to ~54.8 m",
   "Third canal ring 1609–20; fourth expansion 1656–68"
  ],
  "studio": "This is the direct European ancestor of the studio's condition — deep, narrow, party-walled, high coverage, one good face — and its answer: split the mass front and back and drop a light court between.",
  "img": "images/amsterdam-canal-house.jpg",
  "portrait": "images/amsterdam-canal-house_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a Herengracht canal house cut along its deep plot at noon in mid-December; furnishing and figures illustrative. The low sun rakes through the four-meter sash glazing across almost the whole voorhuis floor; the binnenplaats and achterhuis wait in half-light for the higher suns of summer.",
  "instrument": "images/amsterdam-canal-house_instrument.svg",
  "instrument_caption": "The 4.2 m street glazing rakes 8.4 m of the voorhuis floor at winter noon (14°) — the one permitted face doing all the winter work — while at June noon (61°) the binnenplaats takes over, dropping 1.2 m of sun into the court and 0.7 m through the achterhuis window. Facade and court split the year between them; the middle of the 24 m plot is never served by both at once. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Amsterdam 52.4°N · section along the plot depth, street facade at left (taken as south) · voorhuis 12 m deep behind 4.2 m-tall glazing, binnenplaats 4 m (x 12–16), achterhuis beyond · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 61,
     "color": "#EFCB8A",
     "m2": 75.1
    },
    {
     "label": "equinox noon",
     "deg": 38,
     "color": "#E3993E",
     "m2": 75.1
    },
    {
     "label": "Dec 21 noon",
     "deg": 14,
     "color": "#B85331",
     "m2": 90.1
    }
   ]
  }
 },
 {
  "slug": "beijing-siheyuan",
  "title": "Beijing Siheyuan",
  "source": "Chinese courtyard-compound builders (hutong fabric)",
  "location": "Beijing, China",
  "period": "traditional hutong fabric",
  "part": "II",
  "operation": "8 Courtyard insertion",
  "family": "subtractive",
  "culture": "filter",
  "style": "model",
  "what": "Because the hutong lanes run east–west, each walled compound is oriented north–south, with its principal halls facing south onto the internal court and the gate placed off-axis at the southeast corner. Compounds pack directly against one another, so all light comes from the internal court — orientation, not the street, is the daylight instrument.",
  "numbers": [
   "Hutong run east–west; compounds are north–south oriented",
   "Gate off-axis at the southeast corner",
   "Compounds pack directly against one another; all light from the internal court"
  ],
  "studio": "Orientation is the zero-cost first move: before any carving, aligning the court and its principal rooms to the sun determines what every later operation can achieve.",
  "img": "images/beijing-siheyuan.jpg",
  "portrait": "images/beijing-siheyuan_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a siheyuan court and its south-facing principal hall, cut open at winter-solstice noon; furnishing and figures illustrative. The 27° beam clears the low south wing, crosses the court and passes under the eave through the lattice doors, flooding the hall floor nearly to the rear wall — the orientation move doing all the work before any other device.",
  "instrument": "images/beijing-siheyuan_instrument.svg",
  "instrument_caption": "The eave meters the year: the hall floor receives 0.0 m of sun at June noon (73°), a 1.3 m strip at equinox (50°), and 4.8 of its 5.4 m depth at winter-solstice noon (27°). Court width and eave depth are tuned so the south-facing hall floods exactly when heat is wanted and stays dark when it is not — orientation as the zero-cost first instrument. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Beijing 39.9°N · N–S section, south at left · 4 m south wing, ~10 m court, principal hall facing south: eave at 3.2 m projecting 1.4 m before the lattice door (head 2.8 m) · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 73,
     "color": "#EFCB8A",
     "m2": 120.1
    },
    {
     "label": "equinox noon",
     "deg": 50,
     "color": "#E3993E",
     "m2": 118.0
    },
    {
     "label": "Dec 21 noon",
     "deg": 27,
     "color": "#B85331",
     "m2": 114.6
    }
   ]
  }
 },
 {
  "slug": "cairo-qaa-malqaf",
  "title": "Cairene Qa'a with Malqaf",
  "source": "Medieval Cairene builders and treatises (Ibn Yunus; Najm al-Dīn al-Miṣrī)",
  "location": "Cairo, Egypt",
  "period": "1350–1794 (dated examples)",
  "part": "II",
  "operation": "29 Light scoop / monitor",
  "family": "subtractive",
  "culture": "filter",
  "style": "model",
  "what": "The Cairene windcatcher shaft (malqaf) is paired with a raised timber lantern (shukhshaykha) over the central hall (qa'a), so that light and air are handled by the same rooftop element. The tall hall receives high, indirect light from the lantern while the shaft scoops wind from above the roofline — one sectional device doing both jobs in a dense, inward-turned fabric.",
  "numbers": [
   "Treatise proportions: Ibn Yunus ~2:1 base ratio; Najm al-Dīn al-Miṣrī ~4:1",
   "Dated examples: Qa'a of Muhibb al-Din al-Shafi'i (1350), House of al-Suhaymi (1648), Musafirkhana Palace (1779–88), House of al-Sinnari (1794)"
  ],
  "studio": "When the block is too deep for windows, raise the section: a rooftop monitor can deliver light and ventilation to the deepest room at once — one geometric move, two systems.",
  "img": "images/cairo-qaa-malqaf.jpg",
  "portrait": "images/cairo-qaa-malqaf_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a Cairene qa'a under its shukhshaykha lantern and malqaf, cut open at noon in mid-December; furnishing and figures illustrative. The winter beam enters the lantern's open sides and lands as a bright band high on the northern wall; the marble floor below stays in cool shade stirred by the windcatcher's falling air — light and air handled by the same rooftop element.",
  "instrument": "images/cairo-qaa-malqaf_instrument.svg",
  "instrument_caption": "The qa'a floor receives 0.0 m² of direct beam at all three noons — the lantern cap blocks the near-vertical June sun (83°) outright — while the winter sun (37°) entering the open sides lands as a band 6.5–7.6 m up the north wall. The section delivers light high and indirect by construction; what reaches the floor is only glow, and what moves the air is the same rooftop element. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Cairo 30.0°N · N–S section through the qa'a, south at left · roof at 9 m with a 2 m lantern opening (x 9–11), cap at 10.7 m, open lantern sides · malqaf shaft on the north roof · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 83,
     "color": "#EFCB8A",
     "m2": 38.9
    },
    {
     "label": "equinox noon",
     "deg": 60,
     "color": "#E3993E",
     "m2": 38.3
    },
    {
     "label": "Dec 21 noon",
     "deg": 37,
     "color": "#B85331",
     "m2": 39.4
    }
   ]
  }
 },
 {
  "slug": "gothic-clerestory",
  "title": "Gothic Clerestory and Triforium",
  "source": "Gothic cathedral builders",
  "location": "Northern Europe",
  "period": "12th–15th c. (unverified)",
  "part": "II",
  "operation": "29 Light scoop / monitor",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "The same climate logic as the Amsterdam canal house at a different scale: in a low, diffuse northern sky, put the glass as high as possible. The triforium — a structural buffer zone — and the flying buttress, which carries the vault thrust outside the wall plane, together free the upper wall to become almost entirely glass. The clerestory is not a window in a wall; it is a wall replaced by window, made possible by moving the structure elsewhere.",
  "numbers": [
   "Sectional stack: arcade → triforium (structural buffer) → clerestory glazing",
   "Flying buttress takes the vault thrust outside the wall, freeing the upper wall for glass",
   "Response to a low, diffuse, overcast northern sky: harvest logic — glass as high as possible",
   "Dimensions (unverified) — the dossier gives the principle, not measurements"
  ],
  "studio": "Where the sky is the source, height of glazing beats area of glazing — and every square metre of glass high in the section had to be bought by relocating structure.",
  "img": "images/gothic-clerestory.jpg",
  "portrait": "images/gothic-clerestory_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a High Gothic nave cut across aisle, triforium and clerestory at winter-solstice noon; furnishing and figures illustrative. Even the 17° sun clears the aisle roof and enters the high glass, throwing colored light far up the opposite wall while the floor remains in stone dusk — the harvest logic of a low northern sky, built in stone and glass.",
  "instrument": "images/gothic-clerestory_instrument.svg",
  "instrument_caption": "Direct sun touches the nave floor only at midsummer (a 1.9 m patch at 64°); at winter noon (17°) the beam still clears the aisle roof, crosses the full 14 m nave through the 14–20 m clerestory band and paints the opposite wall from 9.7 to 15.5 m — nearly six meters of lit wall from the year's lowest sun. Height of glazing, not area, is what converts a 17° sun into interior light. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Amiens 49.9°N · cross-section, south at left · aisle under a sloped roof, triforium band 12.1–14 m, clerestory glass 14–20 m, nave 14 m wide to the north wall at x = 21 · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 64,
     "color": "#EFCB8A",
     "m2": 228.6
    },
    {
     "label": "equinox noon",
     "deg": 40,
     "color": "#E3993E",
     "m2": 241.0
    },
    {
     "label": "Dec 21 noon",
     "deg": 17,
     "color": "#B85331",
     "m2": 235.5
    }
   ]
  }
 },
 {
  "slug": "haveli-chowk",
  "title": "Haveli and Chowk",
  "source": "Rajasthani merchant-house builders (Jaisalmer; Shekhawati)",
  "location": "Jaisalmer and Shekhawati, Rajasthan, India",
  "period": "18th–19th c.",
  "part": "II",
  "operation": "8 Courtyard insertion",
  "family": "subtractive",
  "culture": "filter",
  "style": "model",
  "what": "Deep colonnaded verandahs (otla, dalan) wrap the chowk, producing a three-step sectional gradient rather than a single facade plane: full sun in the chowk, filtered shade under the verandah, dim rooms behind. Light is not delivered through a wall; it is stepped down through a sequence of occupiable thresholds, each one both a climatic filter and a room.",
  "numbers": [
   "Jaisalmer and Shekhawati havelis, 18th–19th c.",
   "Three-step gradient: chowk (full sun) → verandah (filtered shade) → rooms (dim)",
   "Verandah zones named otla and dalan — inhabited thresholds, not corridors",
   "Precise chowk proportions (unverified) — use measured-drawing sources for numbers"
  ],
  "studio": "Design the gradient, not the aperture: the section from bright to dim is a sequence of usable rooms, and the middle step is where life happens in a hot climate.",
  "img": "images/haveli-chowk.jpg",
  "portrait": "images/haveli-chowk_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a Jaisalmer haveli cut from chowk through verandah to the room behind, at winter-solstice noon; furnishing and figures illustrative. The 40° desert sun crosses the court, runs the full verandah floor and slips through the door into the dim room — the whole three-step gradient lit end to end on the one day it should be.",
  "instrument": "images/haveli-chowk_instrument.svg",
  "instrument_caption": "The gradient walks inward as the sun falls: at June noon (86°) only the chowk is lit (7.5 m of floor); at equinox (63°) the sun takes 1.6 m of the verandah; at winter noon (40°) the full 3 m verandah floor and a 1.2 m patch inside the room. Three occupiable steps, lit in sequence by the seasons — the middle step holds the shade in June and the sun in December, which is why life happens there. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Jaisalmer 26.9°N · N–S section, south at left · 4 m south wing, 8 m chowk (x 6–14), 3 m tall colonnaded verandah under a roof at 4.2 m (section cut between columns), room behind a door with head 2.3 m · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 86,
     "color": "#EFCB8A",
     "m2": 84.4
    },
    {
     "label": "equinox noon",
     "deg": 63,
     "color": "#E3993E",
     "m2": 83.4
    },
    {
     "label": "Dec 21 noon",
     "deg": 40,
     "color": "#B85331",
     "m2": 83.9
    }
   ]
  }
 },
 {
  "slug": "huizhou-tianjing",
  "title": "Huizhou Skywell (Tianjing)",
  "source": "Ming–Qing merchant builders (Xidi and Hongcun villages)",
  "location": "Yi County, Anhui, China",
  "period": "Ming–Qing dynasties",
  "part": "II",
  "operation": "7 Coring / light well",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "A long, extremely narrow slot — the tianjing — is cored through the roof of a deep, windowless, white-walled house, so that a house two to three bays deep is lit entirely from one interior void. The perimeter walls stay blind, capped by horse-head fire gables; indoor lighting of these inward-oriented buildings depends primarily on the skywell. The void works because it is long, not wide.",
  "numbers": [
   "2025 measured survey of 255 skywells in Yi County (Xidi and Hongcun)",
   "Lengths 1.5–10.94 m, with >90% between 2.5–7.5 m",
   "Widths 0.9–6.3 m, with >85% between 1–3 m",
   "Identified optimal dimension: 7.5 × 2 m (15 m²)",
   "Traditional \"single-oar\" (yijiang) proportioning principle: length:width ratio around 5:1"
  ],
  "studio": "A 2 m wide slot lighting a two- to three-bay-deep house is a far more aggressive proposition than anything students will propose for the Innsbruck block — and it works, because the void is proportioned long and narrow, not square.",
  "img": "images/huizhou-tianjing.jpg",
  "portrait": "images/huizhou-tianjing_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a Huizhou house cut across its 2 m tianjing at equinox noon; furnishing and figures illustrative. The single beam drops through the slot, clears the inner eave and lands two to three meters inside the northern hall; everything else in the white-walled, windowless depth lives on the shaft's reflected glow.",
  "instrument": "images/huizhou-tianjing_instrument.svg",
  "instrument_caption": "The 2 m slot walks its beam across the section: at June noon (83°) the patch stands in the well itself (to x = 11.7 m, 0.7 m past the eave line); at equinox (60°) it lands 1.8 m wide in the middle of the north hall; at winter noon (37°) it reaches the foot of the far wall 5.7 m from the well, a band up to 1.3 m high at the wall base. One narrow void, and every depth of the house receives its beam at some season — the slot works because it is long, and the section shows why 2 m of width is enough. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Yi County 30.0°N · cross-section across the 2 m skywell (x 9–11), south at left · roofs pitch into the well from 7.6 m blind perimeter walls, eaves at 5.6 m, halls open to the well both sides · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 83,
     "color": "#EFCB8A",
     "m2": 48.7
    },
    {
     "label": "equinox noon",
     "deg": 60,
     "color": "#E3993E",
     "m2": 47.1
    },
    {
     "label": "Dec 21 noon",
     "deg": 37,
     "color": "#B85331",
     "m2": 44.2
    }
   ]
  }
 },
 {
  "slug": "jaali",
  "title": "Jaali",
  "source": "Indo-Islamic builders (Alai Darwaza; Fatehpur Sikri)",
  "location": "Delhi; Gwalior; Fatehpur Sikri, India",
  "period": "1305 – c. 1585 (dated exemplars)",
  "part": "II",
  "operation": "26 Perforation field",
  "family": "subtractive",
  "culture": "filter",
  "style": "model",
  "what": "The pierced stone lattice lets a solid masonry wall admit light and air without an opening, preserving mass, privacy, and thermal performance simultaneously — the wall that is also a window. Perforation density is climate-tuned: larger openings in humid Kerala and the Konkan, finer piercing in arid Rajasthan and Gujarat. The screen is not applied to the wall; it is the wall.",
  "numbers": [
   "Alai Darwaza, Delhi, 1305",
   "Tomb of Muhammad Ghaus, Gwalior, 1565",
   "Panch Mahal and Salim Chishti's tomb, Fatehpur Sikri, c. 1571–85",
   "Perforation density varies by climate: coarse in humid regions, fine in arid ones"
  ],
  "studio": "Perforation density is a climatic dial, not an ornament — the same operation as Simmons Hall's window field, run in load-bearing stone five centuries earlier.",
  "img": "images/jaali.jpg",
  "portrait": "images/jaali_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a south-facing jaali wall and the room behind it cut open at low December noon; furnishing and figures illustrative. The winter sun threads the pierced stone as a scatter of small lozenges across the sandstone floor while the lattice itself reads as glowing filigree; the deeper room stays dark.",
  "instrument": "images/jaali_instrument.svg",
  "instrument_caption": "The computed section shows the screen's depth acting as an angle filter: at 27°N the 8 cm panel refuses the steep June (86°) and equinox (63°) noon sun entirely, and only the 40° December sun passes — five thin blades totaling about 0.4 m of lit floor, reaching to x ≈ 3.2 m, with zero light beyond 4 m depth. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Fatehpur Sikri 27°N · section perpendicular to a south-facing jaali screen, south at left · 8 cm pierced stone panel, five slit gaps of 14 cm between bars · noon profile angles per season · the panel's own depth cuts off sun steeper than ~60° · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 86,
     "color": "#EFCB8A",
     "m2": 8.0
    },
    {
     "label": "equinox noon",
     "deg": 63,
     "color": "#E3993E",
     "m2": 7.7
    },
    {
     "label": "Dec 21 noon",
     "deg": 40,
     "color": "#B85331",
     "m2": 8.6
    }
   ]
  }
 },
 {
  "slug": "kyoto-machiya",
  "title": "Kyoto Machiya",
  "source": "Edo-period townhouse builders",
  "location": "Kyoto, Japan",
  "period": "Edo period",
  "part": "II",
  "operation": "11 Tunnelling / passage",
  "family": "subtractive",
  "culture": "fragment",
  "style": "model",
  "what": "Because Edo-period property tax was assessed by street frontage, households built long and deep — the unagi no nedoko, \"eel's bed.\" Light threads through the depth via the tōriniwa, an unroofed or partially roofed earthen service passage running the full depth of the plot: a continuous light slot that is also the circulation spine. One or more tsuboniwa — tiny internal courtyard gardens, often a few square metres — are inserted purely to light the windowless middle of the plan, with shoji and engawa layering as a graduated diffuser.",
  "numbers": [
   "Property tax assessed by street frontage (Edo period), driving the long narrow plot",
   "Tsuboniwa: often a few square metres each",
   "Sequence of small voids: street → shop → tōriniwa → tsuboniwa → rooms → garden",
   "Plot and passage dimensions (unverified) — the dossier recommends a measured-survey source for numbers"
  ],
  "studio": "Depth of section is bought with a sequence of small voids, not one big one — and the light slot can double as the circulation spine, so the debit pays twice.",
  "img": "images/kyoto-machiya.jpg",
  "portrait": "images/kyoto-machiya_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a machiya's tsuboniwa court cut open at high June midday; furnishing and figures illustrative. The near-vertical summer sun drops into the small court and lights its garden while the rooms either side live on the court's borrowed glow.",
  "instrument": "images/kyoto-machiya_instrument.svg",
  "instrument_caption": "Computed at 35°N, the 2.5 m tsuboniwa meters the year: only the 78° June sun reaches the court floor (a 1.2 m strip), the 55° equinox sun instead crosses the court into the rear room (0.8 m of lit floor), and at the 32° December noon no direct sun gets below the roofs at all — the court then delivers sky, not sun. The roofed middle of the plot receives zero direct light in every season. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Kyoto 35°N · longitudinal section through the deep plot, sun side (south) at left · two-storey street block, 2.5 m tsuboniwa court, single-storey rear zashiki · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 78,
     "color": "#EFCB8A",
     "m2": 42.2
    },
    {
     "label": "equinox noon",
     "deg": 55,
     "color": "#E3993E",
     "m2": 35.2
    },
    {
     "label": "Dec 21 noon",
     "deg": 32,
     "color": "#B85331",
     "m2": 29.4
    }
   ]
  }
 },
 {
  "slug": "lima-casa-patio",
  "title": "Lima Casa-Patio",
  "source": "Spanish-colonial house builders (Casa de Aliaga; Palacio de Torre Tagle)",
  "location": "Lima, Peru",
  "period": "Casa de Aliaga from 1535; Torre Tagle 18th c.",
  "part": "II",
  "operation": "8 Courtyard insertion",
  "family": "subtractive",
  "culture": "filter",
  "style": "model",
  "what": "The Laws of the Indies at building scale: the zaguán — the entry passage — leads from the street to one or more patios, and the principal rooms open onto the patio rather than the street. The street facade is representational; the patio is the actual light source and the actual address of the house's best rooms. Deep plots are lit by a sequence of courts rather than one.",
  "numbers": [
   "Casa de Aliaga, Lima, from 1535",
   "Palacio de Torre Tagle, 18th c.",
   "Sequence: street → zaguán → patio(s); principal rooms face the patio, not the street",
   "Patio dimensions (unverified) — the dossier records the sequence, not measurements"
  ],
  "studio": "The plan's hierarchy is set by distance from the court, not from the street — the reverse of the speculative default, where street frontage is prime and the interior is residual.",
  "img": "images/lima-casa-patio.jpg",
  "portrait": "images/lima-casa-patio_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the principal patio of a Lima casa-patio cut open at June midday, the local winter; furnishing and figures illustrative. Even the lowest sun of the year, high in the northern sky at 12°S, still lands on most of the patio floor, and the principal rooms take their light from the arcade, not the street.",
  "instrument": "images/lima-casa-patio_instrument.svg",
  "instrument_caption": "Computed at 12°S, the 8 m patio floor is directly lit at every season's noon: 6.5 m of its width in December (79°, from the south), 6.3 m at the equinox (78°), and still 2.4 m at the June minimum (55°) — the tropical patio never becomes a dark well, which is why the plan can afford to rank its rooms by distance from the court. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Lima 12°S · N–S section through the principal patio, NORTH at left · two-storey ranges either side of an 8 m patio · Dec sun from the south (right), Jun/equinox sun from the north (left) · noon profile angles · schematic geometry",
   "hours": [
    {
     "label": "Dec 21 noon",
     "deg": 79,
     "color": "#EFCB8A",
     "m2": 88.4
    },
    {
     "label": "equinox noon",
     "deg": 78,
     "color": "#E3993E",
     "m2": 87.6
    },
    {
     "label": "Jun 21 noon",
     "deg": 55,
     "color": "#B85331",
     "m2": 70.3
    }
   ]
  }
 },
 {
  "slug": "mashrabiya",
  "title": "Mashrabiya / Rawshan",
  "source": "Arab-Islamic urban house builders (quantified Jeddah rawshan study)",
  "location": "Jeddah, Saudi Arabia (and the wider Arab-Islamic world)",
  "period": "traditional; quantified in a modern Jeddah study",
  "part": "II",
  "operation": "27 Screening / secondary skin",
  "family": "additive",
  "culture": "filter",
  "style": "model",
  "what": "A turned-wood lattice oriel projects past the wall plane into the street, so upper rooms borrow light and air from a very narrow lane without exposing occupants. The screen is a tunable aperture, not a fixed one: closed, it cuts interior illuminance by roughly an order of magnitude; open, it admits usable daylight near the opening. The projecting bay adds occupiable depth while the lattice does the climatic and privacy work.",
  "numbers": [
   "Jeddah rawshan study: 20 mm slats at 60°, projecting 0.7 m past a 0.4 m wall, on a 2.2 × 2.5 m opening",
   "Interior illuminance 8–238 lux closed, versus 616–1,700 lux for a plain single-glazed window of the same size",
   "Daylight factor below 1% closed, up to 2% near the opening when open"
  ],
  "studio": "A screen layer converts harsh direct light into filtered, tunable light while gaining projected floor area — the credit-side answer when the Innsbruck block's tight street edges cannot afford naked glazing.",
  "img": "images/mashrabiya.jpg",
  "portrait": "images/mashrabiya_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a Jeddah rawshan cut across its narrow lane on a mid-afternoon; furnishing and figures illustrative. Western light rakes down the street and the slatted oriel breaks it into thin blades that stripe the cushioned interior while the room stays dim and private.",
  "instrument": "images/mashrabiya_instrument.svg",
  "instrument_caption": "Computed across a 3 m lane, the slatted front face admits only a fraction of the beam an open bay would take: 0.18 m² of direct light in the room at 15:00 against 1.9 m² for the unslatted opening (about a tenth), rising to 1.7 m² as the sun drops to 10° and the low rays run the slats' length to the rear wall — the lattice is a dimmer whose setting is the sun's angle. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Jeddah 21.5°N · section across a 3 m lane, lane (sun side) at left · rawshan projects 0.7 m past a 0.4 m wall at the upper floor, slatted front face · one afternoon, estimated profile angles · schematic geometry",
   "hours": [
    {
     "label": "15:00",
     "deg": 45,
     "color": "#EFCB8A",
     "m2": 19.6
    },
    {
     "label": "16:30",
     "deg": 25,
     "color": "#E3993E",
     "m2": 18.9
    },
    {
     "label": "17:45",
     "deg": 10,
     "color": "#B85331",
     "m2": 17.3
    }
   ]
  }
 },
 {
  "slug": "matmata-subtractive",
  "title": "Matmata and the Yposkafa",
  "source": "Vernacular excavated dwellings (Matmata; Santorini yposkafa)",
  "location": "Matmata, Tunisia; Santorini, Greece",
  "period": "vernacular, traditional",
  "part": "II",
  "operation": "24 Sunken court",
  "family": "subtractive",
  "culture": "filter",
  "style": "model",
  "what": "The dwelling is negative space excavated from a solid mass: rooms are carved outward from a sunken pit that serves simultaneously as courtyard, light-well, and air shaft for every room. There is no facade at all — the building is pure subtraction, and every quality of light is a property of the void, not the wall.",
  "numbers": [
   "Matmata (Tunisia) and Santorini's yposkafa: the purely subtractive limit case",
   "One sunken pit = courtyard + light-well + air shaft for all surrounding rooms"
  ],
  "studio": "This is the cleanest possible diagram of boolean subtraction as a settlement pattern — the limit case that shows what the studio's carving method looks like when subtraction is the only operation available.",
  "img": "images/matmata-subtractive.jpg",
  "portrait": "images/matmata-subtractive_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a Matmata pit dwelling cut open at low December noon; furnishing and figures illustrative. The pit floor lies in shadow while the low winter sun dives sideways through a room's mouth and runs deep across its carved floor.",
  "instrument": "images/matmata-subtractive_instrument.svg",
  "instrument_caption": "The computed pit inverts with the seasons: at the 80° June noon 8.8 m of the 10 m pit floor is lit but only 0.6 m² of sun enters the carved room, while at the 33° December noon the pit floor gets nothing and 5.0 m² of sun penetrates the room to its rear wall — the excavated void takes its summer light from above and its winter light sideways. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Matmata 33.5°N · section through the sunken pit, south at left · pit 10 m wide, 7 m deep, one room carved at pit floor on the north side · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 80,
     "color": "#EFCB8A",
     "m2": 96.0
    },
    {
     "label": "equinox noon",
     "deg": 57,
     "color": "#E3993E",
     "m2": 86.0
    },
    {
     "label": "Dec 21 noon",
     "deg": 33,
     "color": "#B85331",
     "m2": 67.2
    }
   ]
  }
 },
 {
  "slug": "nolli-map",
  "title": "Nolli Map of Rome",
  "source": "Giambattista Nolli, La Pianta Grande di Roma",
  "location": "Rome, Italy",
  "period": "1748",
  "part": "II",
  "operation": "11 Tunnelling / passage",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "The 1748 figure-ground of Rome draws the city in two tones only: private built mass as solid poché, and everything the public can walk into — streets, squares, and publicly accessible interiors — as continuous white void. Church naves, courtyards and colonnades read as rooms of the street, carved out of the block rather than objects standing in space. It is the representational proof behind operation 11: cutting a through-route or public interior at ground level makes the block permeable, and brings light and public life into its interior — the same reading urban morphology gives the medina, a solid mass out of which courts, light-wells and covered streets are carved.",
  "numbers": [
   "Giambattista Nolli, La Pianta Grande di Roma, 1748",
   "Two tones: solid private mass (poché) versus accessible void; public interiors drawn as continuations of the street",
   "Canonical reference for operation 11 (tunnelling/passage), alongside the derb and zaguán and Donnybrook Quarter",
   "Sheet dimensions and scale (unverified) — the dossier records the convention, not the artefact"
  ],
  "studio": "Draw your block the Nolli way before designing it: everything the public can enter belongs to the street's void. The ground floor's daylight diagram and its public diagram turn out to be the same drawing — a passage cut for light is also a passage cut for the city.",
  "img": "images/nolli-map.jpg",
  "portrait": "images/nolli-map_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a Nolli-white block interior cut open at high June midday: a sottoportico passage and its cortile; furnishing and figures illustrative. The summer sun drops a band down the light-well onto the court floor while the vaulted public passage stays in cool penumbra, pulling the street toward the light.",
  "instrument": "images/nolli-map_instrument.svg",
  "instrument_caption": "Computed at Rome's 41.9°N between 18 m tenements, the carved cortile receives direct sun on its floor only near midsummer — a 3.2 m strip at the 72° June noon, nothing at the 48° equinox or the 25° December noon, when only the upper walls are washed — and the ground-level passage gets zero direct sun year-round: the public void lives almost entirely on borrowed and reflected light, which is exactly what the map's white poché conceals. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Rome 41.9°N · section through a dense block, south at left · ground-level public passage (sottoportico) cut to an internal cortile between 18 m tenements · noon profile angles per season · schematic geometry · drawn at reduced scale",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 72,
     "color": "#EFCB8A",
     "m2": 188.9
    },
    {
     "label": "equinox noon",
     "deg": 48,
     "color": "#E3993E",
     "m2": 123.5
    },
    {
     "label": "Dec 21 noon",
     "deg": 25,
     "color": "#B85331",
     "m2": 97.1
    }
   ]
  }
 },
 {
  "slug": "pantheon",
  "title": "Pantheon",
  "source": "Roman imperial builders",
  "location": "Rome, Italy",
  "period": "c. 113–125 CE",
  "part": "II",
  "operation": "7 Coring / light well",
  "family": "subtractive",
  "culture": "filter",
  "style": "model",
  "what": "The limit case worth showing on day one: one aperture, one room. The dome spans 43.44 m and the interior height to the oculus equals the diameter, so a 43.44 m sphere inscribes exactly in the space. The single ~9 m oculus is the only light source, and it casts a disc of sun that moves across the coffering all day — a sundial of light. Everything else in the catalogue is a variation on deciding how many of these apertures you get and where.",
  "numbers": [
   "Dome diameter 43.44 m; interior height to the oculus equal to the diameter (inscribed sphere)",
   "Oculus ~9 m across — the one aperture",
   "c. 113–125 CE",
   "One aperture, one room: the moving disc of light is the building's clock"
  ],
  "studio": "The zero-degree of aperture economy: before counting windows, ask what one opening, correctly sized and placed, can do — and what it costs the plan to depend on it.",
  "img": "images/pantheon.jpg",
  "portrait": "images/pantheon_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the rotunda cut open at midday near the June solstice; furnishing and figures illustrative. The one disc of sun through the oculus lands on the floor north of centre; the rest of the interior hangs in graded dusk under the sky-lit dome.",
  "instrument": "images/pantheon_instrument.svg",
  "instrument_caption": "Computed at 41.9°N, the disc walks the section with the seasons: at the 72° June noon it lies on the floor as an 8.8 m wide patch, at the 48° equinox noon it has climbed onto the north wall, and at the 25° December noon it sits high in the coffered dome — floor sun exists only in summer, and the building reads the year like a dial. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Rome 41.9°N · section through the rotunda axis, south at left · 43.44 m interior, ~9 m oculus, 6 m drum walls, dome as convex shell segments · noon profile angles per season · schematic geometry · drawn at reduced scale",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 72,
     "color": "#EFCB8A",
     "m2": 1024.7
    },
    {
     "label": "equinox noon",
     "deg": 48,
     "color": "#E3993E",
     "m2": 781.7
    },
    {
     "label": "Dec 21 noon",
     "deg": 25,
     "color": "#B85331",
     "m2": 567.6
    }
   ]
  }
 },
 {
  "slug": "riad-dar-cherifa",
  "title": "Riad (Dar Cherifa)",
  "source": "Marrakesh medina builders (Dar Cherifa)",
  "location": "Marrakesh, Morocco",
  "period": "2nd half of the 16th c.",
  "part": "II",
  "operation": "8 Courtyard insertion",
  "family": "subtractive",
  "culture": "filter",
  "style": "model",
  "what": "The Arab-Islamic courtyard house turns entirely inward: blind street walls, all rooms borrowing light from an internal court. Urban-morphology scholarship reads the medina itself as poché — a solid built mass out of which courtyards, light-wells, and covered streets are carved. Dar Cherifa's court is a garden classically quartered by crossing paths with a central fountain; in Fez and Meknes patios can be so narrow relative to their height that period sources describe them as \"a deep well or skylight rather than an open courtyard.\" Bent (dog-leg) entries prevent any sightline from street to court.",
  "numbers": [
   "Dar Cherifa, Marrakesh, 2nd half of the 16th c.",
   "Court quartered by crossing paths with a central fountain",
   "Fez/Meknes patio proportions can approach a deep well or skylight rather than an open courtyard; exact ratios (unverified)",
   "Dog-leg entry: zero direct sightline from street to court"
  ],
  "studio": "The most useful historical reference for a boolean-subtraction studio: a fabric that genuinely reads as solid minus voids rather than objects in space — and proof that privacy and light are one geometric problem.",
  "img": "images/riad-dar-cherifa.jpg",
  "portrait": "images/riad-dar-cherifa_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the riad court cut open at December noon; furnishing and figures illustrative. The low winter sun reaches only the upper gallery of one facade; the quartered court floor and its fountain lie in blue shadow, lit by sky alone — the \"deep well\" the period sources describe.",
  "instrument": "images/riad-dar-cherifa_instrument.svg",
  "instrument_caption": "Computed for a 6 m court between 8.5 m ranges at 31.6°N: the court floor is lit 4.8 m wide at the 82° June noon, shrinks to a 0.7 m sliver at the 58° equinox, and receives nothing at the 35° December noon, when the sun washes only the facade above gallery level (about 1.2 m² of wall) — the court really does turn from patio to light-well across the year. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Marrakesh 31.6°N · section through the courtyard, south at left · 6 m court between 8.5 m two-storey ranges · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 82,
     "color": "#EFCB8A",
     "m2": 67.6
    },
    {
     "label": "equinox noon",
     "deg": 58,
     "color": "#E3993E",
     "m2": 49.4
    },
    {
     "label": "Dec 21 noon",
     "deg": 35,
     "color": "#B85331",
     "m2": 33.4
    }
   ]
  }
 },
 {
  "slug": "roman-domus",
  "title": "Roman Domus",
  "source": "Roman builders (House of the Vettii, House of the Faun)",
  "location": "Pompeii, Italy",
  "period": "2nd–1st c. BCE",
  "part": "II",
  "operation": "7 Coring / light well",
  "family": "subtractive",
  "culture": "filter",
  "style": "model",
  "what": "The house organizes itself around the atrium, a hall opened to the sky through a rectangular roof aperture (compluvium) draining to a sunken basin (impluvium). Larger houses add a colonnaded peristyle as a second, deeper light source. The outer walls are almost windowless — only the two rooms flanking the entry open to the street, usually let as shops — so all habitable light comes from the internal void.",
  "numbers": [
   "Impluvium typically ~30 cm below floor level",
   "Party walls shared on three sides; up to eight domus per insula block",
   "Almost no outward-facing windows — only the two street-flanking rooms open out",
   "House of the Vettii and House of the Faun, Pompeii, 2nd–1st c. BCE"
  ],
  "studio": "The founding proof that a block can touch its neighbours on three or four sides and still be fully lit — if the light is carved out of the roof, not begged from the street facade.",
  "img": "images/roman-domus.jpg",
  "portrait": "images/roman-domus_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the atrium of a Pompeian domus cut open at June midday; furnishing and figures illustrative. The compluvium drops its rectangle of sun onto the impluvium's water; the windowless flanking rooms stay dark, lit only by the atrium's reflected glow.",
  "instrument": "images/roman-domus_instrument.svg",
  "instrument_caption": "Computed at 40.75°N, every patch in the section passes through the 3 m compluvium: at the 73° June noon the beam lands across the impluvium (2.5 m of atrium floor lit), at the 49° equinox it slides to the floor's far edge, and at the 26° December noon it leaves the floor entirely and climbs the tablinum wall as a band between 1.4 and 3.2 m height — the roof aperture is the house's one clock hand. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Pompeii 40.75°N · section through the atrium, south at left · inward-sloping roofs to a 3 m compluvium over the impluvium curbs, near-windowless outer walls · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 73,
     "color": "#EFCB8A",
     "m2": 33.5
    },
    {
     "label": "equinox noon",
     "deg": 49,
     "color": "#E3993E",
     "m2": 31.2
    },
    {
     "label": "Dec 21 noon",
     "deg": 26,
     "color": "#B85331",
     "m2": 24.6
    }
   ]
  }
 },
 {
  "slug": "roman-insula",
  "title": "Roman Insula",
  "source": "Roman builders (Casa a Giardino, Ostia)",
  "location": "Ostia, Italy",
  "period": "2nd c. CE",
  "part": "II",
  "operation": "7 Coring / light well",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "The insula inverts the domus. Because you cannot give every rented unit its own courtyard, the multi-storey rental block combines a shared light-well with actual street windows — the Casa a Giardino at Ostia stacks four storeys around a shared court, with sixteen units on the ground floor alone. Note the inverted hierarchy: the ground floor was most desirable and the upper floors cheaper, despite their better light. Light was not yet a premium good.",
  "numbers": [
   "Casa a Giardino, Ostia, 2nd c. CE: four storeys, ~17.7 m",
   "Sixteen ground-floor units around a shared court",
   "Shared light-well combined with street windows — unlike the domus, which had almost none",
   "Ground floor most desirable, upper floors cheaper, despite better light above"
  ],
  "studio": "The first multi-unit compromise: when the private courtyard cannot be repeated per unit, it becomes a shared core — and the market's valuation of light is historically contingent, not natural.",
  "img": "images/roman-insula.jpg",
  "portrait": "images/roman-insula_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the shared court of the Casa a Giardino cut open at equinox midday; furnishing and figures illustrative. Sun washes the upper storeys of the court facade while the ground floor — the expensive floor — and the court paving sit in shadow.",
  "instrument": "images/roman-insula_instrument.svg",
  "instrument_caption": "Computed for a 12 m court between 17.7 m blocks at 41.75°N: the sunlit band on the court facade bottoms out at ground level only at the 72° June noon; at the 48° equinox its base is at 4.4 m (the top three storeys) and at the 25° December noon at 12.1 m (the top storey alone) — daylight in the shared court is literally a function of height, which makes the insula's price-inverted hierarchy the historical anomaly it is. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Ostia 41.75°N · section through the shared court, south at left · 12 m court between 17.7 m four-storey blocks, string courses mark the storeys on the north (lit) facade · noon profile angles per season · schematic geometry · drawn at reduced scale",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 72,
     "color": "#EFCB8A",
     "m2": 227.5
    },
    {
     "label": "equinox noon",
     "deg": 48,
     "color": "#E3993E",
     "m2": 145.0
    },
    {
     "label": "Dec 21 noon",
     "deg": 25,
     "color": "#B85331",
     "m2": 98.3
    }
   ]
  }
 },
 {
  "slug": "shibam-qamariya",
  "title": "Shibam Tower Houses and the Qamariya",
  "source": "Yemeni tower-house builders (Shibam; Sana'a)",
  "location": "Shibam and Sana'a, Yemen",
  "period": "Shibam largely rebuilt after the 1532 flood",
  "part": "II",
  "operation": "28 Poché / thickened reveal",
  "family": "subtractive",
  "culture": "buffer",
  "style": "model",
  "what": "Shibam and Sana'a invert the ground-floor hierarchy entirely: blind defensible lower storeys give way to increasingly open, decorated upper storeys, so daylight access is a direct function of height and status. The qamariya — a semicircular transom light glazed originally in translucent alabaster, later in coloured glass set in stucco — gives a fixed, high, non-opening light source above the operable window, letting a thick defensive wall be lit without compromising privacy.",
  "numbers": [
   "Shibam: 4–8 storeys, \"the Manhattan of the desert,\" largely rebuilt after the 1532 flood",
   "Openness increases with height: blind defensible base, decorated open top",
   "Qamariya: semicircular fixed transom above the operable window; originally translucent alabaster, later coloured glass in stucco",
   "Daylight access is a direct function of height and status"
  ],
  "studio": "Split the aperture's jobs: a fixed high light for daylight, an operable low window for air and view — then a thick wall can stay defensive, private, and lit at once.",
  "img": "images/shibam-qamariya.jpg",
  "portrait": "images/shibam-qamariya_portrait.jpg",
  "portrait_caption": "Synthetic photograph — one upper room of a Shibam tower house cut open at December noon; furnishing and figures illustrative. With the shutters closed, the alabaster-and-glass qamariya above still throws its coloured slant deep across the white floor — the fixed high light working while the window rests.",
  "instrument": "images/shibam-qamariya_instrument.svg",
  "instrument_caption": "Computed through a 0.5 m wall at 15.9°N over one winter day: the window's patch reaches 1.4–1.9 m into the room while the qamariya's reaches 2.1–2.9 m — half again as far at every hour, simply because its sill sits a metre higher. The two apertures write two separate patch systems on the floor, which is the split the case names: air and view below, daylight depth above. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Shibam 15.9°N · section through one upper room, south facade at left · 0.5 m mud-brick wall, operable window z 0.9–1.7, fixed qamariya transom z 1.9–2.6 · one winter day (Dec 21), profile angles on the N–S section plane · schematic geometry",
   "hours": [
    {
     "label": "Dec 21 noon",
     "deg": 51,
     "color": "#EFCB8A",
     "m2": 9.1
    },
    {
     "label": "Dec 21 ~10:30",
     "deg": 47,
     "color": "#E3993E",
     "m2": 9.4
    },
    {
     "label": "Dec 21 ~9:00",
     "deg": 42,
     "color": "#B85331",
     "m2": 9.9
    }
   ]
  }
 },
 {
  "slug": "yazd-sunken-court",
  "title": "Yazd Sunken Courtyard",
  "source": "Iranian desert-house builders (comparative study of six historic houses)",
  "location": "Yazd and Kashan, Iran",
  "period": "historic (Yazd/Kashan courtyard houses)",
  "part": "II",
  "operation": "24 Sunken court",
  "family": "subtractive",
  "culture": "filter",
  "style": "model",
  "what": "The courtyard (gowdal-baghche) is stepped below grade, so the hall opening onto it (shabestan) is cooler and better lit than a ground-level room. Windcatchers (badgir) rise above the roofline to catch wind unavailable at street level. The section works in both directions at once: the court digs down for cool light, the badgir reaches up for air.",
  "numbers": [
   "Comparative study of six historic Yazd and Kashan houses",
   "Sunken-court proportions governed by the traditional modular unit gereh — proportional, not arbitrary (exact ratios (unverified))"
  ],
  "studio": "The ground plane is negotiable: sinking the court changes the light and thermal quality of every room that faces it — a sectional debit that buys comfort no facade move can.",
  "img": "images/yazd-sunken-court.jpg",
  "portrait": "images/yazd-sunken-court_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the sunken court and shabestan hall of a Yazd house cut open at December noon; furnishing and figures illustrative. The low winter sun clears the south range and floods the hall's tall mouth to its rear wall; in summer the same geometry leaves the hall in shade.",
  "instrument": "images/yazd-sunken-court_instrument.svg",
  "instrument_caption": "The computed section works as a seasonal valve: the shabestan floor is sunlit 0.6 m deep at the 81° June noon, 2.2 m at the 58° equinox, and its full 4.5 m depth at the 35° December noon — while the court floor swings the opposite way, from 9 m lit in June to 1.5 m in December. Sinking the court gives the hall its tall south mouth, and the mouth does the metering. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Yazd 31.9°N · N–S section, south at left · court floor sunk 1.5 m below grade (z=0 is court floor, grade at z=1.5) · single-storey south range, north shabestan hall opening onto the court, badgir above · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 81,
     "color": "#EFCB8A",
     "m2": 167.7
    },
    {
     "label": "equinox noon",
     "deg": 58,
     "color": "#E3993E",
     "m2": 159.7
    },
    {
     "label": "Dec 21 noon",
     "deg": 35,
     "color": "#B85331",
     "m2": 146.9
    }
   ]
  }
 },
 {
  "slug": "bagsvaerd-church",
  "title": "Bagsværd Church",
  "source": "Jørn Utzon",
  "location": "Bagsværd, Copenhagen",
  "period": "1976",
  "part": "IV",
  "operation": "29 Light scoop / monitor",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "Thin reinforced-concrete cylindrical shells billow over the nave, their whitewashed undersides bouncing high sidelight into a shadowless \"cloud\" glow. The light never arrives directly: it enters high at the sides and is rolled across the curved white soffit until the ceiling itself reads as the luminous source.",
  "numbers": [
   "Reinforced-concrete shells ~12 cm thin",
   "Shells span ~17 m",
   "Whitewashed undersides act as the reflector; light enters as high sidelight"
  ],
  "studio": "A TRANSFER for the overcast sky: when direct sun is scarce or blocked, shape the ceiling as a reflector and let curvature do the diffusing. Useful for Innsbruck's deep north-facing rooms, where the only resource is high diffuse light.",
  "img": "images/bagsvaerd-church.jpg",
  "portrait": "images/bagsvaerd-church_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the nave cut open under the shells at June midday; furnishing and figures illustrative. Even Denmark's highest sun barely enters directly — a thin blade dies high on the north wall — while the whitewashed curves roll sidelight into the shadowless cloud glow the room is famous for.",
  "instrument": "images/bagsvaerd-church_instrument.svg",
  "instrument_caption": "The computed section confirms the claim as a verified negative: the nave floor receives 0.0 m² of direct sun at all three hours. At the 58° June noon a single blade passes the ridge glazing and puts 0.9 m² low on the north wall; at the 34° equinox only a sliver licks the crest soffit; at Copenhagen's 11° December noon nothing enters at all — every lux the nave gets in winter is reflected, which is precisely the shells' job. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Copenhagen 55.7°N · transverse section through the nave, south at left · shell halves rise to a glazed 1.2 m ridge slit between curbs; the nave's only direct-sun path is through the ridge · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 58,
     "color": "#EFCB8A",
     "m2": 70.7
    },
    {
     "label": "equinox noon",
     "deg": 34,
     "color": "#E3993E",
     "m2": 59.1
    },
    {
     "label": "Dec 21 noon",
     "deg": 11,
     "color": "#B85331",
     "m2": 49.2
    }
   ]
  }
 },
 {
  "slug": "barragan",
  "title": "Barragán's Coloured Courts",
  "source": "Luis Barragán",
  "location": "Mexico City",
  "period": "mid-20th century",
  "part": "IV",
  "operation": "30 Reflector and albedo",
  "family": "additive",
  "culture": "harvest",
  "style": "model",
  "what": "Deep coloured courtyard walls are used to bounce and tint reflected light: a high pink, ochre or violet plane stands in the sun, and the rooms behind and beside it receive its colour second-hand, as a warm reflected wash. Colour is deployed as a light-modulating material — the wall's albedo and hue, not its openings, set the quality of light indoors. The dossier calls it the cheapest move in the entire catalogue.",
  "numbers": [
   "Colour and reflectance chosen as the design instrument — the R² term of the daylight equation worked with paint",
   "Tall courtyard walls sized to catch direct sun and re-radiate it into shaded rooms (dimensions unverified)",
   "Cost: paint (the dossier's cheapest operation)"
  ],
  "studio": "A TRANSFER with no geometry at all: interior daylight factor rises through reflectance with no change of massing or area. Under Innsbruck's grey winter sky, a reflected-light budget matters more than a direct-sun one — before adding a single window, ask what colour and finish every court-facing surface should be.",
  "img": "images/barragan.jpg",
  "portrait": "images/barragan_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a Barragán patio cut open at December noon; furnishing and figures illustrative. The tall pink wall stands saturated in the low winter sun and its reflection floods the shaded room across the court with rose light; no direct ray enters the room itself.",
  "instrument": "images/barragan_instrument.svg",
  "instrument_caption": "Computed at 19.4°N, the instrument shows the reflector charged and the rooms spared: the coloured wall's face carries a 2.4 m² wash of direct sun at both the 47° December and 71° equinox noons, while the rooms on either side receive essentially zero direct sun year-round (a 0.2 m threshold sliver at the 86° June zenith is the annual maximum). The direct beam exists only to be converted — the room's light is the wall's second-hand colour, which the beam-only computation can show solely as its absence. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Mexico City 19.4°N · N–S section through the patio, south at left · low room opening north to the court, 6 m coloured wall on the north side, second room behind it · Dec/equinox sun from the south (left), Jun sun from the north (right) · noon profile angles · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 86,
     "color": "#EFCB8A",
     "m2": 91.6
    },
    {
     "label": "equinox noon",
     "deg": 71,
     "color": "#E3993E",
     "m2": 88.5
    },
    {
     "label": "Dec 21 noon",
     "deg": 47,
     "color": "#B85331",
     "m2": 83.0
    }
   ]
  }
 },
 {
  "slug": "scarpa-brion",
  "title": "Brion Cemetery",
  "source": "Carlo Scarpa",
  "location": "San Vito d'Altivole, Treviso",
  "period": "1968–78",
  "part": "IV",
  "operation": "28 Poché / thickened reveal",
  "family": "subtractive",
  "culture": "filter",
  "style": "model",
  "what": "At a single aperture, two or three offset frame planes are layered in depth — concrete, then a stepped surround, then the glazing line — so one opening casts multiple shadow lines that travel independently across the day. The opening is not enlarged; it is *deepened and subdivided*, and the light it admits arrives already articulated. The famous interlocking double circles of the entry are the same operation in its purest form: two overlapping frames making one aperture read as an event.",
  "numbers": [
   "Two to three offset frame planes at a single aperture",
   "Shadow lines multiplied per opening rather than opening area increased",
   "Cast concrete with stepped ziggurat profiles, 1968–78 (unverified)"
  ],
  "studio": "A CREDIT of articulation: the layered reveal turns a small hole into a rich luminous instrument for the cost of formwork, not floor area. Where the Innsbruck ledger cannot afford a bigger window, detail the one you have in depth — every added frame plane is another shadow line the room gets for free.",
  "img": "images/scarpa-brion.jpg",
  "portrait": "images/scarpa-brion_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the chapel wall cut open at December noon; furnishing and figures illustrative. The stepped frames divide the one low beam into separate blades that stripe the floor, each ziggurat lip drawing its own shadow line; the rest of the chapel is cool shadow.",
  "instrument": "images/scarpa-brion_instrument.svg",
  "instrument_caption": "The layered reveal admits nothing at the 68° June noon, then slices the lower suns into three separate pools — 0.10 m² at equinox (between x 1.6 and 3.3 m), 0.40 m² in December, when the deepest blade runs to the far wall at x 8 m. One aperture, three travelling shadow lines. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "San Vito d'Altivole 45.8°N · N–S section through a chapel wall, south at left · one 2.4 m opening in a 0.6 m stepped reveal, subdivided by offset frame lips and two crossbars at different depths · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 68,
     "color": "#EFCB8A",
     "m2": 15.8
    },
    {
     "label": "equinox noon",
     "deg": 44,
     "color": "#E3993E",
     "m2": 17.3
    },
    {
     "label": "Dec 21 noon",
     "deg": 21,
     "color": "#B85331",
     "m2": 22.7
    }
   ]
  }
 },
 {
  "slug": "bruder-klaus",
  "title": "Bruder Klaus Field Chapel",
  "source": "Peter Zumthor",
  "location": "Mechernich-Wachendorf, Eifel",
  "period": "2007",
  "part": "IV",
  "operation": "28 Poché / thickened reveal",
  "family": "subtractive",
  "culture": "filter",
  "style": "model",
  "what": "The limit case of the countable opening: a single point of sky at the top of a burnt cavity. A tent of leaning tree trunks was wrapped in rammed concrete and then burnt out, leaving a charred, fluted inner cave inside a plain prismatic outer mass; the cavity funnels upward to one open oculus. Rain and light fall through the same hole. There is no window at all — the room *is* the reveal, the full depth of the mass turned into a light instrument pointed at one patch of sky.",
  "numbers": [
   "Exactly one sky aperture, open to the weather, at the cavity's apex",
   "Formwork of ~112 spruce trunks burnt out of ~24 hand-rammed concrete lifts, interior ~12 m high (unverified)",
   "Blackened charred interior against a pale monolithic exterior (unverified)"
  ],
  "studio": "A CREDIT in its purest, least imitable form: poché as the entire building. The transferable lesson is calibration — one aperture is enough if the whole section is shaped to receive it. Test your Innsbruck moves against this: does each opening you add still change the room, or is it only changing the elevation?",
  "img": "images/bruder-klaus.jpg",
  "portrait": "images/bruder-klaus_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the burnt cavity cut open at June midday; furnishing and figures illustrative. Even the year's highest sun cannot descend the flue: a bright patch clings near the oculus throat while grey daylight falls as a soft column down the charred walls to the wet floor.",
  "instrument": "images/bruder-klaus_instrument.svg",
  "instrument_caption": "Computed at 50.6°N, the 0.6 m oculus over the 12 m leaning flue admits a patch that never leaves the throat: 0.4 m² at the 63° June noon, 0.16 m² at the equinox, 0.05 m² at the 16° December noon, all pinned between 10.6 and 12 m height — the cavity floor receives 0.0 m² of direct sun in every season. What reaches the floor is the sky itself, and the rain; the one aperture is calibrated to give a point of light, not a beam. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Mechernich 50.6°N · section through the burnt cavity, south at left · leaning walls narrow from a 2.6 m floor to a 0.6 m oculus at 12 m · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 63,
     "color": "#EFCB8A",
     "m2": 28.9
    },
    {
     "label": "equinox noon",
     "deg": 39,
     "color": "#E3993E",
     "m2": 25.3
    },
    {
     "label": "Dec 21 noon",
     "deg": 16,
     "color": "#B85331",
     "m2": 23.7
    }
   ]
  }
 },
 {
  "slug": "chandigarh",
  "title": "Capitol Complex, Chandigarh",
  "source": "Le Corbusier",
  "location": "Chandigarh",
  "period": "1951–65",
  "part": "IV",
  "operation": "27 Screening / secondary skin",
  "family": "additive",
  "culture": "filter",
  "style": "model",
  "what": "The brise-soleil and the roof parasol scaled up to civic dimension. Deep concrete egg-crate screens stand as a full inhabitable layer in front of the glazing of the Secretariat and High Court, shading it while adding a usable depth of loggia; over the High Court, an umbrella roof floats free of the halls beneath, so the building's real roof sits in permanent shade and the gap between the two ventilates. Sun control is not a facade accessory here — it is the primary architecture, and the glass line retreats behind it.",
  "numbers": [
   "Brise-soleil as a full-depth concrete grille layer, roughly a metre and more deep (unverified)",
   "High Court parasol roof spanning free above the courtrooms, open at both ends for airflow (unverified)",
   "Complex built 1951–65 for a monsoon-and-loo climate at ~30° N (unverified)"
  ],
  "studio": "A CREDIT: the screen layer both does the climatic work and yields occupiable depth — the brise-soleil is a loggia, the parasol a shaded roofscape. Where an Innsbruck facade faces west into low sun, ask whether the shading element can be thick enough to stand in.",
  "img": "images/chandigarh.jpg",
  "portrait": "images/chandigarh_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the Secretariat's brise-soleil and offices cut open at December noon; furnishing and figures illustrative. The low winter sun reaches under the deep concrete shelves, past the glass line, and lays warm bands across the desks; the same grille stands ready to refuse the summer entirely.",
  "instrument": "images/chandigarh_instrument.svg",
  "instrument_caption": "Computed at 30.7°N with 1.4 m deep shelves: the offices behind the glass line receive 0.0 m² of direct sun at both the 83° June and the 59° equinox noon — the egg-crate absorbs everything on its own depth — and 4.3 m² only at the 36° December noon, when the sun penetrates about 3.5 m across the floors. The screen is a seasonal valve set entirely by its proportions, and its shelves are deep enough to stand on. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Chandigarh 30.7°N · section through the south facade of the Secretariat, south at left · 1.4 m deep concrete shelves (egg-crate brise-soleil) in front of an open glass line at x=0, two office storeys behind · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 83,
     "color": "#EFCB8A",
     "m2": 19.3
    },
    {
     "label": "equinox noon",
     "deg": 59,
     "color": "#E3993E",
     "m2": 21.4
    },
    {
     "label": "Dec 21 noon",
     "deg": 36,
     "color": "#B85331",
     "m2": 28.7
    }
   ]
  }
 },
 {
  "slug": "ena-de-silva-house",
  "title": "Ena de Silva House",
  "source": "Geoffrey Bawa",
  "location": "Colombo, Sri Lanka",
  "period": "1960–62 (unverified)",
  "part": "IV",
  "operation": "8 Courtyard insertion",
  "family": "subtractive",
  "culture": "filter",
  "style": "model",
  "what": "On a 750 m² urban plot, Bawa turns the house entirely inward: a nearly blind street wall, then a sequence of courtyards threaded through the plan, with the rooms opening onto them through deep shaded loggias rather than windows. This is filter logic, not harvest logic — in Colombo's climate direct sun is the enemy, so the courtyards meter light in and the deep loggia depth strips its heat and glare before it reaches the room. The dossier pairs it with the Vietnamese tube house: structurally similar street-blind, courtyard-facing forms arrived at for different reasons — here, tropical shade and domestic privacy in a dense fabric.",
  "numbers": [
   "750 m² plot (source: dossier)",
   "Multiple courtyards in sequence; rooms open to courts through deep loggias, not to the street",
   "Blind or near-blind street facade — \"how much light\" inseparable from \"seen by whom\" (Part VI)"
  ],
  "studio": "The loggia is the calibration device: a court alone delivers tropical sun at full strength, but a court plus a deep covered edge delivers shade, glow, and cross-ventilation. Dimension the loggia depth against the sun angle, and let the street facade go blind — the plot's light budget is spent entirely on the interior voids.",
  "img": "images/ena-de-silva-house.jpg",
  "portrait": "images/ena-de-silva-house_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the main court and loggia edge cut open at December noon; furnishing and figures illustrative. Hard tropical light fills the court and dies a couple of metres under the tiled eave, well before the room line; inside is shade and reflected glow.",
  "instrument": "images/ena-de-silva-house_instrument.svg",
  "instrument_caption": "Computed at 6.9°N, the court floor carries 4–5.6 m of direct sun at every seasonal noon (the tropical court never goes dark), but the 2.5 m loggia strips it before the rooms: even the year's lowest 60° December sun reaches only 1.7 m under the eave, 0.8 m short of the room line, and the rooms behind measure 0.0 m² of direct sun in every season. The court is the harvest, the loggia the filter — dimensioned so the room only ever receives the remainder. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Colombo 6.9°N · N–S section, south (street) at left · blind single-storey street wing, 6 m court, 2.5 m deep loggia under a continuous eave, room behind · equinox and Dec sun from the south (left), Jun sun from the north (right) · noon profile angles · schematic geometry",
   "hours": [
    {
     "label": "equinox noon",
     "deg": 83,
     "color": "#EFCB8A",
     "m2": 58.2
    },
    {
     "label": "Jun 21 noon",
     "deg": 73,
     "color": "#E3993E",
     "m2": 57.0
    },
    {
     "label": "Dec 21 noon",
     "deg": 60,
     "color": "#B85331",
     "m2": 56.2
    }
   ]
  }
 },
 {
  "slug": "iim-ahmedabad",
  "title": "Indian Institute of Management",
  "source": "Louis Kahn",
  "location": "Ahmedabad",
  "period": "1962–74",
  "part": "IV",
  "operation": "28 Poché / thickened reveal",
  "family": "subtractive",
  "culture": "filter",
  "style": "model",
  "what": "Huge geometric voids — circles, arches, triangles — are cut directly into thick load-bearing brick, working simultaneously as light-wells, passive cooling devices, and gathering spaces. This is the reference project for a boolean-carving studio: the mass is modelled as solid, and primary geometry is subtracted at the size of the structural bay, not of a window schedule. The carved openings sit in deep buffer walls held off the inhabited rooms, so light arrives twice-filtered and the shaded in-between zone becomes the school's social space.",
  "numbers": [
   "Load-bearing brick throughout, with full-circle and full-arch openings cut at structural-bay scale",
   "Openings triple-duty: light-well + passive cooling + gathering space",
   "Built 1962–74 for the Ahmedabad sun (~23° N) (unverified)"
  ],
  "studio": "A CREDIT in the poché column: the thickened, carved buffer zone is not lost area — it is corridors, stairs, and meeting places that need no glazing at all. Subtract primary geometry sized to your structural bay; let the residual shaded mass become the common realm.",
  "img": "images/iim-ahmedabad.jpg",
  "portrait": "images/iim-ahmedabad_portrait.jpg",
  "portrait_caption": "Synthetic photograph — buffer wall, loggia and classroom cut open at December noon; furnishing and figures illustrative. The low sun rakes the carved opening and grazes the loggia floor; the classroom beyond the second wall keeps only filtered dimness — the shade itself is the social room.",
  "instrument": "images/iim-ahmedabad_instrument.svg",
  "instrument_caption": "The classroom behind the double wall receives 0.00 m² of direct sun at all three noons; the loggia floor is grazed only by the cooler suns — 0.16 m² at equinox, 0.37 m² in December — while the near-vertical 87° June sun cannot enter the carved wall at all. Twice-filtered, computed. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Ahmedabad 23.0°N · N–S section, south at left · carved outer buffer wall, shaded loggia, inner classroom wall · noon profile angles per season (June sun near zenith) · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 87,
     "color": "#EFCB8A",
     "m2": 23.1
    },
    {
     "label": "equinox noon",
     "deg": 67,
     "color": "#E3993E",
     "m2": 24.5
    },
    {
     "label": "Dec 21 noon",
     "deg": 44,
     "color": "#B85331",
     "m2": 31.4
    }
   ]
  }
 },
 {
  "slug": "johnson-wax",
  "title": "Johnson Wax Administration Building",
  "source": "Frank Lloyd Wright",
  "location": "Racine, Wisconsin",
  "period": "1936–39",
  "part": "IV",
  "operation": "29 Light scoop / monitor",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "The roof itself becomes a continuous filtering canopy. Dendriform columns — 9 inches at the base, flaring to 18-foot \"lily pad\" capitals — carry the Great Workroom's roof, and the residual gaps between the circular pads are filled with skylights of Pyrex glass tubing. Light arrives everywhere from above, diffused by the layered tubes, so the deep sealed room reads as if it stood under a bright translucent sky rather than under a slab with holes in it.",
  "numbers": [
   "Dendriform columns: 9 in. diameter at base, 18 ft \"lily pad\" capitals",
   "Pyrex glass-tube skylights filling all residual gaps between the pads into one continuous filtering canopy",
   "Built 1936–39; the perimeter, like Larkin's, is closed to its surroundings (unverified)"
  ],
  "studio": "A TRANSFER: no floor area moves — the structural geometry is converted into daylighting infrastructure, the way Kahn later converted the Kimbell vaults. The lesson for a deep Innsbruck floorplate: decide structure and toplight as one system, and let the gaps the structure leaves become the aperture.",
  "img": "images/johnson-wax.jpg",
  "portrait": "images/johnson-wax_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the Great Workroom cut open at June noon; furnishing and figures illustrative. The high sun is shredded by the Pyrex tube bands between the lily pads: the sealed room stands under a translucent sky, columns bright, perimeter dim.",
  "instrument": "images/johnson-wax_instrument.svg",
  "instrument_caption": "Only the high 71° June sun passes the 0.75 m tube bands between the pads — three slivers totalling 0.24 m² of direct sun on the floor; at equinox the beams die on the dendriform shafts, and the 24° December sun never clears the pad layer at all. Whatever passes, the tubes then diffuse. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Racine 42.7°N · section across the Great Workroom, south at left · Pyrex-tube bands fill the 0.75 m gaps between 5.5 m pad capitals · noon profile angles per season · direct beam only (the tubes diffuse whatever passes) · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 71,
     "color": "#EFCB8A",
     "m2": 47.2
    },
    {
     "label": "equinox noon",
     "deg": 47,
     "color": "#E3993E",
     "m2": 37.3
    },
    {
     "label": "Dec 21 noon",
     "deg": 24,
     "color": "#B85331",
     "m2": 34.9
    }
   ]
  }
 },
 {
  "slug": "kimbell",
  "title": "Kimbell Art Museum",
  "source": "Louis Kahn",
  "location": "Fort Worth",
  "period": "1972",
  "part": "IV",
  "operation": "29 Light scoop / monitor",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "Sixteen cycloid vaults each carry a continuous plexiglass slot at the crown, with a perforated wing-shaped aluminium reflector suspended beneath — \"a silvery powdered moth's wing.\" Direct sun never reaches the room: it strikes the reflector, washes the concrete soffit of the vault, and arrives as silvery diffuse light. Structure is converted into daylighting infrastructure.",
  "numbers": [
   "16 cycloid vaults, 100 × 20 ft each, arranged 6-4-6",
   "Each vault on four corner columns only",
   "Continuous plexiglass slot at the crown; perforated aluminium wing reflector beneath"
  ],
  "studio": "A top-lit TRANSFER for wherever your block's section goes deep: the roof bay itself becomes the aperture, and the reflector converts direct beam into even light. Size the scoop to the structural bay, not to a window schedule.",
  "img": "images/kimbell.jpg",
  "portrait": "images/kimbell_portrait.jpg",
  "portrait_caption": "Synthetic photograph — one cycloid vault of the Kimbell cut open at noon, high summer; furnishing and figures illustrative. The only sun enters the crown slot and is scattered by the perforated aluminium wing: the concrete soffit glows silver while no direct beam ever touches the travertine walls or the floor below.",
  "instrument": "images/kimbell_instrument.svg",
  "instrument_caption": "Across all three seasons roughly 12 m² of direct sun stays trapped in the vault zone above the reflector wing; computed direct sun on the gallery floor is 0.00 m² at June, equinox and December noon alike — the plate is a verified negative, and the silver glow is the portrait's half of the story. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Fort Worth 32.7°N · E–W cross-section of one 6.1 m vault · midday profile angles per season · schematic geometry · the reflector intercepts every beam",
   "hours": [
    {
     "label": "Jun 21 ~13:00",
     "deg": 80,
     "color": "#EFCB8A",
     "m2": 11.8
    },
    {
     "label": "equinox ~13:00",
     "deg": 57,
     "color": "#E3993E",
     "m2": 12.2
    },
    {
     "label": "Dec 21 ~13:00",
     "deg": 34,
     "color": "#B85331",
     "m2": 12.2
    }
   ]
  }
 },
 {
  "slug": "larkin-building",
  "title": "Larkin Administration Building",
  "source": "Frank Lloyd Wright",
  "location": "Buffalo, New York",
  "period": "1904–06",
  "part": "IV",
  "operation": "7 Coring / light well",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "The sealed top-lit atrium turning its back on a polluted site: instead of opening office floors to the railway-and-factory surroundings, the building closes its perimeter and drives one large glazed light court down through its full height. The galleries of open office floors ring the central void and take their principal daylight from above, from the skylit court, rather than from the compromised street.",
  "numbers": [
   "One full-height top-lit atrium court serving every gallery floor",
   "Perimeter deliberately sealed against a polluted industrial site",
   "Built 1904–06; demolished 1950 (unverified)"
  ],
  "studio": "A DEBIT spent on the inside: the court costs floor area but buys a clean, controlled sky where the site offers none. Where an Innsbruck edge is hostile — noise, traffic, a blank party wall — consider inverting the plan: seal that edge and pay for an interior sky instead.",
  "img": "images/larkin-building.jpg",
  "portrait": "images/larkin-building_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the central court cut open at June noon; furnishing and figures illustrative. One glazed sky feeds the whole section: the beam drops five storeys to the court floor and gallery edges while the sealed street walls give nothing.",
  "instrument": "images/larkin-building_instrument.svg",
  "instrument_caption": "All computed light enters through the court skylight: the 71° June beam survives the 21 m drop to the court floor (0.39 m² of direct sun at the base), the equinox and December suns climb the north gallery edges (18.4 and 15.5 m² of lit court section), and the deep gallery zones behind the sealed perimeter register 0.00 m² all year — the atrium is the only sky this building admits. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Buffalo 42.9°N · cross-section, south at left · sealed outer walls, five gallery floors ringing the top-lit court · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 71,
     "color": "#EFCB8A",
     "m2": 230.0
    },
    {
     "label": "equinox noon",
     "deg": 47,
     "color": "#E3993E",
     "m2": 153.2
    },
    {
     "label": "Dec 21 noon",
     "deg": 24,
     "color": "#B85331",
     "m2": 119.4
    }
   ]
  }
 },
 {
  "slug": "linked-hybrid",
  "title": "Linked Hybrid",
  "source": "Steven Holl",
  "location": "Beijing",
  "period": "2009",
  "part": "IV",
  "operation": "18 Bridging / linking",
  "family": "additive",
  "culture": "buffer",
  "style": "model",
  "what": "A ring of housing towers is connected at height by inhabited sky-bridges, extending Holl's porosity logic from the facade to the city scale: the towers keep the daylight benefits of separated masses while the bridges restore continuity of program and movement in the air. Its sibling operation is Pinnacle@Duxton (ARC Studio + RSP, Singapore, 2009): seven linked 50-storey towers with continuous sky-bridges at floors 26 and 50 — reportedly 500 m long (unverified) — relocating the ground-level \"void deck\" into the sky.",
  "numbers": [
   "The dossier gives no dimensions for Linked Hybrid itself; the completion year (2009) is not stated in the dossier",
   "Pinnacle@Duxton for scale: 7 towers, 50 storeys, sky-bridges at floors 26 and 50, reportedly 500 m long (unverified), selected from 227 competition entries"
  ],
  "studio": "Bridging is the CREDIT that lets you split your Innsbruck massing for light without losing connectivity: fragment the towers for sun and sky view, then buy the continuity back as inhabited links that add floor area where they shadow the least.",
  "img": "images/linked-hybrid.jpg",
  "portrait": "images/linked-hybrid_portrait.jpg",
  "portrait_caption": "Synthetic photograph — towers and sky-bridge cut open at December noon; furnishing and figures illustrative. The low winter sun passes beneath the high bridge to warm both tower faces; the court far below lies in the towers' own long shadow, the bridge bright and inhabited above it.",
  "instrument": "images/linked-hybrid_instrument.svg",
  "instrument_caption": "Between 60 m towers 25 m apart, the court floor gets no noon sun in any season — and the bridge hung at 38–42 m adds exactly 0.0 m² of extra shadow at December noon (58 m² at equinox, 580 m² only at high June sun, when its band sweeps the court). The link is placed where Beijing's winter light is already spoken for. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Beijing 39.9°N · N–S section, south at left · two 60 m towers 25 m apart, inhabited sky-bridge at z 38–42 m · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 74,
     "color": "#EFCB8A",
     "m2": 1049.4
    },
    {
     "label": "equinox noon",
     "deg": 50,
     "color": "#E3993E",
     "m2": 941.6
    },
    {
     "label": "Dec 21 noon",
     "deg": 27,
     "color": "#B85331",
     "m2": 781.3
    }
   ]
  }
 },
 {
  "slug": "mount-angel-library",
  "title": "Mount Angel Abbey Library",
  "source": "Alvar Aalto",
  "location": "St. Benedict, Oregon",
  "period": "1965–70",
  "part": "IV",
  "operation": "29 Light scoop / monitor",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "Aalto's refinement of the Viipuri light cone: a splayed rooflight monitor that narrows as it drops through the ceiling thickness, admitting only diffuse light and excluding direct shadow-casting rays. At Mount Angel the fan-shaped reading room steps down around a sunken central well, and the curved monitor above washes the tiers of desks and stacks with even, shadowless top light. In a dense block where reflected sky — not direct sun — may be the only available resource, the splayed cone is the correct default, not the flat skylight.",
  "numbers": [
   "Viipuri prototype cone: roughly 2 m across at roof level, narrowing through the ceiling depth",
   "Geometry tuned so no direct shadow-casting ray reaches the reading plane",
   "Fan-shaped plan stepping down to a sunken central well beneath the monitor (unverified)"
  ],
  "studio": "A TRANSFER: the roof thickness is re-shaped, no area gained or lost, and the deepest point of the section becomes the best-lit. Splay every rooflight you draw — the cone's flared soffit is the reflector that turns a small aperture into a broad soft source.",
  "img": "images/mount-angel-library.jpg",
  "portrait": "images/mount-angel-library_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the stepped reading room cut open at June noon; furnishing and figures illustrative. The monitor turns its closed back to the direct beam; the baffle glows as the room's brightest surface and hands the tiers of desks shadowless light.",
  "instrument": "images/mount-angel-library_instrument.svg",
  "instrument_caption": "0.000 m² of direct sun reaches the reading room at June (68°), equinox (45°) or December (22°) noon — every beam breaks on the monitor's closed south back and capped top, and what the sunken well receives is reflected sky only. The verified negative is the design. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "St. Benedict, Oregon 45.1°N · N–S section, south at left · tiered reading room stepping to the sunken well · roof monitor: closed south upstand, capped top, north-facing glazing with baffle — direct beam has no straight path in · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 68,
     "color": "#EFCB8A",
     "m2": 38.1
    },
    {
     "label": "equinox noon",
     "deg": 45,
     "color": "#E3993E",
     "m2": 36.3
    },
    {
     "label": "Dec 21 noon",
     "deg": 22,
     "color": "#B85331",
     "m2": 32.7
    }
   ]
  }
 },
 {
  "slug": "dhaka-assembly",
  "title": "National Assembly Building (Jatiyo Sangsad Bhaban)",
  "source": "Louis Kahn",
  "location": "Dhaka",
  "period": "1962–83",
  "part": "IV",
  "operation": "28 Poché / thickened reveal",
  "family": "subtractive",
  "culture": "filter",
  "style": "model",
  "what": "Huge geometric voids — circles, arches, triangles — are cut directly into thick concrete, working simultaneously as light-wells, passive cooling devices, and gathering spaces. The assembly chamber sits at the core of a ring of ambulatory buffer spaces; sunlight never touches the inner rooms directly but is caught by the perimeter walls, poured down the interstitial voids, and re-reflected inward. The cut is sized to the structural geometry, not to a window schedule — the openings are as big as the rooms they serve.",
  "numbers": [
   "Full circles, triangles, and segmental arches cut through the outer concrete walls at room scale",
   "A continuous shaded ambulatory ring between outer light-catching walls and the inner chamber",
   "Built 1962–83 in exposed concrete with marble strips (unverified)"
  ],
  "studio": "A CREDIT: the double-wall poché zone is fully occupied — circulation, prayer hall approaches, gathering — and it is what makes the deep plan habitable in a fierce climate. When your Innsbruck block needs a deep quiet core, wrap it in a carved, daylit buffer instead of pushing glazing to the core.",
  "img": "images/dhaka-assembly.jpg",
  "portrait": "images/dhaka-assembly_portrait.jpg",
  "portrait_caption": "Synthetic photograph — outer wall, ambulatory and chamber wall cut open at December noon; furnishing and figures illustrative. The year's lowest sun enters the room-scale circular cut and lands in the ambulatory; the offset inner openings pass none of it, and the chamber rests in grey calm.",
  "instrument": "images/dhaka-assembly_instrument.svg",
  "instrument_caption": "Computed at 23.8°N, the double wall performs exactly as claimed: the chamber receives 0.0 m² of direct sun at all three hours, while the ambulatory catches 19.6 m² at the 43° December noon, 8 m² at the 66° equinox — and nothing at the 89° June zenith, when the sun stands too high even for the buffer. The room-scale opening is sized to feed the interstitial void, and the void spends everything it is given. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Dhaka 23.8°N · section from the outer light-catching wall through the ambulatory to the chamber, south at left · room-scale opening z 2–8 in the outer wall, offset opening z 5–9 in the inner wall · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 89,
     "color": "#EFCB8A",
     "m2": 37.0
    },
    {
     "label": "equinox noon",
     "deg": 66,
     "color": "#E3993E",
     "m2": 45.3
    },
    {
     "label": "Dec 21 noon",
     "deg": 43,
     "color": "#B85331",
     "m2": 57.1
    }
   ]
  }
 },
 {
  "slug": "ronchamp",
  "title": "Notre-Dame du Haut, Ronchamp",
  "source": "Le Corbusier",
  "location": "Ronchamp",
  "period": "1955",
  "part": "IV",
  "operation": "28 Poché / thickened reveal",
  "family": "subtractive",
  "culture": "filter",
  "style": "model",
  "what": "The south wall makes massive thickness itself the light-modulating instrument: a tapering hollow concrete wall is punctured by deep, irregularly spaced embrasures with splayed reveals set at varying depths, some clear-glazed, some coloured. Because the wall is structurally independent of the roof, a thin horizontal light slot runs at their meeting. Light arrives pre-shaped by the depth it has crossed.",
  "numbers": [
   "Reinforced-concrete triangular frames 16 cm thick",
   "Wall tapers from 3.70 m at the base to 0.50 m at the top",
   "Embrasures splayed, irregularly spaced, at varying depths; thin horizontal slot between wall and roof"
  ],
  "studio": "Poché is a CREDIT: residual mass becomes room, and a deep splayed reveal turns one small aperture into a large luminous surface. On a deep Innsbruck floorplate, thicken the wall where you cannot widen the window.",
  "img": "images/ronchamp.jpg",
  "portrait": "images/ronchamp_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the south wall and nave cut open late on a high-summer morning; furnishing and figures illustrative. The high sun pools inside the splayed embrasure throats, white, red and violet, and the nave floor takes its light second-hand from the wall's depth.",
  "instrument": "images/ronchamp_instrument.svg",
  "instrument_caption": "June (65°) and equinox (43°) noon sun never leave the tapering wall's thickness — the beams pool in the embrasure throats; only the 19° December sun crosses the nave and lands a floor pool at x 10–11 m against the far wall. The wall meters the seasons. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Ronchamp 47.7°N · N–S section, south at left · wall tapers 3.7 m → 0.5 m with two splayed embrasures + roof slit · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 65,
     "color": "#EFCB8A",
     "m2": 11.8
    },
    {
     "label": "equinox noon",
     "deg": 43,
     "color": "#E3993E",
     "m2": 12.0
    },
    {
     "label": "Dec 21 noon",
     "deg": 19,
     "color": "#B85331",
     "m2": 15.2
    }
   ]
  }
 },
 {
  "slug": "exeter-library",
  "title": "Phillips Exeter Academy Library",
  "source": "Louis Kahn",
  "location": "Exeter, New Hampshire",
  "period": "1972",
  "part": "IV",
  "operation": "7 Coring / light well",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "A cube organized as three concentric rings — reading desks at the windows, book stacks in the middle, and a top-lit atrium at the core. Large circular openings are cut through the concrete cross-walls at each level, so the core void lends light and legibility to the stacks, while massive diagonal concrete braces at the top diffuse clerestory light down the shaft. The carrels get perimeter daylight; the books get protected middle depth; the void ties them together.",
  "numbers": [
   "~111 ft cube, 80 ft tall",
   "Three concentric rings: window desks / stacks / top-lit core",
   "Circular openings cut through the concrete cross-walls at each level; diagonal roof braces diffuse the clerestory light"
  ],
  "studio": "Coring is a DEBIT — the atrium is floor area you never build — but it buys a lit, oriented interior for the deepest zone of the plan. If your Innsbruck block must be deep, zone the section in rings: daylight-hungry uses at the perimeter, tolerant uses in the middle, one generous top-lit core.",
  "img": "images/exeter-library.jpg",
  "portrait": "images/exeter-library_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the atrium and its circular openings cut open at December noon; furnishing and figures illustrative. The winter sun crosses the top of the shaft and is caught as a bright patch on the diagonal concrete braces; everything below lives on the diffused fall-out.",
  "instrument": "images/exeter-library_instrument.svg",
  "instrument_caption": "Computed at 43°N, the clerestory sun never reaches the atrium: 0.0 m² of direct light below 21 m at all three noons. The whole beam lands on the diagonal brace, a patch that grows and slides with the season — 0.7 m² near the south edge at the 70° June noon, 2.7 m² at the equinox, 5.7 m² stretched 3.7 m along the brace at the 24° December noon. The braces are the building's built-in diffuser, and the core's daylight is entirely second-hand. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Exeter NH 43°N · section through the central atrium, south at left · 9 m atrium between stack rings (circular openings z 12–20 as voids), south clerestory glazing z 22.8–25.6, diagonal roof brace across the atrium · noon profile angles per season · schematic geometry · drawn at reduced scale",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 70,
     "color": "#EFCB8A",
     "m2": 152.2
    },
    {
     "label": "equinox noon",
     "deg": 47,
     "color": "#E3993E",
     "m2": 145.3
    },
    {
     "label": "Dec 21 noon",
     "deg": 24,
     "color": "#B85331",
     "m2": 131.7
    }
   ]
  }
 },
 {
  "slug": "azuma-row-house",
  "title": "Row House in Sumiyoshi (Azuma House)",
  "source": "Tadao Ando",
  "location": "Osaka",
  "period": "1976",
  "part": "IV",
  "operation": "8 Courtyard insertion",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "A narrow, deep row-house lot is divided into three equal bays — living, open-to-sky courtyard, sleeping — behind a wholly blank street facade. All light enters through the central court, and you must cross it, in the rain, to move from one half of the house to the other. Light is made a structural condition of daily life rather than an amenity.",
  "numbers": [
   "Site ~57 m²",
   "Three equal bays; the middle bay is a full-height open-to-sky courtyard",
   "Street facade: completely blank concrete"
  ],
  "studio": "The single best precedent for carving one full-height court from a standard infill lot. It shows the honest price of the DEBIT: a third of the buildable plot given to sky — and the spatial return that pays for it.",
  "img": "images/azuma-row-house.jpg",
  "portrait": "images/azuma-row-house_portrait.jpg",
  "portrait_caption": "Synthetic photograph — all three bays of the Azuma House cut open at clear December noon; furnishing and figures illustrative. The low winter sun crosses the open middle court above the bridge and lands deep in the upper bedroom; the court floor and the ground-floor rooms stay in cold shadow.",
  "instrument": "images/azuma-row-house_instrument.svg",
  "instrument_caption": "Computed at 34.7°N, the single court distributes the year: the 79° June sun reaches the court floor (1.2 m strip), the 55° equinox sun crosses into both rear rooms (2.3 m² on the ground floor), and the 32° December sun skips the court floor entirely to lay 5.8 m² across the upper room — while the street-side rooms receive zero direct sun in every season. One void, three destinations. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Osaka 34.7°N · longitudinal section through the three bays, sun side at left · two-storey bays flank the open middle court, bridge at first-floor level · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 79,
     "color": "#EFCB8A",
     "m2": 42.0
    },
    {
     "label": "equinox noon",
     "deg": 55,
     "color": "#E3993E",
     "m2": 38.2
    },
    {
     "label": "Dec 21 noon",
     "deg": 32,
     "color": "#B85331",
     "m2": 33.6
    }
   ]
  }
 },
 {
  "slug": "la-tourette",
  "title": "Sainte-Marie de La Tourette",
  "source": "Le Corbusier (with Iannis Xenakis)",
  "location": "Éveux-sur-l'Arbresle, near Lyon",
  "period": "1956–60",
  "part": "IV",
  "operation": "29 Light scoop / monitor",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "Two light instruments, both sized by rhythm rather than by a window schedule. Vertical light cannons drop shafts of daylight through the roof into the sunken chapel spaces below, each canted to catch a different part of the sky. Along the cloister and communal floors, the *ondulatoires* — full-height glazing subdivided by concrete mullions — are spaced by Xenakis's rhythmic logic rather than a uniform grid, so the wall reads as a musical score of light intervals.",
  "numbers": [
   "Vertical light cannons over the sunken side chapels, each canted to a different orientation (count and diameters unverified)",
   "Ondulatoire mullion spacing set by Xenakis's rhythmic proportional series, not a repeating module",
   "Completed 1960; béton brut throughout (unverified)"
  ],
  "studio": "A TRANSFER: no floor area is added or removed — the roof and the wall are re-tuned as instruments. Two lessons for Innsbruck: where the plan must go deep or underground, bring light down a canted tube aimed at the sky you actually have; and where you glaze a long wall, vary the rhythm — an uneven score of mullions gives varied light from one repeated detail.",
  "img": "images/la-tourette.jpg",
  "portrait": "images/la-tourette_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the sunken crypt cut open at June noon; furnishing and figures illustrative. The vertical cannon drops one hard shaft to the chapel floor and the canted cannon a second, slanting one; between the pools the béton brut stays night-dark.",
  "instrument": "images/la-tourette_instrument.svg",
  "instrument_caption": "At June noon both cannons fire — two floor pools totalling 0.28 m²; at equinox only the canted cannon still admits a beam, washing the chapel's far wall; at the 21° December noon nothing enters directly. Each tube is tuned to a different part of the sky, and the crypt keeps its dark. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Éveux 45.8°N · N–S section through the crypt chapels, south at left · left cannon vertical, right cannon canted 30° toward the south sky · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 68,
     "color": "#EFCB8A",
     "m2": 43.7
    },
    {
     "label": "equinox noon",
     "deg": 44,
     "color": "#E3993E",
     "m2": 31.4
    },
    {
     "label": "Dec 21 noon",
     "deg": 21,
     "color": "#B85331",
     "m2": 24.9
    }
   ]
  }
 },
 {
  "slug": "soane-museum",
  "title": "Sir John Soane's Museum",
  "source": "John Soane",
  "location": "London",
  "period": "by 1824",
  "part": "IV",
  "operation": "7 Coring / light well (+ 30 Reflector and albedo)",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "A complete daylight strategy compressed into a narrow, deep, party-wall-bound London terrace. A central domed light-well drops daylight three storeys into a basement Sepulchral Chamber; the shallow-domed Breakfast Room is lined with convex mirrors that multiply a small lantern; and the Picture Room's hinged, swinging wall planes triple its hanging area inside a tiny top-lit volume.",
  "numbers": [
   "Central domed light-well drops daylight three storeys, down to the basement Sepulchral Chamber",
   "Breakfast Room: shallow dome plus small lantern, multiplied by convex mirrors",
   "Picture Room: hinged swinging wall planes tripling hanging area in one top-lit volume"
  ],
  "studio": "If one precedent matches the studio's constraint exactly — deep, narrow, party-walled, one good face — it is this one. The lesson: pair the DEBIT of a light-well with free reflector moves (mirrors, pale surfaces) so every borrowed lumen is used three times.",
  "img": "images/soane-museum.jpg",
  "portrait": "images/soane-museum_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the domed light-well cut open at June noon; furnishing and figures illustrative. The beam dies high in the shaft; below, mirrors, yellow glass and pale stone relay a second-hand glow down to the sarcophagus in the basement chamber.",
  "instrument": "images/soane-museum_instrument.svg",
  "instrument_caption": "Even at the 62° June noon the direct beam dies about 3.4 m down the well — deepest lit point at z ≈ 8.1 m of the 11.5 m shaft — and the Sepulchral Chamber registers 0.00 m² of direct sun in every season. The DEBIT of the well only delivers if the reflector moves (mirrors, pale surfaces) carry the remaining storeys. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "London 51.5°N · N–S section through the domed light-well, south at left · lantern at roof, well shaft dropping three storeys to the Sepulchral Chamber between party-wall-bound rooms · noon profile angles per season · direct beam only — the mirrors and pale surfaces carry the rest · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 62,
     "color": "#EFCB8A",
     "m2": 32.2
    },
    {
     "label": "equinox noon",
     "deg": 38,
     "color": "#E3993E",
     "m2": 29.7
    },
    {
     "label": "Dec 21 noon",
     "deg": 15,
     "color": "#B85331",
     "m2": 28.0
    }
   ]
  }
 },
 {
  "slug": "lewerentz-klippan",
  "title": "St Peter's Church, Klippan",
  "source": "Sigurd Lewerentz",
  "location": "Klippan, Sweden",
  "period": "1966",
  "part": "IV",
  "operation": "28 Poché / thickened reveal",
  "family": "subtractive",
  "culture": "filter",
  "style": "model",
  "what": "The recessed-window convention reversed: glazing is fixed with exposed steel brackets pressed flat against the *outside* face of the dark brick wall, with no frame let into the masonry at all. The pane reads as a thin membrane stretched over the mass, and the full thickness of the reveal is felt inside — every opening becomes a deep brick-lined light chamber, and the small windows deliver concentrated pools of light into the dim vaulted interior.",
  "numbers": [
   "Glazing mounted on brackets wholly outside the brick face — zero recess, zero interior frame",
   "The entire wall depth reads as interior reveal",
   "Dark brick throughout, walls and vaults; completed 1966 (unverified)"
  ],
  "studio": "A CREDIT in the thickness column: one detail decision — where the glass line sits in the wall — buys the whole reveal for the room at no area cost and no extra aperture. Before enlarging a window in a thick Innsbruck wall, try moving the glass to the outer face and letting the depth work for you.",
  "img": "images/lewerentz-klippan.jpg",
  "portrait": "images/lewerentz-klippan_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the nave cut open at December noon; furnishing and figures illustrative. The one outer-face window fires a single shallow beam the full width of the dark brick room, landing as a concentrated pool at the far wall; everything outside it stays near-black.",
  "instrument": "images/lewerentz-klippan_instrument.svg",
  "instrument_caption": "One deep-set window, three seasons: the floor pool marches from x 1.3–1.5 m (June, 57°) to 2.1–3.4 m (equinox) to 5.6–8.8 m (December, 11°), when it finally reaches the far wall — and it never lights more than about a third of the nave floor at once. The full wall depth does the metering. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Klippan 56.1°N · N–S section through the nave, south at left · glass at the outer brick face, full 0.7 m wall depth as interior reveal · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 57,
     "color": "#EFCB8A",
     "m2": 19.4
    },
    {
     "label": "equinox noon",
     "deg": 34,
     "color": "#E3993E",
     "m2": 21.0
    },
    {
     "label": "Dec 21 noon",
     "deg": 11,
     "color": "#B85331",
     "m2": 27.5
    }
   ]
  }
 },
 {
  "slug": "zumthor-vals",
  "title": "Therme Vals",
  "source": "Peter Zumthor",
  "location": "Vals, Graubünden",
  "period": "1996",
  "part": "IV",
  "operation": "28 Poché / thickened reveal",
  "family": "subtractive",
  "culture": "filter",
  "style": "model",
  "what": "A minimal, countable number of slot openings, so each shaft of light is legible against deep shadow. The baths are a field of heavy stone-clad blocks under a concrete roof; where the roof slabs meet, thin glazed joints let blades of daylight drop between them and rake down the layered gneiss walls. Darkness is treated as the base condition and light is rationed — every slot can be counted, and each one names a place in the plan.",
  "numbers": [
   "Slot openings in a countable number — light as discrete shafts, not an ambient wash",
   "Roof composed of separate concrete slabs with thin glazed joints between them (joint width unverified)",
   "Locally quarried Valser gneiss in thin coursed layers, completed 1996 (unverified)"
  ],
  "studio": "A CREDIT from the thickness school: the residual mass between slots is what makes the few openings powerful — service, structure, and poché live in the dark bands. If your scheme's light feels thin, try the inversion: start from full shadow and add openings one at a time until each still counts.",
  "img": "images/zumthor-vals.jpg",
  "portrait": "images/zumthor-vals_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the bath hall cut open at June noon; furnishing and figures illustrative. Two blades of sun drop from the roof joints through the steam to the stone floor; all else is layered gneiss darkness and black water flecked with their reflections.",
  "instrument": "images/zumthor-vals_instrument.svg",
  "instrument_caption": "Two joints, two blades: at the 67° June noon exactly two 0.12 m strips of direct sun reach the bath floor — 0.017 m² in all — and at equinox and December the blades die inside the 0.22 m joints. Darkness as base condition, light rationed to a countable number: here the count is two. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Vals 46.6°N · N–S section through the bath hall, south at left · heavy stone piers under separate roof slabs, two 0.22 m glazed joints between them · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 67,
     "color": "#EFCB8A",
     "m2": 35.7
    },
    {
     "label": "equinox noon",
     "deg": 43,
     "color": "#E3993E",
     "m2": 34.4
    },
    {
     "label": "Dec 21 noon",
     "deg": 20,
     "color": "#B85331",
     "m2": 34.1
    }
   ]
  }
 },
 {
  "slug": "unite-marseille",
  "title": "Unité d'Habitation",
  "source": "Le Corbusier",
  "location": "Marseille",
  "period": "1945–52",
  "part": "IV",
  "operation": "20 Interlocking section (\"bottle rack\")",
  "family": "additive",
  "culture": "harvest",
  "style": "model",
  "what": "The *casier à bouteilles* (\"bottle rack\") slots interlocking duplexes through the full depth of the slab: each apartment runs the whole building depth on one level and half on the other. A single central corridor therefore serves three floors, and every apartment gets a shaded loggia and cross-ventilation. The brise-soleil is not applied to the facade — it *is* the loggia frame of the section.",
  "numbers": [
   "Each duplex spans the full building depth on one level, half the depth on the other",
   "One interior corridor every third floor",
   "Every apartment: dual aspect, shaded double-height loggia, cross-ventilation"
  ],
  "studio": "This is the canonical TRANSFER: no area is lost, the section is made rich. Before carving a void out of your Innsbruck envelope, ask whether an interlocking section can buy dual aspect for every unit at zero GFA cost.",
  "img": "images/unite-marseille.jpg",
  "portrait": "images/unite-marseille_portrait.jpg",
  "portrait_caption": "Synthetic photograph — one interlocking duplex pair and the central corridor cut open on a late June afternoon, low western sun; furnishing and figures illustrative. The sun rakes through the brise-soleil deep into the double-height loggia room; the east cell rests in ambient light and the mid-depth corridor is near darkness — the section is a gradient instrument.",
  "instrument": "images/unite-marseille_instrument.svg",
  "instrument_caption": "Across one June afternoon the west sun reaches 3.9 m past the facade at 15:30, 8.9 m at 17:00 and 12 m at 18:45, the lit section growing 19.8 → 51.5 m² as the sun drops — the loggia frame meters the day, not the year. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Marseille 43.3°N · west facade left · June afternoon · profile angles in the E–W section plane · schematic geometry",
   "hours": [
    {
     "label": "15:30",
     "deg": 42,
     "color": "#EFCB8A",
     "m2": 19.8
    },
    {
     "label": "17:00",
     "deg": 25,
     "color": "#E3993E",
     "m2": 31.2
    },
    {
     "label": "18:45",
     "deg": 9,
     "color": "#B85331",
     "m2": 51.5
    }
   ]
  }
 },
 {
  "slug": "viipuri-library",
  "title": "Viipuri Library",
  "source": "Alvar Aalto",
  "location": "Viipuri (Vyborg)",
  "period": "1927–35",
  "part": "IV",
  "operation": "29 Light scoop / monitor",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "The reading-room roof is perforated by a field of conical rooflights that narrow as they drop through the ceiling thickness. The splay admits only diffuse sky and excludes direct, shadow-casting rays, so the room reads as evenly, shadowlessly lit from above. The cone — not the flat skylight — is the refined instrument here.",
  "numbers": [
   "Conical rooflights roughly 2 m across at roof level, narrowing through the ceiling depth",
   "Multiple cones distributed across the reading-room roof for even top light",
   "Refined later at Seinäjoki and Mount Angel Abbey (1965–70)"
  ],
  "studio": "In a dense block where reflected sky, not direct sun, may be the only available resource, the splayed cone is the correct default rooflight. Use it over the deepest, worst-lit room of your scheme — the one your required section cuts through.",
  "img": "images/viipuri-library.jpg",
  "portrait": "images/viipuri-library_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the reading room cut open at June midday; furnishing and figures illustrative. Even the year's highest sun breaks on the white cones; the throats glow like a row of soft lamps and the tables below hold even, shadowless light.",
  "instrument": "images/viipuri-library_instrument.svg",
  "instrument_caption": "The reading room receives 0.000 m² of direct sun at all three hours — even the 53° June maximum is caught by the cones' 1.8 m mouth and 0.55 m throat, and the ~30 m² of lit section pools on the splayed funnels and the roof, never below them. The cone, not the flat skylight, is what makes this arithmetic hold. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Viipuri (Vyborg) 60.7°N · section across the reading room, south at left · three conical rooflights, 1.8 m across at roof narrowing to a 0.55 m throat through the 1.8 m ceiling depth · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 53,
     "color": "#EFCB8A",
     "m2": 31.3
    },
    {
     "label": "equinox noon",
     "deg": 29,
     "color": "#E3993E",
     "m2": 28.7
    },
    {
     "label": "Dec 21 noon",
     "deg": 6,
     "color": "#B85331",
     "m2": 26.7
    }
   ]
  }
 },
 {
  "slug": "fukuoka-void-space",
  "title": "Void Space / Hinged Space Housing",
  "source": "Steven Holl",
  "location": "Fukuoka, Japan",
  "period": "1989–91",
  "part": "IV",
  "operation": "7 Coring / light well",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "Porosity at massing scale and room scale simultaneously. Through the 28-unit block, four \"active\" north-facing light voids are interlocked with four \"quiet\" south-facing water-reflective voids, so every deep part of the plan borrows light from a carved void — direct sky on one side, water-bounced light on the other. Inside the units, *fusuma*-derived hinged partitions let rooms reassign across day and night, and across a family's life cycle: the plan is as adjustable as the section is carved.",
  "numbers": [
   "28 units, 1989–91",
   "4 active north-facing light voids + 4 quiet south-facing water-reflective voids interlocked through the block",
   "Hinged (fusuma-derived) partitions reassigning rooms across day/night and life cycle"
  ],
  "studio": "A DEBIT spent twice over: each void serves the mass as light-well and gives the dwelling a changing register — active or quiet, sky or water. Pair the operations: if you carve voids into your Innsbruck block, differentiate them by orientation and character rather than repeating one court type, and let the room layer flex against them.",
  "img": "images/fukuoka-void-space.jpg",
  "portrait": "images/fukuoka-void-space_portrait.jpg",
  "portrait_caption": "Synthetic photograph — two of the carved voids cut open at midsummer noon; furnishing and figures illustrative. The south court's shallow pool throws rippling bounced light up the concrete walls while the north void hands down quiet sky — each deep room borrows from a different kind of void.",
  "instrument": "images/fukuoka-void-space_instrument.svg",
  "instrument_caption": "At June noon both voids drive sun to their floors (a 1.2–1.4 m lit strip on each); at equinox and December the floors go dark but the voids still carry 11.9 and 5.2 m² of lit sky down between the 15 m wings — every deep room has a lit void to borrow from all year. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Fukuoka 33.6°N · N–S section, south at left · two carved voids between 5-storey wings (water court south, light void north) · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 80,
     "color": "#EFCB8A",
     "m2": 124.2
    },
    {
     "label": "equinox noon",
     "deg": 56,
     "color": "#E3993E",
     "m2": 65.9
    },
    {
     "label": "Dec 21 noon",
     "deg": 33,
     "color": "#B85331",
     "m2": 52.1
    }
   ]
  }
 },
 {
  "slug": "rue-des-suisses",
  "title": "149 Rue des Suisses",
  "source": "Herzog & de Meuron",
  "location": "Paris 14e",
  "period": "1999–2000",
  "part": "V",
  "operation": "27 Screening / secondary skin",
  "family": "additive",
  "culture": "filter",
  "style": "model",
  "what": "Two daylight strategies at once, split by edge condition: folded street facades carry individually adjustable perforated shutters — each resident tunes their own light and privacy — while the rear opens to a low, mixed-scale courtyard of a three-storey arcade plus cottage-height kitchen/bath volumes. Tunable screens on the tight public front; low, small-scale volumes in the quiet interior.",
  "numbers": [
   "2,734 m² site, 1,379 m² footprint",
   "8,419 m² GFA",
   "Adjustable perforated shutters street-side; three-storey arcade + cottage-height volumes in the court"
  ],
  "studio": "Most student schemes apply one facade logic all the way round; this is the fix. Splitting your daylight tactics by edge condition is a TRANSFER — no area moves, but each edge of the Innsbruck block gets the device its exposure actually needs.",
  "img": "images/rue-des-suisses.jpg",
  "portrait": "images/rue-des-suisses_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the garden court cut open at midsummer noon, late June; furnishing and figures illustrative. The high sun clears the street wing to land on the planted court and the cottage roofs, and rakes the low arcade building's facade, where the half-open perforated shutters break the light into an adjustable dotted pattern.",
  "instrument": "images/rue-des-suisses_instrument.svg",
  "instrument_caption": "The computed plate shows why the two edges need two devices: because the court volumes stay low, 13.5 m of the 25 m court floor is in sun at June noon and 4.3 m still at equinox, while at December noon the court floor and the 9.5 m arcade facade both drop to 0 m² of direct sun — the season the tunable shutters and the open street edge must carry. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Paris 48.9°N · N–S section through the garden court, south at left · 18 m street wing at the south edge (street side left open), cottage-height kitchen volume (3.2 m) in the ~25 m court, 3-storey arcade slab (9.5 m) with balconies and folding perforated shutters at right · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 65,
     "color": "#EFCB8A",
     "m2": 507.5
    },
    {
     "label": "equinox noon",
     "deg": 41,
     "color": "#E3993E",
     "m2": 409.1
    },
    {
     "label": "Dec 21 noon",
     "deg": 18,
     "color": "#B85331",
     "m2": 249.3
    }
   ]
  }
 },
 {
  "slug": "2222-jackson",
  "title": "2222 Jackson",
  "source": "ODA New York",
  "location": "Long Island City, New York",
  "period": "2016",
  "part": "V",
  "operation": "14 Rotation / offsetting of plates",
  "family": "additive",
  "culture": "fragment",
  "style": "model",
  "what": "ODA's \"unstacking the box\": unit-volumes are offset and rotated *within* the legally maximal zoning envelope, so the building reads as shifted boxes and the moves open light wells and terraces between them. No floor area is lost — the maximum legal envelope is treated as a volume to redistribute, not a shape to build.",
  "numbers": [
   "11 storeys, 175 units",
   "168,000 sq ft",
   "Zero GFA lost to the offsetting"
  ],
  "studio": "If the studio has one methodological slogan, this is it: the envelope is a budget, not a form. Offsetting plates is a pure TRANSFER — every terrace and light well is paid for by a volume shifted elsewhere, and the ledger stays at zero.",
  "img": "images/2222-jackson.jpg",
  "portrait": "images/2222-jackson_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the offset stack cut open at December noon; furnishing and figures illustrative. Every setback terrace holds winter sun and passes it through the glass to the room behind; the counter-shifted boxes above draw crisp overhang shadow edges.",
  "instrument": "images/2222-jackson_instrument.svg",
  "instrument_caption": "Every offset terrace holds its sun through the year — the 1.8 m setback decks stay fully lit even at the 26° December noon — while the flush legal envelope would offer 0.00 m² of sun-struck horizontal surface below its roof. The offsets convert envelope into winter sun at zero GFA. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Long Island City 40.7°N · N–S section, south at left · five offset unit-boxes redistributed inside the maximal envelope; every south setback becomes a terrace, every counter-shift an overhang · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 73,
     "color": "#EFCB8A",
     "m2": 192.0
    },
    {
     "label": "equinox noon",
     "deg": 49,
     "color": "#E3993E",
     "m2": 181.3
    },
    {
     "label": "Dec 21 noon",
     "deg": 26,
     "color": "#B85331",
     "m2": 178.0
    }
   ]
  }
 },
 {
  "slug": "79-and-park",
  "title": "79 & Park",
  "source": "BIG",
  "location": "Stockholm (Gärdet)",
  "period": "2018",
  "part": "V",
  "operation": "2 Setback / stepping",
  "family": "additive",
  "culture": "harvest",
  "style": "model",
  "what": "A perimeter block that tilts like a drawbridge: the park-facing corner is pushed down to about 2 storeys and the opposite corner lifted to about 10 (exact height/storey correlation unverified), on a 3.6 × 3.6 m base module. Height is distributed by solar orientation — low where the block would shade its own courtyard, tall where it wouldn't — and every receding roof in the tilt becomes the terrace of the unit behind it.",
  "numbers": [
   "~160–169 apartments; 3.6 × 3.6 m base module",
   "Park corner ~2 storeys, opposite corner ~10 (unverified)",
   "Every setback roof doubles as a planted terrace"
  ],
  "studio": "A TRANSFER: the block's volume is not reduced, only tilted. Differentiate perimeter height *by solar orientation*, not by composition: on the Innsbruck block, drop the south/court-shading edge, raise the edge whose shadow falls on the street or the mountain side, and collect the terraces the tilt produces.",
  "img": "images/79-and-park.jpg",
  "portrait": "images/79-and-park_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the tilted block cut open at equinox noon; furnishing and figures illustrative. The sun clears the low, cedar-shingled park edge and lands deep in the courtyard; the ten-storey rear corner stands as a lit cliff behind.",
  "instrument": "images/79-and-park_instrument.svg",
  "instrument_caption": "With the park edge pressed to 7.2 m, the courtyard floor keeps 12.8 m of sun at June noon and 6.1 m at equinox; swap the heights and the computed court sun is 0.0 m in every season. Only the 7° December noon defeats any massing at 59°N — the tilt buys the whole rest of the year. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Stockholm 59.3°N · N–S section, south at left · park edge pressed to 2 storeys, opposite edge stepping to ~10 · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 54,
     "color": "#EFCB8A",
     "m2": 887.2
    },
    {
     "label": "equinox noon",
     "deg": 31,
     "color": "#E3993E",
     "m2": 861.3
    },
    {
     "label": "Dec 21 noon",
     "deg": 7,
     "color": "#B85331",
     "m2": 793.8
    }
   ]
  }
 },
 {
  "slug": "8-house",
  "title": "8 House",
  "source": "BIG",
  "location": "Copenhagen, Denmark",
  "period": "2010",
  "part": "V",
  "operation": "21 Stepped / ziggurat section",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "A perimeter block bent into a figure-eight and then sectionally manipulated: the loop's mass is pressed down where sun should enter and lifted where it can afford height, so the two courtyards created by the pinched plan receive continuous solar access. A continuous public loop rides the manipulated section, making the block porous to movement as well as light.",
  "numbers": [
   "Figure-8 continuous loop plan producing two courtyards at the pinch",
   "Section manipulated for continuous solar access and public porosity",
   "Total floor area held while height is redistributed around the loop — the source table records the strategy, not dimensions; further figures (unverified)"
  ],
  "studio": "The transfer lesson: bending the bar costs nothing in GFA, and tilting the resulting loop in section is a second free move — decide where on the perimeter the sun must cross, and drop the massing there.",
  "img": "images/8-house.jpg",
  "portrait": "images/8-house_portrait.jpg",
  "portrait_caption": "Synthetic photograph — both courtyards cut open at equinox noon; furnishing and figures illustrative. The sun steps over the pressed-down south bar and the low central crossing, laying a wedge of light on each court lawn up to the foot of the tall north wing.",
  "instrument": "images/8-house_instrument.svg",
  "instrument_caption": "Pressing the south bar and the crossing low buys both courtyards their noon sun — 10.0 and 9.0 m of lit court floor at June, 4.5 and 2.3 m at equinox — where a uniform six-storey loop would leave both courts at 0.0 m from equinox onward. Bending is free; where the loop dips decides where the sun crosses. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Copenhagen 55.7°N · N–S section through both courtyards at the pinch, south at left · south edge and central crossing pressed low, north edge climbing to 10 storeys · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 58,
     "color": "#EFCB8A",
     "m2": 1179.1
    },
    {
     "label": "equinox noon",
     "deg": 34,
     "color": "#E3993E",
     "m2": 1130.6
    },
    {
     "label": "Dec 21 noon",
     "deg": 11,
     "color": "#B85331",
     "m2": 1043.0
    }
   ]
  }
 },
 {
  "slug": "cornella-85",
  "title": "85 Social Dwellings, Cornellà (Modulus Matrix)",
  "source": "Peris+Toral Arquitectes",
  "location": "Cornellà de Llobregat, Barcelona",
  "period": "2021",
  "part": "V",
  "operation": "13 Aggregation of unit-volumes",
  "family": "additive",
  "culture": "fragment",
  "style": "model",
  "what": "A matrix of near-identical rooms rings a central courtyard, corridor-free: households assemble apartments by claiming adjacent rooms rather than choosing fixed unit types. Because every room is a perimeter room, daylight equity is built into the module itself — the standard is uniform regardless of apartment size.",
  "numbers": [
   "85 dwellings",
   "114 undifferentiated rooms per floor, 543 rooms total",
   "Each room ~13 m²; central courtyard; no corridors"
  ],
  "studio": "Directly usable as a starting rule for the Innsbruck block: design one small daylit perimeter room-module, guarantee it a window, and let dwelling size emerge from combination. The unit mix flexes; the daylight standard does not.",
  "img": "images/cornella-85.jpg",
  "portrait": "images/cornella-85_portrait.jpg",
  "portrait_caption": "Synthetic photograph — one 13 m² room-module of the timber matrix cut at December noon; furnishing and figures illustrative. The low winter sun clears the loggia and crosses the entire room to the back wall — and because every room in the building is this room, the event repeats identically 543 times.",
  "instrument": "images/cornella-85_instrument.svg",
  "instrument_caption": "Three noons (Cornellà 41.4°N, south at left) into the 3.6 m room-module behind its loggia: the June sun at 72° stays outside on the loggia floor, the equinox sun enters 0.7 m, and the December sun at 25° washes the full 3.6 m depth and touches the back wall. The module's daylight standard is seasonal but identical for every room — equity is geometric. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Cornellà/Barcelona 41.4°N · section perpendicular to a south facade, south at left · one 13 m² room-module (3.6 m deep, 2.6 m clear) behind a 1.5 m loggia, two storeys shown · solar-noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 72,
     "color": "#EFCB8A",
     "m2": 23.7
    },
    {
     "label": "equinox noon",
     "deg": 49,
     "color": "#E3993E",
     "m2": 25.2
    },
    {
     "label": "Dec 21 noon",
     "deg": 25,
     "color": "#B85331",
     "m2": 33.0
    }
   ]
  }
 },
 {
  "slug": "alexandra-road",
  "title": "Alexandra Road Estate",
  "source": "Neave Brown (Camden Architects Department)",
  "location": "London (Camden)",
  "period": "1978",
  "part": "V",
  "operation": "21 Stepped / ziggurat section",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "Parallel blocks step down in a ziggurat section so that each dwelling's roof is the terrace of the unit set back above. One geometry solves three problems at once: daylight into every unit, private outdoor space for every dwelling, and a tall stepped back that shields the whole site from railway noise.",
  "numbers": [
   "520 dwellings",
   "Parallel blocks stepping from 4 to 8 storeys",
   "Every roof doubles as the terrace of the dwelling above"
  ],
  "studio": "The reference for reading a stepped section as multi-problem-solving. If your Innsbruck block has a hostile edge — road, rail, north wind — let the section climb against it: the ziggurat is a TRANSFER, redistributing volume without losing it.",
  "img": "images/alexandra-road.jpg",
  "portrait": "images/alexandra-road_portrait.jpg",
  "portrait_caption": "Synthetic photograph — street and ziggurat cut open at equinox noon; furnishing and figures illustrative. Each terrace catches its own band of sun, roof after roof up the section, while the tall stepped back shields the rail side and the street below sits in half-shadow.",
  "instrument": "images/alexandra-road_instrument.svg",
  "instrument_caption": "At equinox noon all 7 stepped terraces carry sun (the lowest still a 1.8 m band); even at the 15° December noon 6 of 7 remain lit. One geometry, computed: sun to every dwelling's terrace, shadow only onto the railway behind the 18.5 m back. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "London (Camden) 51.5°N · N–S section, south at left · 4-storey street block, then the ziggurat stepping 3 → 18.5 m against the railway at the back · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 62,
     "color": "#EFCB8A",
     "m2": 426.1
    },
    {
     "label": "equinox noon",
     "deg": 38,
     "color": "#E3993E",
     "m2": 403.2
    },
    {
     "label": "Dec 21 noon",
     "deg": 15,
     "color": "#B85331",
     "m2": 383.1
    }
   ]
  }
 },
 {
  "slug": "aranya-indore",
  "title": "Aranya, Indore",
  "source": "B.V. Doshi / Vastu-Shilpa Foundation",
  "location": "Indore, India",
  "period": "1989",
  "part": "V",
  "operation": "12 Fragmentation / dispersal",
  "family": "additive",
  "culture": "filter",
  "style": "model",
  "what": "Only plot, services, toilet and plinth are provided — \"a framework of things\" — and roughly ten houses cluster around a shared court. As families build out their plots, the surrounding houses' own mass casts the shade the court needs: density becomes its own climate-control device, and the light-and-shade section emerges from the cluster rule, not from any single designed building.",
  "numbers": [
   "86 ha, 6,500+ units",
   "~10 houses cluster around a shared court",
   "Provided per plot: services, toilet, plinth only"
  ],
  "studio": "A TRANSFER executed by the plan, delivered by the occupants. The framework fixes what matters for light — plot geometry, cluster court, plinth — and lets everything else grow. Ask what your Innsbruck plan must fix so that daylight survives decades of unplanned addition.",
  "img": "images/aranya-indore.jpg",
  "portrait": "images/aranya-indore_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a cluster court cut open on a hot May afternoon around 17:00; furnishing and figures illustrative. The grown houses' shadow covers the whole court floor; only the upper east walls still burn in the low western sun.",
  "instrument": "images/aranya-indore_instrument.svg",
  "instrument_caption": "Across a hot May afternoon the cluster does its own cooling: 95% of the 4.6 m court floor is sun-struck at the brief near-zenith hour (88°), 19% by 15:00, 0% by 17:00 — the shade the self-built houses cast arrives exactly when the heat does. The framework fixed only plot, plinth and court; the section grew the climate device. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Indore 22.7°N · E–W section across a shared cluster court, west at left · self-built houses grown to 2 and 3 storeys on the provided plinths · late-May afternoon profile angles (daily story) · schematic geometry",
   "hours": [
    {
     "label": "May ~13:00",
     "deg": 88,
     "color": "#EFCB8A",
     "m2": 99.6
    },
    {
     "label": "May ~15:00",
     "deg": 60,
     "color": "#E3993E",
     "m2": 80.3
    },
    {
     "label": "May ~17:00",
     "deg": 30,
     "color": "#B85331",
     "m2": 68.0
    }
   ]
  }
 },
 {
  "slug": "aspern-seestadt-wood",
  "title": "Aspern Seestadt Wood Housing",
  "source": "Berger+Parkkinen",
  "location": "Vienna, Austria",
  "period": "2015",
  "part": "V",
  "operation": "12 Fragmentation / dispersal",
  "family": "additive",
  "culture": "fragment",
  "style": "model",
  "what": "A perimeter-block-scale timber complex that refuses to be a perimeter block: the massive street-facing volume is broken down into slender, independent point-towers connected only by open-air walkways. The enabling device is regulatory, not formal — Vienna's single-stair egress code allows each tower to run on one stair, which permits footprints thin enough for daylight to reach every room. Nearly every unit ends up dual- or triple-aspect, and the gaps between the towers become sprawling communal green space.",
  "numbers": [
   "Slender independent timber point-towers linked by open-air walkways (source deep analysis)",
   "Single-stair egress → thin building footprints → deep daylight penetration",
   "Nearly every unit dual- or triple-aspect; residual site area as communal green space"
  ],
  "studio": "Check the egress code before you draw the plan: the stair count sets the minimum footprint, and the footprint sets the daylight. Where a single stair is legal, the fragmented thin-tower block beats the fat corridor slab on every daylight metric — at the same density.",
  "img": "images/aspern-seestadt-wood.jpg",
  "portrait": "images/aspern-seestadt-wood_portrait.jpg",
  "portrait_caption": "Synthetic photograph — one slender timber point-tower cut through its 10.5 m dual-aspect floor plate at December noon; furnishing and figures illustrative. The low southern winter sun crosses almost the whole apartment in one stripe while the opposite face still reads the northern sky — the thin single-stair footprint means no room is ever far from a window.",
  "instrument": "images/aspern-seestadt-wood_instrument.svg",
  "instrument_caption": "Three noons through the same dual-aspect plate (Vienna 48.2°N, south at left): the June sun at 65° stops 0.9 m inside the glass, the equinox sun reaches 2.5 m, and the December sun at 18° penetrates 6.9 m of the 10.5 m depth — two thirds of the single-stair floor plate touched by direct winter sun. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Vienna 48.2°N · N–S section through one slender timber point-tower, south at left · dual-aspect 10.5 m floor plate, full-height glazing both faces · solar-noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 65,
     "color": "#EFCB8A",
     "m2": 22.7
    },
    {
     "label": "equinox noon",
     "deg": 42,
     "color": "#E3993E",
     "m2": 25.6
    },
    {
     "label": "Dec 21 noon",
     "deg": 18,
     "color": "#B85331",
     "m2": 35.5
    }
   ]
  }
 },
 {
  "slug": "bait-ur-rouf",
  "title": "Bait Ur Rouf Mosque",
  "source": "Marina Tabassum",
  "location": "Dhaka",
  "period": "2012",
  "part": "V",
  "operation": "14 Rotation / offsetting of plates",
  "family": "additive",
  "culture": "filter",
  "style": "model",
  "what": "A cylindrical prayer hall is rotated inside a square brick plan to align with the qibla, and the geometric mismatch generates four residual triangular courtyards at the corners automatically. Those corner light courts, plus a perforated roof, do all the daylighting: almost no window in the building is for view — every aperture is calibrated for filtered light falling into the deep brick volume. Aga Khan Award 2016.",
  "numbers": [
   "One rotation: cylinder in square, aligned to the qibla",
   "Four residual triangular corner light-courts produced by the mismatch",
   "Aga Khan Award for Architecture, 2016; load-bearing brick (unverified)"
  ],
  "studio": "A TRANSFER by geometry alone: rotating one figure inside another is a reliable, low-cost way to produce usable residual light-courts — no court is \"designed,\" all four are found. And a discipline worth copying: decide which apertures are for light and which for view; in a dense block they are rarely the same opening.",
  "img": "images/bait-ur-rouf.jpg",
  "portrait": "images/bait-ur-rouf_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the prayer hall cut open just past noon in late June, Dhaka's sun almost at the zenith; furnishing and figures illustrative. Vertical shafts drop through the perforated roof and print ovals on the terracotta floor while the corner light-court burns white between brick walls — the deep hall itself stays in brown dusk, lit only by what falls from above.",
  "instrument": "images/bait-ur-rouf_instrument.svg",
  "instrument_caption": "Three noons (Dhaka 23.8°N, south at left) show the section tuned to the high sun: at the near-zenith June sun (89°) the roof perforations drop 1.2 m of lit pools onto the prayer-hall floor and the corner court is flooded; by the December noon at 43° the hall floor receives 0.00 m² — the shafts land on walls, and the court carries the light instead. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Dhaka 23.8°N · N–S section, south at left · corner light-court between outer wall and hall, perforated roof over the prayer hall · solar-noon profile angles per season (June sun near zenith) · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 89,
     "color": "#EFCB8A",
     "m2": 63.3
    },
    {
     "label": "equinox noon",
     "deg": 66,
     "color": "#E3993E",
     "m2": 41.1
    },
    {
     "label": "Dec 21 noon",
     "deg": 43,
     "color": "#B85331",
     "m2": 31.2
    }
   ]
  }
 },
 {
  "slug": "beirut-terraces",
  "title": "Beirut Terraces",
  "source": "Herzog & de Meuron",
  "location": "Beirut",
  "period": "~2017",
  "part": "V",
  "operation": "14 Rotation / offsetting of plates",
  "family": "additive",
  "culture": "fragment",
  "style": "model",
  "what": "Five repeating slab types are stacked in an irregular combination, so the plan outline — not just the height — varies floor by floor. Each upper slab overhangs the glazing below, shading the facade while forming the terrace above. Shadow, terrace, and silhouette are one and the same decision.",
  "numbers": [
   "119 m tall",
   "Five repeating slab types, combined irregularly",
   "Slabs overhang the glazing below by ≥60 cm"
  ],
  "studio": "A TRANSFER that costs nothing in GFA: vary the stacked plates' outlines so every floor slab is simultaneously the shading device of the unit below and the outdoor room of the unit above. Five plate types are enough — repetition with offset beats bespoke floors.",
  "img": "images/beirut-terraces.jpg",
  "portrait": "images/beirut-terraces_portrait.jpg",
  "portrait_caption": "Synthetic photograph — three stacked living floors cut at December noon, the low Mediterranean sun sliding in under slabs of different depths; furnishing and figures illustrative. Each overhanging plate lets the winter beam a different distance into the room below it — the summer sun, by contrast, never crosses the facade line at all.",
  "instrument": "images/beirut-terraces_instrument.svg",
  "instrument_caption": "Three noons (Beirut 33.9°N, south at left) across four stacked plates with 0.6–3.0 m overhangs: at the June sun (80°) every interior floor measures 0.00 m² of direct sun — even the smallest 0.6 m slab shades the whole storey — while at the December sun (33°) every room is penetrated, 1.3 to 3.7 m deep depending on the terrace above it. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Beirut 33.9°N · section perpendicular to the south facade, south at left · stacked plates with irregular overhangs (0.6–3.0 m) past the glazing line at x=0 · solar-noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 80,
     "color": "#EFCB8A",
     "m2": 37.2
    },
    {
     "label": "equinox noon",
     "deg": 56,
     "color": "#E3993E",
     "m2": 49.1
    },
    {
     "label": "Dec 21 noon",
     "deg": 33,
     "color": "#B85331",
     "m2": 63.2
    }
   ]
  }
 },
 {
  "slug": "borneo-sporenburg",
  "title": "Borneo-Sporenburg",
  "source": "West 8 (masterplan)",
  "location": "Amsterdam",
  "period": "1993–2000",
  "part": "V",
  "operation": "8 Courtyard insertion",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "The masterplan *mandated* a private patio void per narrow rowhouse plot — a daylight rule embedded in plot regulation rather than left to individual architects. Across ~2,500 mainly low-rise dwellings at ~100 units/ha, the rule equalizes daylight district-wide while producing variety at the level of the individual house: every architect carves the void differently, but every plot has one.",
  "numbers": [
   "~2,500 mainly low-rise dwellings",
   "~100 units/ha",
   "One mandated patio void per narrow rowhouse plot"
  ],
  "studio": "A DEBIT written into law: the plot rule withdraws a fixed void from every house before design begins. If your Innsbruck block is parceled to many hands, don't hope for daylight discipline — mandate the void per plot and let variety happen inside the rule.",
  "img": "images/borneo-sporenburg.jpg",
  "portrait": "images/borneo-sporenburg_portrait.jpg",
  "portrait_caption": "Synthetic photograph — one narrow rowhouse plot cut through street house, mandated patio and rear house at June noon; furnishing and figures illustrative. The midsummer sun drops past the two-storey street house onto the patio's brick floor and washes the rear house's glazed inner facade — the single place this deep plot ever receives direct sun.",
  "instrument": "images/borneo-sporenburg_instrument.svg",
  "instrument_caption": "Three noons (Amsterdam 52.4°N, street/south at left) through the mandated void: the June sun at 61° lays a 1.4 m band on the patio floor and lights the rear facade top to bottom; the equinox sun still reaches the rear facade down to 2.7 m — the ground-floor lintel — and the December sun down to 5.3 m. Without the void, the middle of the plot would score zero at every hour. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Amsterdam 52.4°N · N–S section through one narrow rowhouse plot, street/south at left · 2-storey street house, 5 m patio void, 3-storey rear house · solar-noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 61,
     "color": "#EFCB8A",
     "m2": 90.6
    },
    {
     "label": "equinox noon",
     "deg": 38,
     "color": "#E3993E",
     "m2": 79.1
    },
    {
     "label": "Dec 21 noon",
     "deg": 14,
     "color": "#B85331",
     "m2": 72.1
    }
   ]
  }
 },
 {
  "slug": "bosco-verticale",
  "title": "Bosco Verticale",
  "source": "Stefano Boeri Architetti",
  "location": "Milan",
  "period": "2014",
  "part": "V",
  "operation": "17 Terrace as additive room",
  "family": "additive",
  "culture": "filter",
  "style": "model",
  "what": "Deep, structurally reinforced perimeter planters ring two towers and carry a forest: the planter is simultaneously outdoor room and *seasonal* daylight control. Deciduous trees are a shading device with a built-in annual schedule — full canopy blocks summer sun, bare branches admit winter light — no mechanism, no maintenance contract with the sun required.",
  "numbers": [
   "Two towers, 80 m and 112 m; 1,500 m² footprint",
   "480 large/medium trees + 300 small trees",
   "11,000 perennials, 5,000 shrubs"
  ],
  "studio": "The planter-terrace is a CREDIT — usable outdoor room gained outside the facade line — and its planting is a free TRANSFER of the shading calendar to biology. In Innsbruck's climate, a deciduous schedule (shade in July, sun in January) is exactly the seasonal asymmetry your section needs.",
  "img": "images/bosco-verticale.jpg",
  "portrait": "images/bosco-verticale_portrait.jpg",
  "portrait_caption": "Synthetic photograph — one apartment and its planter-terrace cut at December noon, the hornbeam bare; furnishing and figures illustrative. The low winter sun slips beneath the leafless crown and over the planter rim to lay a warm stripe into the living room — the same crown that in July holds the room in green shade.",
  "instrument": "images/bosco-verticale_instrument.svg",
  "instrument_caption": "Three noons (Milan 45.5°N, south at left) past planter, slab and leaf-on crown: at the June sun (68°) and the equinox sun (45°) the living-room floor receives 0.00 m² — slab and canopy close the section — while the December sun at 21° threads under the crown and lands a 2.3 m stripe on the room floor. The drawing shows the crown solid; in the leafless winter the passage is wider still — the planting is the calendar. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Milan 45.5°N · section perpendicular to the south facade, south at left · one mid-tower level: 3.3 m planter-terrace, 1.1 m planter, tree crown drawn leaf-on, glazing at x=0 · solar-noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 68,
     "color": "#EFCB8A",
     "m2": 35.1
    },
    {
     "label": "equinox noon",
     "deg": 45,
     "color": "#E3993E",
     "m2": 38.2
    },
    {
     "label": "Dec 21 noon",
     "deg": 21,
     "color": "#B85331",
     "m2": 43.4
    }
   ]
  }
 },
 {
  "slug": "boutique-monaco",
  "title": "Boutique Monaco",
  "source": "Mass Studies (Minsuk Cho)",
  "location": "Seoul",
  "period": "2008",
  "part": "V",
  "operation": "10 Boolean matrix removal (voxel)",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "The tower is designed first as a complete rectilinear matrix of stacked unit-cells; then specific cells are subtracted to comply with the FAR limit, and the resulting voids are planted as sky gardens. A zoning constraint becomes the primary formal and light-giving device: light penetrates the plan from inside the grid, not only from the perimeter.",
  "numbers": [
   "27 storeys, 117 m",
   "172 units",
   "15 voids subtracted from the unit matrix and planted as sky gardens"
  ],
  "studio": "The cleanest built demonstration of the studio's method. Model your Innsbruck envelope as a 3D grid of unit-cells and treat *voiding cells* — not shaping a silhouette — as the daylight and amenity operation. Total volume unchanged: a TRANSFER.",
  "img": "images/boutique-monaco.jpg",
  "portrait": "images/boutique-monaco_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a two-storey sky-garden void subtracted from the unit matrix, cut at December noon; furnishing and figures illustrative. The low winter sun reaches the very back of the pocket, seven meters inside the tower's plan, washing the garden and the glazed study behind it while the intact matrix floors above and below stay dark.",
  "instrument": "images/boutique-monaco_instrument.svg",
  "instrument_caption": "Three noons (Seoul 37.6°N, south at left) into the subtracted cell: the June sun at 76° clips 1.6 m of the sky-garden floor at its mouth, the equinox sun reaches 5.0 m in, and the December sun at 29° floods the full 7 m depth and climbs the back glazing — direct sun delivered to the middle of an 18 m plate that the perimeter alone could never light. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Seoul 37.6°N · section perpendicular to the south facade, south at left · 18 m deep slab, two-storey void subtracted at mid-height (x 0–7, z 9.6–16), floor of the void = sky garden · solar-noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 76,
     "color": "#EFCB8A",
     "m2": 115.8
    },
    {
     "label": "equinox noon",
     "deg": 52,
     "color": "#E3993E",
     "m2": 123.6
    },
    {
     "label": "Dec 21 noon",
     "deg": 29,
     "color": "#B85331",
     "m2": 138.0
    }
   ]
  }
 },
 {
  "slug": "celosia-madrid",
  "title": "Celosía",
  "source": "MVRDV + Blanca Lleó",
  "location": "Madrid (Sanchinarro)",
  "period": "2009",
  "part": "V",
  "operation": "10 Boolean matrix removal (voxel)",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "A three-dimensional chessboard: the housing volume is split into roughly 30 stacked sub-blocks offset beside and atop one another, so the gaps between them become through-section communal patios. The block reads as a lattice — a *celosía*, a screen — at building scale: every module borrows light and air from an adjacent void, and the voids connect through the depth of the block rather than terminating as closed courts.",
  "numbers": [
   "146 apartments, 15 storeys, 21,550 m²",
   "Volume split into ~30 stacked sub-blocks; the offsets between them are the patios",
   "Total volume unchanged — the checkerboard redistributes it"
  ],
  "studio": "The clean TRANSFER of the voxel method: subdivide a tower into repeatable sub-blocks and offset them in 3D so every module fronts a void, at zero GFA cost. If your Innsbruck envelope is deep, try the chessboard before the courtyard — distributed gaps can serve every unit where one central court serves only its ring.",
  "img": "images/celosia-madrid.jpg",
  "portrait": "images/celosia-madrid_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the checkerboard cut at December noon: a void in the south stack, the patio, the raised module beyond; furnishing and figures illustrative. The low Castilian sun threads the block diagonally, void to void, and lands as a warm pool on the plaza beneath the far module — light borrowed across the whole depth of the lattice.",
  "instrument": "images/celosia-madrid_instrument.svg",
  "instrument_caption": "Three noons (Madrid 40.4°N, south at left) across the checkerboard: the December sun at 26° passes through the south stack's void, crosses the 6 m patio, and lands a 2.0 m pool on the ground-level plaza under the north module — replace the south stack with a solid 19 m slab and that pool computes to exactly 0.00 m². The steep June sun instead fills the patio air from above. The offsets, not the facades, distribute the light. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Madrid 40.4°N · section across the block depth, south at left · checkerboard of 2-storey-pair sub-blocks: south stack solid/void/solid, 6 m patio, north stack void/solid/void (supports out of the section plane omitted) · solar-noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 73,
     "color": "#EFCB8A",
     "m2": 334.5
    },
    {
     "label": "equinox noon",
     "deg": 50,
     "color": "#E3993E",
     "m2": 310.4
    },
    {
     "label": "Dec 21 noon",
     "deg": 26,
     "color": "#B85331",
     "m2": 359.3
    }
   ]
  }
 },
 {
  "slug": "cobogo",
  "title": "Cobogó",
  "source": "Coimbra, Boeckmann and Góis (third inventor's surname contested — unverified)",
  "location": "Recife, Brazil",
  "period": "1929–30",
  "part": "V",
  "operation": "26 Perforation field",
  "family": "subtractive",
  "culture": "filter",
  "style": "model",
  "what": "A hollow perforated block that is structural and climatic at once — screen and wall in a single element, with no separate screen layer. Stacked into a field, it filters sun, admits breeze, and carries load. The same argument as the jaali and the mashrabiya, at a different economy: one cheap repeatable unit instead of a bespoke crafted screen.",
  "numbers": [
   "Invented Recife, 1929–30",
   "One modular unit = structure + light filter + ventilation",
   "(Third inventor's surname contested; some sources say Ribeiro — unverified)"
  ],
  "studio": "A TRANSFER embedded in a product: the perforation field costs no GFA, and because the unit is modular it scales to a whole facade for the price of a wall. Far more economical at scale than a bespoke parametric screen — design the block, not the pattern.",
  "img": "images/cobogo.jpg",
  "portrait": "images/cobogo_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a Recife veranda room behind its cobogó wall at 16:30, the western dry-season sun striking the screen face-on; furnishing and figures illustrative. Each hollow block throws its diamond of light onto the red concrete floor; between the patches the room keeps its cool dimness — filtered, never flooded.",
  "instrument": "images/cobogo_instrument.svg",
  "instrument_caption": "Three afternoon suns (Recife 8.1°S, west at left) through the block screen: at 50° the webs self-shade and barely 5% of the open-window beam survives; at 30° the gaps print about 1.0 m of dapple where a bare opening would admit 4.1 m — roughly a quarter of the beam; at 12° the low sun runs the gaps' length and the strips stretch to the back wall. The same wall is structure, breeze and calendar at once. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Recife 8.1°S · section perpendicular to a west-facing cobogó wall, west at left · perforated-block screen at x=0: 0.25 m webs, 0.20 m gaps, room 5.5 m deep behind · afternoon profile angles of one day · schematic geometry",
   "hours": [
    {
     "label": "14:30",
     "deg": 50,
     "color": "#EFCB8A",
     "m2": 18.4
    },
    {
     "label": "16:30",
     "deg": 30,
     "color": "#E3993E",
     "m2": 19.5
    },
    {
     "label": "17:45",
     "deg": 12,
     "color": "#B85331",
     "m2": 21.9
    }
   ]
  }
 },
 {
  "slug": "donnybrook-quarter",
  "title": "Donnybrook Quarter",
  "source": "Peter Barber Architects",
  "location": "London (Tower Hamlets)",
  "period": "2006",
  "part": "V",
  "operation": "11 Tunnelling / passage",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "High density without height: two tree-lined pedestrian streets cut through the block and meet at a central square, lined by two- and three-storey dwellings, every one with its own front door, balcony or oriel onto the street. Carving the ground plane — not the tower — guarantees direct daylight and an individual entrance per unit.",
  "numbers": [
   "2–3 storeys throughout",
   "Streets 7.5 m wide, meeting at a central square",
   "Street canyon H/W ≈ 1 (7.5 m streets at 2–3 storeys)",
   "Every dwelling: own front door, balcony or oriel to the street"
  ],
  "studio": "The essential counter-argument for students who reach for towers by reflex: a tight grid of ~7–8 m streets at 2–3 storeys delivers density, daylight, and doorstep urbanity at once. Test a low-rise carpet version of your Innsbruck block before extruding.",
  "img": "images/donnybrook-quarter.jpg",
  "portrait": "images/donnybrook-quarter_portrait.jpg",
  "portrait_caption": "Synthetic photograph — one 7.5 m pedestrian street cut at equinox midday, late September, sun from the south; furnishing and figures illustrative. The sun-side facade is lit from parapet down to the ground-floor lintel — balconies, oriels and front doors all in light while the paving keeps a cool shadow.",
  "instrument": "images/donnybrook-quarter_instrument.svg",
  "instrument_caption": "Three noons (London 51.5°N, south at left) across the 7.5 m canyon at H/W ≈ 1: the June sun at 62° puts a 3.0 m band on the street floor itself, and the equinox sun still reaches the opposite facade down to 2.7 m — the ground-floor lintel. Raise the same canyon to six storeys and the computation gives 0.00 m² below 3 m at every hour of the year. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "London 51.5°N · N–S section across one 7.5 m pedestrian street, south at left · 2–3 storey terraces (8.5 m) both sides, north-side facade faces the sun · solar-noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 62,
     "color": "#EFCB8A",
     "m2": 83.5
    },
    {
     "label": "equinox noon",
     "deg": 38,
     "color": "#E3993E",
     "m2": 60.8
    },
    {
     "label": "Dec 21 noon",
     "deg": 15,
     "color": "#B85331",
     "m2": 46.3
    }
   ]
  }
 },
 {
  "slug": "dortheavej",
  "title": "Dortheavej Residences",
  "source": "BIG",
  "location": "Copenhagen",
  "period": "2018",
  "part": "V",
  "operation": "13 Aggregation of unit-volumes",
  "family": "additive",
  "culture": "fragment",
  "style": "model",
  "what": "A curved slab of prefabricated modules in which taller and standard-height modules alternate, so the repeated envelope carries real sectional variety — some rooms get generous height and taller glazing inside the same building depth. In plan the slab curves: open to the south toward a public plaza, enclosing a green court to the north, so the bend itself does the courtyard's sun-protection.",
  "numbers": [
   "5 storeys; prefab modules; units 60–115 m²",
   "Taller and standard-height modules alternating along the slab",
   "Curve opens south to a public plaza, encloses a green court to the north"
  ],
  "studio": "A TRANSFER twice over: section variety at zero footprint cost (alternate ceiling heights module-by-module inside one repeated envelope) and courtyard sun bought by plan curvature rather than by lowering the block. For Innsbruck: before you vary the massing, ask whether varying the module height inside it gives the light variety you wanted.",
  "img": "images/dortheavej.jpg",
  "portrait": "images/dortheavej_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the stacked prefab modules cut at equinox noon, sun from the south; furnishing and figures illustrative. In the tall module the sun runs five meters across the floor; in the standard module directly above, the same sun stops short — one envelope, two different rooms of light.",
  "instrument": "images/dortheavej_instrument.svg",
  "instrument_caption": "Three noons (Copenhagen 55.7°N, south at left) through the alternating stack: at the equinox the tall module's 3.4 m glazing head lets the 34° sun 4.8 m deep, while the standard module above manages 3.3 m — the taller window buys about 45% more sunlit floor at zero extra footprint. At the December sun of 11°, both modules are crossed end to end, all 11 m to the north wall. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Copenhagen 55.7°N · section perpendicular to the south facade, south at left · stack of alternating modules: tall (3.4 m glazing head), standard (2.4 m head), tall — all 11 m deep · solar-noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 58,
     "color": "#EFCB8A",
     "m2": 54.0
    },
    {
     "label": "equinox noon",
     "deg": 34,
     "color": "#E3993E",
     "m2": 66.0
    },
    {
     "label": "Dec 21 noon",
     "deg": 11,
     "color": "#B85331",
     "m2": 110.9
    }
   ]
  }
 },
 {
  "slug": "friendship-centre",
  "title": "Friendship Centre",
  "source": "Kashef Chowdhury / URBANA",
  "location": "Gaibandha, Bangladesh",
  "period": "2011 (unverified)",
  "part": "V",
  "operation": "24 Sunken court",
  "family": "subtractive",
  "culture": "filter",
  "style": "model",
  "what": "A training centre on flood-prone lowland that refuses to lift itself on stilts: instead the whole complex sits low inside a protective earthen embankment, organized as a dense, single-storey brick mat cut through by a sequence of open courtyards. Every space is lit and ventilated from these courts and from the green roofs above — there are no external windows to speak of, because there is barely an external facade. The flood strategy and the daylight strategy are the same section: embank, sink, and then carve the light down into the mass from above.",
  "numbers": [
   "Sequence of sunken courtyards lighting a low brick complex within a flood embankment (source: dossier, \"courtyard sequence, flood strategy\")",
   "Aga Khan Award for Architecture (source: dossier / task brief; award cycle 2016 (unverified))",
   "Load-bearing brick construction, green roofs over the entire mat (unverified)"
  ],
  "studio": "When the site itself is hostile — flood, noise, exposure — the courtyard mat is the defensive daylight type: seal the perimeter, take every lumen from above, and let the sequence of courts do the wayfinding. A sunken scheme spends volume on protection; the courts are how it earns the light back.",
  "img": "images/friendship-centre.jpg",
  "portrait": "images/friendship-centre_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the sunken brick mat cut at late-June noon, the monsoon-season sun nearly at the zenith; furnishing and figures illustrative. White light drops straight down into the narrow court and fills its floor to the edges; the classroom beside it stays in deep brick shade, living off the court's reflection — behind the embankment there is no other source.",
  "instrument": "images/friendship-centre_instrument.svg",
  "instrument_caption": "Three noons (Gaibandha 25.3°N, south at left): the near-zenith June sun at 88° lights 3.8 m of the 4 m court floor — 94% of it — while at the December sun of 41° the court floor drops to 0.00 m² and the light migrates instead through the court-side opening, laying a 1.4 m pool inside the room. The court feeds the section at every season; only its register shifts. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Gaibandha 25.3°N · N–S section, south at left · flood embankment, then two single-storey brick rooms flanking a 4 m court; court-side walls open between 0.9 m sill and 2.4 m lintel; green roofs · solar-noon profile angles (June sun near zenith) · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 88,
     "color": "#EFCB8A",
     "m2": 66.5
    },
    {
     "label": "equinox noon",
     "deg": 65,
     "color": "#E3993E",
     "m2": 59.4
    },
    {
     "label": "Dec 21 noon",
     "deg": 41,
     "color": "#B85331",
     "m2": 55.0
    }
   ]
  }
 },
 {
  "slug": "gando-school",
  "title": "Gando Primary School",
  "source": "Francis Kéré (Kéré Architecture)",
  "location": "Gando, Burkina Faso",
  "period": "2001",
  "part": "V",
  "operation": "27 Screening / secondary skin",
  "family": "additive",
  "culture": "filter",
  "style": "model",
  "what": "A double roof: a wide, lifted corrugated-metal canopy floats above a perforated compressed-earth-block ceiling, with an open ventilated plenum between them. The metal sheet takes the sun's full load and shades the massive vault below; hot air between the layers escapes through the perforations and the open ends, pulling a continuous draught through the classrooms. Daylight enters low and indirect under the raised canopy edge — the same gap that ventilates also lights. The screen here is horizontal: a secondary skin doing the climate work so the primary envelope can stay massive, cheap, and locally buildable.",
  "numbers": [
   "Double roof with ventilated plenum between metal canopy and perforated clay-brick ceiling (source: dossier)",
   "Compressed earth block walls made and laid by the village community (unverified)",
   "Aga Khan Award for Architecture 2004 (unverified)"
  ],
  "studio": "The secondary-skin operation is not only for facades: lifting a light roof off a heavy ceiling creates a shading, ventilating, and lighting device out of pure section, with no glazing and no mechanics. Where budget is the constraint, the gap is the technology.",
  "img": "images/gando-school.jpg",
  "portrait": "images/gando-school_portrait.jpg",
  "portrait_caption": "Synthetic photograph — one classroom cut at 17:15 on a dry-season afternoon, the western sun down at 25 degrees; furnishing and figures illustrative. For the first time all day, direct light slips under the canopy's wide edge and through the window band onto the earthen floor — all the high hours belonged to the metal roof and the moving air between the layers.",
  "instrument": "images/gando-school_instrument.svg",
  "instrument_caption": "Three afternoon suns (Gando 11.8°N, west at left): at 85° and at 55° the classroom interior computes to exactly 0.00 m² of direct sun — the lifted canopy with its 2.6 m overhangs takes everything — and only at 25°, when the day is nearly done, does a 2.7 m pool slide under the canopy edge onto the floor (4.0 m² of the room's section lit). The gap shades, vents and, at last, lights. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Gando 11.8°N · E–W section through one classroom, west at left · lifted metal canopy (2.6 m overhangs) over a perforated clay ceiling with ventilated gap; wall windows sill 0.9 / head 2.3 · afternoon profile angles of one dry-season day · schematic geometry",
   "hours": [
    {
     "label": "13:30",
     "deg": 85,
     "color": "#EFCB8A",
     "m2": 38.0
    },
    {
     "label": "15:30",
     "deg": 55,
     "color": "#E3993E",
     "m2": 38.0
    },
    {
     "label": "17:15",
     "deg": 25,
     "color": "#B85331",
     "m2": 43.4
    }
   ]
  }
 },
 {
  "slug": "house-for-trees",
  "title": "House for Trees",
  "source": "Vo Trong Nghia Architects",
  "location": "Ho Chi Minh City, Vietnam",
  "period": "2014",
  "part": "V",
  "operation": "12 Fragmentation / dispersal",
  "family": "additive",
  "culture": "fragment",
  "style": "model",
  "what": "One house dissolved into five concrete boxes arranged around a shared central court on a tight urban lot — each box a giant plant pot, its thick-walled roof holding soil deep enough for full-size trees. The fragmentation logic is Moriyama's, transposed to the tropics: gaps between the volumes become the light-and-air infrastructure, every room faces the court rather than the dense street fabric, and the tree canopy overhead is the shading device. Light arrives filtered through foliage; privacy comes from the boxes' blind outer faces.",
  "numbers": [
   "226 m² site (source: dossier)",
   "Five separate concrete volumes around a central court, roofs as tree planters (unverified)",
   "Street-blind perimeter, court-facing openings — filter logic per Part VI"
  ],
  "studio": "In a hot climate the fragmented house needs a canopy: splitting the program wins exterior wall and cross-ventilation, but the resulting courts must then be shaded — here by making the buildings themselves the planters. The roof-as-pot is a credit disguised as structure: the shading layer is also the garden.",
  "img": "images/house-for-trees.jpg",
  "portrait": "images/house-for-trees_portrait.jpg",
  "portrait_caption": "Synthetic photograph — two concrete boxes and the court between them cut at 12:30, dry-season sun nearly overhead; furnishing and figures illustrative. A single vertical shaft falls through the gap between the two tree crowns and pools on the court's brick floor; everything else, including the bedroom opening onto the court, rests in green-filtered shade.",
  "instrument": "images/house-for-trees_instrument.svg",
  "instrument_caption": "Three suns of one day (Ho Chi Minh City 10.8°N, west at left): only the near-vertical 80° sun finds the 1.5 m gap between the crowns, dropping a 1.5 m pool on the court floor; by 50° and 25° the court computes to 0.00 m² — the roofs' own trees close the section, and the rooms live on the court's borrowed, filtered light. The planter is the shading calculation. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Ho Chi Minh City 10.8°N · E–W section, west at left · two concrete boxes with tree-planter roofs flanking a 3.5 m court; crowns overhang the court, leaving a 1.5 m sky gap; right room opens to the court (sill 0.9 / head 2.3) · afternoon profile angles of one day · schematic geometry",
   "hours": [
    {
     "label": "12:30",
     "deg": 80,
     "color": "#EFCB8A",
     "m2": 52.6
    },
    {
     "label": "15:00",
     "deg": 50,
     "color": "#E3993E",
     "m2": 42.4
    },
    {
     "label": "17:00",
     "deg": 25,
     "color": "#B85331",
     "m2": 37.3
    }
   ]
  }
 },
 {
  "slug": "hunziker-areal",
  "title": "Hunziker Areal (Mehr als Wohnen)",
  "source": "Duplex Architekten, Müller Sigrist, pool Architekten and others",
  "location": "Zurich",
  "period": "2012–15",
  "part": "V",
  "operation": "12 Fragmentation / dispersal",
  "family": "additive",
  "culture": "fragment",
  "style": "model",
  "what": "A very large cooperative brief is split into 13 six-storey buildings arranged around a network of interlocking courtyards at multiple scales. Total floor area is held while the massing is de-densified: the ensemble, not any single building, is the daylight instrument — every block borrows light from the gaps its neighbours leave.",
  "numbers": [
   "13 six-storey buildings, 450 flats",
   "~1,200 residents + 150 workspaces",
   "41,000 m² site"
  ],
  "studio": "Fragmentation at the ensemble scale is a TRANSFER: the m² you'd stack into one tall figure are redistributed into moderate-height buildings whose spacing does the daylight work. Before extruding one big Innsbruck volume, test the same GFA as an ensemble with courts between.",
  "img": "images/hunziker-areal.jpg",
  "portrait": "images/hunziker-areal_portrait.jpg",
  "portrait_caption": "Synthetic photograph — one 16 m court between two six-storey blocks, cut at equinox midday with the sun from the south; furnishing and figures illustrative. The southern block's shadow climbs the facade opposite exactly to the first floor: everything above stands in full sun, while the court floor below keeps its communal shade.",
  "instrument": "images/hunziker-areal_instrument.svg",
  "instrument_caption": "Three noons (Zurich 47.4°N, south at left) across one court of the ensemble: the June sun at 66° lays 7.6 m of light on the 16 m court floor; the equinox sun reaches the opposite facade down to 4.2 m — floors two through six in full sun; the December sun at 19° still holds the top two floors above 13.5 m. The spacing, not any single facade, sets these numbers. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Zurich 47.4°N · N–S section across one court of the ensemble, south at left · two 6-storey buildings (19 m) 16 m apart; the north building's court facade faces the sun · solar-noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 66,
     "color": "#EFCB8A",
     "m2": 521.3
    },
    {
     "label": "equinox noon",
     "deg": 43,
     "color": "#E3993E",
     "m2": 322.7
    },
    {
     "label": "Dec 21 noon",
     "deg": 19,
     "color": "#B85331",
     "m2": 189.8
    }
   ]
  }
 },
 {
  "slug": "jussieu-oma",
  "title": "Jussieu — Two Libraries (competition)",
  "source": "OMA",
  "location": "Paris",
  "period": "1992 (unbuilt)",
  "part": "V",
  "operation": "11 Tunnelling / passage",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "Void-as-path rather than void-as-absence. Where the Très Grande Bibliothèque carved figural voids from a solid, at Jussieu the floor plates themselves are folded and voided into one continuous ramped interior boulevard: the slabs warp, cut, and connect so that the whole section becomes a single walkable surface. The void is not a room subtracted from the mass — it is the route through it, and daylight follows the route down through the folded plates.",
  "numbers": [
   "Competition project, Paris, 1992; unbuilt",
   "Floor plates folded and voided into one continuous ramped interior boulevard",
   "Counterpart to TGB (1989): void-as-path versus void-as-absence"
  ],
  "studio": "A TRANSFER: the plates are deformed, not deleted. When your Innsbruck scheme needs both a public route and a light cut, make them the same operation — fold the slab so circulation, section, and daylight arrive as one move rather than three.",
  "img": "images/jussieu-oma.jpg",
  "portrait": "images/jussieu-oma_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the folded plates imagined built, cut at equinox noon in late March with the sun from the south; furnishing and figures illustrative. One continuous blade of light threads the stepped voids plate after plate and lands on the lowest reading floor — the ramped boulevard and the sun sharing the same diagonal.",
  "instrument": "images/jussieu-oma_instrument.svg",
  "instrument_caption": "Three noons (Paris 48.9°N, south at left) through five plates whose 3 m voids step 4 m per level — a fold pitched at atan(3.5/4) ≈ 41°: the equinox sun, at exactly 41°, threads all five openings and pools 1.9 m wide on the ground floor (7.7 m² of the lowest level lit); the June sun at 65° and the December sun at 18° both die on the uppermost plates, 0.00 m² below. The route is calibrated to one sun — daylight literally follows the fold. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Paris 48.9°N · section through an interior bay, south at left · five plates 3.5 m apart, each 3 m void offset 4 m per level (the ramped boulevard); the stagger's pitch atan(3.5/4) ≈ 41° equals the equinox noon sun · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 65,
     "color": "#EFCB8A",
     "m2": 141.9
    },
    {
     "label": "equinox noon",
     "deg": 41,
     "color": "#E3993E",
     "m2": 173.0
    },
    {
     "label": "Dec 21 noon",
     "deg": 18,
     "color": "#B85331",
     "m2": 134.7
    }
   ]
  }
 },
 {
  "slug": "kaktus-towers",
  "title": "Kaktus Towers",
  "source": "BIG",
  "location": "Copenhagen (Dybbølsbro)",
  "period": "2024/25",
  "part": "V",
  "operation": "14 Rotation / offsetting of plates",
  "family": "additive",
  "culture": "fragment",
  "style": "model",
  "what": "Two towers whose floor plates are each skewed relative to the plate below. The rotation from level to level breaks the vertical alignment of the stacked balconies — no balcony sits squarely under the one above — so each terrace escapes the permanent overshadowing of a straight stack, and the angle at which light strikes each level varies up the height of the tower.",
  "numbers": [
   "Two towers, tallest 80 m; 26,100 m²",
   "~495–500 units (unverified)",
   "Every floor plate skewed relative to the one below"
  ],
  "studio": "A TRANSFER with no change in total volume: rotating repeated plates level-to-level breaks vertical overshadowing between stacked balconies and varies light angles for free. If an Innsbruck scheme stacks identical floors with identical loggias, test a small per-level rotation before accepting that the loggia at level 2 lives in the shadow of eight loggias above it.",
  "img": "images/kaktus-towers.jpg",
  "portrait": "images/kaktus-towers_portrait.jpg",
  "portrait_caption": "Synthetic photograph — six stacked floors at the south face cut at June midday; furnishing and figures illustrative. Because every plate is skewed against the one below, each balcony's cantilever differs — under the shallow plates the glazing blazes, under the deep ones only a thin line of sun survives at the floor. Six floors, six different suns.",
  "instrument": "images/kaktus-towers_instrument.svg",
  "instrument_caption": "Three noons (Copenhagen 55.7°N, south at left) down six plates whose cantilevers vary 0.5–1.6 m with the rotation: at the June sun (58°) the sunlit glazing band ranges from 0.2 m to 2.0 m floor by floor, where a uniform stack computes an identical 1.1 m on every level; at the December sun of 11° all levels flood nearly full-height. The rotation doesn't add light — it differentiates it. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Copenhagen 55.7°N · section perpendicular to the south facade, south at left · six plates 3.0 m apart whose cantilevers past the glazing line (x=0) vary with the per-level rotation: 1.6 / 0.5 / 1.3 / 0.8 / 1.5 / 0.6 m · solar-noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 58,
     "color": "#EFCB8A",
     "m2": 70.9
    },
    {
     "label": "equinox noon",
     "deg": 34,
     "color": "#E3993E",
     "m2": 90.3
    },
    {
     "label": "Dec 21 noon",
     "deg": 11,
     "color": "#B85331",
     "m2": 159.3
    }
   ]
  }
 },
 {
  "slug": "kalkbreite",
  "title": "Kalkbreite",
  "source": "Müller Sigrist Architekten",
  "location": "Zurich",
  "period": "2014",
  "part": "V",
  "operation": "23 Raised datum / piloti",
  "family": "additive",
  "culture": "harvest",
  "style": "model",
  "what": "The site is compromised at grade by an operating tram depot — so the cooperative builds over it and lifts the shared, daylit courtyard three storeys up to a clean datum. One sectional move escapes the depot's shadow *and* its noise *and* frees the ground for infrastructure: three problems, one cut.",
  "numbers": [
   "97 units, ~250 residents",
   "22,900 m² total, of which 5,000 m² commercial",
   "Public courtyard raised three storeys above the working tram depot"
  ],
  "studio": "When the ground of your Innsbruck block is claimed by traffic, tracks, or shadow, don't fight for it — relocate the communal daylit ground plane upward. A raised datum is a TRANSFER: same GFA, better-placed light.",
  "img": "images/kalkbreite.jpg",
  "portrait": "images/kalkbreite_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the section from street wing over the tram depot to the raised court, cut at equinox midday with the sun from the south; furnishing and figures illustrative. Half the courtyard at +9.5 m lies in warm light while the depot hall below it knows nothing of the sun — the communal ground plane simply moved up to where the light is.",
  "instrument": "images/kalkbreite_instrument.svg",
  "instrument_caption": "Three noons (Zurich 47.4°N, south at left): at the equinox the raised court receives 9.9 m of direct sun across its 20 m width — put the same court at street level between the same six-storey wings and the computation returns 0.00 m². At the June sun the raised deck takes 15.8 m against 11.6 m on the ground. Three storeys of climb buy the courtyard its entire spring and autumn. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Zurich 47.4°N · N–S section, south at left · 6-storey south wing (19 m), 20 m court deck raised to +9.5 m over the tram depot (roof and two columns drawn), 6-storey north wing · solar-noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 66,
     "color": "#EFCB8A",
     "m2": 285.0
    },
    {
     "label": "equinox noon",
     "deg": 43,
     "color": "#E3993E",
     "m2": 256.1
    },
    {
     "label": "Dec 21 noon",
     "deg": 19,
     "color": "#B85331",
     "m2": 183.0
    }
   ]
  }
 },
 {
  "slug": "kampung-admiralty",
  "title": "Kampung Admiralty",
  "source": "WOHA",
  "location": "Singapore",
  "period": "2017–18",
  "part": "V",
  "operation": "25 Vertical courtyard stacking (+ 9 Sky-void / sky plaza)",
  "family": "additive",
  "culture": "harvest",
  "style": "model",
  "what": "Unlike programs are stacked as a \"club sandwich\" of sunlit and shaded strata rather than segregated into podium and tower: 104 elderly studios ride over a hawker centre, medical centre and childcare, and the planted strata add up to more green area than the whole site. Greenery replacement becomes a hard target, not a decoration.",
  "numbers": [
   "0.9 ha site; 11 storeys under a 45 m aviation cap",
   "32,300 m² total; 104 elderly studios of 36–45 m²",
   "Green Plot Ratio 110% — planted area exceeds the site footprint",
   "World Building of the Year 2018"
  ],
  "studio": "When a height cap flattens your envelope, layer the section instead: stack unlike programs as alternating sunlit/shaded strata and set a greenery ratio above 100% as a rule. A TRANSFER — the same capped volume, redistributed so each stratum gets the light condition its program wants.",
  "img": "images/kampung-admiralty.jpg",
  "portrait": "images/kampung-admiralty_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the club sandwich cut at equinox noon, the equatorial sun at the zenith; furnishing and figures illustrative. Vertical light floods the whole planted sky-park deck while ten meters below the hawker plaza sits in deep, busy shade — the two strata wanting, and getting, opposite suns.",
  "instrument": "images/kampung-admiralty_instrument.svg",
  "instrument_caption": "Three noons (Singapore 1.4°N — the equinox sun near-vertical at 88°, the June sun 68° from the north, the December sun 65° from the south): the sky-park deck is sunlit at all three — its full 13 m at equinox and December, 6.4 m under the residential shadow in June — while the 26 m hawker plaza floor below never receives more than a 2.6 m edge sliver. The stack sorts one sky into a sunlit stratum and a shaded one, all year. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Singapore 1.4°N · N–S section, south at left, north at right · ground hawker plaza under the medical stratum (z 6.5–13.5), sky-park deck at +13.5 on its roof, residential block set back to the north above · noon profile angles: equinox sun near zenith (88° S), Jun 68° from the NORTH (drawn entering from the right), Dec 65° from the south · schematic geometry",
   "hours": [
    {
     "label": "equinox noon",
     "deg": 88,
     "color": "#EFCB8A",
     "m2": 787.8
    },
    {
     "label": "Jun 21 noon",
     "deg": 68,
     "color": "#E3993E",
     "m2": 711.7
    },
    {
     "label": "Dec 21 noon",
     "deg": 65,
     "color": "#B85331",
     "m2": 634.1
    }
   ]
  }
 },
 {
  "slug": "kanchanjunga",
  "title": "Kanchanjunga Apartments",
  "source": "Charles Correa",
  "location": "Mumbai",
  "period": "1983",
  "part": "V",
  "operation": "21 Stepped / ziggurat section",
  "family": "subtractive",
  "culture": "filter",
  "style": "model",
  "what": "Deep double-height garden terraces are carved into the corners of the tower in an interlocking dovetail section, so each unit's open terrace sits above a neighbour's enclosed rooms. In Mumbai, sun, monsoon rain, and sea breeze arrive on the same axis — so one recessed corner shades the glazing, shelters it from horizontal rain, and channels cross-ventilation. Correa's \"form follows climate\" in a single move.",
  "numbers": [
   "28–32 storeys, ~84 m",
   "32 interlocking duplexes",
   "Double-height corner terraces, carved (not appended) from the prism"
  ],
  "studio": "Thesis 6 built: three problems, one cut. Where sun, weather, and view share a direction on your block, carve one corner terrace that resolves all three — then repeat it as a stacking module. GFA is redistributed, not lost.",
  "img": "images/kanchanjunga.jpg",
  "portrait": "images/kanchanjunga_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a double-height garden terrace carved into the tower's corner, cut open on a fierce mid-afternoon in Mumbai; furnishing and figures illustrative. The high western sun never enters: the terrace sits in the deep protective shade of the floors above, lit only by reflected skylight and the glare of the city, and the living room behind grades dimmer with depth — shade as the luxury.",
  "instrument": "images/kanchanjunga_instrument.svg",
  "instrument_caption": "Three afternoon suns (profile 55°, 30°, 10°, west at left) show the carved overhang working as a sun umbrella: at 15:00 the living room receives 0.00 m² of direct sun and the terrace only 2.4 m²; by 18:15 the low 10° sun slides under the slab and floods the terrace with 16.7 m² and the living room with 12.3 m². Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Mumbai 19°N · E–W section, west at left · double-height terrace 4.5 m deep under the floors above · afternoon profile angles · schematic geometry",
   "hours": [
    {
     "label": "15:00",
     "deg": 55,
     "color": "#EFCB8A",
     "m2": 14.5
    },
    {
     "label": "17:00",
     "deg": 30,
     "color": "#E3993E",
     "m2": 28.9
    },
    {
     "label": "18:15",
     "deg": 10,
     "color": "#B85331",
     "m2": 43.8
    }
   ]
  }
 },
 {
  "slug": "klipporna",
  "title": "Klipporna",
  "source": "Henning Larsen",
  "location": "Malmö, Sweden",
  "period": "2014",
  "part": "V",
  "operation": "2 Setback / stepping",
  "family": "additive",
  "culture": "harvest",
  "style": "model",
  "what": "An office block for a high-latitude climate, fragmented into cliff-like stepped volumes — \"Klipporna\" means \"the cliffs.\" Instead of one deep compact plate, the footprint is broken and the massing steps up in terraced strata, so the low Scandinavian sun can rake across the roofscape and reach floor plates that a single monolith would leave dark. Planted terraces on the steps do the cooling work; the fragmentation does the daylight work.",
  "numbers": [
   "Fragmented footprints with stepped, cliff-like massing (source table: \"daylight optimization in high-latitude climates\")",
   "Deep green roof terraces on the steps for cooling (source table: \"deep green cooling\")",
   "Three stepped volumes (unverified)"
  ],
  "studio": "Latitude changes the geometry: at 55° north the sun arrives low, so stepping and fragmenting beat perforating — light must come in over the massing, not through it. Test your section against the actual winter sun angle of your site, not against the diagrammatic 45°.",
  "img": "images/klipporna.jpg",
  "portrait": "images/klipporna_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the stepped office cliffs cut open at noon on a clear December day in Malmö; furnishing and figures illustrative. The 11° winter sun arrives almost horizontally from the south, raking over the planted terraces and throwing long bands deep into the setback upper floors, while everything behind the tallest step stays in blue shadow.",
  "instrument": "images/klipporna_instrument.svg",
  "instrument_caption": "The computed plate shows why the section steps: at Malmö's December noon the profile angle is only 11°, yet each roof terrace stays fully sunlit — 6.0 of 6.0 m on both steps at all three hours — because the massing rises away from the sun, while the ground north of the 24 m block receives 0.0 m of direct sun even in June. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Malmö 55.6°N · N–S section, south at left · three stepped volumes rising away from the sun · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 58,
     "color": "#EFCB8A",
     "m2": 278.8
    },
    {
     "label": "equinox noon",
     "deg": 34,
     "color": "#E3993E",
     "m2": 271.4
    },
    {
     "label": "Dec 21 noon",
     "deg": 11,
     "color": "#B85331",
     "m2": 267.6
    }
   ]
  }
 },
 {
  "slug": "larbre-blanc",
  "title": "L'Arbre Blanc",
  "source": "Sou Fujimoto + Nicolas Laisné + OXO + Dimitri Roussel",
  "location": "Montpellier",
  "period": "2019",
  "part": "V",
  "operation": "17 Terrace as additive room",
  "family": "additive",
  "culture": "buffer",
  "style": "model",
  "what": "Cantilevered balconies of varying size and angle are aggregated around a slender core until the massing *is* the sum of the outdoor rooms — porosity by addition rather than subtraction. Because the branches project at varied depths and angles, they avoid fully shadowing one another, and every unit gets sky.",
  "numbers": [
   "113 apartments, 17 storeys, 10,225 m²",
   "Every unit has ≥7 m² of outdoor space",
   "Largest duplex balconies: 35 m²"
  ],
  "studio": "A CREDIT rule you can adopt verbatim: set a minimum outdoor room per unit (here 7 m²) and build the massing by stacking those rooms around a minimal core. Vary depth and angle so the terraces shade the glazing without shading each other.",
  "img": "images/larbre-blanc.jpg",
  "portrait": "images/larbre-blanc_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a stack of apartments and their cantilevered balconies cut open at noon on a clear December day; furnishing and figures illustrative. The low 23° southern sun slides beneath the deep slabs, striping warm light meters into the living rooms while every balcony deck, staggered in depth, keeps its own patch of winter sun.",
  "instrument": "images/larbre-blanc_instrument.svg",
  "instrument_caption": "The computed section confirms the double claim of the varied cantilevers: at June noon (70°) direct sun penetrates 0.00 m past the glass line yet the balcony below still keeps a 1.57 m sunlit strip, and at December noon (23°) the sun reaches 3.80 m into the room while the balcony is lit over its full 4.0 m depth. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Montpellier 43.6°N · section perpendicular to a south facade, south at left · glass line at x=8 (glazing transparent, not modelled), balcony slabs cantilever 2–4.5 m at varied depths · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 70,
     "color": "#EFCB8A",
     "m2": 103.4
    },
    {
     "label": "equinox noon",
     "deg": 46,
     "color": "#E3993E",
     "m2": 118.3
    },
    {
     "label": "Dec 21 noon",
     "deg": 23,
     "color": "#B85331",
     "m2": 143.7
    }
   ]
  }
 },
 {
  "slug": "la-borda",
  "title": "La Borda",
  "source": "Lacol",
  "location": "Sants, Barcelona",
  "period": "2018",
  "part": "V",
  "operation": "8 Courtyard insertion",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "A cooperative CLT housing block on a 75-year public leasehold merges its daylight courtyard with the primary circulation: residents pass through the lit shared void as part of daily movement, so light access and community life become the same device. The court is not an amenity beside the building — it is the building's corridor, commons and lung at once.",
  "numbers": [
   "3,000 m² site",
   "Cooperative CLT structure, 75-year public leasehold",
   "Unit count (unverified)"
  ],
  "studio": "A DEBIT that buys double: the void withdraws GFA, but because circulation lives in it, no additional corridor area is spent elsewhere. When you cut a court from your Innsbruck envelope, route the daily paths through it — a debit that replaces a cost is half price.",
  "img": "images/la-borda.jpg",
  "portrait": "images/la-borda_portrait.jpg",
  "portrait_caption": "Synthetic photograph — both CLT wings and the covered courtyard cut open at midday in late June; furnishing and figures illustrative. The high summer sun drops through the polycarbonate roof to the courtyard floor and climbs the timber walkways, so the daily paths of the cooperative are the lit part of the section while the street-side rooms rest in shade.",
  "instrument": "images/la-borda_instrument.svg",
  "instrument_caption": "The plate reads the court as a seasonal light valve for the circulation it contains: June noon (72°) puts a 2.15 m strip of sun on the courtyard floor and touches all five walkway galleries, at equinox the sun retreats to the upper three galleries, and at December noon (25°) only the topmost walkway still catches it. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Barcelona 41.4°N · N–S section, south at left · 8 m courtyard between two CLT wings, walkway galleries on the north wing · courtyard skylight treated as transparent · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 72,
     "color": "#EFCB8A",
     "m2": 155.4
    },
    {
     "label": "equinox noon",
     "deg": 49,
     "color": "#E3993E",
     "m2": 110.2
    },
    {
     "label": "Dec 21 noon",
     "deg": 25,
     "color": "#B85331",
     "m2": 90.0
    }
   ]
  }
 },
 {
  "slug": "louvre-abu-dhabi",
  "title": "Louvre Abu Dhabi",
  "source": "Ateliers Jean Nouvel",
  "location": "Abu Dhabi",
  "period": "2017",
  "part": "V",
  "operation": "27 Screening / secondary skin",
  "family": "additive",
  "culture": "filter",
  "style": "model",
  "what": "A 180 m dome of eight layers of star-patterned steel and aluminium lattice floats over the museum quarter. Layering multiple perforated screens at different rotations multiplies the dappling far beyond what a single screen can do — the \"rain of light.\" Light is staged as an *event*, not delivered as a quantity.",
  "numbers": [
   "180 m dome diameter",
   "8 layers of star-patterned lattice",
   "85 prefabricated elements, up to 50 t each"
  ],
  "studio": "Not a ledger entry — a canopy over the block rather than an operation on it. But the principle transfers at every scale: two misaligned perforation layers produce a light far richer than one, and the depth between them is where the effect lives. Test it with two sheets of card and a lamp.",
  "img": "images/louvre-abu-dhabi.jpg",
  "portrait": "images/louvre-abu-dhabi_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the dome and museum plaza cut open at midday in late June, the desert sun near the zenith; furnishing and figures illustrative. Only a scatter of vertical rays survives the eight lattice layers, falling as bright spots across the stone plaza while the whole quarter rests in deep luminous shade against the glare outside.",
  "instrument": "images/louvre-abu-dhabi_instrument.svg",
  "instrument_caption": "The plate computes the rain of light through the schematised four-layer lattice: at June's 89° zenith sun only 0.34 m of a 14 m plaza strip (2.5 %) receives direct rays — discrete leaks, not a wash — and at the obliquer equinox (66°) and December (42°) angles the layered bars intercept the direct beam completely, 0.00 m². Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Abu Dhabi 24.5°N · N–S section through the dome canopy, south at left · dome schematised as four offset layers of thin bars over the plaza (built dome: 8 layers) · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 89,
     "color": "#EFCB8A",
     "m2": 22.6
    },
    {
     "label": "equinox noon",
     "deg": 66,
     "color": "#E3993E",
     "m2": 18.2
    },
    {
     "label": "Dec 21 noon",
     "deg": 42,
     "color": "#B85331",
     "m2": 16.1
    }
   ]
  }
 },
 {
  "slug": "mahanakhon",
  "title": "MahaNakhon",
  "source": "Büro Ole Scheeren",
  "location": "Bangkok, Thailand",
  "period": "2016",
  "part": "V",
  "operation": "10 Boolean matrix removal (voxel)",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "A conventional glass tower with a pixelated ribbon carved in a spiral around its full height. The envelope is discretized into unit-cells and a helical band of them is subtracted, leaving a coil of terraces, skyboxes, and double-height cuts that appears to \"erode\" the tower. Each removed pixel becomes an indoor-outdoor room — the carving merges interior and exterior along the ribbon while the rest of the tower stays a standard efficient floor plate.",
  "numbers": [
   "Pixelated / voxelized Boolean ribbon carved around a tower, merging indoor and outdoor space (source table)",
   "~314 m, 77 storeys — Thailand's tallest at completion (unverified)",
   "Subtracted cells reappear as cantilevered glass skyboxes and terraces along the spiral (unverified)"
  ],
  "studio": "A voxel subtraction does not have to be scattered or symmetrical: organizing the removed cells into one continuous legible figure — here a spiral — turns hundreds of small light-and-terrace operations into a single architectural statement, and keeps the untouched floor plates fully standard.",
  "img": "images/mahanakhon.jpg",
  "portrait": "images/mahanakhon_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the tower cut open through the carved spiral notch on a hot March afternoon around 14:00; furnishing and figures illustrative. The high western sun floods the three-storey skybox terrace like a horizontal aperture, while the sealed office floors above and below get only a narrow bright strip at the glass line.",
  "instrument": "images/mahanakhon_instrument.svg",
  "instrument_caption": "The computed section quantifies what the pixel subtraction buys: at 14:00 on an equinox afternoon (55° profile) the notch terrace floor is sunlit 7.09 m deep against 2.19 m on a standard floor plate — the three-storey cut more than triples penetration — and only by 17:00, at 15°, does the low sun flood both alike. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Bangkok 13.75°N · section perpendicular to the west facade, west at left · glass line at x=0 (glazing transparent, not modelled) · three-storey carved notch with terrace at z=14, skybox floors cut back to x=6 · one equinox afternoon, projected profile angles 14:00 / 15:45 / 17:00 · schematic geometry",
   "hours": [
    {
     "label": "equinox 14:00",
     "deg": 55,
     "color": "#EFCB8A",
     "m2": 125.1
    },
    {
     "label": "equinox 15:45",
     "deg": 33,
     "color": "#E3993E",
     "m2": 177.3
    },
    {
     "label": "equinox 17:00",
     "deg": 15,
     "color": "#B85331",
     "m2": 270.8
    }
   ]
  }
 },
 {
  "slug": "masdar-shaded-city",
  "title": "Masdar Shaded City",
  "source": "Foster + Partners, Masdar City master plan",
  "location": "Abu Dhabi, UAE",
  "period": "master plan 2007 onward (unverified)",
  "part": "V",
  "operation": "11 Tunnelling / passage",
  "family": "subtractive",
  "culture": "filter",
  "style": "axon",
  "what": "Foster + Partners' Masdar City plan is a shaded street plan: a dense low-rise fabric whose narrow street canyons keep the ground plane in shadow through the hot hours. It is the direct descendant of the Laws of the Indies (1573), which codified street width as a climate instrument — narrower in hot regions, wider in cool highlands — four centuries earlier. The plan runs on the Part VI inversion: in the hot-arid belt direct sun is not scarce; shade is the rationed good, and the street network is the instrument that rations it. Specific street widths are (unverified).",
  "numbers": [
   "Foster + Partners, Masdar City, Abu Dhabi — shaded street plan; street widths (unverified)",
   "Ancestor rule: Laws of the Indies (1573) — street width varies by climate, narrower in hot regions",
   "Part VI logic: shade, not daylight, is the scarce good in the hot-arid belt",
   "The shade is bought with street width — public ground area — not with built volume"
  ],
  "studio": "A street section is a shading device with a legal width: before adding screens to facades, check whether the plan itself — canyon proportion and orientation — can deliver the shade, as it did in the medina and the Laws-of-the-Indies towns.",
  "img": "images/masdar-shaded-city.jpg",
  "portrait": "images/masdar-shaded-city_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a narrow Masdar pedestrian street cut open on a June afternoon around 15:30; furnishing and figures illustrative. The western sun has already abandoned the canyon: street floor and lower facades sit in deep shade, and only the top strip of the east wall still burns.",
  "instrument": "images/masdar-shaded-city_instrument.svg",
  "instrument_caption": "Across one June day the six-meter canyon between four-storey blocks admits sun to the pedestrian zone only in a brief near-noon flash (11.5 m² lit at ~12:30, profile 89°); by 15:30 and 17:30 the street floor is at 0.0 m², the walls doing the plan's shading for it. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Masdar City, Abu Dhabi 24.4°N · E–W section across a ~6 m N–S pedestrian street between four-storey blocks, west at left · three hours of one June day, projected profile angles in the section plane · street width schematic (unverified)",
   "hours": [
    {
     "label": "Jun 21 ~12:30",
     "deg": 89,
     "color": "#EFCB8A",
     "m2": 275.5
    },
    {
     "label": "Jun 21 ~15:30",
     "deg": 47,
     "color": "#E3993E",
     "m2": 195.4
    },
    {
     "label": "Jun 21 ~17:30",
     "deg": 22,
     "color": "#B85331",
     "m2": 183.3
    }
   ]
  }
 },
 {
  "slug": "menara-mesiniaga",
  "title": "Menara Mesiniaga (Ken Yeang's skycourt)",
  "source": "Ken Yeang",
  "location": "Malaysia (unverified)",
  "period": "skycourt series from the 1980s",
  "part": "V",
  "operation": "25 Vertical courtyard stacking",
  "family": "additive",
  "culture": "harvest",
  "style": "model",
  "what": "Ken Yeang's skycourt, developed from the 1980s across Menara Mesiniaga, Menara UMNO and the EDITT Tower: recessed, planted, naturally ventilated voids distributed at regular vertical intervals, spiralling up the tower. The void becomes a repeatable sectional rhythm rather than a one-off amenity.",
  "numbers": [
   "Recessed planted skycourts at regular vertical intervals",
   "Naturally ventilated — the voids work climatically, not just visually",
   "Series: Menara Mesiniaga, Menara UMNO, EDITT Tower; dimensions (unverified)"
  ],
  "studio": "A repeatable vertical rhythm of voids is a section-generating device independent of footprint. Where Wang Shu stacks the private courtyard, Yeang distributes shared planted ones — same operation 25, tuned to the tropical filter logic where shade, not light, is the rationed good.",
  "img": "images/menara-mesiniaga.jpg",
  "portrait": "images/menara-mesiniaga_portrait.jpg",
  "portrait_caption": "Synthetic photograph — one west-facing skycourt cut open on an equinox evening around 17:30; furnishing and figures illustrative. The last low western beam slips over the planter and washes the office ceiling and back wall, the only direct sun this recess accepts all day.",
  "instrument": "images/menara-mesiniaga_instrument.svg",
  "instrument_caption": "At the near-vertical tropical noon (profile 88°) the recessed terrace floor receives 0.0 m² of direct sun — the overhang of the floors above cancels the high sun entirely — while the sinking equinox sun enters progressively, until at 17:30 (8°) a 16.3 m² blade rakes the office behind the glass. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Subang Jaya (Kuala Lumpur) 3.1°N · E–W section through one west-facing skycourt, west at left · two-storey recess carved under the upper office floors, planter at the terrace edge, glass line at x=4 transparent (not modelled), core wall at right · one equinox day, projected profile angles · schematic geometry",
   "hours": [
    {
     "label": "equinox ~12:15",
     "deg": 88,
     "color": "#EFCB8A",
     "m2": 19.1
    },
    {
     "label": "equinox ~15:00",
     "deg": 45,
     "color": "#E3993E",
     "m2": 25.7
    },
    {
     "label": "equinox ~17:30",
     "deg": 8,
     "color": "#B85331",
     "m2": 46.2
    }
   ]
  }
 },
 {
  "slug": "micro-hutong",
  "title": "Micro-Hutong",
  "source": "ZAO / standardarchitecture (Zhang Ke)",
  "location": "Beijing (Dashilar)",
  "period": "2013",
  "part": "V",
  "operation": "8 Courtyard insertion",
  "family": "subtractive",
  "culture": "fragment",
  "style": "model",
  "what": "The surgical counter-case to clearance: on a 30 m² site inside the Dashilar hutong fabric, an \"iceberg\"-like insertion is slotted into an existing siheyuan courtyard rather than demolishing and replacing the block. The tiny addition re-forms the court around itself, renewing light, access, and use in the historic grain at the scale of a single room-cluster instead of a redevelopment parcel.",
  "numbers": [
   "30 m² site, Dashilar, Beijing, 2013",
   "One insertion into an existing siheyuan courtyard — no demolition of the surrounding fabric",
   "Density gained at the grain of the room, not the block"
  ],
  "studio": "A surgical DEBIT: extremely small, precisely placed insertions can renew light and use in a dense historic block far more effectively than full-block redevelopment. The corrective the dossier intends: density does not require clearance. If the Innsbruck site carries existing fabric, price the 30 m² move before the 3,000 m² one.",
  "img": "images/micro-hutong.jpg",
  "portrait": "images/micro-hutong_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the court and two-storey insertion cut open at December noon; furnishing and figures illustrative. The low winter sun clears the grey-tiled roof of the one-storey wing, leaves the court floor cold, and fills the plywood-lined upper room through its full-height glazing.",
  "instrument": "images/micro-hutong_instrument.svg",
  "instrument_caption": "The seasons trade places across the section: at June noon the 4 m court floor takes 1.9 m² of direct sun while the insertion gets almost none; at December noon the court floor drops to 0.0 m² but the low sun clears the old wing and pours about 10 m² into the insertion's two rooms, reaching the back wall at x ≈ 10.7 m — the two-storey move lifts the dwelling into the winter sun the court itself never sees. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Beijing (Dashilar) 39.9°N · N–S section, south at left · one-storey siheyuan wing with pitched tile roof at left, 4 m court, two-storey insertion at right open to the court (back wall at x≈11) · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 73,
     "color": "#EFCB8A",
     "m2": 51.7
    },
    {
     "label": "equinox noon",
     "deg": 50,
     "color": "#E3993E",
     "m2": 52.9
    },
    {
     "label": "Dec 21 noon",
     "deg": 27,
     "color": "#B85331",
     "m2": 52.5
    }
   ]
  }
 },
 {
  "slug": "mirador-madrid",
  "title": "Mirador",
  "source": "MVRDV + Blanca Lleó",
  "location": "Madrid (Sanchinarro)",
  "period": "2005",
  "part": "V",
  "operation": "9 Sky-void / sky plaza",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "A maximal housing slab is punched once, dramatically: a single sky-plaza void high in the mass rather than many small courts. Concentrating the missing volume into one aperture floods a shared, communal plaza with light and view while leaving the stacked \"mini-neighbourhood\" floorplates deep and efficient.",
  "numbers": [
   "18,300 m²",
   "Sky-plaza void at ~40 m height",
   "Rule of thumb from the dossier: one 12 m void outperforms six 3 m ones — and is worth more socially"
  ],
  "studio": "A concentrated DEBIT: if your envelope owes the block a void, spend it in one bold, legible cut serving the upper floors, instead of scattering small courtyards that are dark at the bottom and social nowhere.",
  "img": "images/mirador-madrid.jpg",
  "portrait": "images/mirador-madrid_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the sky-plaza at 40 m cut open at December noon; furnishing and figures illustrative. The low winter sun pours horizontally through the open south face and rakes the whole deck while the street forty meters below lies in the neighbouring block's shadow.",
  "instrument": "images/mirador-madrid_instrument.svg",
  "instrument_caption": "The computation sharpens the claim: the sky-plaza behaves as a south loggia in the sky — its void air holds 118 m² of winter-noon sun and the deck strip 19.0 m² (versus 4.2 m² at June noon, when the floors above shade it), while the street at ground level is lit only at June noon (9.6 m²) and at 0.0 m² from equinox through winter. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Madrid (Sanchinarro) 40.4°N · N–S section, south at left · six-storey perimeter block and 12 m street at left, 63 m slab at right with the 12 m sky-plaza void through it at 40 m, parapet at the plaza edge · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 73,
     "color": "#EFCB8A",
     "m2": 1599.0
    },
    {
     "label": "equinox noon",
     "deg": 50,
     "color": "#E3993E",
     "m2": 1524.1
    },
    {
     "label": "Dec 21 noon",
     "deg": 26,
     "color": "#B85331",
     "m2": 1549.5
    }
   ]
  }
 },
 {
  "slug": "moriyama-house",
  "title": "Moriyama House",
  "source": "Ryue Nishizawa",
  "location": "Tokyo",
  "period": "2002–05",
  "part": "V",
  "operation": "12 Fragmentation / dispersal",
  "family": "additive",
  "culture": "fragment",
  "style": "model",
  "what": "A single house dissolved into ten separate white prismatic volumes distributed across the whole lot — five independent mini-houses with their own kitchenette and bath, five single-function rooms. Windows of one volume never directly face those of another. Light is not maximized through big windows but distributed as diffuse light bouncing between white volumes and gardens; interior circulation becomes exterior alleys and gardens.",
  "numbers": [
   "10 separate prismatic volumes: 5 mini-houses + 5 single-function rooms",
   "Windows aligned so no opening faces another",
   "Privacy by geometric non-alignment, not by screens"
  ],
  "studio": "The purest TRANSFER: subdividing one program into many small volumes multiplies exterior wall — and therefore daylight and privacy-tuned aperture — per square metre of program. Test a fragmented version of your Innsbruck massing before committing to one large volume with leftover garden.",
  "img": "images/moriyama-house.jpg",
  "portrait": "images/moriyama-house_portrait.jpg",
  "portrait_caption": "Synthetic photograph — two of the ten white volumes and the garden alley between them, cut open at June noon; furnishing and figures illustrative. The high sun drops straight into the slot of garden and the white walls hand it onward as soft bounced light into rooms whose windows face no other window.",
  "instrument": "images/moriyama-house_instrument.svg",
  "instrument_caption": "Direct sun touches the garden alley floors only near midsummer noon (about 1.0 m² per alley at 78°, falling to 0.0 m² from equinox onward), yet the low fragments keep handing sun past each other — at December noon the three-storey volume's south face is still lit down to about 0.6 m above ground. The gardens themselves live on the white-wall bounce the direct-beam computation cannot show; the plate verifies its premise. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Tokyo 35.7°N · N–S section through three of the ten volumes, south at left · two-storey, one-storey and three-storey white boxes with garden alleys between · noon profile angles per season · direct beam only, the white-wall bounce is the portrait's half · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 78,
     "color": "#EFCB8A",
     "m2": 90.3
    },
    {
     "label": "equinox noon",
     "deg": 54,
     "color": "#E3993E",
     "m2": 81.0
    },
    {
     "label": "Dec 21 noon",
     "deg": 31,
     "color": "#B85331",
     "m2": 74.6
    }
   ]
  }
 },
 {
  "slug": "mountain-dwellings",
  "title": "Mountain Dwellings",
  "source": "BIG + JDS",
  "location": "Copenhagen (Ørestad)",
  "period": "2008",
  "part": "V",
  "operation": "19 Podium inversion / artificial topography",
  "family": "additive",
  "culture": "harvest",
  "style": "model",
  "what": "The program that would have been a deep, light-starved base — a large parking garage — becomes an artificial hillside, and the housing is folded over it as a thin terraced layer. Every apartment ends up on the perimeter of the slope with a south-facing terrace; the deep dark volume underneath is occupied by the one program that never needed daylight.",
  "numbers": [
   "80 apartments, 33,000 m²",
   "10-storey parking podium, 480 spaces",
   "Housing draped as a single terraced layer; every unit gets a south terrace"
  ],
  "studio": "The podium inversion is a TRANSFER tailor-made for an alpine site: when parking, retail, or plant forces a deep base into your Innsbruck block, tilt it into a datum and ride the light-hungry dwellings on top, all facing the sun.",
  "img": "images/mountain-dwellings.jpg",
  "portrait": "images/mountain-dwellings_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the artificial hillside cut open on a clear late-June early afternoon; furnishing and figures illustrative. High southern sun floods every stepped terrace and reaches through the glass into the living rooms, while the ten-storey parking cavern folded beneath — the one program that never needed daylight — stays in darkness.",
  "instrument": "images/mountain-dwellings_instrument.svg",
  "instrument_caption": "Because the slope rises northward and nothing to the south is ever taller, the computed section shows the podium never shading itself: every terrace tread is 100% sunlit at all three noons, even under Copenhagen's 11° December sun, and the total lit field barely moves across the year (475.7 / 475.6 / 475.5 m²). Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Copenhagen 55.7°N · N–S section, south at left · parking podium tilted into a terraced hillside, six of ten steps shown · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 58,
     "color": "#EFCB8A",
     "m2": 475.7
    },
    {
     "label": "equinox noon",
     "deg": 34,
     "color": "#E3993E",
     "m2": 475.6
    },
    {
     "label": "Dec 21 noon",
     "deg": 11,
     "color": "#B85331",
     "m2": 475.5
    }
   ]
  }
 },
 {
  "slug": "niamey-2000",
  "title": "Niamey 2000",
  "source": "united4design (Mariam Kamara / atelier masōmī, Yasaman Esmaili, Elizabeth Golden, Philip Straeter)",
  "location": "Niamey, Niger",
  "period": "2017",
  "part": "V",
  "operation": "13 Aggregation of unit-volumes (+ 8 Courtyard insertion)",
  "family": "additive",
  "culture": "filter",
  "style": "model",
  "what": "Six two-storey family units are placed on the footprint of *one* conventional compound, built in unfired compressed-earth block with shallow vaults. Density rises sixfold without abandoning the courtyard's shading and privacy logic — the courtyard prototype is multiplied, not replaced, and the thick earth mass keeps doing the climatic work.",
  "numbers": [
   "6 two-storey family units on one compound footprint",
   "Density raised sixfold on the traditional plot",
   "Unfired compressed-earth block, shallow vaults"
  ],
  "studio": "A TRANSFER in hot-climate terms: the same ground is re-partitioned so each unit keeps a shaded court, and the mass of the neighbours casts the shade. Densifying does not have to mean discarding the vernacular's light logic — multiply it.",
  "img": "images/niamey-2000.jpg",
  "portrait": "images/niamey-2000_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the shared court between two earth-block houses cut open on a hot dry-season afternoon around 15:00; furnishing and figures illustrative. The western neighbour's two-storey mass throws the whole court floor into shade, leaving only the vault tops and the head of the east wall in sun — the shade is the architecture.",
  "instrument": "images/niamey-2000_instrument.svg",
  "instrument_caption": "Across one hot-season day the 6.5 m earth walls meter the court: near-vertical midday sun (85°) lights 3.9 m of the 4.4 m court floor for a brief window, but by 15:00 (45°) and 17:00 (16°) the floor's lit width is 0.00 m — the neighbours' mass casts all the shade the density multiplies. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Niamey 13.5°N · E–W section through one shared court, west at left · two-storey earth-block units, shallow vault roofs · three hours of one hot-season day, in-plane profile angles · schematic geometry",
   "hours": [
    {
     "label": "~12:30",
     "deg": 85,
     "color": "#EFCB8A",
     "m2": 44.0
    },
    {
     "label": "~15:00",
     "deg": 45,
     "color": "#E3993E",
     "m2": 25.4
    },
    {
     "label": "~17:00",
     "deg": 16,
     "color": "#B85331",
     "m2": 16.2
    }
   ]
  }
 },
 {
  "slug": "oasia-downtown",
  "title": "Oasia Hotel Downtown",
  "source": "WOHA",
  "location": "Singapore",
  "period": "2016",
  "part": "V",
  "operation": "27 Screening / secondary skin (+ 9 Sky-void / sky plaza)",
  "family": "additive",
  "culture": "filter",
  "style": "model",
  "what": "A red/orange perforated aluminium mesh wraps the whole tower and is colonized by 21 species of climbers, while four full-storey sky terraces void the shaft. Note the inversion: in the tropics the skin exists to *filter* light, not admit it — one layer solves overheating, hosts planting, and gives a dense tower a civic identity simultaneously.",
  "numbers": [
   "27 storeys, 190 m",
   "Perforated aluminium mesh with 21 climber species",
   "Four full-storey sky terraces"
  ],
  "studio": "The screen is a CREDIT (a working layer gained outside the primary facade), the sky terraces a TRANSFER of volume into shaded communal voids. If your scheme treats \"more light\" as the goal, Oasia is the counter-lesson: decide first whether your climate rations light or shade.",
  "img": "images/oasia-downtown.jpg",
  "portrait": "images/oasia-downtown_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a sky terrace behind the red mesh cut open on a December mid-afternoon; furnishing and figures illustrative. The creeper-clad screen chops the western sun into stripes across deck and planters, and the lounge zone toward the core keeps a green-tinted shade — the skin rations light rather than admits it.",
  "instrument": "images/oasia-downtown_instrument.svg",
  "instrument_caption": "At Singapore's near-vertical noon (88°) the slab alone keeps the terrace void at 0 m² of direct beam; as the sun drops, the mesh does the rationing — at 15:00 (45°) the void receives 15.4 m² where an unscreened opening would take 43.2 m² (a 64% cut), and even the 17:00 blades (14°) arrive 44% reduced, as stripes. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Singapore 1.3°N · E–W section through one sky-terrace void at the tower's west edge, west at left · perforated mesh screen as slat stack outboard of the slab edge · three hours of a December day, in-plane profile angles · schematic geometry",
   "hours": [
    {
     "label": "Dec ~12:15",
     "deg": 88,
     "color": "#EFCB8A",
     "m2": 76.8
    },
    {
     "label": "~15:00",
     "deg": 45,
     "color": "#E3993E",
     "m2": 85.5
    },
    {
     "label": "~17:00",
     "deg": 14,
     "color": "#B85331",
     "m2": 114.2
    }
   ]
  }
 },
 {
  "slug": "one-central-park",
  "title": "One Central Park",
  "source": "Ateliers Jean Nouvel (with PTW Architects)",
  "location": "Sydney, Australia",
  "period": "2014",
  "part": "V",
  "operation": "30 Reflector and albedo",
  "family": "additive",
  "culture": "harvest",
  "style": "model",
  "what": "The tower inevitably shadows its own retail podium and the park below — so Nouvel builds the correction into the massing. A cantilevered arm projects from the taller tower carrying a heliostat: motorized mirrors track the sun and bounce daylight down into the shadowed zone the building itself creates. Meanwhile the facades are wrapped in continuous planted screens, so the light that does strike the glazing arrives vegetatively filtered rather than raw. The building both manufactures light where it stole it and tempers light where it admits it.",
  "numbers": [
   "Cantilevered heliostat: sun-tracking mirrors redirecting daylight into the self-shadowed zone (source table: \"additive cantilevered heliostats, vegetative light filtering\")",
   "Continuous planted facades (Patrick Blanc vertical gardens) as a living brise-soleil (planting quantities unverified)",
   "Two towers over a shared retail podium; taller tower ~34 storeys (unverified)"
  ],
  "studio": "A shadow you cast is a debt you can repay optically: if the massing move that wins your density inevitably darkens a court or a street, a reflector — mirror, light shelf, heliostat — can transfer the missing sun back without giving up a single cubic metre. Pair it with a filter layer on the sunny faces so the scheme doesn't overlight one side while it rescues the other.",
  "img": "images/one-central-park.jpg",
  "portrait": "images/one-central-park_portrait.jpg",
  "portrait_caption": "Synthetic photograph — tower, heliostat arm and podium garden cut open at winter noon, June in Sydney; furnishing and figures illustrative. The tower's own northern-sun shadow blankets its podium terrace, and the cantilevered mirrors drop one borrowed panel of reflected daylight into exactly that shade — the debt repaid optically.",
  "instrument": "images/one-central-park_instrument.svg",
  "instrument_caption": "The direct-beam computation states the debt: at June winter noon (33° from the north) the podium roof garden and the park strip are lit 0.0 m of 51.5 and 0.0 m of 50.0 — total self-overshadowing — recovering to 6.5 m and 45.6 m only at high summer noon (80°). The heliostat's reflected beam, beyond this direct-beam instrument, is the missing half of the story: it exists to fill precisely that computed zero. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Sydney 33.9°S · N–S section, NORTH at left (southern hemisphere: noon sun from the north) · tower, cantilevered heliostat arm, podium roof garden and park to the south at right · noon profile angles per season · direct beam only — the heliostat's REFLECTED light is the missing half · schematic geometry",
   "hours": [
    {
     "label": "Dec 21 noon",
     "deg": 80,
     "color": "#EFCB8A",
     "m2": 9752.9
    },
    {
     "label": "equinox noon",
     "deg": 56,
     "color": "#E3993E",
     "m2": 7273.1
    },
    {
     "label": "Jun 21 noon",
     "deg": 33,
     "color": "#B85331",
     "m2": 5148.1
    }
   ]
  }
 },
 {
  "slug": "pinnacle-duxton",
  "title": "Pinnacle@Duxton",
  "source": "ARC Studio + RSP",
  "location": "Singapore",
  "period": "2009",
  "part": "V",
  "operation": "18 Bridging / linking",
  "family": "additive",
  "culture": "buffer",
  "style": "model",
  "what": "Seven 50-storey towers are linked by continuous sky-bridges at floors 26 and 50, converting isolated point towers into one walkable, naturally ventilated community structure. The ground-level \"void deck\" of Singapore public housing is relocated into the air — twice.",
  "numbers": [
   "Seven linked 50-storey towers",
   "Continuous sky-bridges at floors 26 and 50 (reportedly 500 m long — unverified)",
   "Selected from 227 competition entries"
  ],
  "studio": "Splitting the mass into towers wins daylight but loses continuity; the bridge is the CREDIT that buys it back. A linear sky-bridge keeps the split-mass daylight benefits while restoring the shared, walkable ground — just at height.",
  "img": "images/pinnacle-duxton.jpg",
  "portrait": "images/pinnacle-duxton_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the floor-26 sky bridge between two towers cut open at equinox noon; furnishing and figures illustrative. Under Singapore's almost-vertical sun the bridge at floor 50 holds the lower running deck in deep luminous shade — the void deck raised into the air — while a blade of light drops past the parapet and washes the upper facades.",
  "instrument": "images/pinnacle-duxton_instrument.svg",
  "instrument_caption": "The computed noons split the credit in two: the floor-50 deck is fully lit (25.0 of 25.0 m) at all three seasons, while the floor-26 deck below it reads 0.0 m of direct sun at every noon — a permanently shaded void deck at height, which in this climate is the amenity — and even the 89° equinox sun never reaches the 25 m slot's ground (0.0 of 24.0 m). Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Singapore 1.35°N · section across two of the seven 50-storey towers, south at left · sky-bridges at floor 26 (z≈85 m) and floor 50 (roof) span the 25 m slot · noon profile angles per season (Jun noon sun from the NORTH = right) · schematic geometry",
   "hours": [
    {
     "label": "equinox noon",
     "deg": 89,
     "color": "#EFCB8A",
     "m2": 4442.0
    },
    {
     "label": "Jun 21 noon",
     "deg": 68,
     "color": "#E3993E",
     "m2": 2894.4
    },
    {
     "label": "Dec 21 noon",
     "deg": 65,
     "color": "#B85331",
     "m2": 2870.3
    }
   ]
  }
 },
 {
  "slug": "quinta-monroy",
  "title": "Quinta Monroy",
  "source": "ELEMENTAL / Alejandro Aravena",
  "location": "Iquique, Chile",
  "period": "2003",
  "part": "V",
  "operation": "15 Cantilever / prosthesis",
  "family": "additive",
  "culture": "buffer",
  "style": "model",
  "what": "Half-houses: families received ~36 m² of an eventual ~72 m² standard, with the expensive, fixed, light-and-structure-critical half — wet core, stair, party wall — built first. The site plan reserves legible double-height gaps specifically so future occupant-driven infill cannot block a neighbour's light: the void is designed as carefully as the built half.",
  "numbers": [
   "~36 m² built of an eventual ~72 m² standard",
   "Wet core, stair and party wall built first",
   "Double-height gaps reserved for infill, light-protected by the site plan"
  ],
  "studio": "A CREDIT paid out over time: the prosthesis is deferred to the occupants, but the ledger entry — and its daylight protection — is drawn on day one. If your Innsbruck scheme grows in phases, design the gap, not just the building, so no future addition can steal a neighbour's light.",
  "img": "images/quinta-monroy.jpg",
  "portrait": "images/quinta-monroy_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the shared court between two rows cut open at noon on the June solstice, midwinter in Iquique; furnishing and figures illustrative. The winter sun stands north at ~46°, clearing the fully infilled near row to wash the neighbour's whole three-storey facade and a strip of the court, while the foot of the near row holds the only shadow.",
  "instrument": "images/quinta-monroy_instrument.svg",
  "instrument_caption": "The computed plate runs the worst case — both rows infilled to the full 7.5 m envelope — and the neighbour's north facade still catches sun over its full 7.5 m height at winter (June) noon, while December's near-zenith sun (87°) lights 8.6 of the court's 9 m floor. The protection is dimensioned into court and envelope, not left to the occupants' restraint. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Iquique 20.2°S · N–S section across a shared court, north at left · both rows drawn fully infilled to the ~7.5 m envelope — the worst case the site plan must survive · southern hemisphere noon profile angles: June (winter) sun from the north, December sun passes just south of zenith (enters from the right) · schematic geometry",
   "hours": [
    {
     "label": "Dec 21 noon (summer)",
     "deg": 87,
     "color": "#EFCB8A",
     "m2": 111.1
    },
    {
     "label": "equinox noon",
     "deg": 70,
     "color": "#E3993E",
     "m2": 95.6
    },
    {
     "label": "Jun 21 noon (winter)",
     "deg": 46,
     "color": "#B85331",
     "m2": 76.8
    }
   ]
  }
 },
 {
  "slug": "r50-cohousing",
  "title": "R50 Cohousing",
  "source": "ifau + Jesko Fezer + Heide & von Beckerath",
  "location": "Berlin-Kreuzberg",
  "period": "2013",
  "part": "V",
  "operation": "17 Terrace as additive room",
  "family": "additive",
  "culture": "buffer",
  "style": "model",
  "what": "A Baugruppe block embeds its loggias and communal circulation *in the envelope* rather than as a separate amenity floor: a continuous band of shared balcony wraps the building, and the loggia layer is cheap, daylight-rich shared space that every unit touches. The social infrastructure and the light buffer are the same square metres.",
  "numbers": [
   "2,037 m²",
   "Baugruppe (self-organized building group)",
   "Loggias + communal circulation embedded in the envelope"
  ],
  "studio": "A CREDIT at the skin: the wrap-around loggia band adds usable daylit area outside the thermal line for a fraction of interior cost. Before drawing a dedicated \"community room\" deep in your Innsbruck plan, ask whether the envelope itself can host it in the light.",
  "img": "images/r50-cohousing.jpg",
  "portrait": "images/r50-cohousing_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a south-facing apartment and its share of the wrap-around loggia cut open at equinox midday, late September; furnishing and figures illustrative. The 38° sun fills the loggia band and spills a couple of metres past the glass line, so the shared outdoor layer is the brightest room in the section while the deep plan softens into shadow.",
  "instrument": "images/r50-cohousing_instrument.svg",
  "instrument_caption": "The computed plate shows the loggia floor fully lit at all three noons while the interior is metered by the band above it: penetration past the glass line is 0.4 m at June noon, 2.5 m at equinox, and the full 8.2 m room depth at December noon. The shared skin lives in the sun year-round; the heated interior only borrows it in winter. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Berlin 52.5°N · N–S section through the south face, south at left · 1.25 m continuous loggia band outside the glass line at x 0, slab-to-slab glazing treated as transparent, mesh balustrade omitted · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 61,
     "color": "#EFCB8A",
     "m2": 8.7
    },
    {
     "label": "equinox noon",
     "deg": 38,
     "color": "#E3993E",
     "m2": 13.5
    },
    {
     "label": "Dec 21 noon",
     "deg": 14,
     "color": "#B85331",
     "m2": 30.8
    }
   ]
  }
 },
 {
  "slug": "sharifi-ha",
  "title": "Sharifi-ha House",
  "source": "Next Office / Alireza Taghaboni",
  "location": "Tehran",
  "period": "2013",
  "part": "V",
  "operation": "27 Screening / secondary skin (kinetic)",
  "family": "additive",
  "culture": "buffer",
  "style": "model",
  "what": "On a narrow 11 × 33 m infill lot, three rooms sit on electric turntables and rotate 90° in about 20 seconds — extending up to 3 m beyond the facade in summer as open, outward-facing boxes, and sealing flush into the mass in winter. Shading, privacy and solar gain are treated as one seasonally reversible operation instead of three fixed compromises.",
  "numbers": [
   "11 × 33 m lot, 7 levels",
   "Three rotating rooms, each turning 90° in ~20 seconds",
   "Rooms extend up to 3 m beyond the facade in summer; flush in winter"
  ],
  "studio": "On a narrow infill lot, a seasonally reversible move can outperform any fixed facade. But note the dossier's caveat: Rue des Suisses' adjustable perforated shutters are the low-tech version of the same idea — and the more replicable one. Kinetics are the argument, not necessarily the answer.",
  "img": "images/sharifi-ha.jpg",
  "portrait": "images/sharifi-ha_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the rotating-room bay cut open at December noon, one room swung out in its summer position, the room above turned flush for winter; furnishing and figures illustrative. The low 31° sun pours deep across the flush room's floor while the extended box below shades its own interior — the two positions of one operation, caught in the same slice.",
  "instrument": "images/sharifi-ha_instrument.svg",
  "instrument_caption": "The computed plate draws both states at once: behind the swung-out box the interior receives 0 m of direct sun at June and equinox noon, while the flush level above takes the December sun 4.8 m deep — against only 0.6 m at June noon. Rotation replaces shutters, overhang and winter glazing with a single reversible move. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Tehran 35.7°N · section through the rotating-room bay, street facade at x 0 taken as the principal solar (south) face, south at left · level 1 drawn with its room swung 3 m out (summer position, open box), level 2 flush (winter position, full-height glazing treated as transparent) · three of seven levels drawn · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 78,
     "color": "#EFCB8A",
     "m2": 32.8
    },
    {
     "label": "equinox noon",
     "deg": 54,
     "color": "#E3993E",
     "m2": 39.2
    },
    {
     "label": "Dec 21 noon",
     "deg": 31,
     "color": "#B85331",
     "m2": 50.1
    }
   ]
  }
 },
 {
  "slug": "silodam",
  "title": "Silodam",
  "source": "MVRDV",
  "location": "Amsterdam",
  "period": "2003",
  "part": "V",
  "operation": "13 Aggregation of unit-volumes",
  "family": "additive",
  "culture": "fragment",
  "style": "model",
  "what": "A ~20 m deep, 10-storey dockside envelope is broken into 8–12-unit \"neighbourhoods,\" each cluster free to choose its own daylight and access strategy — and the facade expresses the difference. Instead of one repeated typical floor forced to work everywhere, daylight is solved locally, cluster by cluster, inside a single container.",
  "numbers": [
   "157 houses + commercial space",
   "10 storeys, ~20 m building depth",
   "Organized as 8–12-unit \"neighbourhoods\""
  ],
  "studio": "Aggregation as a TRANSFER: same envelope, same GFA, but the daylight problem is subdivided until each piece is solvable. If your Innsbruck block is too deep for one section to work, don't thin the block — split it into neighbourhoods and let each one cut its own deal with the light.",
  "img": "images/silodam.jpg",
  "portrait": "images/silodam_portrait.jpg",
  "portrait_caption": "Synthetic photograph — Silodam's 20 m deep container cut open at June noon; furnishing and figures illustrative. The high southern sun rewards each neighbourhood's own strategy: the terrace cluster blazes while the top-lit inner court receives only a narrow noon beam, and the depth between the two stays dark.",
  "instrument": "images/silodam_instrument.svg",
  "instrument_caption": "Three noons on the sectioned container: the south terrace cluster holds its 2 m of sun at June, equinox and December alike, but the inner court floor at mid-depth is a June-only room — a 2.6 m patch at the 61° June noon, 0.0 m² at equinox and December, when only the court's upper back wall is grazed. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Amsterdam 52.4°N · N–S section through the ~20 m deep container, south at left · noon profile angles per season · left cluster takes a south terrace, right cluster a top-lit inner court · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 61,
     "color": "#EFCB8A",
     "m2": 332.8
    },
    {
     "label": "equinox noon",
     "deg": 38,
     "color": "#E3993E",
     "m2": 287.1
    },
    {
     "label": "Dec 21 noon",
     "deg": 14,
     "color": "#B85331",
     "m2": 260.5
    }
   ]
  }
 },
 {
  "slug": "simmons-hall",
  "title": "Simmons Hall, MIT",
  "source": "Steven Holl",
  "location": "Cambridge, Massachusetts",
  "period": "2002",
  "part": "V",
  "operation": "26 Perforation field",
  "family": "subtractive",
  "culture": "filter",
  "style": "model",
  "what": "\"The Sponge\": a deep residential slab treated as porous mass rather than punched wall. A fine field of thousands of small square operable windows perforates the concrete facade, while a small number of large through-cut voids link floors and pull light and section through the depth. Porosity is two simultaneous operations — the fine field *and* the big voids — not alternatives.",
  "numbers": [
   "~5,500 operable windows, about 2 ft square",
   "Nine windows per room",
   "Plus large through-cut voids linking floors",
   "AIA Honor Award 2003; Harleston Parker Medal 2004"
  ],
  "studio": "If your project claims porosity, make it countable: state your void fraction and your perforation count, as Holl did. Run the fine grain and the large void together — one distributes light, the other moves it deep.",
  "img": "images/simmons-hall.jpg",
  "portrait": "images/simmons-hall_portrait.jpg",
  "portrait_caption": "Synthetic photograph — Simmons Hall cut open at December noon; furnishing and figures illustrative. The low winter sun does both porosities at once: a pinhole patch crosses the desk behind one 2 ft window, while the big through-cut void above swallows the same sun twelve metres deep across its floor.",
  "instrument": "images/simmons-hall_instrument.svg",
  "instrument_caption": "The two operations measured against each other: the fine window never lights more than 4.2 m of the 18 m room (December noon best case; the zone beyond 7 m stays at 0.0 m² all year), while the big void's floor is swept 3.0 m at June, 7.9 m at equinox and its full 12 m at December — the void, not the window field, is what moves light into the depth. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Cambridge MA 42.4°N · section through the deep slab, south at left · noon profile angles per season · below: a standard room behind one ~2 ft window; above: a large through-cut void · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 71,
     "color": "#EFCB8A",
     "m2": 235.2
    },
    {
     "label": "equinox noon",
     "deg": 48,
     "color": "#E3993E",
     "m2": 227.6
    },
    {
     "label": "Dec 21 noon",
     "deg": 24,
     "color": "#B85331",
     "m2": 260.2
    }
   ]
  }
 },
 {
  "slug": "sky-habitat",
  "title": "Sky Habitat",
  "source": "Safdie Architects",
  "location": "Singapore",
  "period": "2015",
  "part": "V",
  "operation": "18 Bridging / linking",
  "family": "additive",
  "culture": "buffer",
  "style": "model",
  "what": "Two stepped towers lean apart as they rise, opening a deep structural void between them — then that void is bridged by garden decks spanning tower to tower. The stepping matrix means the towers do not present flat slab faces to each other: terraces recede floor by floor, so light and air pour into the gap from above as well as from the sides. The bridging gardens convert what would be dead separation distance into shared, daylit outdoor rooms in the sky.",
  "numbers": [
   "Stepped additive matrix of units; twin towers separated by deep structural voids (source table: \"for maximum light and air\")",
   "Bridging sky gardens spanning between the towers at multiple levels — three bridges (unverified)",
   "38 storeys, ~500 units (unverified)"
  ],
  "studio": "Splitting one tower into two wins light for every unit but loses the connective tissue — the bridge buys it back. Step the facing faces apart so the void widens with height, then spend the credit: each bridge is usable garden area that exists only because the towers were pulled apart.",
  "img": "images/sky-habitat.jpg",
  "portrait": "images/sky-habitat_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the void between Sky Habitat's stepped towers cut open at equinox noon; furnishing and figures illustrative. The near-vertical equatorial sun drops the full height of the widening gap onto the bridge garden, while the void floor below waits in tropical shade.",
  "instrument": "images/sky-habitat_instrument.svg",
  "instrument_caption": "Because the towers step apart as they rise, the mid-height bridge garden keeps direct sun under all three tropical noons — 15.6 m of its deck lit at the near-zenith equinox sun, 6.0 m at the June noon from the north, 3.9 m at the December noon from the south — and the upper terraces trade the two solstice suns between the facing towers. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Singapore 1.3°N · section across the void between the two stepped towers, south at left, north at right · tropical noons: equinox sun near-zenith, June noon from the north (right), December noon from the south (left) · bridge garden at mid-height · schematic geometry",
   "hours": [
    {
     "label": "equinox noon",
     "deg": 88,
     "color": "#EFCB8A",
     "m2": 1302.9
    },
    {
     "label": "Jun 21 noon (N)",
     "deg": 68,
     "color": "#E3993E",
     "m2": 975.2
    },
    {
     "label": "Dec 21 noon (S)",
     "deg": 65,
     "color": "#B85331",
     "m2": 934.8
    }
   ]
  }
 },
 {
  "slug": "skyville-dawson",
  "title": "SkyVille @ Dawson",
  "source": "WOHA",
  "location": "Singapore",
  "period": "2015",
  "part": "V",
  "operation": "25 Vertical courtyard stacking",
  "family": "additive",
  "culture": "harvest",
  "style": "model",
  "what": "960 public-housing flats are organized not as anonymous slabs but as twelve \"Sky Villages\" of 80 homes each — three villages per block, stacked four high — every village sharing its own naturally ventilated, daylit community terrace. The social unit and the daylight unit are the same void, repeated up the tower. The concept's origin is Wang Shu's Vertical Courtyard Apartments (Hangzhou, c. 2007), which stacked the ground-bound Chinese courtyard house as a module up a tower so upper units keep a private open-air court (unit/floor counts unverified).",
  "numbers": [
   "960 HDB flats",
   "12 Sky Villages of 80 homes; three per block, stacked four high",
   "Each village shares a naturally ventilated community terrace"
  ],
  "studio": "The transferable rule: cap the social/perceptual unit at ~80 households and give that unit its own shared void. If your Innsbruck block goes tall, stack the courtyard as a module — don't leave community and daylight pooled at the ground floor.",
  "img": "images/skyville-dawson.jpg",
  "portrait": "images/skyville-dawson_portrait.jpg",
  "portrait_caption": "Synthetic photograph — one SkyVille block cut through its three stacked sky villages at December noon; furnishing and figures illustrative. The year's most tilted sun lays the same warm band across every community terrace, ground to sky, while the deep interior of each void stays in ventilated shade.",
  "instrument": "images/skyville-dawson_instrument.svg",
  "instrument_caption": "The stacking costs nothing: the computed patches on the three terrace floors are identical at every level — 3.6 m deep at the December noon (65°), 2.0 m at mid-season, a 0.3 m graze at the near-zenith equinox sun — so the village at level ten holds exactly the sun the ground court holds, which is the whole argument for stacking it. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Singapore 1.3°N · N–S section, south (terrace mouths) at left, service spine at right · near-vertical tropical sun: equinox noon, mid-season noon, December noon, all entering from the south · three 8 m tall community-terrace voids stacked up the block · schematic geometry",
   "hours": [
    {
     "label": "equinox noon",
     "deg": 88,
     "color": "#EFCB8A",
     "m2": 972.5
    },
    {
     "label": "Feb/Nov noon",
     "deg": 76,
     "color": "#E3993E",
     "m2": 768.1
    },
    {
     "label": "Dec 21 noon",
     "deg": 65,
     "color": "#B85331",
     "m2": 755.4
    }
   ]
  }
 },
 {
  "slug": "sliced-porosity-block",
  "title": "Sliced Porosity Block (Raffles City Chengdu)",
  "source": "Steven Holl",
  "location": "Chengdu, China",
  "period": "2012",
  "part": "V",
  "operation": "3 Solar carve",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "A mixed-use megablock that subverts the podium-and-tower typology: the jagged, undulating silhouette was directly generated by the requirement that the surrounding residential fabric receive a minimum of two hours of direct sunlight per day. Holl used those sun-path vectors to physically slice the white exoskeletal concrete frame — the angled glass planes cutting through the gridded shell are the solar-envelope constraint made permanent. The Boolean subtractions double as massive water-feature skylights lighting subterranean retail, and suspended glass pavilions occupy the voids as elevated social condensers.",
  "numbers": [
   "Generator: ≥2 h/day direct sun guaranteed to neighboring residential fabric",
   "White exoskeletal concrete frame sliced by angled glass planes along sun-path vectors",
   "Boolean subtractions become water-feature skylights over subterranean retail",
   "Glass pavilions suspended in the carved voids as social condensers"
  ],
  "studio": "The neighbor's sun right is the carving tool: derive your cut planes from the actual sun vectors at the critical hours, then keep them as literal facade geometry rather than smoothing them away. A debit spent on someone else's light can be recovered below grade — Holl's slices pay twice, as neighbor sun and as skylights.",
  "img": "images/sliced-porosity-block.jpg",
  "portrait": "images/sliced-porosity-block_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the sliced tower and the residential slab it protects, cut open an hour past a midwinter noon; furnishing and figures illustrative. The 33° sun grazes the slice — cut along exactly this ray — and passes on to light the neighbour's facade almost full height, while the plaza between holds the shadow line.",
  "instrument": "images/sliced-porosity-block_instrument.svg",
  "instrument_caption": "At the December ±1 h sun that generated the form, the sliced profile leaves 21.8 m of the neighbouring 26 m facade in direct light where the uncut prism it replaces would leave only 11.3 m — the slice nearly doubles the protected winter sun — and at the equinox noon the plaza floor between them gains a 17 m band. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Chengdu 30.6°N · N–S section, south at left, protected residential slab at right · June/equinox noons and the December ±1 h sun (~33°) that generates the slice · tower top sliced down toward the neighbour along the winter sun vector · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 83,
     "color": "#EFCB8A",
     "m2": 1758.6
    },
    {
     "label": "equinox noon",
     "deg": 59,
     "color": "#E3993E",
     "m2": 1629.9
    },
    {
     "label": "Dec 21 ±1 h",
     "deg": 33,
     "color": "#B85331",
     "m2": 1344.4
    }
   ]
  }
 },
 {
  "slug": "sluishuis",
  "title": "Sluishuis",
  "source": "BIG + Barcode Architects",
  "location": "IJburg, Amsterdam",
  "period": "2022",
  "part": "V",
  "operation": "5 Notch",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "A perimeter block on the water, carved open exactly where the carving pays: a double cantilever lifts one corner into a gateway over the water, opening the internal water court to the lake, sun, and passing boats, while the opposite sides step down into planted terraces. The block keeps its efficient closed figure everywhere except the two conditions — view corner and sun side — where openness buys the most.",
  "numbers": [
   "442 apartments, 46,000 m²",
   "One double-cantilever gateway cut at the water-facing corner into an internal water court",
   "Opposite sides stepping down into planted terraces"
  ],
  "studio": "A targeted DEBIT: carve the block open at its view- and water-facing corners via cantilever rather than uniformly setting back the whole perimeter. On the Innsbruck block, find the one corner where a cut serves light, view, and public entry at once — and spend the whole void budget there.",
  "img": "images/sluishuis.jpg",
  "portrait": "images/sluishuis_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the gateway corner of Sluishuis cut open on a late June evening around 20:00, sun low in the west; furnishing and figures illustrative. The last flat light slides beneath the lifted prow and skims the whole internal water court gold, while the flats above the cantilever sit in their own shadow.",
  "instrument": "images/sluishuis_instrument.svg",
  "instrument_caption": "The cut is tuned to low sun: through a June evening the water court's lit surface grows from 4.5 m at 15:00 to 9.4 m at 17:30 to the full 18 m of open water at 20:00 (7°), passing under the prow's thin edge — with the corner left uncut, the computed value is 0.0 m² at all three hours. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "IJburg, Amsterdam 52.4°N · section through the gateway, open water and west-southwest sun at left · three June evening hours, profile angles in the section plane · cantilevered prow thin at its outer edge, water court centre, stepped terraces at right · schematic geometry",
   "hours": [
    {
     "label": "Jun ~15:00",
     "deg": 40,
     "color": "#EFCB8A",
     "m2": 878.7
    },
    {
     "label": "Jun ~17:30",
     "deg": 22,
     "color": "#E3993E",
     "m2": 801.4
    },
    {
     "label": "Jun ~20:00",
     "deg": 7,
     "color": "#B85331",
     "m2": 766.1
    }
   ]
  }
 },
 {
  "slug": "solar-carve-tower",
  "title": "Solar Carve Tower (40 Tenth Avenue)",
  "source": "Studio Gang",
  "location": "New York",
  "period": "2019",
  "part": "V",
  "operation": "3 Solar carve",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "The glass mass is faceted by angled cuts derived from the sun's actual path, so the building does not shadow the High Line park beside it. It is Ralph Knowles's solar envelope built as literal architecture: the neighbour's light is protected by geometric proof rather than assertion.",
  "numbers": [
   "Facet geometry derived from sun-path cutoff planes protecting the High Line",
   "The dossier gives no further dimensions for this project; the operation, not the size, is the lesson"
  ],
  "studio": "The most legible contemporary demonstration of shadow analysis as the carving tool. Run the same derivation on your Innsbruck block: pick the neighbour or court whose sun you refuse to take, sweep the cutoff planes, and let the intersection facet your envelope. Study it beside Ferriss's Four Stages.",
  "img": "images/solar-carve-tower.jpg",
  "portrait": "images/solar-carve-tower_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the carved corner and the High Line deck cut open on a late June midmorning, high sun from the south-east; furnishing and figures illustrative. The faceted undercut leans back exactly far enough for the sun to clear it and land as a wide band on the planted walkway.",
  "instrument": "images/solar-carve-tower_instrument.svg",
  "instrument_caption": "Against the uncut prism it replaces, the carve is worth measurable park: at June noon the deck's lit air band computes to 19.7 m² versus 9.2 m² for the prism, and at the 60° mid-morning sun 6.6 m² versus 0.0 — while by the 47° hours the tower's sheer height wins regardless, an honest limit of any adjacent forty-metre mass. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "New York 40.7°N · section through tower and elevated park, sun side at left, High Line deck at right · three June suns (noon ~73°, mid-morning/afternoon ~60°, later ~47°) · lower corner carved back from the park along sun-path cutoff planes; compare the uncut prism it replaces · schematic geometry",
   "hours": [
    {
     "label": "Jun noon",
     "deg": 73,
     "color": "#EFCB8A",
     "m2": 977.1
    },
    {
     "label": "Jun ~10:30/13:30",
     "deg": 60,
     "color": "#E3993E",
     "m2": 826.1
    },
    {
     "label": "Jun ~9:30/14:30",
     "deg": 47,
     "color": "#B85331",
     "m2": 647.1
    }
   ]
  }
 },
 {
  "slug": "the-interlace",
  "title": "The Interlace",
  "source": "OMA / Ole Scheeren",
  "location": "Singapore",
  "period": "2013",
  "part": "V",
  "operation": "13 Aggregation of unit-volumes",
  "family": "additive",
  "culture": "fragment",
  "style": "model",
  "what": "Instead of extruding towers, standard six-storey slab blocks are laid on their sides, stacked and rotated into a hexagonal arrangement, interlocking like a 3D puzzle. The gaps between bars become eight shared courtyards; the stacking generates shade, breeze paths, and porosity through additive assembly alone — no bespoke geometry required.",
  "numbers": [
   "31 six-storey blocks, stacked and rotated at 120°",
   "8 courtyards; up to 24 floors at the intersections",
   "1,040 units (74–590 m²) on an 8 ha site",
   "World Building of the Year 2015"
  ],
  "studio": "Aggregation is a TRANSFER: one repeatable bar typology, rotated and stacked, can guarantee every module a face onto a void. If your Innsbruck envelope is large, design the bar once and let the assembly rule — not the silhouette — do the daylight work.",
  "img": "images/the-interlace.jpg",
  "portrait": "images/the-interlace_portrait.jpg",
  "portrait_caption": "Synthetic photograph — two ground bars and one stacked bar cut open at equinox noon, sun at the zenith; furnishing and figures illustrative. Vertical light hammers every roof garden while the stacked bar throws its great cool shadow across the courtyard below — in Singapore the shadow is the amenity.",
  "instrument": "images/the-interlace_instrument.svg",
  "instrument_caption": "At the near-zenith equinox sun the stacked bar shades 23.5 m of the 34 m courtyard (only 10.5 m stays lit), and at the December noon from the south the court receives no direct sun at all — yet every bar keeps its roof terrace fully lit at all three tropical noons, which is where the assembly banks its light. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Singapore 1.3°N · section through two ground bars and one stacked crossing bar, south at left, north at right · tropical noons: equinox near-zenith, June noon from the north (right), December noon from the south (left) · the gap between bars is the shared courtyard · schematic geometry",
   "hours": [
    {
     "label": "equinox noon",
     "deg": 88,
     "color": "#EFCB8A",
     "m2": 2133.7
    },
    {
     "label": "Jun 21 noon (N)",
     "deg": 68,
     "color": "#E3993E",
     "m2": 1981.4
    },
    {
     "label": "Dec 21 noon (S)",
     "deg": 65,
     "color": "#B85331",
     "m2": 1695.0
    }
   ]
  }
 },
 {
  "slug": "the-met",
  "title": "The Met",
  "source": "WOHA",
  "location": "Bangkok",
  "period": "2010",
  "part": "V",
  "operation": "9 Sky-void / sky plaza",
  "family": "subtractive",
  "culture": "filter",
  "style": "model",
  "what": "The tower is sliced by staggered, rotating gaps up its full height, each holding a terrace or sky garden, tuned to \"increase the strength of passing breezes.\" The voids are not a crown or a base amenity — they perforate the whole 66-storey mass, so light and wind pass through the tower at every level.",
  "numbers": [
   "228 m tall, 66 storeys",
   "370 units on an 11,360 m² site",
   "Staggered gaps with sky gardens distributed over the full height"
  ],
  "studio": "Void a tall dense block along its whole height, not just at top and bottom. The cross-cultural pair the dossier assigns: Mirador's single European sky-void versus The Met's distributed tropical ones — same operation, opposite light logic (harvest vs. shade and breeze).",
  "img": "images/the-met.jpg",
  "portrait": "images/the-met_portrait.jpg",
  "portrait_caption": "Synthetic photograph — The Met's staggered gaps cut open at a dry-season December noon; furnishing and figures illustrative. The low southern sun stripes every south-facing sky terrace with the same warm band, mid-tower and high-tower alike, while the north-side terraces hold bright shade until June reverses the sun's direction.",
  "instrument": "images/the-met_instrument.svg",
  "instrument_caption": "The staggered gaps make the tower porous to both halves of the tropical sky: the south-facing terraces take up to 4.4 m of direct sun at the 53° December noon, the north-facing terraces get their metre of sun when the 80° June noon arrives from the other side, and the two roof decks stay lit at all three hours — no level of the 66-storey mass is without its patch. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Bangkok 13.7°N · N–S section, south at left, north at right · June noon arrives from the north (right, ~80°), equinox noon from the south (~76°), December noon from the south (~53°) · two unit stacks with staggered sky-garden gaps over the full height · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon (N)",
     "deg": 80,
     "color": "#EFCB8A",
     "m2": 1784.4
    },
    {
     "label": "equinox noon (S)",
     "deg": 76,
     "color": "#E3993E",
     "m2": 1693.6
    },
    {
     "label": "Dec 21 noon (S)",
     "deg": 53,
     "color": "#B85331",
     "m2": 1220.4
    }
   ]
  }
 },
 {
  "slug": "tietgen-dormitory",
  "title": "Tietgen Dormitory",
  "source": "Lundgaard & Tranberg",
  "location": "Copenhagen (Ørestad)",
  "period": "2005",
  "part": "V",
  "operation": "13 Aggregation of unit-volumes",
  "family": "additive",
  "culture": "fragment",
  "style": "model",
  "what": "A pure geometric figure that still delivers varied light: a circular drum whose *inner* face is carved by five projecting and receding room-clusters, faceting an otherwise smooth courtyard. The street face stays a calm cylinder; all the sectional variety — clusters pushing into and pulling back from the court — happens on the courtyard side, so the shared void is ringed by depth, shadow, and overlook rather than by a flat wall.",
  "numbers": [
   "26,515 m²; ~360–400 student rooms (sources vary)",
   "Circular drum; five projecting/receding room-clusters carving the inner face",
   "Completed 2005, Ørestad, Copenhagen"
  ],
  "studio": "A TRANSFER: the figure is untouched in silhouette while the courtyard face is locally carved — variety without spending the diagram. The rule for a Innsbruck courtyard block: put your articulation budget on the court face, not the street face. The court is where light is scarce, distances are short, and modelling pays.",
  "img": "images/tietgen-dormitory.jpg",
  "portrait": "images/tietgen-dormitory_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the drum cut diametrally at June midday; furnishing and figures illustrative. The high Nordic summer sun floods the courtyard floor, and the projecting oak-clad clusters write crisp shadow bands beneath themselves on the north wing's inner face — the carving legible as light, not just as form.",
  "instrument": "images/tietgen-dormitory_instrument.svg",
  "instrument_caption": "The court floor is a summer room — 23.4 m of it lit at the 58° June noon, 4.7 m at equinox, 0.0 m² at the 11° December noon — but the drum's south-facing court wall is the year-round collector, keeping a 7.7 m lit band even at midwinter, with the projecting clusters shading 3 m bands beneath themselves in summer. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Copenhagen 55.7°N · diametral section through the drum, south wing at left, court centre, north wing at right · noon profile angles per season · projecting room-clusters on both court faces · schematic geometry, court width reduced",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 58,
     "color": "#EFCB8A",
     "m2": 1093.4
    },
    {
     "label": "equinox noon",
     "deg": 34,
     "color": "#E3993E",
     "m2": 882.6
    },
    {
     "label": "Dec 21 noon",
     "deg": 11,
     "color": "#B85331",
     "m2": 525.1
    }
   ]
  }
 },
 {
  "slug": "timmerhuis",
  "title": "Timmerhuis",
  "source": "OMA",
  "location": "Rotterdam, Netherlands",
  "period": "2015",
  "part": "V",
  "operation": "13 Aggregation of unit-volumes",
  "family": "additive",
  "culture": "fragment",
  "style": "model",
  "what": "A pixelated stepping mass: repeated modular cells stacked into an irregular formation that rises in two peaks, docked onto an existing municipal building. Because the aggregation steps back as it climbs — cell by cell rather than in continuous setback planes — the mass drops light down its own flanks to the street and the retained building, and nearly every module gains a roof terrace or a glazed corner where a neighbor cell is absent. The form reads as a cloud of units rather than a block.",
  "numbers": [
   "Pixelated stepping mass of repeated modular units (source: dossier, \"pixelated stepping mass\")",
   "Two irregular peaks over and around a retained 1950s municipal building (unverified)",
   "Mixed program — housing above, offices and civic functions below (unverified)"
  ],
  "studio": "Voxel aggregation makes stepping granular: instead of deciding one setback line, you decide the presence or absence of each cell, so the daylight negotiation with the street and the neighbors happens at room scale. The absent cells are the design — log where every missing voxel sends its light.",
  "img": "images/timmerhuis.jpg",
  "portrait": "images/timmerhuis_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the pixel mass and the retained municipal building cut open at equinox noon; furnishing and figures illustrative. The midday sun spills down the stepped glass flank and lands a warm band on the old brick facade across the narrow street — the granular setback doing at room scale what one sheer wall could not.",
  "instrument": "images/timmerhuis_instrument.svg",
  "instrument_caption": "The cell-by-cell stepping is measurable generosity toward the neighbour: the retained facade is fully lit (12 m) at the June noon and keeps a 3.7 m band at equinox, where the equal-volume 30 m prism computes to 0.0 m² at all three hours; at the 15° December noon even the steps cannot help, and the drawing says so. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Rotterdam 51.9°N · N–S section, south at left · noon profile angles per season · the pixel mass peaks at the south and steps down 6 m cell by cell toward the retained 1950s municipal building at right · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 62,
     "color": "#EFCB8A",
     "m2": 1179.2
    },
    {
     "label": "equinox noon",
     "deg": 38,
     "color": "#E3993E",
     "m2": 1044.5
    },
    {
     "label": "Dec 21 noon",
     "deg": 15,
     "color": "#B85331",
     "m2": 703.4
    }
   ]
  }
 },
 {
  "slug": "tour-bois-le-pretre",
  "title": "Tour Bois-le-Prêtre",
  "source": "Druot + Lacaton & Vassal",
  "location": "Paris 17e",
  "period": "2011",
  "part": "V",
  "operation": "16 Buffer volume / winter garden",
  "family": "additive",
  "culture": "buffer",
  "style": "model",
  "what": "\"Never demolish, never remove — always add, transform, reuse.\" A 1960s slab tower is wrapped with a prosthesis of glazed winter gardens and balconies: total area grows from 8,900 m² to 12,460 m² (+40%), every apartment gains a deep daylit buffer, and pushing the envelope outward multiplies the glazed surface serving each unit. Energy use is cut by more than half.",
  "numbers": [
   "96 apartments, 16 storeys / ~50 m",
   "8,900 m² → 12,460 m² (+40%)",
   "Energy use cut by more than half"
  ],
  "studio": "The canonical CREDIT. Before carving your maximal Innsbruck envelope, ask whether the daylight problem can be solved by *adding* a cheap glazed buffer at the perimeter instead — the winter garden pays area into the ledger while the courtyard only withdraws.",
  "img": "images/tour-bois-le-pretre.jpg",
  "portrait": "images/tour-bois-le-pretre_portrait.jpg",
  "portrait_caption": "Synthetic photograph — one transformed flat cut open at December noon; furnishing and figures illustrative. The low southern sun crosses the full added winter garden, passes the line where the 1960s facade once stood, and lands deep on the living-room floor — the prosthesis working as a valve, open in winter.",
  "instrument": "images/tour-bois-le-pretre_instrument.svg",
  "instrument_caption": "The seasonal valve, measured: at the 18° December noon the sun crosses the 4 m prosthesis and lights 3.7 m of room floor beyond the old facade line; at equinox and June the room computes to 0.0 m² and the patch retreats into the winter garden, which keeps some direct sun at all three noons — free heat and light in winter, buffer shade in summer. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Paris 48.9°N · section through one flat and its 4 m prosthesis, south at left · noon profile angles per season · old facade line at x=0, winter-garden glazing and guard at the new edge, slab above continuous · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 65,
     "color": "#EFCB8A",
     "m2": 26.3
    },
    {
     "label": "equinox noon",
     "deg": 41,
     "color": "#E3993E",
     "m2": 28.4
    },
    {
     "label": "Dec 21 noon",
     "deg": 18,
     "color": "#B85331",
     "m2": 34.5
    }
   ]
  }
 },
 {
  "slug": "lacaton-grand-parc",
  "title": "Transformation of 530 Dwellings, Grand Parc",
  "source": "Lacaton & Vassal + Druot + Hutin",
  "location": "Bordeaux",
  "period": "2016",
  "part": "V",
  "operation": "16 Buffer volume / winter garden",
  "family": "additive",
  "culture": "buffer",
  "style": "model",
  "what": "Three postwar slabs are transformed, not demolished: a deep glazed winter-garden buffer is added along the facades, giving every dwelling daylit extra floor area, outdoor space, and far more glazing to the previously darkest edge rooms — cheaper than a solid extension and far cheaper than demolition. The precedent (Tour Bois-le-Prêtre, Paris, 2011) grew from 8,900 m² to 12,460 m² — +40% area — while cutting energy use by more than half: \"Never demolish, never remove — always add, transform, reuse.\"",
  "numbers": [
   "530 dwellings transformed + 8 new; 10–15 floors",
   "Winter garden depth 3.80 m on the south facades of blocks H/I",
   "€27.2M + €1.2M ≈ €51,300 per dwelling",
   "Tour Bois-le-Prêtre: 8,900 → 12,460 m² (+40%); EU Mies Award 2019 for Grand Parc"
  ],
  "studio": "The strongest CREDIT in the catalogue: a ~3.5–4.0 m unheated glazed buffer adds area *and* light *and* outdoor room at low cost. Before carving your Innsbruck envelope, ask whether the daylight problem can be solved by adding a cheap glazed layer at the perimeter instead.",
  "img": "images/lacaton-grand-parc.jpg",
  "portrait": "images/lacaton-grand-parc_portrait.jpg",
  "portrait_caption": "Synthetic photograph — one Grand Parc apartment and its 3.8 m winter garden cut open on a clear winter morning; furnishing and figures illustrative. The low sun saturates the unheated glazed layer — plants, bicycle, a resident with coffee — while the old 1960s facade line reads as a threshold: the heated living room behind it receives its daylight second-hand, softer, and the corridor-side rooms stay in shadow.",
  "instrument": "images/lacaton-grand-parc_instrument.svg",
  "instrument_caption": "Three noons through the year: the winter garden meters the seasons — 1.1 m² of direct sun at June noon (68°), 3.0 m² at equinox (45°), 7.4 m² at December noon (22°), when the low sun fills the buffer and just crosses the old-facade line into the heated room (0.2 m²). The garden is a seasonal valve: nearly closed in summer, wide open in winter. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Bordeaux 44.8°N · N–S section, south at left · 3.8 m winter garden before the old facade line · noon profile angles per season · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 68,
     "color": "#EFCB8A",
     "m2": 3.7
    },
    {
     "label": "equinox noon",
     "deg": 45,
     "color": "#E3993E",
     "m2": 5.6
    },
    {
     "label": "Dec 21 noon",
     "deg": 22,
     "color": "#B85331",
     "m2": 10.4
    }
   ]
  }
 },
 {
  "slug": "tgb-oma",
  "title": "Très Grande Bibliothèque (competition)",
  "source": "OMA",
  "location": "Paris",
  "period": "1989 (unbuilt)",
  "part": "V",
  "operation": "10 Boolean matrix removal (voxel)",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "The void as program, not as leftover. The library is conceived as \"a solid block of information, a dense repository of the past,\" and the public spaces are carved from that solid as figural voids — \"multiple embryos, each with its own technological placenta,\" \"absence floating in memory.\" The mass is the storage; the rooms are its absences. Light and public life live in what has been removed.",
  "numbers": [
   "Competition project, Paris, 1989; unbuilt",
   "Public program carved as discrete voids from a solid block of stacks and servicing",
   "Each void an autonomous figure with its own servicing (\"technological placenta\")"
  ],
  "studio": "A TRANSFER in method: the envelope is filled solid first, and the design act is subtraction — exactly the studio's boolean procedure. The transferable rule: name your voids as programs before you shape them. Compare Jussieu, where the void becomes a path instead of a figure.",
  "img": "images/tgb-oma.jpg",
  "portrait": "images/tgb-oma_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the solid block of stacks cut open at December noon; furnishing and figures illustrative. Light exists only in the removed volumes: the low winter sun drives the full depth of the mid-height public void while the top-lit shaft above waits, cold, for its June season.",
  "instrument": "images/tgb-oma_instrument.svg",
  "instrument_caption": "Each absence has its own sun: the south-facing void is a winter room, its 20 m floor fully swept at the 18° December noon but only 3.8 m at June, while the top-lit shaft is a summer room, its floor touched only at the 64° June noon (1.8 m) and reduced to a wall-graze the rest of the year — the poché between them absorbs everything else. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Paris 48.9°N · section through the solid block of stacks, south facade at left · noon profile angles per season · two carved absences: a south void mouth at mid-height and a top-lit shaft; the poché between is storage · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 64,
     "color": "#EFCB8A",
     "m2": 437.2
    },
    {
     "label": "equinox noon",
     "deg": 41,
     "color": "#E3993E",
     "m2": 400.0
    },
    {
     "label": "Dec 21 noon",
     "deg": 18,
     "color": "#B85331",
     "m2": 429.9
    }
   ]
  }
 },
 {
  "slug": "valley-amsterdam",
  "title": "Valley",
  "source": "MVRDV",
  "location": "Amsterdam, Netherlands",
  "period": "2021",
  "part": "V",
  "operation": "10 Boolean matrix removal (voxel)",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "A standard glass office block on the outside — and an algorithmically carved stone canyon on the inside. The envelope is voxelized and then eroded from within: mass is subtracted cell by cell to open a terraced inner valley between three peaks, every removed voxel reappearing as a planted stone terrace for the apartment behind it. The smooth mirrored exterior holds the corporate street wall of the Zuidas; the rough terraced interior is where the daylight, the planting, and the domestic life happen.",
  "numbers": [
   "Algorithmic voxelized carving of a standard block into a light-filled, terraced inner valley (source table)",
   "Three towers rising from a shared plinth, tallest ~100 m (unverified)",
   "Natural-stone terraced \"valley\" facades inward, mirrored glass outward (unverified)"
  ],
  "studio": "Carve the inside, not the silhouette: keeping the legal envelope's outer face intact while eroding a valley through the interior means the daylight operation costs no street presence and no legibility. And give the two faces two materials — the cut should look like a cut.",
  "img": "images/valley-amsterdam.jpg",
  "portrait": "images/valley-amsterdam_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the block's inner canyon cut open at June noon; furnishing and figures illustrative. Midsummer is the only sun that reaches the valley bed, twenty-six metres inside the mirrored envelope; the stone terraces above grade the rest of the year level by level.",
  "instrument": "images/valley-amsterdam_instrument.svg",
  "instrument_caption": "The carved valley calibrates the seasons in section: the June noon (61°) reaches the valley bed with a 3.8 m patch at z≈7 m, the equinox sun stops at the z=24 m terrace (fully lit), and the 14° December sun touches only the upper rim, where the z=36 m terrace stays lit at all three noons — depth into the block is bought with height of sun. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Amsterdam 52.4°N · section across the carved inner valley, south at left · noon profile angles per season · sheer outer faces, terraces stepping down to the valley bed at z≈7 m, 26 m inside the block · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 61,
     "color": "#EFCB8A",
     "m2": 1227.8
    },
    {
     "label": "equinox noon",
     "deg": 38,
     "color": "#E3993E",
     "m2": 939.8
    },
    {
     "label": "Dec 21 noon",
     "deg": 14,
     "color": "#B85331",
     "m2": 680.6
    }
   ]
  }
 },
 {
  "slug": "vanke-center",
  "title": "Vanke Center (\"Horizontal Skyscraper\")",
  "source": "Steven Holl",
  "location": "Shenzhen, China",
  "period": "2009",
  "part": "V",
  "operation": "23 Raised datum / piloti",
  "family": "additive",
  "culture": "harvest",
  "style": "model",
  "what": "A skyscraper laid on its side and hoisted into the air: the entire mixed-use bar floats on piloti above a continuous public landscape. Instead of one deep footprint that kills the ground plane, the ground is almost entirely released — light, breeze, and public life pass beneath the building — while the lifted slab gains what a tower never has: an enormous, fully daylit roof. Ground porosity and roof daylight are bought with the same move.",
  "numbers": [
   "\"Horizontal skyscraper\" lifted off the ground plane on piloti (source table: maximizing ground porosity and roof daylight)",
   "Floating bar reportedly as long as the Empire State Building is tall (unverified)",
   "Ground plane kept as continuous open tropical garden beneath the building (unverified)"
  ],
  "studio": "The piloti is a daylight instrument, not just a structural flourish: lifting the mass converts the darkest zone of any deep-plan scheme — the ground floor core — into open landscape, and converts the roof into the best-lit floor plate on the site. Ask of every deep bar: what happens if it flies?",
  "img": "images/vanke-center.jpg",
  "portrait": "images/vanke-center_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the floating bar and its public garden cut open at December noon; furnishing and figures illustrative. The 44° winter sun slides metres deep under the raised mass, laying a long bright wedge across the tropical garden before the hovering shadow takes over — and the roof above lies entirely in light.",
  "instrument": "images/vanke-center_instrument.svg",
  "instrument_caption": "The piloti section runs both ways at once: the bar's roof computes fully lit (40 of 40 m) at all three hours — the best-lit plate on the site — while the garden beneath receives 8 m of low December sun and 6 m at equinox sliding under the 15 m soffit, then almost nothing (0.1 m²) at the near-zenith June noon, when the bar becomes the parasol Shenzhen wants. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Shenzhen 22.5°N · section along the floating bar, south at left · June noon near-zenith (~89°), equinox noon 68°, December noon 44°, all drawn from the south · 15 m clear height on piloti, continuous garden beneath · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 89,
     "color": "#EFCB8A",
     "m2": 1854.1
    },
    {
     "label": "equinox noon",
     "deg": 68,
     "color": "#E3993E",
     "m2": 1723.6
    },
    {
     "label": "Dec 21 noon",
     "deg": 44,
     "color": "#B85331",
     "m2": 1483.1
    }
   ]
  }
 },
 {
  "slug": "wang-shu-vertical-courtyard",
  "title": "Vertical Courtyard Apartments",
  "source": "Wang Shu / Amateur Architecture Studio",
  "location": "Hangzhou",
  "period": "c. 2007",
  "part": "V",
  "operation": "25 Vertical courtyard stacking",
  "family": "additive",
  "culture": "harvest",
  "style": "model",
  "what": "The ground-bound Chinese courtyard house is repeated as a stacking module up a tower, so upper units keep a private open-air court. An explicit rebuttal of the generic point-tower: instead of trading the courtyard's light, air and privacy for height, the type itself is lifted and multiplied in section.",
  "numbers": [
   "Ground courtyard type repeated as a vertical stacking module",
   "Every stacked unit retains a private open-air court",
   "Unit and floor counts (unverified)"
  ],
  "studio": "The canonical case for operation 25: when density forces you upward, don't abandon the courtyard — stack it. A TRANSFER: the same GFA rises as a tower, but each level carries its own open-air light court instead of relying on a distant shared ground.",
  "img": "images/wang-shu-vertical-courtyard.jpg",
  "portrait": "images/wang-shu-vertical-courtyard_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the stacked courtyard section cut open at December noon; furnishing and figures illustrative. Every open-air court up the tower holds its full winter noon sun, while the shared ground court on the shadow side lies in unbroken shade — the stacked type keeping the light the ground once had.",
  "instrument": "images/wang-shu-vertical-courtyard_instrument.svg",
  "instrument_caption": "The transfer verified: all three stacked courts compute fully lit at all three noons — 100% of each 4 m and 6 m court at June (83°), equinox (60°) and December (36°) alike — while the ground-level court north of the same mass gets 5.4 m of sun at June noon and 0.0 m² for the rest of the year, which is the point of not leaving the courtyard on the ground. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Hangzhou 30.3°N · N–S section, south at left · noon profile angles per season · the courtyard module steps up the tower, each unit's open-air court facing south; at right, the ground-level court a point tower would rely on · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 83,
     "color": "#EFCB8A",
     "m2": 714.9
    },
    {
     "label": "equinox noon",
     "deg": 60,
     "color": "#E3993E",
     "m2": 614.7
    },
    {
     "label": "Dec 21 noon",
     "deg": 36,
     "color": "#B85331",
     "m2": 542.3
    }
   ]
  }
 },
 {
  "slug": "via-57-west",
  "title": "VIA 57 West",
  "source": "BIG",
  "location": "New York, USA",
  "period": "2016",
  "part": "V",
  "operation": "3 Solar carve",
  "family": "subtractive",
  "culture": "harvest",
  "style": "model",
  "what": "The \"courtscraper\": a European perimeter courtyard block merged with the American skyscraper by warping one corner of the block up into a \ntower while holding the other three down. The resulting asymmetric hyperbolic paraboloid is a solar carve at block scale — the surface sweeps from street-height edges to a single peak so that sun pours over the low rim into the central courtyard instead of being walled out.",
  "numbers": [
   "Asymmetric hyperbolic paraboloid surface: one corner lifted, opposite edges held low",
   "Hybrid of European courtyard block and American high-rise, carved for sun",
   "The source table records the strategy, not dimensions; further figures (unverified)"
  ],
  "studio": "When the courtyard and the tower fight for the same site, make them one surface: pull the height into the corner that shades nobody and let the ruled surface between do the carving. One continuous geometric move replaces a podium, a tower, and a setback diagram.",
  "img": "images/via-57-west.jpg",
  "portrait": "images/via-57-west_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the courtscraper's bowl cut north–south at December noon; furnishing and figures illustrative. The low Manhattan sun pours over the held-down southern rim into the courtyard garden, and the hyperbolic inner slope climbing to the peak is washed balcony after balcony.",
  "instrument": "images/via-57-west_instrument.svg",
  "instrument_caption": "The warped surface is a solar carve at block scale: with the south rim held to townhouse height the court garden keeps 10.1 m of direct sun even at the 26° December noon (20.2 m at June) — replace that rim with a uniform 60 m perimeter and the computed winter value is 0.0 m², a courtyard the tower would have walled out. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "New York 40.8°N · N–S section through the courtscraper, south at left · noon profile angles per season · low south rim (townhouse height), central court garden, hyperbolic flank rising to the peak at right · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 73,
     "color": "#EFCB8A",
     "m2": 1995.5
    },
    {
     "label": "equinox noon",
     "deg": 49,
     "color": "#E3993E",
     "m2": 1981.4
    },
    {
     "label": "Dec 21 noon",
     "deg": 26,
     "color": "#B85331",
     "m2": 1960.2
    }
   ]
  }
 },
 {
  "slug": "vm-houses",
  "title": "VM Houses",
  "source": "BIG / JDS",
  "location": "Copenhagen, Denmark",
  "period": "2005",
  "part": "V",
  "operation": "20 Interlocking section (\"bottle rack\")",
  "family": "additive",
  "culture": "harvest",
  "style": "model",
  "what": "Two slab blocks bent in plan into a V and an M — extreme angular manipulation with two simultaneous purposes: the folded plans prevent the parallel blocks from staring into each other's windows, and they open diagonal views and light paths across the site. In section the M block reworks the Unité's bottle-rack: interlocking flats served by short corridors so units get light from both sides. On the south face, wedge-shaped pointed balconies project like teeth, giving every unit a sunlit prow that barely shades the neighbor below.",
  "numbers": [
   "V- and M-shaped floor plans \"to prevent overlooking and maximize daylight\" (source table)",
   "Interlocking section with corridors only every few floors, dual-aspect units (unverified)",
   "~225 apartments across the two blocks (unverified); triangular pointed balconies on the V block (unverified)"
  ],
  "studio": "When two bars must face each other, bend them: a folded plan breaks the window-to-window axis without increasing the separation distance, and the same fold shortens the effective plan depth. The pointed balcony is the accompanying lesson — a tapering outdoor room casts far less shadow on the unit below than a rectangular slab of equal area.",
  "img": "images/vm-houses.jpg",
  "portrait": "images/vm-houses_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the M block's south facade cut open at equinox midday; furnishing and figures illustrative. The sun slips past the pointed balcony's two-metre cut and lays its patch on the floor inside the full-height glazing — the light a deep rectangular slab would have killed at the glass.",
  "instrument": "images/vm-houses_instrument.svg",
  "instrument_caption": "The wedge balcony's argument, measured at the cut: at equinox noon the room floor keeps a 1.9 m patch where the 5 m rectangular slab it replaces computes to 0.0 m²; at the 11° December noon the sun floods the full 9.6 m plan under either balcony, and at June the balcony self-shades the glazing completely — the taper matters exactly in the mid-seasons. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Copenhagen 55.6°N · section through the south facade of the M block, south at left · noon profile angles per season · wedge balconies read ~2 m deep at this cut (tapering in plan); full-height glazing at x=0; compare the 5 m rectangular slab they replace · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 58,
     "color": "#EFCB8A",
     "m2": 63.4
    },
    {
     "label": "equinox noon",
     "deg": 34,
     "color": "#E3993E",
     "m2": 72.4
    },
    {
     "label": "Dec 21 noon",
     "deg": 11,
     "color": "#B85331",
     "m2": 110.1
    }
   ]
  }
 },
 {
  "slug": "wozoco",
  "title": "WoZoCo",
  "source": "MVRDV",
  "location": "Amsterdam",
  "period": "1997",
  "part": "V",
  "operation": "15 Cantilever / prosthesis",
  "family": "additive",
  "culture": "buffer",
  "style": "model",
  "what": "Dutch daylight-to-neighbour rules permitted only 87 of the required 100 units inside the compliant slab — so the surplus 13 were hung off the north facade as spectacular cantilevered boxes, on the elevation that compromises nobody's light. The daylight law is made visible as form: the most explicit such project in contemporary housing.",
  "numbers": [
   "100 units: 87 in the slab, 13 cantilevered",
   "7.2 m structural module",
   "Cantilevered units ~50% costlier each"
  ],
  "studio": "The CREDIT students never think of. When a daylight rule caps the units inside your clean Innsbruck envelope, don't shrink the brief — cantilever the surplus off the face that shadows nothing, and put the extra cost in the ledger honestly.",
  "img": "images/wozoco.jpg",
  "portrait": "images/wozoco_portrait.jpg",
  "portrait_caption": "Synthetic photograph — the slab and one cantilevered box cut open at December noon; furnishing and figures illustrative. The south face and the neighbours' gardens drink the full low winter sun while the timber-clad box hangs on the shadow side, costing nobody a minute of the legally protected light.",
  "instrument": "images/wozoco_instrument.svg",
  "instrument_caption": "The law made measurable: the south garden's computed sun is identical with and without the cantilevered box (6.4 m² of the test strip at all three noons, difference 0.00), and the slab's own south facade stays fully lit (27 m) — hang the same box on the south face instead and the winter facade drops to 19.6 m lit, the very shadow the Dutch rule forbade. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Amsterdam 52.4°N · N–S section, south at left · noon profile angles per season · the compliant slab with one 6 m cantilevered box on the north facade; the south garden and facade it must not touch are at left · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 61,
     "color": "#EFCB8A",
     "m2": 1189.8
    },
    {
     "label": "equinox noon",
     "deg": 38,
     "color": "#E3993E",
     "m2": 951.6
    },
    {
     "label": "Dec 21 noon",
     "deg": 14,
     "color": "#B85331",
     "m2": 712.2
    }
   ]
  }
 },
 {
  "slug": "zwicky-sud",
  "title": "Zwicky Süd",
  "source": "Schneider Studer Primas (Kraftwerk1)",
  "location": "Dübendorf, Zurich",
  "period": "2015/16",
  "part": "V",
  "operation": "20 Interlocking section (\"bottle rack\")",
  "family": "additive",
  "culture": "harvest",
  "style": "model",
  "what": "Don't assume uniform unit depth. Large shared-living cluster apartments — 13.5 and 14.5 rooms — occupy the deep, less perimeter-dependent zones of the block, freeing the best-lit perimeter for the small units that need every metre of facade. A daylight-driven *unit-mix* strategy rather than a form strategy: the section stays simple, the allocation does the work.",
  "numbers": [
   "125 apartments",
   "Two cluster apartments of 13.5 and 14.5 rooms",
   "Cluster flats in deep zones; small units on the lit perimeter"
  ],
  "studio": "A TRANSFER inside the plan: no volume moves, but daylight is redistributed by matching unit type to depth — communal interiors can live where facades can't reach. When your Innsbruck block runs deep, change the unit mix before you change the form.",
  "img": "images/zwicky-sud.jpg",
  "portrait": "images/zwicky-sud_portrait.jpg",
  "portrait_caption": "Synthetic photograph — a cluster flat's deep plate cut open at December noon; furnishing and figures illustrative. The low winter sun reaches the dining table by the south glazing and gives out; beyond it the shared cluster rooms run on into lamplight, exactly where the sun was never going to go.",
  "instrument": "images/zwicky-sud_instrument.svg",
  "instrument_caption": "The section makes no formal move, and the numbers explain the unit mix instead: direct sun penetrates 5.6 m at the 19° December noon, 0.5 m at equinox and nothing at June (the balcony's own shade), while the zone beyond 7 m computes 0.0 m² at every hour of the year — 16 of the plate's 22.6 m can never be perimeter, so the cluster commons claim them. Patches computed, not drawn.",
  "instrument_meta": {
   "note": "Dübendorf/Zurich 47.4°N · section through the ~22.6 m deep plate, south glazing at left · noon profile angles per season · plain slabs, no formal move: the drawing shows how far the perimeter reaches, the unit mix does the rest · schematic geometry",
   "hours": [
    {
     "label": "Jun 21 noon",
     "deg": 66,
     "color": "#EFCB8A",
     "m2": 52.9
    },
    {
     "label": "equinox noon",
     "deg": 43,
     "color": "#E3993E",
     "m2": 55.9
    },
    {
     "label": "Dec 21 noon",
     "deg": 19,
     "color": "#B85331",
     "m2": 71.2
    }
   ]
  }
 }
];
window.SECTIONS = [{"part": "III", "num": 1, "title": "Daylight as law"}, {"part": "II", "num": 2, "title": "The vernacular canon"}, {"part": "IV", "num": 3, "title": "The modern canon"}, {"part": "V", "num": 4, "title": "Contemporary practice"}];
