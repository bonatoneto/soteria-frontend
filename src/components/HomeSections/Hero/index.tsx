import GridContainer, { GridItem } from "@/components/GridContainer";
import { useDividers } from "@/contexts/DividersContext";
import { motion } from "framer-motion";

export default function Hero() {
  const { hasPlayedIntro } = useDividers();

  return (
    <GridContainer
      cover="https://prismic-videos.s3.us-east-2.amazonaws.com/soteria/Escada_10segundos.mp4"
      coverType="video"
      cols={12}
      rows={2}
      invert
      coverOpacity={1}
      visible={hasPlayedIntro}
    >
      <GridItem className="flex items-center col-span-9 lg:col-span-3 lg:col-start-3 mt-10">
        <motion.p
          className="text-rp-text leading-[120%] m-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: hasPlayedIntro ? 1 : 0 }}
          transition={{ duration: 0.8, ease: "easeInOut", delay: 0.2 }}
        >
          Somos uma consultoria boutique de transformação de negócios que combina
          profundidade estratégica, visão sistêmica, tecnologia, pessoas e
          ciência de dados para transformar a experiência entre as marcas e seus
          clientes, criando conexões autênticas e orquestrando a transição
          destas organizações para o futuro.
        </motion.p>
      </GridItem>
    </GridContainer>
  );
}
