/**
 * Product Feature & Benefit data mapped from the Pidilite MRO Excel sheet.
 * Each product has 10 Iconify-backed Feature/Benefit rows for ProductModal.
 */

export const PRODUCTS = [
  {
    key: 'fevicol-anr-243',
    aliases: ['fevicol anr 243', 'fevicol anr 243 m', 'anr 243'],
    title: 'Fevicol ANR 243 M (Medium Strength Threadlocker)',
    image: '/images/products/fevicol-anr-243.webp',
    video: '/videos/motor/fevicol-anr-243.webm',
    videos: {
      motor: '/videos/motor/fevicol-anr-243.webm',
      compressor: '/videos/motor/fevicol-anr-243.webm',
      gearbox: '/videos/gearbox/fevicol-anr-243.webm',
      pump: '/videos/pump/fevicol-anr-243.webm',
    },
    note: 'Use on suitable metal threaded fasteners. Ensure surfaces are clean and free from heavy grease for optimal anaerobic curing.',
    features: [
      { icon: 'mdi:lock-outline', feature: 'Medium-strength anaerobic threadlocker', benefit: 'Secures threaded fasteners while allowing future dismantling with standard tools' },
      { icon: 'mdi:vibrate', feature: 'Prevents loosening from vibration and shock', benefit: 'Reduces equipment failure in rotating assets' },
      { icon: 'mdi:water-off-outline', feature: 'Seals threaded assemblies', benefit: 'Prevents leakage through threaded joints' },
      { icon: 'mdi:oil', feature: 'Oil tolerant formulation', benefit: 'Works effectively even on lightly oil-contaminated surfaces' },
      { icon: 'mdi:cog-outline', feature: 'Suitable for steel, stainless steel, brass and plated metals', benefit: 'Broad compatibility across industrial equipment' },
      { icon: 'mdi:wrench-outline', feature: 'One-component product', benefit: 'No mixing required, easy application' },
      { icon: 'mdi:flash-outline', feature: 'Fast fixture time (≤15 min)', benefit: 'Reduces maintenance downtime' },
      { icon: 'mdi:thermometer-high', feature: 'High thermal resistance', benefit: 'Reliable performance under elevated temperatures' },
      { icon: 'mdi:tools', feature: 'Maintenance-friendly disassembly', benefit: 'Easy servicing and repair during maintenance shutdowns' },
      { icon: 'mdi:link-variant', feature: 'Anaerobic curing system', benefit: 'Cures only between metal threads, ensuring controlled performance' },
    ],
  },
  {
    key: 'araldite-standard-in',
    aliases: ['araldite', 'araldite standard', 'araldite standard in'],
    title: 'Araldite® Standard IN (Two Component Epoxy Adhesive)',
    image: '/images/products/araldite.webp',
    image: '/images/products/araldite.webp',
    note: 'Mix resin and hardener thoroughly in equal parts before application. Allow full cure for maximum structural strength.',
    features: [
      { icon: 'mdi:square-outline', feature: 'High shear strength', benefit: 'Strong structural bonding capability' },
      { icon: 'mdi:arrow-left-right', feature: 'High peel strength', benefit: 'Better resistance to separation forces' },
      { icon: 'mdi:shield-check-outline', feature: 'Tough and resilient cured bond', benefit: 'Withstands impact and mechanical stress' },
      { icon: 'mdi:chart-line', feature: 'Good dynamic load resistance', benefit: 'Suitable for vibrating equipment' },
      { icon: 'mdi:link-variant', feature: 'Bonds metals, ceramics, glass, rubber and plastics', benefit: 'Versatile maintenance adhesive' },
      { icon: 'mdi:thermometer', feature: 'Room temperature curing', benefit: 'No external heating required' },
      { icon: 'mdi:puzzle-outline', feature: 'Gap-filling capability', benefit: 'Suitable for irregular surfaces' },
      { icon: 'mdi:timer-sand', feature: 'Long working time (Pot Life ~100 min)', benefit: 'Convenient for maintenance jobs' },
      { icon: 'mdi:cog-sync-outline', feature: 'Excellent adhesion to dissimilar materials', benefit: 'Useful for repair applications' },
      { icon: 'mdi:layers-triple-outline', feature: 'Two-component epoxy system', benefit: 'Durable and permanent bonding' },
    ],
  },
  {
    key: 'holdtite-liquid-sealant',
    aliases: ['holdtite', 'holdtite perfect'],
    title: 'Holdtite Perfect Liquid Sealant (Liquid Pipe Thread Sealant)',
    videos: {
      motor: '/videos/gearbox/holdtite-perfect.webm',
      compressor: '/videos/gearbox/holdtite-perfect.webm',
      gearbox: '/videos/gearbox/holdtite-perfect.webm',
      pump: '/videos/gearbox/holdtite-perfect.webm',
    },
    note: 'Apply evenly on clean pipe threads before assembly. Suitable for MS, SS, and GI pipes.',
    features: [
      { icon: 'mdi:bottle-tonic-outline', feature: 'Single-component liquid sealant', benefit: 'Easy application without mixing' },
      { icon: 'mdi:water-off-outline', feature: 'Provides leak-proof threaded joint', benefit: 'Prevents fluid and air leakage' },
      { icon: 'mdi:flask-outline', feature: 'Suitable for water, steam, oils and chemicals', benefit: 'Wide industrial application' },
      { icon: 'mdi:link-variant', feature: 'Good adhesion to metal substrates', benefit: 'Reliable long-term sealing' },
      { icon: 'mdi:cog-outline', feature: 'Suitable for MS, SS and GI pipes', benefit: 'Broad compatibility' },
      { icon: 'mdi:map-marker-outline', feature: 'Thick, uniform consistency', benefit: 'Easy application on threads' },
      { icon: 'mdi:shield-outline', feature: 'Protects threaded joints from rust', benefit: 'Improves reusability of fittings' },
      { icon: 'mdi:wrench-outline', feature: 'Joints can be dismantled later', benefit: 'Facilitates maintenance activities' },
      { icon: 'mdi:gauge', feature: 'Hydrostatic pressure resistance ≥20 kg/cm²', benefit: 'Suitable for industrial service' },
      { icon: 'mdi:thermometer-high', feature: 'Temperature resistance -20°C to +120°C', benefit: 'Suitable for varied operating conditions' },
    ],
  },
  {
    key: 'fevicol-anr-574',
    aliases: ['fevicol anr 574', 'anr 574', '574 ptds'],
    title: 'Fevicol ANR 574 PTDS (Anaerobic Flange Sealant)',
    image: '/images/products/fevicol-anr-574.webp',
    video: '/videos/motor/fevicol-anr-574.webm',
    videos: {
      motor: '/videos/motor/fevicol-anr-574.webm',
      compressor: '/videos/motor/fevicol-anr-574.webm',
      gearbox: '/videos/gearbox/fevicol-anr-574.webm',
      pump: '/videos/motor/fevicol-anr-574.webm',
    },
    note: 'Apply a continuous bead on one flange face and assemble immediately. Cures anaerobically between metal flanges.',
    features: [
      { icon: 'mdi:lock-outline', feature: 'Medium-strength anaerobic sealant', benefit: 'Creates reliable sealing while allowing maintenance disassembly' },
      { icon: 'mdi:puzzle-outline', feature: 'Forms gasket in place', benefit: 'Eliminates conventional paper/cork gaskets' },
      { icon: 'mdi:water-off-outline', feature: 'Excellent sealing capability', benefit: 'Prevents oil, lubricant and fluid leakage' },
      { icon: 'mdi:oil', feature: 'Excellent oil resistance', benefit: 'Suitable for gearbox, pump and compressor oils' },
      { icon: 'mdi:flash-outline', feature: 'Immediate low-pressure sealing', benefit: 'Enables quick leak testing after assembly' },
      { icon: 'mdi:map-marker-outline', feature: 'Non-migrating thixotropic consistency', benefit: 'Stays where applied, avoids spreading' },
      { icon: 'mdi:wrench-outline', feature: 'One-component system', benefit: 'No mixing required, easy application' },
      { icon: 'mdi:magnify', feature: 'UV fluorescent', benefit: 'Easy inspection during maintenance' },
      { icon: 'mdi:vibrate', feature: 'Resistant to vibration & thermal cycling', benefit: 'Maintains seal integrity in rotating equipment' },
      { icon: 'mdi:nut', feature: 'Suitable for steel & aluminium flanges', benefit: 'Broad compatibility across industrial assets' },
    ],
  },
  {
    key: 'fevicol-anr-577',
    aliases: ['fevicol anr 577', 'anr 577', '577 ptds'],
    title: 'Fevicol ANR 577 (Thread Sealant)',
    image: '/images/products/fevicol-anr-577.jpg',
    note: 'Apply to male threads and assemble. Can be dismantled using normal hand tools during maintenance.',
    features: [
      { icon: 'mdi:lock-outline', feature: 'Medium-strength thread sealant', benefit: 'Locks and seals threaded connections' },
      { icon: 'mdi:water-off-outline', feature: 'Prevents leakage', benefit: 'Stops liquid and gas leakage' },
      { icon: 'mdi:vibrate', feature: 'Vibration resistant', benefit: 'Prevents loosening from vibration and shock' },
      { icon: 'mdi:oil', feature: 'Oil tolerant formulation', benefit: 'Suitable for industrial maintenance environments' },
      { icon: 'mdi:thermometer-high', feature: 'High temperature resistance', benefit: 'Performs under elevated operating temperatures' },
      { icon: 'mdi:pin-outline', feature: 'High-viscosity non-drip paste', benefit: 'Easy application on vertical surfaces' },
      { icon: 'mdi:puzzle-outline', feature: 'Gap filling capability', benefit: 'Seals imperfect thread surfaces' },
      { icon: 'mdi:wrench-outline', feature: 'One-component product', benefit: 'No mixing required' },
      { icon: 'mdi:tools', feature: 'Maintenance-friendly disassembly', benefit: 'Can be dismantled using normal hand tools' },
      { icon: 'mdi:cog-outline', feature: 'Suitable for active & passive metals', benefit: 'Works on steel, SS, brass and plated parts' },
    ],
  },
  {
    key: 'm-seal-rtv-silicone',
    aliases: ['m-seal rtv', 'rtv silicone', 'm seal rtv'],
    title: 'M-SEAL RTV SILICONE (RTV Silicone Sealant)',
    image: '/images/products/rtv-silicone.webp',
    image: '/images/products/rtv-silicone.webp',
    videos: {
      motor: '/videos/gearbox/m-seal-rtv-silicone.webm',
      compressor: '/videos/gearbox/m-seal-rtv-silicone.webm',
      gearbox: '/videos/gearbox/m-seal-rtv-silicone.webm',
      pump: '/videos/pump/m-seal-rtv-silicone.webm',
    },
    note: 'Neutral cure formulation is non-corrosive to metal components. Forms a flexible in-place gasket.',
    features: [
      { icon: 'mdi:wrench-outline', feature: 'Single-component RTV sealant', benefit: 'Ready to use, no mixing required' },
      { icon: 'mdi:sync', feature: 'Neutral cure formulation', benefit: 'Non-corrosive to metal components' },
      { icon: 'mdi:map-marker-outline', feature: 'Non-sag paste consistency', benefit: 'Suitable for vertical and overhead applications' },
      { icon: 'mdi:thermometer-high', feature: 'High temperature resistance', benefit: 'Up to 300°C (Red) and 200°C (Grey/Clear)' },
      { icon: 'mdi:vibrate', feature: 'Vibration resistant', benefit: 'Ideal for rotating equipment' },
      { icon: 'mdi:weather-sunny', feature: 'UV and weather resistant', benefit: 'Long service life' },
      { icon: 'mdi:water-outline', feature: 'Moisture resistant', benefit: 'Effective sealing in humid environments' },
      { icon: 'mdi:puzzle-outline', feature: 'Forms in-place gasket', benefit: 'Replaces conventional gaskets' },
      { icon: 'mdi:link-variant', feature: 'Bonds multiple substrates', benefit: 'Adheres to metal, plastic, ceramic, wood and glass' },
      { icon: 'mdi:flash-outline', feature: 'Fast skin formation (~10 min)', benefit: 'Speeds up maintenance activities' },
    ],
  },
  {
    key: 'rustolene',
    aliases: ['rustolene'],
    title: 'Rustolene (Rust Disintegrator)',
    video: '/videos/motor/rustolene.webm',
    videos: {
      motor: '/videos/motor/rustolene.webm',
      compressor: '/videos/compressor/rustolene.webm',
      gearbox: '/videos/gearbox/rustolene.webm',
      pump: '/videos/pump/rustolene.webm',
    },
    note: 'Spray onto seized or rusted fasteners and allow a few minutes for penetration before dismantling.',
    features: [
      { icon: 'mdi:lock-open-outline', feature: 'Excellent penetrating properties', benefit: 'Loosens seized nuts, bolts and threaded parts' },
      { icon: 'mdi:shield-off-outline', feature: 'Rust disintegrator', benefit: 'Breaks rust-metal bonding for easy dismantling' },
      { icon: 'mdi:wrench-outline', feature: 'Helps dismantling & overhauling', benefit: 'Reduces maintenance effort and downtime' },
      { icon: 'mdi:water-outline', feature: 'Excellent film spreading', benefit: 'Reaches inaccessible areas and fine threads' },
      { icon: 'mdi:broom', feature: 'Cleans effectively', benefit: 'Removes dirt, grime and contaminants' },
      { icon: 'mdi:cog-outline', feature: 'Lubricating action', benefit: 'Frees jammed moving components' },
      { icon: 'mdi:fire', feature: 'Decarbonizes deposits', benefit: 'Loosens carbon build-up on equipment' },
      { icon: 'mdi:check-circle-outline', feature: 'Non-corrosive', benefit: 'Safe on metallic components' },
      { icon: 'mdi:clock-fast', feature: 'Saves time & labour', benefit: 'Faster maintenance operations' },
      { icon: 'mdi:factory', feature: 'Multipurpose maintenance aid', benefit: 'Suitable across industrial assets and machinery' },
    ],
  },
  {
    key: 'steelgrip',
    aliases: ['steelgrip', 'steelgrip + tds', 'steel grip'],
    title: 'STEELGRIP + TDS (PVC Electrical Insulation Tape)',
    image: '/images/products/steelgrip.webp',
    video: '/videos/motor/steelgrip.webm',
    videos: {
      motor: '/videos/motor/steelgrip.webm',
      compressor: '/videos/compressor/steelgrip.webm',
      gearbox: '/videos/motor/steelgrip.webm',
      pump: '/videos/pump/steelgrip.webm',
    },
    note: 'Ensure power is isolated before wrapping electrical conductors or terminal box wiring.',
    features: [
      { icon: 'mdi:flash-outline', feature: 'Excellent electrical insulation', benefit: 'Protects against electrical short circuits' },
      { icon: 'mdi:arm-flex-outline', feature: 'Strong adhesive', benefit: 'Long-lasting insulation performance' },
      { icon: 'mdi:water-outline', feature: 'Water resistant', benefit: 'Protects wiring from moisture ingress' },
      { icon: 'mdi:fire-off', feature: 'Self-extinguishing', benefit: 'Improves electrical safety' },
      { icon: 'mdi:shield-check-outline', feature: 'High dielectric strength (65 kV/mm)', benefit: 'Reliable insulation under electrical loads' },
      { icon: 'mdi:link-variant', feature: 'Strong backing adhesion', benefit: 'Tape remains securely wrapped' },
      { icon: 'mdi:factory', feature: 'BIS compliant (IS 7809)', benefit: 'Assured quality and performance' },
      { icon: 'mdi:thermometer', feature: 'Stable under ageing conditions', benefit: 'Long service life in industrial applications' },
      { icon: 'mdi:magnet', feature: 'Corrosion protection for conductors', benefit: 'No corrosion of copper wires' },
      { icon: 'mdi:palette-outline', feature: 'Multiple colour options', benefit: 'Easy cable identification and coding' },
    ],
  },
  {
    key: 'fevikwik-243',
    aliases: ['fevikwik 243', 'fevikwik'],
    title: 'Fevikwik 243 (Instant Cyanoacrylate Adhesive)',
    videos: {
      motor: '/videos/gearbox/fevikwik-243.webm',
      compressor: '/videos/gearbox/fevikwik-243.webm',
      gearbox: '/videos/gearbox/fevikwik-243.webm',
      pump: '/videos/gearbox/fevikwik-243.webm',
    },
    note: 'Apply sparingly to one surface and press parts together for a few seconds for instant bonding.',
    features: [
      { icon: 'mdi:flash-outline', feature: 'Sets in seconds', benefit: 'Fast repairs and assembly' },
      { icon: 'mdi:wrench-outline', feature: 'Single-component adhesive', benefit: 'No mixing required' },
      { icon: 'mdi:thermometer', feature: 'Room temperature cure', benefit: 'Easy application in field conditions' },
      { icon: 'mdi:flask-empty-off-outline', feature: 'Solvent free', benefit: 'Clean and convenient usage' },
      { icon: 'mdi:fire-off', feature: 'Non-flammable', benefit: 'Safer maintenance operations' },
      { icon: 'mdi:link-variant', feature: 'Bonds multiple substrates', benefit: 'Adheres metals, rubber, plastics and ceramics' },
      { icon: 'mdi:check-circle-outline', feature: 'Easy to use', benefit: 'Minimal training required' },
      { icon: 'mdi:timer-sand', feature: 'Instant handling strength', benefit: 'Reduces maintenance downtime' },
      { icon: 'mdi:target', feature: 'Precision bonding', benefit: 'Suitable for small components' },
      { icon: 'mdi:factory', feature: 'Suitable for wide range of materials', benefit: 'Versatile maintenance adhesive' },
    ],
  },
  {
    key: 'm-seal-metal-mend',
    aliases: ['m-seal metal mend', 'metal mend'],
    title: 'M-Seal Metal Mend (Steelputty)',
    videos: {
      motor: '/videos/gearbox/m-seal-metal-mend.webm',
      compressor: '/videos/gearbox/m-seal-metal-mend.webm',
      gearbox: '/videos/gearbox/m-seal-metal-mend.webm',
      pump: '/videos/gearbox/m-seal-metal-mend.webm',
    },
    image: '/images/products/m-seal-metal-mend.webp',
    note: 'Knead the two-part putty until uniform in color before pressing onto clean, roughened metal surfaces.',
    features: [
      { icon: 'mdi:nut', feature: 'Strong & Durable Bond', benefit: 'Provides long-lasting repair on metal components' },
      { icon: 'mdi:flash-outline', feature: 'Fast Setting (≈15 min)', benefit: 'Reduces maintenance downtime' },
      { icon: 'mdi:wrench-outline', feature: 'Drillable, Tapable & Machinable', benefit: 'Can be finished like metal after curing' },
      { icon: 'mdi:cog-outline', feature: 'Versatile Repair Solution', benefit: 'Bonds metals, ceramics, glass, wood and plastics' },
      { icon: 'mdi:flash-outline', feature: 'Excellent Electrical Insulation', benefit: 'Suitable for electrical maintenance repairs' },
      { icon: 'mdi:water-outline', feature: 'Moisture Resistant', benefit: 'Maintains integrity in wet environments' },
      { icon: 'mdi:thermometer-high', feature: 'Heat Resistant', benefit: 'Operates from -30°C to 120°C' },
      { icon: 'mdi:flask-outline', feature: 'Resistant to Mild Acids & Alkalis', benefit: 'Suitable for industrial environments' },
      { icon: 'mdi:tools', feature: 'Crack & Leak Repair Capability', benefit: 'Repairs damaged castings and housings' },
      { icon: 'mdi:shield-check-outline', feature: 'High Mechanical Strength', benefit: 'Withstands compression, impact and shear loads' },
    ],
  },
  {
    key: 'flexkwik-industrial',
    aliases: ['flexkwik', 'flexkwik industrial'],
    title: 'Flexkwik Industrial (Instant Adhesive - Cyano)',
    image: '/images/products/flexkwik-industrial.webp',
    videos: {
      motor: '/videos/compressor/flexkwik-industrial.webm',
      compressor: '/videos/compressor/flexkwik-industrial.webm',
      gearbox: '/videos/compressor/flexkwik-industrial.webm',
      pump: '/videos/compressor/flexkwik-industrial.webm',
    },
    note: 'Ideal for precision, close-fitting parts. Ensure surfaces are clean and dry before bonding.',
    features: [
      { icon: 'mdi:flash-outline', feature: 'Sets in Seconds', benefit: 'Enables rapid maintenance and repairs' },
      { icon: 'mdi:bottle-tonic-outline', feature: 'Single Component Adhesive', benefit: 'No mixing required' },
      { icon: 'mdi:target', feature: 'Low Viscosity Formula', benefit: 'Excellent penetration into close-fitting parts' },
      { icon: 'mdi:link-variant', feature: 'Strong Instant Bonding', benefit: 'Quickly joins components' },
      { icon: 'mdi:wrench-outline', feature: 'Easy Application', benefit: 'Clean and user-friendly' },
      { icon: 'mdi:thermometer', feature: 'Ambient Temperature Cure', benefit: 'No external heat required' },
      { icon: 'mdi:sync', feature: 'Bonds Wide Range of Materials', benefit: 'Metals, plastics, rubber, wood, ceramic, leather' },
      { icon: 'mdi:pin-outline', feature: 'Suitable for Precision Parts', benefit: 'Ideal for small component assembly' },
      { icon: 'mdi:clock-fast', feature: 'Reduces Equipment Downtime', benefit: 'Fast repairs during maintenance' },
      { icon: 'mdi:check-circle-outline', feature: 'Industrial-Grade Adhesive', benefit: 'Suitable for OEM and maintenance applications' },
    ],
  },
  {
    key: 'wd-40',
    aliases: ['wd-40', 'wd40'],
    title: 'WD-40 (Multi-Use Product)',
    video: '/videos/motor/wd40.webm',
    videos: {
      motor: '/videos/motor/wd40.webm',
      compressor: '/videos/compressor/wd40.webm',
      gearbox: '/videos/gearbox/wd40.webm',
      pump: '/videos/pump/wd40.webm',
    },
    note: 'Use on suitable external motor components with the power disconnected. WD-40 Multi-Use Product is not a replacement for dedicated motor bearing grease.',
    features: [
      { icon: 'mdi:lock-open-outline', feature: 'Penetrates Stuck Parts', benefit: 'Frees seized nuts, bolts and mechanisms' },
      { icon: 'mdi:shield-check-outline', feature: 'Corrosion Protection', benefit: 'Protects metal surfaces from rust formation' },
      { icon: 'mdi:water-outline', feature: 'Moisture Displacement', benefit: 'Removes moisture from metal and electrical components' },
      { icon: 'mdi:cog-outline', feature: 'Lubricating Action', benefit: 'Reduces friction and wear' },
      { icon: 'mdi:tools', feature: 'Cleans & Protects', benefit: 'Removes contaminants while leaving a protective film' },
      { icon: 'mdi:flash-outline', feature: 'High Dielectric Strength', benefit: 'Safe for many electrical maintenance applications' },
      { icon: 'mdi:factory', feature: 'Multi-Use Maintenance Product', benefit: 'One solution for several maintenance tasks' },
      { icon: 'mdi:spray', feature: 'Easy Application', benefit: 'Can be sprayed, brushed or dipped' },
      { icon: 'mdi:waves', feature: 'Salt Spray Resistance', benefit: 'Provides protection against corrosion exposure' },
      { icon: 'mdi:shield-outline', feature: 'Silicone-Free Formula', benefit: 'Compatible with many industrial maintenance requirements' },
    ],
  },
  {
    key: 'wd-40-contact-cleaner',
    aliases: ['wd-40 specialist', 'contact cleaner'],
    title: 'WD-40 Specialist® Contact Cleaner (Electrical Cleaner)',
    image: '/images/products/wdo-speciallist.webp',
    video: '/videos/motor/wd40-contact-cleaner.webm',
    videos: {
      motor: '/videos/motor/wd40-contact-cleaner.webm',
      compressor: '/videos/compressor/wd40-contact-cleaner.webm',
      gearbox: '/videos/motor/wd40-contact-cleaner.webm',
      pump: '/videos/pump/wd40-contact-cleaner.webm',
    },
    note: 'Disconnect power before spraying on electrical contacts and allow to dry completely before re-energizing.',
    features: [
      { icon: 'mdi:flash-outline', feature: 'Cleans Sensitive Electronic Equipment', benefit: 'Removes contaminants that cause poor electrical contact and equipment malfunction.' },
      { icon: 'mdi:water-off-outline', feature: 'Leaves No Residue', benefit: 'No residue buildup after cleaning, ensuring reliable electrical performance.' },
      { icon: 'mdi:shield-check-outline', feature: 'Plastic & Metal Safe', benefit: 'Safe for use on most electrical and electronic components.' },
      { icon: 'mdi:cog-outline', feature: 'Quick Drying Formula', benefit: 'Reduces maintenance downtime and allows faster recommissioning.' },
      { icon: 'mdi:flash-alert-outline', feature: 'High Dielectric Strength (>25,000 Volts)', benefit: 'Suitable for electrical maintenance and safe cleaning of energized components after proper isolation.' },
      { icon: 'mdi:target', feature: 'Smart Straw Precision Application', benefit: 'Allows targeted cleaning of hard-to-reach electrical parts.' },
      { icon: 'mdi:broom', feature: 'Removes Oil, Dirt, Flux Residue & Condensation', benefit: 'Restores electrical contact efficiency and reliability.' },
      { icon: 'mdi:microscope', feature: 'Suitable for Precision Instruments', benefit: 'Effective cleaning without damaging delicate components.' },
      { icon: 'mdi:factory', feature: 'NSF K2 Registered', benefit: 'Suitable for industrial maintenance environments.' },
      { icon: 'mdi:check-circle-outline', feature: 'Superior Cleaning Performance', benefit: 'Removes over 10% more soil than several leading competitors in independent testing.' },
    ],
  },
];

