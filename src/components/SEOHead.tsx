import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
}

const SEOHead: React.FC<SEOHeadProps> = ({
  title = "Recepcionista IA para Clínicas en Perú y LATAM | Alef Company",
  description = "Alef Company ofrece la recepcionista de inteligencia artificial líder para clínicas en Perú y Latinoamérica. Automatiza citas 24/7, reduce inasistencias y mejora la experiencia del paciente. Solicita una demo gratuita hoy mismo.",
  keywords = "recepcionista IA para clínicas, recepcionista IA en Perú, recepcionista virtual en Perú, automatización de citas médicas, recepcionista IA LATAM, clínica médica, automatización médica, IA médica, agendamiento automático, WhatsApp médico, optimización clínica, recepción 24/7, chatbot médico, gestión de pacientes, citas automáticas, clínica dental, dermatología, cirugía plástica, medicina estética",
  image = "/images/alef-logo-full.png",
  url = "https://alefcompany.com",
  type = "website"
}) => {
  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content="index, follow" />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />
      
      {/* Canonical URL */}
      <link rel="canonical" href={url} />
    </Helmet>
  );
};

export default SEOHead; 