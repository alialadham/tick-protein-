import Image from "next/image";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Renders a product's local cutout photo when available. Missing photos use a
 * clear temporary placeholder so the owner knows exactly what is needed.
 */
export function MissingProductImage({ className }: { className?: string }) {
  return (
    <div className={cn("flex h-full w-full items-center justify-center p-4", className)}>
      <div className="grid h-full min-h-28 w-full place-items-center rounded-xl border border-dashed border-line-strong bg-black/55 px-5 text-center shadow-inner">
        <p className="max-w-[14rem] text-sm font-extrabold uppercase leading-snug tracking-wide text-bone">
          Product image needed from the TICK owner
        </p>
      </div>
    </div>
  );
}

export function ProductImage({
  product,
  className,
  sizes = "(max-width: 640px) 80vw, 420px",
  priority = false,
  blend = true,
}: {
  product: Product;
  className?: string;
  sizes?: string;
  priority?: boolean;
  blend?: boolean;
}) {
  if (!product.image) {
    return <MissingProductImage />;
  }
  return (
    <Image
      src={product.image}
      alt={product.name}
      fill
      sizes={sizes}
      priority={priority}
      className={cn("object-contain drop-shadow-[0_28px_36px_rgba(0,0,0,0.68)]", blend && "mix-blend-multiply", className)}
    />
  );
}