export function findProductByTitle(rawTitle = '') {
  const normalized = rawTitle.toLowerCase().trim();
  if (!normalized) return null;
  // Prefer longest alias match first (so "wd-40 specialist" matches before "wd-40")
  const sorted = [...PRODUCTS].sort(
    (a, b) =>
      Math.max(...b.aliases.map((s) => s.length)) -
      Math.max(...a.aliases.map((s) => s.length))
  );
  return sorted.find((p) =>
    p.aliases.some((alias) => normalized.includes(alias))
  ) || null;
}


const IMAGE_ONLY_BY_ASSET = {
  motor: [
    'araldite-standard-in',
    'm-seal-metal-mend',
    'fevicol-anr-577',
    'flexkwik-industrial',
    'm-seal-rtv-silicone',
  ],
  pump: [
    'araldite-standard-in',
    'm-seal-metal-mend',
    'fevicol-anr-577',
    'flexkwik-industrial',
    'fevicol-anr-574',
  ],
  gearbox: [
    'araldite-standard-in',
    'steelgrip',
    'wd-40-contact-cleaner',
    'm-seal-rtv-silicone',
  ],
  compressor: [
    'fevicol-anr-243',
    'm-seal-rtv-silicone',
    'm-seal-metal-mend',
    'fevicol-anr-577',
    'fevicol-anr-574',
  ],
};

export function shouldUseImageForProduct(pageSrc = '', productKey = '') {
  if (!pageSrc || !productKey) return false;
  const s = pageSrc.toLowerCase();
  const asset = ['motor', 'pump', 'gearbox', 'compressor'].find((a) =>
    s.includes(a)
  );
  if (!asset) return false;
  return IMAGE_ONLY_BY_ASSET[asset].includes(productKey);
}
