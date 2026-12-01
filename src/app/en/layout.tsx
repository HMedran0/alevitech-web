/**
 * Sección en inglés. El layout raíz declara <html lang="es-CO">; aquí se corrige a "en" antes de
 * pintar y se marca el contenido con lang="en" (ADR-006 explica por qué no se usa app/[lang]).
 */
export default function EnLayout({ children }: LayoutProps<"/en">) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.lang="en"' }} />
      <div lang="en">{children}</div>
    </>
  );
}
