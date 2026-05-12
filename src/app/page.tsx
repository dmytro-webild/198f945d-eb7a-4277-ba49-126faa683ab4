"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { CheckCircle, Shield, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="small"
        sizing="largeSizeMediumTitles"
        background="floatingGradient"
        cardStyle="outline"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Início",
          id: "hero",
        },
        {
          name: "Processo",
          id: "about",
        },
        {
          name: "Serviços",
          id: "features",
        },
        {
          name: "Orçamento",
          id: "pricing",
        },
      ]}
      brandName="Disk Jardinagem"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "sparkles-gradient",
      }}
      title="Seu jardim começa em um processo bem feito"
      description="Venda, instalação e manutenção de gramados com transparência, técnica e cuidado do orçamento ao pós-serviço. Cada detalhe — do solo à entrega — é pensado para que o resultado dure bonito e saudável."
      imageSrc="http://img.b2bpic.net/free-photo/concentrated-gardeners-arranging-coniferous-plants-garden-man-woman-wearing-aprons-growing-small-thuja-greenhouse-selective-focus-commercial-gardening-activity-summer-concept_74855-12739.jpg?_wi=1"
      imageAlt="Profissionais cuidando de um gramado"
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Nosso compromisso com a excelência",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/happy-senior-couple-with-water-hose_23-2148256618.jpg",
          alt: "Equipe de jardinagem",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFive
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Instalação de Gramados",
          description: "Seleção criteriosa da grama ideal para o clima e tipo de solo, com instalação técnica para enraizamento rápido.",
          icon: CheckCircle,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/concentrated-gardener-growing-evergreen-plants-grey-haired-man-eyeglasses-wearing-blue-shirt-apron-caring-small-thujas-greenhouse-commercial-gardening-activity-summer-concept_74855-12740.jpg",
              imageAlt: "Instalação",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-man-watering-plants-with-sprinkler_23-2148396764.jpg",
              imageAlt: "Instalação",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/concentrated-gardeners-arranging-coniferous-plants-garden-man-woman-wearing-aprons-growing-small-thuja-greenhouse-selective-focus-commercial-gardening-activity-summer-concept_74855-12739.jpg?_wi=2",
          imageAlt: "lawn grass installation professional",
        },
        {
          title: "Preparação e Correção de Solo",
          description: "Analise técnica e correção de pH, garantindo que o solo tenha os nutrientes necessários para um jardim saudável e duradouro.",
          icon: Shield,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/overhead-view-male-gardener-digging-soil-with-hoe_23-2148165200.jpg",
              imageAlt: "Solo",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/plant-garden-still-life_23-2148128683.jpg",
              imageAlt: "Solo",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/happy-senior-couple-with-water-hose_23-2148256618.jpg",
          imageAlt: "lawn grass installation professional",
        },
        {
          title: "Manutenção Profissional",
          description: "Cuidado recorrente para manter a saúde e beleza do seu espaço, adaptado às necessidades específicas de cada cliente.",
          icon: Zap,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/composition-garden-tools_93675-131220.jpg",
              imageAlt: "Manutenção",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/female-gardener-cutting-plants-with-pruner-greenhouse-woman-working-garden-cropped-shot-gardening-job-concept_74855-12777.jpg",
              imageAlt: "Manutenção",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/women-working-greenhouse-with-green-trees_1157-30883.jpg?_wi=1",
          imageAlt: "lawn grass installation professional",
        },
      ]}
      title="Soluções completas para seu espaço"
      description="Do preparo técnico do solo à instalação final do seu gramado, nossa abordagem garante durabilidade e estética impecável."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardFive
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      plans={[
        {
          id: "residencial",
          tag: "Ideal para casas",
          price: "Sob consulta",
          period: "projeto",
          description: "Solução completa para jardins residenciais.",
          button: {
            text: "Solicitar Orçamento",
          },
          featuresTitle: "O que inclui:",
          features: [
            "Visita técnica",
            "Análise de solo",
            "Gramado premium",
            "Garantia técnica",
          ],
        },
        {
          id: "condominio",
          tag: "Ideal para administradores",
          price: "Sob consulta",
          period: "mensal",
          description: "Contrato de manutenção recorrente com relatórios.",
          button: {
            text: "Solicitar Orçamento",
          },
          featuresTitle: "O que inclui:",
          features: [
            "Visita técnica semanal",
            "Adubação trimestral",
            "Relatório de desempenho",
            "Suporte prioritário",
          ],
        },
      ]}
      title="Planos sob medida para cada necessidade"
      description="Escolha a solução que melhor se adapta à sua área, desde instalações pontuais até contratos de manutenção recorrente."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "15+",
          title: "Anos de experiência técnica",
          items: [
            "Equipe capacitada",
            "Técnicas modernas",
          ],
        },
        {
          id: "m2",
          value: "500+",
          title: "Projetos entregues com sucesso",
          items: [
            "Condomínios",
            "Empresas",
          ],
        },
        {
          id: "m3",
          value: "98%",
          title: "Índice de satisfação do cliente",
          items: [
            "Qualidade comprovada",
            "Resultado duradouro",
          ],
        },
      ]}
      title="Resultados que transformam ambientes"
      description="Mais do que jardinagem, entregamos valor, economia e beleza contínua."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Ricardo S.",
          role: "Morador",
          testimonial: "O jardim ficou impecável. A equipe foi muito profissional e transparente no orçamento.",
          imageSrc: "http://img.b2bpic.net/free-photo/women-working-greenhouse-with-green-trees_1157-30883.jpg?_wi=2",
        },
        {
          id: "2",
          name: "Ana M.",
          role: "Sindica",
          testimonial: "Finalmente uma empresa que realmente entende de solo e manutenção periódica. Recomendo muito.",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-young-woman-looking-digital-tablet_23-2147862761.jpg",
        },
        {
          id: "3",
          name: "Carlos T.",
          role: "Gestor Predial",
          testimonial: "A manutenção é pontual e o jardim nunca esteve tão saudável e bonito. Excelente trabalho.",
          imageSrc: "http://img.b2bpic.net/free-photo/adult-man-sitting-bench-learning_23-2148181511.jpg",
        },
        {
          id: "4",
          name: "Juliana F.",
          role: "Cliente Residencial",
          testimonial: "A equipe da Disk Jardinagem salvou meu gramado. O atendimento ao pós-venda é fenomenal.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-senior-man-garden_23-2148256666.jpg",
        },
        {
          id: "5",
          name: "Felipe K.",
          role: "Proprietário",
          testimonial: "Processo de instalação rápido, técnico e sem sujeira. Resultado incrível desde o primeiro dia.",
          imageSrc: "http://img.b2bpic.net/free-photo/gardening-beautiful-spring-flowers-with-garden-supplies_169016-1828.jpg",
        },
      ]}
      title="A confiança de quem cuida"
      description="Veja o que nossos parceiros e clientes dizem sobre nossa forma de trabalhar."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Como é feito o orçamento?",
          content: "Realizamos uma visita técnica para avaliar o solo e o espaço antes de propor qualquer solução.",
        },
        {
          id: "q2",
          title: "Vocês dão garantia?",
          content: "Sim, oferecemos garantia técnica sobre a instalação e suporte inicial após o serviço.",
        },
        {
          id: "q3",
          title: "Como funciona a manutenção recorrente?",
          content: "Criamos um cronograma personalizado de visitas e cuidados específicos para as necessidades do seu jardim.",
        },
      ]}
      title="Perguntas frequentes"
      description="Tire todas as suas dúvidas sobre nossos serviços e processos."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Entre em contato"
      title="Pronto para transformar seu jardim?"
      description="Solicite um orçamento sem compromisso e veja a diferença de um serviço profissional."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Disk Jardinagem"
      copyrightText="© 2025 Disk Jardinagem. Todos os direitos reservados."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
