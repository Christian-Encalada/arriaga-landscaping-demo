import React, { useState, useMemo } from 'react';
import { MotionConfig, motion, AnimatePresence } from 'motion/react';
import NumberFlow from '@number-flow/react';
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  Check,
  Menu,
  X,
  Trees,
  Sprout,
  Scissors,
  Building2,
  Sun,
  Calendar,
  Clock,
  SlidersHorizontal,
  Send,
} from 'lucide-react';

type Lang = 'en' | 'es';
type PropertyType = 'residential' | 'estate' | 'commercial';
type PlanType = 'weekly' | 'biweekly' | 'design_sod' | 'palm_storm';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
const SPRING_TACTILE = { type: 'spring' as const, stiffness: 320, damping: 28, mass: 0.9 };

const PHOTOS = {
  hero: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
  hoaPalms: 'https://images.unsplash.com/photo-1621580214315-e42fef1641d9?auto=format&fit=crop&w=1400&q=85',
  sodTurf: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1400&q=85',
  lawnCare: 'https://images.unsplash.com/photo-1592595896551-12b371d546d5?auto=format&fit=crop&w=1400&q=85',
  tropicalGarden: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1400&q=85',
  foliage: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=1400&q=85',
};

const COPY = {
  en: {
    brandSub: 'MIAMI, FLORIDA',
    nav: {
      services: 'Services',
      estimator: 'Scope Estimator',
      gallery: 'Grounds',
      contact: 'Free Estimate',
    },
    bilingualBadge: 'Hablamos Español',
    hero: {
      eyebrow: 'Residential & Commercial Landscaping · Miami, FL',
      titleLine1: 'Tailored Tropical Grounds',
      titleLine2: 'Crafted for Miami Living.',
      lead: 'From tropical landscape design and fresh sod installation to dependable weekly lawn care, palm trimming, and HOA grounds maintenance across Miami.',
      ctaPrimary: 'Request Free Estimate',
      ctaSecondary: 'Estimate Your Scope',
      addressLabel: 'Miami Service Base',
      phoneLabel: 'Direct Line',
      emailLabel: 'Email',
      imageCaption: 'Residential lawn, mature canopy care & crisp garden borders',
    },
    servicesSection: {
      eyebrow: 'Core Capabilities',
      title: 'Five Disciplines for South Florida Properties',
      subtitle: 'Focused outdoor care built around Miami’s year-round growing season, tropical palms, and hurricane-ready canopy maintenance.',
      selectHint: 'Select a service to inspect scope details',
      requestService: 'Request Estimate for This Service',
    },
    services: [
      {
        id: 'residential-commercial',
        title: 'Residential & Commercial Landscaping',
        shortTitle: 'Residential & Commercial',
        tagline: 'Complete property curb appeal for homes and business fronts.',
        description:
          'Cohesive outdoor care tailored to single-family Miami homes, private estates, retail plazas, and commercial entrances with clean edging, bed detailing, and reliable scheduling.',
        highlights: [
          'Front & backyard bed preparation and mulch detailing',
          'Clean concrete, paver, and walkway edging',
          'Tailored schedules for homeowners and property managers',
        ],
        image: PHOTOS.hero,
        imageAlt: 'Modern residential property with manicured green lawn and clean landscaping borders',
      },
      {
        id: 'tropical-design-sod',
        title: 'Tropical Landscape Design & Sod Installation',
        shortTitle: 'Design & Sod',
        tagline: 'South Florida plantings paired with fresh, level turf.',
        description:
          'Transform tired yards with climate-ready tropical plants, structured hedges, and freshly laid sod installed over properly graded and prepped soil.',
        highlights: [
          'Site clearing, soil leveling, and fresh sod installation',
          'Tropical palms, flowering shrubs, and privacy hedges',
          'Cohesive border layouts designed for Miami sun and rain',
        ],
        image: PHOTOS.sodTurf,
        imageAlt: 'Freshly installed lush green sod lawn with crisp architectural edges',
      },
      {
        id: 'lawn-maintenance',
        title: 'Weekly & Bi-Weekly Lawn Maintenance',
        shortTitle: 'Lawn Maintenance',
        tagline: 'Consistent mowing, edging, and cleanups on your cadence.',
        description:
          'Keep St. Augustine and tropical turf dense and sharp all year long with recurring weekly or bi-weekly visits—including mowing, string trimming, hard-surface edging, and full debris blowing.',
        highlights: [
          'Weekly (4 visits/mo) or bi-weekly (2 visits/mo) routes',
          'Precision mowing, edging, and bed weed control',
          'Driveways, walkways, and patios blown spotless every visit',
        ],
        image: PHOTOS.lawnCare,
        imageAlt: 'Freshly mowed residential lawn with crisp sidewalk edging and tidy garden beds',
      },
      {
        id: 'palm-tree-storm',
        title: 'Palm & Tree Trimming & Storm Cleanup',
        shortTitle: 'Palm & Storm Care',
        tagline: 'Clean palm canopies and rapid post-storm debris removal.',
        description:
          'Remove dead palm fronds, seed pods, and overgrown branches to keep properties safe and neat before and after South Florida’s heavy summer rains and storm season.',
        highlights: [
          'Palm frond removal, canopy shaping, and deadwood clearing',
          'Pre-storm pruning and post-storm branch & debris hauling',
          'Careful work around roofs, pools, fences, and walkways',
        ],
        image: PHOTOS.foliage,
        imageAlt: 'Deep tropical botanical foliage and lush canopy greenery',
      },
      {
        id: 'hoa-grounds',
        title: 'HOA & Commercial Property Grounds Care',
        shortTitle: 'HOA & Commercial',
        tagline: 'Dependable common-area upkeep for communities and campuses.',
        description:
          'Structured grounds maintenance for HOA entrances, townhome communities, walkways, and commercial properties—keeping every shared lawn, hedge line, and palm corridor presentable.',
        highlights: [
          'Entryway monuments, medians, and shared walkway corridors',
          'Hedge shearing, palm upkeep, and common-area turf care',
          'Clear bilingual communication with boards and managers',
        ],
        image: PHOTOS.hoaPalms,
        imageAlt: 'Sunlit palm-lined stone walkway and manicured commercial grounds',
      },
    ],
    estimator: {
      eyebrow: 'Interactive Planning Tool',
      title: 'Property Care & Scope Estimator',
      subtitle: 'Adjust your property type, approximate lawn area, and care plan to preview estimated crew visits, hours, and a preliminary planning range before an on-site Miami walkthrough.',
      propertyLabel: '1. Property Type',
      properties: {
        residential: 'Residential Home',
        estate: 'Large Residence / Estate',
        commercial: 'HOA / Commercial Grounds',
      },
      areaLabel: '2. Approximate Landscaped Area',
      areaUnit: 'sq ft',
      planLabel: '3. Service Focus',
      plans: {
        weekly: 'Weekly Lawn Care',
        biweekly: 'Bi-Weekly Lawn Care',
        design_sod: 'Design & Sod Project',
        palm_storm: 'Palm Trim & Storm Cleanup',
      },
      addonsLabel: '4. Optional Scope Additions',
      addons: {
        palms: 'Palm Frond Trimming',
        beds: 'Tropical Bed & Mulch Refresh',
        storm: 'Heavy Debris / Storm Hauling',
        hedges: 'Privacy Hedge Shaping',
      },
      summaryTitle: 'Estimated Scope Summary',
      visitsLabel: 'Scheduled Visits',
      visitsPerMonth: '/ month',
      visitsProject: 'project phase',
      crewHoursLabel: 'Est. Crew Time',
      hoursUnit: 'hrs / visit',
      budgetLabel: 'Preliminary Planning Range',
      budgetPerMonth: '/ month',
      budgetProject: 'est. project',
      disclaimer: 'Preliminary planning estimate only. Final pricing is always confirmed after a free on-site walkthrough in Miami.',
      applyCta: 'Send This Scope for a Free Quote',
    },
    gallery: {
      eyebrow: 'South Florida Craft',
      title: 'Built for Tropical Sun, Rain & Curb Appeal',
      subtitle: 'Natural daylight, clean bed geometry, and disciplined maintenance tailored to Miami properties.',
      cards: [
        {
          title: 'Palm-Lined Walkways & HOA Corridors',
          tag: 'HOA & Commercial',
          image: PHOTOS.hoaPalms,
        },
        {
          title: 'Tropical Garden Beds & Manicured Hedges',
          tag: 'Landscape Design',
          image: PHOTOS.tropicalGarden,
        },
        {
          title: 'Fresh Sod & Crisp Turf Maintenance',
          tag: 'Sod & Lawn Care',
          image: PHOTOS.sodTurf,
        },
      ],
    },
    contact: {
      eyebrow: 'Free On-Site Walkthrough',
      title: 'Request Your Free Estimate in Miami',
      subtitle: 'Share a few details about your property and we will follow up to schedule a convenient walkthrough. Se habla Español.',
      directHeading: 'Reach Arriaga Landscaping LLC Directly',
      addressHeading: 'Location',
      phoneHeading: 'Phone (Call or Text)',
      emailHeading: 'Email',
      languageNote: 'Bilingual service in English & Español for homeowners, HOAs, and commercial managers across Miami.',
      form: {
        name: 'Full Name',
        namePlaceholder: 'Your name',
        phone: 'Phone Number',
        phonePlaceholder: '(786) 000-0000',
        email: 'Email Address',
        emailPlaceholder: 'you@example.com',
        service: 'Service Needed',
        address: 'Property Address / Neighborhood (Miami)',
        addressPlaceholder: 'e.g., Kendall, Coral Gables, Westchester, Doral...',
        notes: 'Project Details or Scope',
        notesPlaceholder: 'Tell us about your lawn, palms, sod area, or maintenance schedule...',
        submit: 'Request Free Estimate',
        submittedTitle: 'Estimate Request Prepared',
        submittedBody: 'Thank you! Your inquiry details are ready below. For the fastest response, call or email Arriaga Landscaping LLC directly.',
        sendAnother: 'Prepare Another Request',
        callNow: 'Call (786) 291-6180',
        emailNow: 'Open Email Draft',
      },
    },
    footer: {
      tagline: 'Residential & commercial landscaping, tropical design, sod installation, lawn maintenance, palm trimming, and HOA grounds care in Miami, FL.',
      rights: 'Arriaga Landscaping LLC. Miami, FL.',
      bilingual: 'English & Español · Hablamos Español',
    },
  },
  es: {
    brandSub: 'MIAMI, FLORIDA',
    nav: {
      services: 'Servicios',
      estimator: 'Estimador',
      gallery: 'Jardines',
      contact: 'Cotización',
    },
    bilingualBadge: 'Hablamos Español',
    hero: {
      eyebrow: 'Jardinería Residencial y Comercial · Miami, FL',
      titleLine1: 'Jardines Tropicales',
      titleLine2: 'Cuidados a la Medida en Miami.',
      lead: 'Desde diseño paisajístico tropical e instalación de césped (sod) hasta mantenimiento semanal o quincenal, poda de palmas, limpieza tras tormentas y áreas comunes de HOA en Miami.',
      ctaPrimary: 'Solicitar Cotización Gratis',
      ctaSecondary: 'Calcular Alcance',
      addressLabel: 'Base en Miami',
      phoneLabel: 'Teléfono Directo',
      emailLabel: 'Correo Electrónico',
      imageCaption: 'Césped residencial, cuidado de árboles y bordes impecables',
    },
    servicesSection: {
      eyebrow: 'Servicios Principales',
      title: 'Cinco Especialidades para Propiedades en el Sur de Florida',
      subtitle: 'Cuidado exterior diseñado para el clima tropical de Miami, palmas saludables y mantenimiento preventivo durante todo el año.',
      selectHint: 'Selecciona un servicio para ver el alcance',
      requestService: 'Cotizar Este Servicio',
    },
    services: [
      {
        id: 'residential-commercial',
        title: 'Jardinería Residencial y Comercial',
        shortTitle: 'Residencial y Comercial',
        tagline: 'Presentación impecable para hogares y frentes comerciales.',
        description:
          'Cuidado integral adaptado a residencias familiares en Miami, propiedades amplias, locales y accesos comerciales con perfilado limpio, jardineras cuidadas y visitas puntuales.',
        highlights: [
          'Preparación de jardineras y aplicación limpia de mulch',
          'Perfilado preciso en aceras, adoquines y entradas',
          'Horarios flexibles para propietarios y administradores',
        ],
        image: PHOTOS.hero,
        imageAlt: 'Propiedad residencial moderna con césped verde impecable y jardineras definidas',
      },
      {
        id: 'tropical-design-sod',
        title: 'Diseño Paisajístico Tropical e Instalación de Sod',
        shortTitle: 'Diseño y Sod',
        tagline: 'Plantas tropicales del sur de Florida con césped nuevo y nivelado.',
        description:
          'Renueva tus áreas verdes con plantas adaptadas al clima de Miami, setos estructurados y césped en rollo (sod) instalado sobre terreno nivelado y preparado.',
        highlights: [
          'Limpieza de terreno, nivelación e instalación de sod fresco',
          'Palmas tropicales, arbustos florales y setos de privacidad',
          'Diseño de bordes pensado para el sol y la lluvia de Miami',
        ],
        image: PHOTOS.sodTurf,
        imageAlt: 'Césped sod recién instalado de color verde intenso con bordes limpios',
      },
      {
        id: 'lawn-maintenance',
        title: 'Mantenimiento Semanal y Quincenal de Césped',
        shortTitle: 'Mantenimiento',
        tagline: 'Corte constante, perfilado y limpieza en cada visita.',
        description:
          'Mantén tu césped denso y uniforme durante todo el año con rutas semanales o quincenales que incluyen corte, orillado, control de maleza en bordes y soplado completo.',
        highlights: [
          'Rutas semanales (4 visitas/mes) o quincenales (2 visitas/mes)',
          'Corte uniforme, orillado y limpieza de jardineras',
          'Entradas, aceras y patios libres de residuos en cada visita',
        ],
        image: PHOTOS.lawnCare,
        imageAlt: 'Césped residencial recién cortado con aceras perfectamente perfiladas',
      },
      {
        id: 'palm-tree-storm',
        title: 'Poda de Palmas, Árboles y Limpieza Tras Tormentas',
        shortTitle: 'Palmas y Tormentas',
        tagline: 'Copas limpias y retiro rápido de ramas tras lluvias fuertes.',
        description:
          'Retiro de pencas secas, racimos y ramas excedentes para mantener tu propiedad segura y presentable antes y después de la temporada de lluvias y tormentas en el sur de Florida.',
        highlights: [
          'Limpieza de palmas, poda de copa y retiro de madera seca',
          'Poda preventiva y recolección de escombros tras tormentas',
          'Trabajo cuidadoso cerca de techos, piscinas, cercas y pasillos',
        ],
        image: PHOTOS.foliage,
        imageAlt: 'Follaje tropical verde profundo y copa cuidada',
      },
      {
        id: 'hoa-grounds',
        title: 'Cuidado de Áreas Comunes para HOA y Comercios',
        shortTitle: 'HOA y Comercios',
        tagline: 'Mantenimiento confiable para comunidades y propiedades comerciales.',
        description:
          'Atención programada para accesos de HOA, comunidades residenciales, senderos y áreas comerciales, manteniendo cada prado, seto y corredor de palmas siempre impecable.',
        highlights: [
          'Entradas principales, camellones y áreas peatonales comunes',
          'Recorte de setos, atención a palmas y césped comunitario',
          'Comunicación clara y bilingüe con juntas directivas y gerentes',
        ],
        image: PHOTOS.hoaPalms,
        imageAlt: 'Sendero de piedra bordeado de palmas y jardines comerciales cuidados',
      },
    ],
    estimator: {
      eyebrow: 'Herramienta de Planificación',
      title: 'Estimador de Alcance y Cuidado',
      subtitle: 'Ajusta el tipo de propiedad, área aproximada y servicio para ver una referencia preliminar de visitas, horas de cuadrilla y presupuesto estimado antes de la visita en Miami.',
      propertyLabel: '1. Tipo de Propiedad',
      properties: {
        residential: 'Casa Residencial',
        estate: 'Residencia Amplia',
        commercial: 'HOA / Comercial',
      },
      areaLabel: '2. Área Verde Aproximada',
      areaUnit: 'pies²',
      planLabel: '3. Servicio Principal',
      plans: {
        weekly: 'Cuidado Semanal',
        biweekly: 'Cuidado Quincenal',
        design_sod: 'Diseño e Instalación de Sod',
        palm_storm: 'Poda de Palmas / Tormenta',
      },
      addonsLabel: '4. Adicionales Opcionales',
      addons: {
        palms: 'Poda de Palmas',
        beds: 'Renovación de Jardineras y Mulch',
        storm: 'Retiro de Ramas / Limpieza Pesada',
        hedges: 'Perfilado de Setos de Privacidad',
      },
      summaryTitle: 'Resumen Preliminar de Alcance',
      visitsLabel: 'Visitas Programadas',
      visitsPerMonth: '/ mes',
      visitsProject: 'fase de proyecto',
      crewHoursLabel: 'Tiempo Est. de Cuadrilla',
      hoursUnit: 'hrs / visita',
      budgetLabel: 'Rango Preliminar Estimado',
      budgetPerMonth: '/ mes',
      budgetProject: 'proyecto est.',
      disclaimer: 'Referencia preliminar únicamente. El precio final se confirma siempre tras una visita gratuita en sitio en Miami.',
      applyCta: 'Enviar Este Alcance para Cotización',
    },
    gallery: {
      eyebrow: 'Oficio en el Sur de Florida',
      title: 'Preparado para el Sol, la Lluvia y la Mejor Presentación',
      subtitle: 'Luz natural, geometría limpia en bordes y mantenimiento disciplinado para propiedades en Miami.',
      cards: [
        {
          title: 'Corredores de Palmas y Áreas HOA',
          tag: 'HOA y Comercial',
          image: PHOTOS.hoaPalms,
        },
        {
          title: 'Jardineras Tropicales y Setos Perfilados',
          tag: 'Diseño Paisajístico',
          image: PHOTOS.tropicalGarden,
        },
        {
          title: 'Sod Fresco y Mantenimiento de Césped',
          tag: 'Sod y Mantenimiento',
          image: PHOTOS.sodTurf,
        },
      ],
    },
    contact: {
      eyebrow: 'Visita Gratuita en Sitio',
      title: 'Solicita Tu Cotización Gratis en Miami',
      subtitle: 'Compártenos los detalles de tu propiedad y coordinaremos una visita sin compromiso. Atención en Español e Inglés.',
      directHeading: 'Contacta a Arriaga Landscaping LLC Directamente',
      addressHeading: 'Ubicación',
      phoneHeading: 'Teléfono (Llamada o Texto)',
      emailHeading: 'Correo Electrónico',
      languageNote: 'Servicio bilingüe en Español e Inglés para propietarios, HOA y administradores comerciales en Miami.',
      form: {
        name: 'Nombre Completo',
        namePlaceholder: 'Tu nombre',
        phone: 'Teléfono',
        phonePlaceholder: '(786) 000-0000',
        email: 'Correo Electrónico',
        emailPlaceholder: 'tu@correo.com',
        service: 'Servicio Requerido',
        address: 'Dirección o Zona en Miami',
        addressPlaceholder: 'Ej. Kendall, Coral Gables, Westchester, Doral...',
        notes: 'Detalles del Proyecto o Alcance',
        notesPlaceholder: 'Cuéntanos sobre tu césped, palmas, área de sod o frecuencia deseada...',
        submit: 'Solicitar Cotización Gratis',
        submittedTitle: 'Solicitud de Cotización Lista',
        submittedBody: '¡Gracias! Los detalles de tu solicitud están listos. Para una respuesta inmediata, llama o envía el correo directo a Arriaga Landscaping LLC.',
        sendAnother: 'Preparar Otra Solicitud',
        callNow: 'Llamar al (786) 291-6180',
        emailNow: 'Abrir Correo con Detalles',
      },
    },
    footer: {
      tagline: 'Jardinería residencial y comercial, diseño tropical, instalación de sod, mantenimiento de césped, poda de palmas y cuidado de áreas HOA en Miami, FL.',
      rights: 'Arriaga Landscaping LLC. Miami, FL.',
      bilingual: 'English & Español · Hablamos Español',
    },
  },
} as const;

