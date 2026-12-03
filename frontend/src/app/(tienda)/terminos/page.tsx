import type { Metadata } from "next";
import Link from "next/link";
import { tienda } from "@/lib/config";
import { formatoPrecio } from "@/lib/format";

export const metadata: Metadata = { title: "Términos y condiciones" };

// shortcut: plantilla base (Ley 1480 de 2011, Estatuto del Consumidor). Completa los datos de la tienda y hazla revisar por un abogado antes de lanzar.
export default function PaginaTerminos() {
  return (
    <article className="mx-auto max-w-2xl space-y-5 px-5 py-14 leading-relaxed text-cacao/80 md:px-8">
      <h1 className="font-serif text-4xl text-cacao">Términos y condiciones</h1>
      <p>
        Estos términos aplican a las compras en la tienda en línea de {tienda.nombre}. Al hacer un pedido aceptas estas condiciones, que
        se rigen por las leyes de Colombia, en especial la Ley 1480 de 2011 (Estatuto del Consumidor).
      </p>

      <h2 className="font-serif text-2xl text-cacao">Productos y precios</h2>
      <p>
        Los precios están en pesos colombianos e incluyen IVA. Las fotos son ilustrativas: el color puede variar un poco según tu pantalla.
        Las unidades disponibles son limitadas; el precio y la disponibilidad se confirman al aprobarse el pago.
      </p>

      <h2 className="font-serif text-2xl text-cacao">Pagos</h2>
      <p>
        Pagas en Wompi con PSE, Nequi, tarjeta de crédito o débito o Bancolombia. Tu pedido queda confirmado cuando Wompi aprueba el pago;
        si el pago es rechazado puedes intentarlo de nuevo desde la página de tu pedido. No vemos ni guardamos los datos de tu tarjeta o
        cuenta.
      </p>

      <h2 className="font-serif text-2xl text-cacao">Envíos</h2>
      <p>
        Enviamos a toda Colombia. El envío cuesta {formatoPrecio(tienda.envioFijo)} y es gratis en compras desde{" "}
        {formatoPrecio(tienda.envioGratisDesde)}. El pedido llega en 2 a 5 días hábiles después de aprobado el pago; cuando lo despachemos
        verás el número de guía en la página de tu pedido.
      </p>

      <h2 id="cambios" className="scroll-mt-32 font-serif text-2xl text-cacao">Cambios</h2>
      <p>
        Tienes 30 días calendario desde que recibes tu pedido para cambiar un producto por otra talla, color o referencia. El producto debe
        estar sin usar, con sus etiquetas y empaque original. Por higiene, el maquillaje y los productos de cuidado personal solo se
        cambian si están sellados. Si el cambio no es por un defecto, el envío de vuelta corre por tu cuenta.
      </p>

      <h2 id="retracto" className="scroll-mt-32 font-serif text-2xl text-cacao">Derecho de retracto</h2>
      <p>
        Como compraste a distancia, puedes arrepentirte de tu compra dentro de los 5 días hábiles siguientes a la entrega (artículo 47 de
        la Ley 1480 de 2011). Devuelve el producto en el mismo estado en que lo recibiste; los costos de envío de la devolución corren por
        tu cuenta. Te devolvemos todo el dinero pagado dentro de los 30 días calendario siguientes a tu solicitud, sin descuentos ni
        retenciones. La ley exceptúa del retracto, entre otros, los bienes de uso personal, como el maquillaje abierto.
      </p>

      <h2 id="reversion" className="scroll-mt-32 font-serif text-2xl text-cacao">Reversión del pago</h2>
      <p>
        Si pagaste con tarjeta, PSE u otro medio electrónico, puedes pedir que se reverse el pago (artículo 51 de la Ley 1480 de 2011 y
        Decreto 587 de 2016) cuando fuiste víctima de fraude, la operación no fue solicitada, el producto no te llegó, o llegó con defectos
        o distinto a lo que pediste. Tienes 5 días hábiles desde que conociste la situación: escríbenos y presenta la solicitud también
        ante el banco o la entidad con la que pagaste. Si el producto llegó, debes devolverlo.
      </p>

      <h2 className="font-serif text-2xl text-cacao">Garantía</h2>
      <p>
        Todos los productos tienen la garantía legal: si alguno llega con un defecto de fabricación, lo reparamos, lo cambiamos por uno
        igual o te devolvemos el dinero, sin costo para ti.
      </p>

      <h2 className="font-serif text-2xl text-cacao">Cuenta y datos personales</h2>
      <p>
        Puedes comprar sin crear una cuenta. Si la creas, cuida tu contraseña: eres responsable de lo que se haga con tu cuenta. El uso de
        tus datos se explica en la{" "}
        <Link href="/privacidad" className="underline underline-offset-2">política de tratamiento de datos personales</Link>.
      </p>

      <h2 className="font-serif text-2xl text-cacao">Peticiones, quejas y reclamos</h2>
      <p>
        Para cambios, retracto, reversión, garantía o cualquier reclamo, escríbenos por los canales de contacto de la tienda con tu número
        de pedido. Si no quedas conforme con nuestra respuesta, puedes acudir a la Superintendencia de Industria y Comercio.
      </p>

      <p className="rounded-2xl bg-blush/40 p-4 text-sm">
        Pendiente de completar por la tienda: razón social o nombre, NIT o cédula, dirección y correo de contacto. Revisa también las
        condiciones de cambios y envíos para que coincidan con cómo trabajas.
      </p>
    </article>
  );
}
