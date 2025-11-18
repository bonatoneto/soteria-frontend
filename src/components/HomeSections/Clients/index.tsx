import GridContainer, {
  GridItem,
} from "@/components/CasesPreview/GridContainer";
import MarqueeImages from "@/components/Marquee";

const clientLogos = [
  "/assets/logos/redebrasil_logo.svg",
  "/assets/logos/redebrasil_logo.svg",
  "/assets/logos/redebrasil_logo.svg",
  "/assets/logos/redebrasil_logo.svg",
  "/assets/logos/redebrasil_logo.svg",
  "/assets/logos/redebrasil_logo.svg",
  "/assets/logos/redebrasil_logo.svg",
  "/assets/logos/redebrasil_logo.svg",
];

export default function Clients() {
  return (
    <GridContainer rows={2} cols={6} textMiddle={false}>
      <GridItem rowStart={1} colStart={1} colEnd={3} className="self-end">
        <h3 className="text-[clamp(3.75rem,7rem,10rem)] leading-[clamp(3.75rem,7rem,10rem)] text-[#737373]">
          Clientes
        </h3>
      </GridItem>
      <GridItem
        rowStart={2}
        colStart={1}
        colEnd={7}
        className="flex items-center self-center"
      >
        <MarqueeImages images={clientLogos} speed={40} />
      </GridItem>
    </GridContainer>
  );
}