const SERVICE_ICONS = [Building2, Sprout, Sun, Trees, Scissors];

export default function ArriagaLandscapingApp() {
  const [lang, setLang] = useState<Lang>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  // Estimator state
  const [propertyType, setPropertyType] = useState<PropertyType>('residential');
  const [areaSqFt, setAreaSqFt] = useState<number>(6000);
  const [planType, setPlanType] = useState<PlanType>('weekly');
  const [addons, setAddons] = useState<Record<'palms' | 'beds' | 'storm' | 'hedges', boolean>>({
    palms: true,
    beds: false,
    storm: false,
    hedges: false,
  });

  // Form state
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formService, setFormService] = useState('Weekly & Bi-Weekly Lawn Maintenance');
  const [formAddress, setFormAddress] = useState('');
  const [formNotes, setFormNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const t = COPY[lang];
  const activeService = t.services[activeServiceIdx];

  const estimate = useMemo(() => {
    const propMult = propertyType === 'residential' ? 1 : propertyType === 'estate' ? 1.3 : 1.55;
    const areaFactor = areaSqFt / 5000;
    const addonCount = Object.values(addons).filter(Boolean).length;

    let visits = 4;
    let isRecurring = true;
    let baseLow = 140;
    let baseHigh = 210;
    let crewHours = 1.5;

    if (planType === 'weekly') {
      visits = 4;
      isRecurring = true;
      baseLow = Math.round((165 + areaFactor * 65) * propMult);
      baseHigh = Math.round((235 + areaFactor * 90) * propMult);
      crewHours = Number((1.2 + areaFactor * 0.65 * propMult).toFixed(1));
    } else if (planType === 'biweekly') {
      visits = 2;
      isRecurring = true;
      baseLow = Math.round((110 + areaFactor * 45) * propMult);
      baseHigh = Math.round((160 + areaFactor * 65) * propMult);
      crewHours = Number((1.4 + areaFactor * 0.75 * propMult).toFixed(1));
    } else if (planType === 'design_sod') {
      visits = 1;
      isRecurring = false;
      baseLow = Math.round((950 + areaSqFt * 0.42) * propMult);
      baseHigh = Math.round((1450 + areaSqFt * 0.62) * propMult);
      crewHours = Number((4.5 + areaFactor * 2.2 * propMult).toFixed(1));
    } else {
      visits = 1;
      isRecurring = false;
      baseLow = Math.round((260 + areaFactor * 95) * propMult);
      baseHigh = Math.round((420 + areaFactor * 145) * propMult);
      crewHours = Number((2.5 + areaFactor * 1.1 * propMult).toFixed(1));
    }

    const addonLow = addonCount * (isRecurring ? 35 : 140);
    const addonHigh = addonCount * (isRecurring ? 65 : 240);

    return {
      visits,
      isRecurring,
      crewHours: Math.min(crewHours + addonCount * 0.4, 24),
      low: Math.round((baseLow + addonLow) / 10) * 10,
      high: Math.round((baseHigh + addonHigh) / 10) * 10,
    };
  }, [propertyType, areaSqFt, planType, addons]);

  const toggleAddon = (key: 'palms' | 'beds' | 'storm' | 'hedges') => {
    setAddons((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleApplyScopeToForm = () => {
    const selectedAddons = (Object.keys(addons) as Array<keyof typeof addons>)
      .filter((k) => addons[k])
      .map((k) => t.estimator.addons[k]);
    const planLabel = t.estimator.plans[planType];
    const propLabel = t.estimator.properties[propertyType];

    setFormService(planLabel);
    setFormNotes(
      lang === 'en'
        ? `Property: ${propLabel} (~${areaSqFt.toLocaleString()} sq ft). Plan: ${planLabel}. Add-ons: ${selectedAddons.length ? selectedAddons.join(', ') : 'None'}. Est. planning range: $${estimate.low.toLocaleString()}–$${estimate.high.toLocaleString()}.`
        : `Propiedad: ${propLabel} (~${areaSqFt.toLocaleString()} pies²). Servicio: ${planLabel}. Adicionales: ${selectedAddons.length ? selectedAddons.join(', ') : 'Ninguno'}. Rango preliminar: $${estimate.low.toLocaleString()}–$${estimate.high.toLocaleString()}.`
    );
    setSubmitted(false);
    document.getElementById('estimate')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectServiceForForm = (serviceTitle: string) => {
    setFormService(serviceTitle);
    setSubmitted(false);
    document.getElementById('estimate')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`Free Estimate Request — ${formService} (${formName || 'Miami Property'})`);
    const body = encodeURIComponent(
      `Name: ${formName}\nPhone: ${formPhone}\nEmail: ${formEmail}\nService: ${formService}\nProperty Address: ${formAddress}\nDetails: ${formNotes}`
    );
    return `mailto:arriagaslandscaping@gmail.com?subject=${subject}&body=${body}`;
  }, [formName, formPhone, formEmail, formService, formAddress, formNotes]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-limestone-50 text-ink-900">
        {/* Sticky Navigation Bar — carefully proportioned for zero overflow at 1280px in EN & ES */}
        <header className="sticky top-0 z-50 border-b border-botanical-900/10 bg-limestone-50/92 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
            <a href="#top" className="flex shrink-0 items-center gap-3 focus:outline-none">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-botanical-900 text-limestone-50">
                <Sprout className="h-5 w-5" />
              </span>
              <div className="leading-tight">
                <span className="font-display block text-xl font-semibold tracking-tight text-botanical-950 sm:text-2xl">
                  Arriaga Landscaping
                </span>
                <span className="block text-[10px] font-semibold tracking-[0.22em] text-brass-600 uppercase">
                  {t.brandSub}
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
              <a
                href="#services"
                className="whitespace-nowrap text-sm font-medium text-ink-600 transition-colors duration-150 hover:text-botanical-900"
              >
                {t.nav.services}
              </a>
              <a
                href="#estimator"
                className="whitespace-nowrap text-sm font-medium text-ink-600 transition-colors duration-150 hover:text-botanical-900"
              >
                {t.nav.estimator}
              </a>
              <a
                href="#grounds"
                className="whitespace-nowrap text-sm font-medium text-ink-600 transition-colors duration-150 hover:text-botanical-900"
              >
                {t.nav.gallery}
              </a>
              <a
                href="#estimate"
                className="whitespace-nowrap text-sm font-medium text-ink-600 transition-colors duration-150 hover:text-botanical-900"
              >
                {t.nav.contact}
              </a>
            </nav>

            {/* Right Controls: EN/ES Spring Pill + Phone CTA */}
            <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
              <div
                role="group"
                aria-label="Language toggle"
                className="relative inline-flex items-center rounded-full border border-botanical-900/15 bg-limestone-100 p-1"
              >
                {(['en', 'es'] as const).map((code) => {
                  const isActive = lang === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      aria-pressed={isActive}
                      className={`relative z-10 cursor-pointer rounded-full px-2.5 py-1 text-xs font-semibold tracking-wider uppercase transition-colors duration-150 ${
                        isActive ? 'text-limestone-50' : 'text-botanical-900/75 hover:text-botanical-950'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="lang-pill"
                          transition={SPRING_TACTILE}
                          className="absolute inset-0 -z-10 rounded-full bg-botanical-900"
                        />
                      )}
                      {code}
                    </button>
                  );
                })}
              </div>

              <a
                href="tel:+17862916180"
                className="tactile-btn hidden items-center gap-2 whitespace-nowrap rounded-full bg-botanical-900 px-4 py-2 text-xs font-semibold tracking-wide text-limestone-50 hover:bg-botanical-800 sm:inline-flex"
              >
                <Phone className="h-3.5 w-3.5 text-brass-500" />
                <span>(786) 291-6180</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="tactile-btn inline-flex h-10 w-10 items-center justify-center rounded-full border border-botanical-900/15 bg-limestone-100 text-botanical-950 lg:hidden"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                className="border-t border-botanical-900/10 bg-limestone-50 px-4 py-4 lg:hidden"
              >
                <div className="flex flex-col gap-3">
                  <a
                    href="#services"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl px-3 py-2 text-base font-medium text-botanical-950 hover:bg-limestone-100"
                  >
                    {t.nav.services}
                  </a>
                  <a
                    href="#estimator"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl px-3 py-2 text-base font-medium text-botanical-950 hover:bg-limestone-100"
                  >
                    {t.nav.estimator}
                  </a>
                  <a
                    href="#grounds"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl px-3 py-2 text-base font-medium text-botanical-950 hover:bg-limestone-100"
                  >
                    {t.nav.gallery}
                  </a>
                  <a
                    href="#estimate"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-xl px-3 py-2 text-base font-medium text-botanical-950 hover:bg-limestone-100"
                  >
                    {t.nav.contact}
                  </a>
                  <a
                    href="tel:+17862916180"
                    className="tactile-btn mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-botanical-900 px-4 py-3 text-sm font-semibold text-limestone-50"
                  >
                    <Phone className="h-4 w-4 text-brass-500" />
                    <span>(786) 291-6180</span>
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main id="top">
          {/* Editorial Hero Section */}
          <section className="relative overflow-hidden bg-botanical-950 text-limestone-50">
            <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.62, ease: EASE_EDITORIAL }}
                className="lg:col-span-6"
              >
                <div className="mb-5 inline-flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-limestone-200/20 bg-botanical-900/90 px-3.5 py-1 text-xs font-medium tracking-wide text-limestone-200">
                    {t.hero.eyebrow}
                  </span>
                  <span className="rounded-full border border-brass-500/40 bg-brass-500/15 px-3 py-1 text-xs font-semibold text-limestone-100">
                    {t.bilingualBadge}
                  </span>
                </div>

                <h1 className="font-display text-4xl leading-[1.06] font-semibold tracking-tight text-limestone-50 sm:text-5xl lg:text-6xl">
                  {t.hero.titleLine1}
                  <span className="block text-limestone-200 italic">{t.hero.titleLine2}</span>
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-limestone-200/85 sm:text-lg">
                  {t.hero.lead}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={SPRING_TACTILE}
                    href="#estimate"
                    className="inline-flex items-center gap-2 rounded-full bg-limestone-100 px-6 py-3.5 text-sm font-semibold text-botanical-950 shadow-sm hover:bg-white"
                  >
                    <span>{t.hero.ctaPrimary}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </motion.a>
                  <motion.a
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={SPRING_TACTILE}
                    href="#estimator"
                    className="inline-flex items-center gap-2 rounded-full border border-limestone-200/25 bg-botanical-900/70 px-6 py-3.5 text-sm font-semibold text-limestone-50 hover:border-limestone-200/50 hover:bg-botanical-800"
                  >
                    <SlidersHorizontal className="h-4 w-4 text-brass-500" />
                    <span>{t.hero.ctaSecondary}</span>
                  </motion.a>
                </div>

                {/* Verified Contact Strip */}
                <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-limestone-200/15 pt-7">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-brass-500 uppercase">
                      {t.hero.addressLabel}
                    </p>
                    <p className="mt-1 text-sm text-limestone-100">10520 SW 41st Terrace, Miami, FL</p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-brass-500 uppercase">
                      {t.hero.phoneLabel}
                    </p>
                    <a
                      href="tel:+17862916180"
                      className="mt-1 inline-block whitespace-nowrap text-sm font-medium text-limestone-100 underline decoration-brass-500/50 underline-offset-4 hover:text-white"
                    >
                      (786) 291-6180
                    </a>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-brass-500 uppercase">
                      {t.hero.emailLabel}
                    </p>
                    <a
                      href="mailto:arriagaslandscaping@gmail.com"
                      className="mt-1 inline-block text-sm text-limestone-100 underline decoration-brass-500/50 underline-offset-4 hover:text-white"
                    >
                      arriagaslandscaping@gmail.com
                    </a>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.68, delay: 0.08, ease: EASE_EDITORIAL }}
                className="lg:col-span-6"
              >
                <div className="relative overflow-hidden rounded-3xl border border-limestone-200/15 bg-botanical-900 shadow-2xl">
                  <img
                    src={PHOTOS.hero}
                    alt={t.hero.imageCaption}
                    className="aspect-[4/3] w-full object-cover"
                    loading="eager"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-botanical-950/90 via-botanical-950/40 to-transparent px-6 pt-12 pb-5">
                    <p className="text-xs font-medium tracking-wide text-limestone-200">
                      {t.hero.imageCaption}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Interactive Services Section */}
          <section id="services" className="py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.58, ease: EASE_EDITORIAL }}
                className="max-w-2xl"
              >
                <p className="text-xs font-semibold tracking-[0.2em] text-brass-600 uppercase">
                  {t.servicesSection.eyebrow}
                </p>
                <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-botanical-950 sm:text-4xl lg:text-5xl">
                  {t.servicesSection.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-600">
                  {t.servicesSection.subtitle}
                </p>
              </motion.div>

              <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
                {/* Service Selector List */}
                <div className="flex flex-col gap-2.5 lg:col-span-5" role="tablist" aria-label="Landscaping services">
                  {t.services.map((service, idx) => {
                    const Icon = SERVICE_ICONS[idx];
                    const isSelected = idx === activeServiceIdx;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveServiceIdx(idx)}
                        className={`tactile-btn group relative flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-4 text-left ${
                          isSelected
                            ? 'border-botanical-900 bg-botanical-900 text-limestone-50 shadow-md'
                            : 'border-botanical-900/12 bg-white text-botanical-950 hover:border-botanical-900/30 hover:bg-limestone-100/70'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                            isSelected
                              ? 'bg-botanical-800 text-brass-500'
                              : 'bg-limestone-100 text-botanical-800 group-hover:bg-limestone-200'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold sm:text-base">{service.title}</span>
                            <span
                              className={`text-xs font-semibold ${
                                isSelected ? 'text-brass-500' : 'text-ink-600/60'
                              }`}
                            >
                              0{idx + 1}
                            </span>
                          </div>
                          <p
                            className={`mt-1 text-xs leading-relaxed sm:text-sm ${
                              isSelected ? 'text-limestone-200/85' : 'text-ink-600'
                            }`}
                          >
                            {service.tagline}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Active Service Editorial Card */}
                <div className="lg:col-span-7">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${lang}-${activeService.id}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                      className="overflow-hidden rounded-3xl border border-botanical-900/12 bg-white shadow-sm"
                    >
                      <div className="aspect-[16/9] w-full overflow-hidden bg-botanical-950">
                        <img
                          src={activeService.image}
                          alt={activeService.imageAlt}
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                        />
                      </div>
                      <div className="p-6 sm:p-8">
                        <h3 className="font-display text-2xl font-semibold text-botanical-950 sm:text-3xl">
                          {activeService.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
                          {activeService.description}
                        </p>

                        <ul className="mt-6 space-y-2.5 border-t border-botanical-900/10 pt-5">
                          {activeService.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm text-botanical-950">
                              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-botanical-900/10 text-botanical-800">
                                <Check className="h-3.5 w-3.5" />
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-7 flex flex-wrap items-center gap-3">
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleSelectServiceForForm(activeService.title)}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-botanical-900 px-5 py-3 text-sm font-semibold text-limestone-50 transition-colors hover:bg-botanical-800"
                          >
                            <span>{t.servicesSection.requestService}</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>

          {/* Interactive Scope Estimator with NumberFlow */}
          <section id="estimator" className="border-y border-botanical-900/10 bg-limestone-100 py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.58, ease: EASE_EDITORIAL }}
                className="max-w-2xl"
              >
                <p className="text-xs font-semibold tracking-[0.2em] text-brass-600 uppercase">
                  {t.estimator.eyebrow}
                </p>
                <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-botanical-950 sm:text-4xl lg:text-5xl">
                  {t.estimator.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-600">
                  {t.estimator.subtitle}
                </p>
              </motion.div>

              <div className="mt-10 grid gap-8 lg:grid-cols-12">
                {/* Controls Panel */}
                <div className="space-y-7 rounded-3xl border border-botanical-900/12 bg-limestone-50 p-6 shadow-sm sm:p-8 lg:col-span-7">
                  {/* 1. Property Type */}
                  <div>
                    <label className="block text-xs font-semibold tracking-[0.14em] text-botanical-900 uppercase">
                      {t.estimator.propertyLabel}
                    </label>
                    <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                      {(['residential', 'estate', 'commercial'] as const).map((key) => {
                        const active = propertyType === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setPropertyType(key)}
                            className={`tactile-btn cursor-pointer rounded-2xl border px-4 py-3 text-left text-sm font-semibold ${
                              active
                                ? 'border-botanical-900 bg-botanical-900 text-limestone-50'
                                : 'border-botanical-900/15 bg-white text-botanical-950 hover:border-botanical-900/40'
                            }`}
                          >
                            {t.estimator.properties[key]}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Area Slider */}
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <label
                        htmlFor="area-slider"
                        className="text-xs font-semibold tracking-[0.14em] text-botanical-900 uppercase"
                      >
                        {t.estimator.areaLabel}
                      </label>
                      <span className="font-display text-2xl font-semibold text-botanical-950">
                        <NumberFlow locales="en-US" value={areaSqFt} />{' '}
                        <span className="font-sans text-xs font-medium text-ink-600">
                          {t.estimator.areaUnit}
                        </span>
                      </span>
                    </div>
                    <div className="mt-3">
                      <input
                        id="area-slider"
                        type="range"
                        min={2500}
                        max={25000}
                        step={500}
                        value={areaSqFt}
                        onChange={(e) => setAreaSqFt(Number(e.target.value))}
                        className="botanical-range"
                      />
                      <div className="mt-2 flex justify-between text-xs text-ink-600">
                        <span>2,500 {t.estimator.areaUnit}</span>
                        <span>12,500 {t.estimator.areaUnit}</span>
                        <span>25,000 {t.estimator.areaUnit}</span>
                      </div>
                    </div>
                  </div>

                  {/* 3. Service Focus */}
                  <div>
                    <label className="block text-xs font-semibold tracking-[0.14em] text-botanical-900 uppercase">
                      {t.estimator.planLabel}
                    </label>
                    <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {(['weekly', 'biweekly', 'design_sod', 'palm_storm'] as const).map((key) => {
                        const active = planType === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setPlanType(key)}
                            className={`tactile-btn cursor-pointer rounded-2xl border px-4 py-3 text-left text-sm font-semibold ${
                              active
                                ? 'border-botanical-900 bg-botanical-900 text-limestone-50'
                                : 'border-botanical-900/15 bg-white text-botanical-950 hover:border-botanical-900/40'
                            }`}
                          >
                            {t.estimator.plans[key]}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 4. Optional Add-ons */}
                  <div>
                    <span className="block text-xs font-semibold tracking-[0.14em] text-botanical-900 uppercase">
                      {t.estimator.addonsLabel}
                    </span>
                    <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                      {(['palms', 'beds', 'storm', 'hedges'] as const).map((key) => {
                        const checked = addons[key];
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => toggleAddon(key)}
                            aria-pressed={checked}
                            className={`tactile-btn flex cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-medium ${
                              checked
                                ? 'border-botanical-800 bg-botanical-900/8 text-botanical-950'
                                : 'border-botanical-900/12 bg-white text-ink-600 hover:border-botanical-900/30'
                            }`}
                          >
                            <span>{t.estimator.addons[key]}</span>
                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                checked
                                  ? 'border-botanical-900 bg-botanical-900 text-limestone-50'
                                  : 'border-botanical-900/25 bg-transparent'
                              }`}
                            >
                              {checked && <Check className="h-3.5 w-3.5" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Live Rolling Output Card */}
                <div className="flex flex-col justify-between rounded-3xl bg-botanical-950 p-6 text-limestone-50 shadow-xl sm:p-8 lg:col-span-5">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] text-brass-500 uppercase">
                      {t.estimator.summaryTitle}
                    </p>
                    <p className="font-display mt-2 text-2xl font-semibold text-limestone-50">
                      {t.estimator.plans[planType]}
                    </p>
                    <p className="mt-1 text-sm text-limestone-200/75">
                      {t.estimator.properties[propertyType]} · {areaSqFt.toLocaleString('en-US')} {t.estimator.areaUnit}
                    </p>

                    <div className="mt-8 grid grid-cols-2 gap-4">
                      <div className="rounded-2xl border border-limestone-200/12 bg-botanical-900/80 p-4">
                        <div className="flex items-center gap-2 text-xs text-limestone-200/75">
                          <Calendar className="h-3.5 w-3.5 text-brass-500" />
                          <span>{t.estimator.visitsLabel}</span>
                        </div>
                        <div className="mt-2 flex items-baseline gap-1.5">
                          <span className="font-display text-3xl font-semibold text-limestone-50">
                            <NumberFlow locales="en-US" value={estimate.visits} />
                          </span>
                          <span className="text-xs text-limestone-200/70">
                            {estimate.isRecurring ? t.estimator.visitsPerMonth : t.estimator.visitsProject}
                          </span>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-limestone-200/12 bg-botanical-900/80 p-4">
                        <div className="flex items-center gap-2 text-xs text-limestone-200/75">
                          <Clock className="h-3.5 w-3.5 text-brass-500" />
                          <span>{t.estimator.crewHoursLabel}</span>
                        </div>
                        <div className="mt-2 flex items-baseline gap-1.5">
                          <span className="font-display text-3xl font-semibold text-limestone-50">
                            <NumberFlow locales="en-US" value={estimate.crewHours} format={{ maximumFractionDigits: 1 }} />
                          </span>
                          <span className="text-xs text-limestone-200/70">{t.estimator.hoursUnit}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 rounded-2xl border border-brass-500/30 bg-botanical-900 p-5">
                      <p className="text-xs font-medium text-limestone-200/80">
                        {t.estimator.budgetLabel}
                      </p>
                      <div className="mt-2 flex flex-wrap items-baseline gap-2">
                        <span className="font-display text-4xl font-semibold text-limestone-50 sm:text-5xl">
                          <NumberFlow
                            locales="en-US"
                            value={estimate.low}
                            format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
                          />
                        </span>
                        <span className="font-display text-2xl text-brass-500">–</span>
                        <span className="font-display text-4xl font-semibold text-limestone-50 sm:text-5xl">
                          <NumberFlow
                            locales="en-US"
                            value={estimate.high}
                            format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
                          />
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-brass-500 uppercase tracking-wider">
                        {estimate.isRecurring ? t.estimator.budgetPerMonth : t.estimator.budgetProject}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8">
                    <motion.button
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      transition={SPRING_TACTILE}
                      onClick={handleApplyScopeToForm}
                      className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-limestone-100 px-6 py-3.5 text-sm font-semibold text-botanical-950 hover:bg-white"
                    >
                      <span>{t.estimator.applyCta}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </motion.button>
                    <p className="mt-4 text-xs leading-relaxed text-limestone-200/65">
                      {t.estimator.disclaimer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Editorial Grounds Gallery */}
          <section id="grounds" className="py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.58, ease: EASE_EDITORIAL }}
                className="max-w-2xl"
              >
                <p className="text-xs font-semibold tracking-[0.2em] text-brass-600 uppercase">
                  {t.gallery.eyebrow}
                </p>
                <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-botanical-950 sm:text-4xl lg:text-5xl">
                  {t.gallery.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-600">
                  {t.gallery.subtitle}
                </p>
              </motion.div>

              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {t.gallery.cards.map((card, i) => (
                  <motion.article
                    key={card.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.56, delay: i * 0.08, ease: EASE_EDITORIAL }}
                    className="group overflow-hidden rounded-3xl border border-botanical-900/10 bg-white shadow-sm"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-botanical-950">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-5">
                      <span className="text-[11px] font-semibold tracking-[0.16em] text-brass-600 uppercase">
                        {card.tag}
                      </span>
                      <h3 className="font-display mt-1.5 text-xl font-semibold text-botanical-950">
                        {card.title}
                      </h3>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* Free Estimate & Direct Contact Section */}
          <section id="estimate" className="border-t border-botanical-900/10 bg-botanical-950 py-16 text-limestone-50 sm:py-24">
            <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-[0.2em] text-brass-500 uppercase">
                  {t.contact.eyebrow}
                </p>
                <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-limestone-50 sm:text-4xl lg:text-5xl">
                  {t.contact.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-limestone-200/80">
                  {t.contact.subtitle}
                </p>

                <div className="mt-8 space-y-5 rounded-3xl border border-limestone-200/15 bg-botanical-900/80 p-6">
                  <p className="text-xs font-semibold tracking-[0.16em] text-brass-500 uppercase">
                    {t.contact.directHeading}
                  </p>

                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brass-500" />
                    <div>
                      <p className="text-xs text-limestone-200/65">{t.contact.addressHeading}</p>
                      <p className="text-sm font-medium text-limestone-50">
                        10520 SW 41st Terrace, Miami, FL
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brass-500" />
                    <div>
                      <p className="text-xs text-limestone-200/65">{t.contact.phoneHeading}</p>
                      <a
                        href="tel:+17862916180"
                        className="text-sm font-semibold text-limestone-50 underline decoration-brass-500/50 underline-offset-4 hover:text-white"
                      >
                        (786) 291-6180
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brass-500" />
                    <div>
                      <p className="text-xs text-limestone-200/65">{t.contact.emailHeading}</p>
                      <a
                        href="mailto:arriagaslandscaping@gmail.com"
                        className="break-all text-sm font-medium text-limestone-50 underline decoration-brass-500/50 underline-offset-4 hover:text-white"
                      >
                        arriagaslandscaping@gmail.com
                      </a>
                    </div>
                  </div>

                  <p className="border-t border-limestone-200/12 pt-4 text-xs leading-relaxed text-limestone-200/75">
                    {t.contact.languageNote}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-3xl bg-limestone-50 p-6 text-ink-900 shadow-xl sm:p-8">
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.div
                        key="submitted"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                        className="py-6"
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-botanical-900 text-limestone-50">
                          <Check className="h-6 w-6" />
                        </div>
                        <h3 className="font-display mt-5 text-3xl font-semibold text-botanical-950">
                          {t.contact.form.submittedTitle}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
                          {t.contact.form.submittedBody}
                        </p>

                        <div className="mt-6 rounded-2xl border border-botanical-900/12 bg-limestone-100 p-4 text-sm text-botanical-950">
                          <p>
                            <strong>{t.contact.form.name}:</strong> {formName}
                          </p>
                          <p className="mt-1">
                            <strong>{t.contact.form.service}:</strong> {formService}
                          </p>
                          {formAddress && (
                            <p className="mt-1">
                              <strong>{t.contact.form.address}:</strong> {formAddress}
                            </p>
                          )}
                        </div>

                        <div className="mt-6 flex flex-wrap gap-3">
                          <a
                            href="tel:+17862916180"
                            className="tactile-btn inline-flex items-center gap-2 rounded-full bg-botanical-900 px-5 py-3 text-sm font-semibold text-limestone-50 hover:bg-botanical-800"
                          >
                            <Phone className="h-4 w-4 text-brass-500" />
                            <span>{t.contact.form.callNow}</span>
                          </a>
                          <a
                            href={mailtoHref}
                            className="tactile-btn inline-flex items-center gap-2 rounded-full border border-botanical-900/20 bg-white px-5 py-3 text-sm font-semibold text-botanical-950 hover:bg-limestone-100"
                          >
                            <Mail className="h-4 w-4 text-brass-600" />
                            <span>{t.contact.form.emailNow}</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => setSubmitted(false)}
                            className="tactile-btn cursor-pointer rounded-full px-4 py-3 text-sm font-medium text-ink-600 underline underline-offset-4 hover:text-botanical-950"
                          >
                            {t.contact.form.sendAnother}
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onSubmit={handleFormSubmit}
                        className="space-y-5"
                      >
                        <div className="grid gap-5 sm:grid-cols-2">
                          <div>
                            <label htmlFor="est-name" className="block text-xs font-semibold tracking-wide text-botanical-950 uppercase">
                              {t.contact.form.name} *
                            </label>
                            <input
                              id="est-name"
                              type="text"
                              required
                              value={formName}
                              onChange={(e) => setFormName(e.target.value)}
                              placeholder={t.contact.form.namePlaceholder}
                              className="mt-1.5 w-full rounded-xl border border-botanical-900/18 bg-white px-4 py-3 text-sm text-botanical-950 outline-none transition-colors focus:border-botanical-900"
                            />
                          </div>
                          <div>
                            <label htmlFor="est-phone" className="block text-xs font-semibold tracking-wide text-botanical-950 uppercase">
                              {t.contact.form.phone} *
                            </label>
                            <input
                              id="est-phone"
                              type="tel"
                              required
                              value={formPhone}
                              onChange={(e) => setFormPhone(e.target.value)}
                              placeholder={t.contact.form.phonePlaceholder}
                              className="mt-1.5 w-full rounded-xl border border-botanical-900/18 bg-white px-4 py-3 text-sm text-botanical-950 outline-none transition-colors focus:border-botanical-900"
                            />
                          </div>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                          <div>
                            <label htmlFor="est-email" className="block text-xs font-semibold tracking-wide text-botanical-950 uppercase">
                              {t.contact.form.email}
                            </label>
                            <input
                              id="est-email"
                              type="email"
                              value={formEmail}
                              onChange={(e) => setFormEmail(e.target.value)}
                              placeholder={t.contact.form.emailPlaceholder}
                              className="mt-1.5 w-full rounded-xl border border-botanical-900/18 bg-white px-4 py-3 text-sm text-botanical-950 outline-none transition-colors focus:border-botanical-900"
                            />
                          </div>
                          <div>
                            <label htmlFor="est-service" className="block text-xs font-semibold tracking-wide text-botanical-950 uppercase">
                              {t.contact.form.service}
                            </label>
                            <select
                              id="est-service"
                              value={formService}
                              onChange={(e) => setFormService(e.target.value)}
                              className="mt-1.5 w-full rounded-xl border border-botanical-900/18 bg-white px-4 py-3 text-sm text-botanical-950 outline-none transition-colors focus:border-botanical-900"
                            >
                              {t.services.map((s) => (
                                <option key={s.id} value={s.title}>
                                  {s.title}
                                </option>
                              ))}
                              {!t.services.some((s) => s.title === formService) && (
                                <option value={formService}>{formService}</option>
                              )}
                            </select>
                          </div>
                        </div>

                        <div>
                          <label htmlFor="est-address" className="block text-xs font-semibold tracking-wide text-botanical-950 uppercase">
                            {t.contact.form.address}
                          </label>
                          <input
                            id="est-address"
                            type="text"
                            value={formAddress}
                            onChange={(e) => setFormAddress(e.target.value)}
                            placeholder={t.contact.form.addressPlaceholder}
                            className="mt-1.5 w-full rounded-xl border border-botanical-900/18 bg-white px-4 py-3 text-sm text-botanical-950 outline-none transition-colors focus:border-botanical-900"
                          />
                        </div>

                        <div>
                          <label htmlFor="est-notes" className="block text-xs font-semibold tracking-wide text-botanical-950 uppercase">
                            {t.contact.form.notes}
                          </label>
                          <textarea
                            id="est-notes"
                            rows={4}
                            value={formNotes}
                            onChange={(e) => setFormNotes(e.target.value)}
                            placeholder={t.contact.form.notesPlaceholder}
                            className="mt-1.5 w-full rounded-xl border border-botanical-900/18 bg-white px-4 py-3 text-sm text-botanical-950 outline-none transition-colors focus:border-botanical-900"
                          />
                        </div>

                        <motion.button
                          type="submit"
                          whileHover={{ y: -1 }}
                          whileTap={{ scale: 0.98 }}
                          transition={SPRING_TACTILE}
                          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-botanical-900 px-6 py-4 text-sm font-semibold text-limestone-50 shadow-sm hover:bg-botanical-800 sm:w-auto"
                        >
                          <Send className="h-4 w-4 text-brass-500" />
                          <span>{t.contact.form.submit}</span>
                        </motion.button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-limestone-200/10 bg-botanical-950 py-10 text-limestone-200/75">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
            <div className="max-w-md">
              <p className="font-display text-xl font-semibold text-limestone-50">
                Arriaga Landscaping LLC
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-limestone-200/70">
                {t.footer.tagline}
              </p>
            </div>
            <div className="text-xs leading-relaxed md:text-right">
              <p>10520 SW 41st Terrace, Miami, FL · (786) 291-6180</p>
              <p className="mt-1 text-brass-500">{t.footer.bilingual}</p>
              <p className="mt-1 text-limestone-200/50">© 2026 {t.footer.rights}</p>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
