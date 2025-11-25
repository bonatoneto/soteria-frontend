import TechPreview from "@/components/About/Sections/Tech/TechPreview";
import GridContainer, { GridItem } from "@/components/GridContainer";
import MarqueeImages from "@/components/Marquee";

const clientLogos = [
  "/assets/clients_logos/v4_logo.png",
  "/assets/clients_logos/reviver_logo.png",
  "/assets/clients_logos/redebrasil_logo 1.png",
  "/assets/clients_logos/keune_logo.png",
  "/assets/clients_logos/gazin_logo.png",
  "/assets/clients_logos/fibrafort_logo.png",
  "/assets/clients_logos/chinagate_logo.png",
  "/assets/clients_logos/Campo incorporadora_Logo.png",
  "/assets/clients_logos/bm2_logo.png",
  "/assets/clients_logos/apet_logo.png",
  "/assets/clients_logos/ANGELUS_LOGO.png",
  "/assets/clients_logos/Aliter_logo.png",
];

export default function Clients() {
  return (
    <GridContainer rows={2} cols={6} textMiddle={false}>
      <GridItem rowStart={1} colStart={1} colEnd={3} className="self-end">
        <h3 className="relative right-2 text-lg-title leading-[95%] text-[#737373]">
          Clientes
        </h3>
      </GridItem>
      <GridItem
        rowStart={2}
        colStart={1}
        colEnd={7}
        className="flex items-center self-center"
      >
        <TechPreview logos={clientLogos.map((src) => ({ src, alt: "Cliente" }))} title="Clientes" uid="clientes"/>
      </GridItem>
    </GridContainer>
  );
}
