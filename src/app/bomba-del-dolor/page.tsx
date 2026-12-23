import ServicePage, { generateMetadata as serviceMetadata } from "@/app/servicios/[categoria]/[servicio]/page";

// URL corta para los anuncios; el contenido sale de services.ts como el de los demás servicios.
const props = {
  params: Promise.resolve({ categoria: "medico-a-domicilio", servicio: "bomba-de-analgesia" }),
};

export const generateMetadata = async () => ({
  ...(await serviceMetadata(props)),
  description:
    "Un médico valora, instala, vigila y retira la bomba de analgesia en tu casa. Para dolor posoperatorio y otros casos. Con cita. Pide por WhatsApp.",
});

export default function BombaDelDolorPage() {
  return <ServicePage {...props} />;
}
