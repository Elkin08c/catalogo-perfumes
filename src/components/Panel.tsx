import type { ReactNode } from "react";
import { Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useEsCelular } from "@/hooks/use-medida";
import { cn } from "@/lib/utils";

/**
 * Panel de filtros / favoritos.
 * En computadora sale por la derecha; en el celular es una hoja que sube desde abajo
 * y se cierra arrastrándola hacia abajo, como en las apps (Vaul).
 */
export function Panel({
  abierto, cambiar, titulo, descripcion, descripcionOculta = false, pie, pieClassName, children,
}: {
  abierto: boolean;
  cambiar: (v: boolean) => void;
  titulo: string;
  descripcion: string;
  descripcionOculta?: boolean;
  pie?: ReactNode;
  pieClassName?: string;
  children: ReactNode;
}) {
  const celular = useEsCelular();
  const cabeza = "border-b border-border px-6 py-5 text-left";
  const tituloClase = "condensada text-2xl font-extrabold";
  const desc = cn(descripcionOculta && "sr-only");
  const piso = cn("gap-2.5 border-t border-border px-6 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))]", pieClassName);

  if (celular) {
    return (
      <Drawer open={abierto} onOpenChange={cambiar}>
        <DrawerContent className="gap-0 rounded-t-3xl border-0 bg-white data-[vaul-drawer-direction=bottom]:max-h-[90dvh] data-[vaul-drawer-direction=bottom]:rounded-t-3xl">
          <DrawerHeader className={cn(cabeza, "pt-3")}>
            <DrawerTitle className={tituloClase}>{titulo}</DrawerTitle>
            <DrawerDescription className={desc}>{descripcion}</DrawerDescription>
          </DrawerHeader>
          {children}
          {pie && <DrawerFooter className={cn(piso, "mt-0")}>{pie}</DrawerFooter>}
        </DrawerContent>
      </Drawer>
    );
  }
  return (
    <Sheet open={abierto} onOpenChange={cambiar}>
      <SheetContent side="right" className="w-[min(440px,100vw)]! max-w-none! gap-0 rounded-l-3xl bg-white p-0">
        <SheetHeader className={cabeza}>
          <SheetTitle className={tituloClase}>{titulo}</SheetTitle>
          <SheetDescription className={desc}>{descripcion}</SheetDescription>
        </SheetHeader>
        {children}
        {pie && <SheetFooter className={piso}>{pie}</SheetFooter>}
      </SheetContent>
    </Sheet>
  );
}
