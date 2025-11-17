import Image from "next/image";

export default function View() {
  return (
    <div className="flex items-center justify-center bg-[#C6C4C4]" style={{ 
    }}>
      <div className="px-4 py-5 text-base text-black">View</div>
      <Image
        className="p-3.5 bg-black"
        src="/assets/icons/double-arrow.svg"
        alt="Double Arrow"
        width={20}
        height={20}
      />
    </div>
  );
}
