export default function TapToCall() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <a href="tel:+15199368116"
        className="flex items-center justify-center gap-2 w-full py-4 bg-brand-rose text-brand-dark font-oswald font-semibold text-lg tracking-wider uppercase">
        📞 Tap to Call — (519) 936-8116
      </a>
    </div>
  )
}
