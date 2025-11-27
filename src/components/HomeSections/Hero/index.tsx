import GridContainer, { GridItem } from "@/components/GridContainer";
import { useDividers } from "@/contexts/DividersContext";
import { motion } from "framer-motion";

export default function Hero() {
  const { hasPlayedIntro } = useDividers();

  return (
    <GridContainer
      cover="/assets/bg-home.mp4"
      coverType="video"
      cols={12}
      rows={2}
      invert
      coverOpacity={1}
      visible={hasPlayedIntro}
    >
      <GridItem className="flex flex-col items-start col-span-9 lg:col-span-5 lg:col-start-3 mt-10">
        <motion.p
          className="text-rp-text leading-[120%] m-0 line-clamp-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: hasPlayedIntro ? 1 : 0 }}
          transition={{ duration: 0.4, ease: "easeInOut", delay: 1 }}
        >
          Somos uma consultoria boutique de transformação de
        </motion.p>

        <motion.p
          className="text-rp-text leading-[120%] m-0 line-clamp-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: hasPlayedIntro ? 1 : 0 }}
          transition={{ duration: 0.4, ease: "easeInOut", delay: 1 }}
        >
          negócios que combina profundidade estratégica, visão
        </motion.p>
        <motion.p
          className="text-rp-text leading-[120%] m-0 line-clamp-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: hasPlayedIntro ? 1 : 0 }}
          transition={{ duration: 0.4, ease: "easeInOut", delay: 1 }}
        >
          sistêmica, tecnologia, pessoas e ciência de dados para
        </motion.p>
        <motion.p
          className="text-rp-text leading-[120%] m-0 line-clamp-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: hasPlayedIntro ? 1 : 0 }}
          transition={{ duration: 0.4, ease: "easeInOut", delay: 1 }}
        >
          transformar a experiência entre as marcas e seus clientes
        </motion.p>
        <motion.p
          className="text-rp-text leading-[120%] m-0 line-clamp-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: hasPlayedIntro ? 1 : 0 }}
          transition={{ duration: 0.4, ease: "easeInOut", delay: 1 }}
        >
          criando conexões autênticas e orquestrando a transição
        </motion.p>
        <motion.p
          className="text-rp-text leading-[120%] m-0 line-clamp-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: hasPlayedIntro ? 1 : 0 }}
          transition={{ duration: 0.4, ease: "easeInOut", delay: 1 }}
        >
          destas organizações para o futuro.
        </motion.p>
      </GridItem>
    </GridContainer>
  );
}
