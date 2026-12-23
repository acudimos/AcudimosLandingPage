import { whatsappLink } from "@/lib/whatsapp";

const tones = {
  terra: "bg-terra text-ink hover:bg-ink hover:text-ground focus-visible:bg-ink focus-visible:text-ground",
  ink: "bg-ink text-ground hover:bg-terra hover:text-ink focus-visible:bg-terra focus-visible:text-ink",
  inkOnTerra: "bg-ink text-ground hover:bg-ground hover:text-ink focus-visible:bg-ground focus-visible:text-ink",
};

/** Botón a WhatsApp con la punta del techo del logo. */
export function WhatsappButton({
  message,
  children,
  tone = "terra",
  className = "",
}: {
  message: string;
  children: React.ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      data-gtag-conversion="whatsapp"
      className={`btn-wpp btn-roof inline-flex items-center pl-6 py-3.5 text-body font-medium transition-colors duration-150 outline-none active:translate-y-px ${tones[tone]} ${className}`}
    >
      {children}
    </a>
  );
}
