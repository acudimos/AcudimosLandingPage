import { paymentLogos } from "@/data/payment/payment";
import Image from "next/image";

export function PaymentsBoard() {
  return (
    <section aria-labelledby="pagos" className="frame pb-28 lg:pb-40">
      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-2">
        <li data-reveal className="col-span-2 bg-butter p-6 lg:p-8 flex flex-col justify-between min-h-[160px]">
          <h2 id="pagos" className="text-head font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
            Pagas como prefieras
          </h2>
          <p className="mt-4 text-body text-ink">
            Tarjeta de crédito o débito, PSE, Nequi o un link de pago seguro.
          </p>
        </li>
        {paymentLogos.map((payment, index) => (
          <li
            key={payment.name}
            data-reveal
            style={{ "--d": `${(index + 1) * 60}ms` } as React.CSSProperties}
            className="bg-mist min-h-28 lg:min-h-52 flex items-center justify-center"
          >
            <Image
              src={payment.logo}
              alt={payment.name}
              width={payment.width * 2}
              height={payment.height * 2}
              className="h-11 lg:h-[72px] w-[70%] object-contain grayscale mix-blend-multiply"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
