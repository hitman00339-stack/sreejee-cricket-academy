export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Fast (~400ms) diagonal cricket-bat-swing transition wipe */}
      <div
        className="sj-bat-wipe pointer-events-none fixed inset-0 z-[60] overflow-hidden"
        aria-hidden="true"
      >
        <div className="sj-bat-wipe-panel sj-bat-wipe-navy absolute -inset-x-[20%] inset-y-0" />
        <div className="sj-bat-wipe-panel sj-bat-wipe-orange absolute -inset-x-[20%] inset-y-0" />
      </div>
      <div className="animate-page-enter">{children}</div>
    </>
  );
}
