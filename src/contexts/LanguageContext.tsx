"use client";

import React, { createContext, useContext, ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getLanguageFromPath, localizePath, SiteLanguage } from "@/lib/localizedRoutes";

type Language = SiteLanguage;

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const language = getLanguageFromPath(pathname);
  const setLanguage = (nextLanguage: Language) => {
    const nextPath = localizePath(pathname, nextLanguage);
    if (nextPath !== pathname) navigate(`${nextPath}${search}${hash}`);
  };

  const t = (path: string) => translate(language, path);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within a LanguageProvider");
  return context;
};

export const translate = (language: Language, path: string): string => {
  let current: unknown = translations[language];
  for (const key of path.split(".")) {
    if (typeof current !== "object" || current === null || !(key in current)) return path;
    current = (current as Record<string, unknown>)[key];
  }
  return typeof current === "string" ? current : path;
};

const translations = {
  pt: {
    nav: {
      home: "HOME", apartments: "ACOMODAÇÕES", restaurant: "RESTAURANTE", leisure: "LAZER",
      gallery: "GALERIA", blog: "BLOG", contacts: "CONTACTOS", about: "SOBRE NÓS", book: "RESERVAR",
    },
    hero: { title: "Residencial Paraíso Bilene", subtitle: "O seu refúgio de luxo a apenas 2 minutos da lagoa." },
    search: {
      checkin: "Check-in", checkout: "Check-out", type: "Acomodação", placeholder: "Escolha o tipo",
      button: "Verificar", t1: "Casa T1", t2: "Casa T2", room: "Quarto Suite",
      error_dates: "Por favor, selecione datas válidas de check-in e check-out.",
    },
    home: {
      accommodations: "Nossas Acomodações",
      features: {
        design: "Design Moderno", designDesc: "Espaços decorados com elegância e equipados para o seu conforto total.",
        kitchen: "Cozinha Completa", kitchenDesc: "Liberdade total para preparar as suas refeições com equipamentos de qualidade.",
        leisure: "Lazer & Piscina", leisureDesc: "Desfrute da nossa piscina e áreas de convívio exclusivas para hóspedes.",
        restaurant: "Restaurante", restaurantDesc: "Saboreie o melhor da gastronomia local com pratos frescos e autênticos.",
      },
      testimonials: "O que dizem os nossos hóspedes", blog: "Experiências Memoráveis",
      blogDesc: "Descubra o que o Bilene tem de melhor para oferecer.",
      galleryTitle: "Um vislumbre do paraíso", galleryLink: "Ver Galeria Completa",
    },
    restaurant: {
      title: "Restaurante Paraíso", subtitle: "Sabores autênticos com vista para a piscina",
      ambience: "Um Ambiente Único",
      description: "O nosso restaurante oferece uma experiência gastronómica que combina a tradição moçambicana com toques contemporâneos. Localizado estrategicamente junto à piscina, é o local ideal para refeições relaxadas.",
      specialties: "As Nossas Especialidades",
      menu: {
        seafood: "Frutos do Mar", seafoodDesc: "Camarões, lulas e peixe fresco capturado diariamente na nossa costa.",
        traditional: "Pratos Tradicionais", traditionalDesc: "A famosa matapa e arroz de coco preparados com receitas ancestrais.",
        drinks: "Cocktails & Vinhos", drinksDesc: "Uma seleção premium para acompanhar os seus momentos de lazer.",
      },
      experience: "Experiência Gourmet", hours: "Horário", breakfast: "Pequeno-almoço: 07h - 10h",
      lunchDinner: "Almoço e Jantar: 12h - 22h", location: "Localização",
      groundFloor: "Piso Térreo, junto à piscina principal.", reserveTitle: "Deseja reservar uma mesa?",
      reserveText: "Garanta o seu lugar para uma noite inesquecível com a melhor vista do Bilene.", reserveButton: "Reservar Mesa",
    },
    accommodations: {
      title: "Acomodações", subtitle: "Conforto absoluto a 2 minutos da praia", couple: "Ideal para Casais",
      t1Description: "Um refúgio moderno e acolhedor com um quarto privativo. Este espaço foi desenhado para oferecer privacidade e conforto, com acabamentos de qualidade e uma atmosfera relaxante.",
      t2Ideal: "Perfeito para Famílias",
      t2Description: "Espaço e conveniência para o seu grupo com dois quartos amplos. Com uma sala de estar generosa e cozinha equipada, é a escolha ideal para quem não abdica de estar em família.",
      suiteIdeal: "Económico & Confortável",
      suiteDescription: "A opção perfeita para estadias curtas ou viajantes individuais. Um quarto suite moderno com todo o conforto essencial para uma noite tranquila no Bilene.",
      airConditioning: "Ar Condicionado", freeWifi: "Wi-Fi Grátis", smartTv: "Smart TV", oneBedroom: "1 Quarto",
      upToFour: "Até 4 Adultos", fullKitchen: "Cozinha Completa", twoBedrooms: "2 Quartos", bathroom: "Casa de Banho",
      doubleBed: "Cama de Casal", privateBathroom: "WC Privativo", bookT1: "Reservar Casa T1",
      bookT2: "Reservar Casa T2", bookSuite: "Reservar Quarto", services: "Serviços Incluídos",
      pool: "Piscina Comum", poolDescription: "Área de lazer exclusiva para relaxar após a praia.",
      security: "Segurança 24h", securityDescription: "Tranquilidade garantida com vigilância permanente.",
      parking: "Estacionamento", parkingDescription: "Lugar reservado e seguro dentro da propriedade.",
      hospitality: "Hospitalidade", hospitalityDescription: "Equipa dedicada para uma estadia inesquecível.",
    },
    leisure: {
      title: "Lazer & Bem-Estar", subtitle: "Espaços desenhados para o seu relaxamento total",
      experience: "Experiências Únicas", sectionTitle: "Diversão & Relaxamento",
      description: "Desde o nosso bar exclusivo até à área de discoteca para eventos especiais, oferecemos uma variedade de espaços para tornar a sua estadia inesquecível.",
      music: "Eventos & Música", bar: "Bar & Lounge", ctaTitle: "O seu momento de paz espera por si",
      ctaDescription: "Na Residencial Paraíso Bilene, o lazer é levado a sério. Venha descobrir os nossos recantos favoritos.",
      ctaButton: "Reservar Estadia",
    },
    gallery: {
      title: "Explore o Paraíso", subtitle: "Conheça cada detalhe do nosso espaço através das nossas lentes",
      photos: "Galeria de Fotos", location: "Localização & Street View", close: "Fechar imagem",
      previous: "Imagem anterior", next: "Imagem seguinte",
      images: {
        property: "Residencial Paraíso", front: "Vista Frontal", nightclub: "Discoteca", art: "Detalhes Artísticos",
        courtyard: "Pátio", apartmentT1: "Apartamento T1", balcony: "Varanda", interior: "Interior RPB",
        restaurant: "Restaurante", leisure: "Área de Lazer", daylightCourtyard: "Pátio de Dia",
        sideEntrance: "Entrada Lateral", beach: "Praia do Bilene",
      },
    },
    contacts: {
      title: "Contactos", subtitle: "Estamos aqui para ajudá-lo a planear a sua estadia perfeita",
      messageTitle: "Envie-nos uma Mensagem", fullName: "Nome Completo", email: "Email", subject: "Assunto",
      message: "Mensagem", namePlaceholder: "Ex: João Silva", subjectPlaceholder: "Ex: Reserva para Agosto",
      messagePlaceholder: "Como podemos ajudar?", send: "Enviar Mensagem", sending: "Enviando...",
      validationName: "O nome deve ter pelo menos 2 caracteres.", validationEmail: "Email inválido.",
      validationSubject: "O assunto deve ter pelo menos 5 caracteres.", validationMessage: "A mensagem deve ter pelo menos 10 caracteres.",
      sent: "Mensagem enviada com sucesso! Entraremos em contacto em breve.", sendError: "Ocorreu um erro ao enviar a mensagem. Por favor, tente novamente.",
      whatsappMessage: "Olá! Gostaria de saber mais sobre a disponibilidade e reservas na Residencial Paraíso Bilene.",
      info: "Informações", phones: "Telefones", location: "Localização", address: "Praia do Bilene, Gaza, Moçambique",
      hours: "Horário", checkinCheckout: "Check-in: 14h | Check-out: 11h", whatsapp: "Contactar via WhatsApp",
      faq: "Perguntas Frequentes", distanceQuestion: "Qual é a distância da praia?",
      distanceAnswer: "Estamos localizados a apenas 2 minutos de carro da praia principal do Bilene, oferecendo um equilíbrio perfeito entre proximidade e tranquilidade.",
      kitchenQuestion: "Os apartamentos têm cozinha?",
      kitchenAnswer: "Sim, todos os nossos apartamentos (T1 e T2) possuem cozinhas totalmente equipadas com fogão, frigorífico e utensílios básicos para a sua conveniência.",
      parkingQuestion: "Existe estacionamento seguro?",
      parkingAnswer: "Sim, oferecemos estacionamento privado e seguro dentro do recinto da Residencial, com vigilância 24 horas.",
      poolQuestion: "A piscina é comum ou privada?",
      poolAnswer: "A piscina é uma área de lazer comum, exclusiva para os hóspedes da Residencial Paraíso Bilene.",
    },
    about: {
      title: "Sobre Nós", subtitle: "Conheça a história por trás da Residencial Paraíso Bilene",
      mission: "A Nossa Missão",
      paragraphOne: "A Residencial Paraíso Bilene nasceu do sonho de criar um espaço onde famílias e casais possam desfrutar da beleza natural da Praia do Bilene com todo o conforto moderno.",
      paragraphTwo: "Situados a apenas 2 minutos de carro da praia, oferecemos apartamentos T1 e T2 totalmente equipados, num ambiente seguro e acolhedor. O nosso compromisso é com a sua tranquilidade e satisfação.",
      hospitality: "Hospitalidade Moçambicana", comfort: "Conforto Moderno", security: "Segurança 24h", location: "Localização Privilegiada",
      passion: "Paixão", passionDescription: "Cada detalhe é pensado para que a sua estadia seja memorável.",
      quality: "Qualidade", qualityDescription: "Apartamentos modernos que superam as expectativas.",
      trust: "Confiança", trustDescription: "Vigilância 24 horas para a sua total tranquilidade.",
      dedication: "Dedicação", dedicationDescription: "Uma equipa focada em tornar cada momento especial.",
      ctaTitle: "Pronto para viver esta experiência?",
      ctaDescription: "Estamos à sua espera para lhe proporcionar os melhores dias na Praia do Bilene.", ctaButton: "Falar com a Equipa",
    },
    blog: {
      title: "Blog do Paraíso", subtitle: "Dicas e experiências para tornar a sua estadia inesquecível",
      experience: "Experiência Bilene", readDuration: "Leitura de 3 min", readMore: "Ler Mais",
      ctaTitle: "Quer receber mais dicas do Bilene?",
      ctaDescription: "Siga-nos nas redes sociais ou entre em contacto para planearmos as suas atividades durante a estadia.",
      back: "Voltar ao Blog", date: "15 de Março, 2024", author: "Equipa Paraíso", authorRole: "Especialistas em Lazer",
      likeTitle: "Gostou deste artigo?", likeDescription: "Partilhe com os seus amigos ou reserve já a sua estadia para viver estas experiências pessoalmente.",
      reserve: "Reservar Agora", contactTeam: "Falar com a Equipa",
    },
    common: {
      readMore: "Ler Mais", toggleMenu: "Abrir menu", photo: "Foto", goToPhoto: "Ir para a foto",
      backHome: "Voltar ao Início", pageNotFound: "Página não encontrada", shareArticle: "Partilhar artigo",
    },
    layout: { whatsappLabel: "Contactar via WhatsApp", reserveNow: "Reservar Agora" },
    footer: {
      description: "O seu refúgio de luxo na Praia do Bilene. Apartamentos T1 e T2 totalmente equipados a apenas 2 minutos da praia.",
      navigation: "Navegação", contact: "Contacto", copyright: "Todos os direitos reservados.",
    },
  },
  en: {
    nav: {
      home: "HOME", apartments: "ACCOMMODATIONS", restaurant: "RESTAURANT", leisure: "LEISURE",
      gallery: "GALLERY", blog: "BLOG", contacts: "CONTACT", about: "ABOUT US", book: "BOOK NOW",
    },
    hero: { title: "Residencial Paraíso Bilene", subtitle: "Your luxury retreat just 2 minutes from the lagoon." },
    search: {
      checkin: "Check-in", checkout: "Check-out", type: "Accommodation", placeholder: "Choose type",
      button: "Check availability", t1: "T1 House", t2: "T2 House", room: "Suite Room",
      error_dates: "Please choose valid check-in and check-out dates.",
    },
    home: {
      accommodations: "Our Accommodations",
      features: {
        design: "Modern Design", designDesc: "Elegantly decorated spaces equipped for your total comfort.",
        kitchen: "Fully Equipped Kitchen", kitchenDesc: "Enjoy the freedom to prepare meals with quality appliances.",
        leisure: "Leisure & Pool", leisureDesc: "Enjoy our pool and exclusive guest lounge areas.",
        restaurant: "Restaurant", restaurantDesc: "Savour the best of local cuisine with fresh, authentic dishes.",
      },
      testimonials: "What our guests say", blog: "Memorable Experiences",
      blogDesc: "Discover the best that Bilene has to offer.", galleryTitle: "A glimpse of paradise", galleryLink: "View the full gallery",
    },
    restaurant: {
      title: "Paraíso Restaurant", subtitle: "Authentic flavours with a poolside view",
      ambience: "A Unique Atmosphere",
      description: "Our restaurant offers a dining experience that combines Mozambican traditions with contemporary touches. Ideally located beside the pool, it is the perfect place for a relaxed meal.",
      specialties: "Our Specialties",
      menu: {
        seafood: "Seafood", seafoodDesc: "Shrimp, squid and fresh fish caught daily along our coast.",
        traditional: "Traditional Dishes", traditionalDesc: "Famous matapa and coconut rice prepared using time-honoured recipes.",
        drinks: "Cocktails & Wine", drinksDesc: "A premium selection to accompany your moments of leisure.",
      },
      experience: "Gourmet Experience", hours: "Opening Hours", breakfast: "Breakfast: 7 am – 10 am",
      lunchDinner: "Lunch & Dinner: 12 pm – 10 pm", location: "Location",
      groundFloor: "Ground floor, beside the main swimming pool.", reserveTitle: "Would you like to book a table?",
      reserveText: "Reserve your place for an unforgettable evening with Bilene's finest view.", reserveButton: "Book a Table",
    },
    accommodations: {
      title: "Accommodations", subtitle: "Absolute comfort just 2 minutes from the beach", couple: "Ideal for Couples",
      t1Description: "A modern, welcoming retreat with a private bedroom. Designed for privacy and comfort, it features quality finishes and a relaxing atmosphere.",
      t2Ideal: "Perfect for Families",
      t2Description: "Space and convenience for your group, with two spacious bedrooms. A generous living room and equipped kitchen make it ideal for a family stay.",
      suiteIdeal: "Affordable & Comfortable",
      suiteDescription: "The perfect choice for short stays or solo travellers. This modern suite has all the essentials for a restful night in Bilene.",
      airConditioning: "Air Conditioning", freeWifi: "Free Wi-Fi", smartTv: "Smart TV", oneBedroom: "1 Bedroom",
      upToFour: "Up to 4 Adults", fullKitchen: "Fully Equipped Kitchen", twoBedrooms: "2 Bedrooms", bathroom: "Bathroom",
      doubleBed: "Double Bed", privateBathroom: "Private Bathroom", bookT1: "Book T1 House",
      bookT2: "Book T2 House", bookSuite: "Book the Suite", services: "Included Services",
      pool: "Shared Swimming Pool", poolDescription: "An exclusive leisure area to unwind after the beach.",
      security: "24-Hour Security", securityDescription: "Enjoy peace of mind with security on site around the clock.",
      parking: "Parking", parkingDescription: "A reserved, secure parking space within the property.",
      hospitality: "Hospitality", hospitalityDescription: "A dedicated team to make your stay unforgettable.",
    },
    leisure: {
      title: "Leisure & Wellbeing", subtitle: "Spaces designed for complete relaxation",
      experience: "Unique Experiences", sectionTitle: "Fun & Relaxation",
      description: "From our exclusive bar to the nightclub for special events, we offer a variety of spaces to make your stay unforgettable.",
      music: "Events & Music", bar: "Bar & Lounge", ctaTitle: "Your moment of peace is waiting",
      ctaDescription: "At Residencial Paraíso Bilene, leisure matters. Come and discover our favourite spots.",
      ctaButton: "Book Your Stay",
    },
    gallery: {
      title: "Explore Paradise", subtitle: "Discover every detail of our property through our lens",
      photos: "Photo Gallery", location: "Location & Street View", close: "Close image",
      previous: "Previous image", next: "Next image",
      images: {
        property: "Residencial Paraíso", front: "Front View", nightclub: "Nightclub", art: "Artistic Details",
        courtyard: "Courtyard", apartmentT1: "T1 Apartment", balcony: "Balcony", interior: "RPB Interior",
        restaurant: "Restaurant", leisure: "Leisure Area", daylightCourtyard: "Courtyard by Day",
        sideEntrance: "Side Entrance", beach: "Bilene Beach",
      },
    },
    contacts: {
      title: "Contact", subtitle: "We are here to help you plan your perfect stay",
      messageTitle: "Send Us a Message", fullName: "Full Name", email: "Email", subject: "Subject",
      message: "Message", namePlaceholder: "e.g. John Smith", subjectPlaceholder: "e.g. Booking for August",
      messagePlaceholder: "How can we help?", send: "Send Message", sending: "Sending...",
      validationName: "Name must contain at least 2 characters.", validationEmail: "Please enter a valid email address.",
      validationSubject: "Subject must contain at least 5 characters.", validationMessage: "Message must contain at least 10 characters.",
      sent: "Message sent successfully! We will be in touch soon.", sendError: "There was an error sending your message. Please try again.",
      whatsappMessage: "Hello! I would like to know more about availability and bookings at Residencial Paraíso Bilene.",
      info: "Information", phones: "Phone Numbers", location: "Location", address: "Bilene Beach, Gaza, Mozambique",
      hours: "Check-in & Check-out", checkinCheckout: "Check-in: 2 pm | Check-out: 11 am", whatsapp: "Contact us on WhatsApp",
      faq: "Frequently Asked Questions", distanceQuestion: "How far is the beach?",
      distanceAnswer: "We are just a 2-minute drive from Bilene's main beach, offering the perfect balance of convenience and tranquillity.",
      kitchenQuestion: "Do the apartments have a kitchen?",
      kitchenAnswer: "Yes. All our T1 and T2 apartments have fully equipped kitchens with a stove, refrigerator and essential utensils.",
      parkingQuestion: "Is secure parking available?",
      parkingAnswer: "Yes. We offer private, secure parking within the property, monitored around the clock.",
      poolQuestion: "Is the swimming pool shared or private?",
      poolAnswer: "The pool is a shared leisure area reserved exclusively for guests of Residencial Paraíso Bilene.",
    },
    about: {
      title: "About Us", subtitle: "Discover the story behind Residencial Paraíso Bilene",
      mission: "Our Mission",
      paragraphOne: "Residencial Paraíso Bilene was born from a dream to create a place where families and couples can enjoy the natural beauty of Bilene Beach with every modern comfort.",
      paragraphTwo: "Just a 2-minute drive from the beach, we offer fully equipped T1 and T2 apartments in a safe and welcoming setting. Your peace of mind and satisfaction are our commitment.",
      hospitality: "Mozambican Hospitality", comfort: "Modern Comfort", security: "24-Hour Security", location: "Prime Location",
      passion: "Passion", passionDescription: "Every detail is considered to make your stay memorable.",
      quality: "Quality", qualityDescription: "Modern apartments designed to exceed expectations.",
      trust: "Peace of Mind", trustDescription: "24-hour security for your complete peace of mind.",
      dedication: "Dedication", dedicationDescription: "A team committed to making every moment special.",
      ctaTitle: "Ready to experience it for yourself?",
      ctaDescription: "We look forward to giving you your best days at Bilene Beach.", ctaButton: "Talk to Our Team",
    },
    blog: {
      title: "Paraíso Journal", subtitle: "Tips and experiences to make your stay unforgettable",
      experience: "The Bilene Experience", readDuration: "3-minute read", readMore: "Read More",
      ctaTitle: "Would you like more Bilene tips?",
      ctaDescription: "Follow us on social media or get in touch to plan activities for your stay.",
      back: "Back to the Blog", date: "March 15, 2024", author: "The Paraíso Team", authorRole: "Leisure Specialists",
      likeTitle: "Enjoyed this article?", likeDescription: "Share it with friends or book your stay to experience it all for yourself.",
      reserve: "Book Now", contactTeam: "Talk to Our Team",
    },
    common: {
      readMore: "Read More", toggleMenu: "Open menu", photo: "Photo", goToPhoto: "Go to photo",
      backHome: "Back to Home", pageNotFound: "Page not found", shareArticle: "Share article",
    },
    layout: { whatsappLabel: "Contact us on WhatsApp", reserveNow: "Book Now" },
    footer: {
      description: "Your luxury retreat at Bilene Beach. Fully equipped T1 and T2 apartments just 2 minutes from the beach.",
      navigation: "Navigation", contact: "Contact", copyright: "All rights reserved.",
    },
  },
};