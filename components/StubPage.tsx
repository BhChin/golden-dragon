/** Title-only page, until its content exists. */
export function StubPage({ title }: { title: string }) {
  return (
    <main className="grid min-h-screen items-end px-[6vw] pb-[7vh] pt-[18vh]">
      <h1 className="text-[clamp(44px,8.2vw,150px)] tracking-[-.045em]">{title}</h1>
    </main>
  );
}
