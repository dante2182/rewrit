import SocialLinks from './SocialLinks'

export default function Footer() {
  return (
    <footer className="w-full border-t border-border">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-6 text-sm text-muted-foreground">
        <p>© REWRIT. Todos los derechos reservados.</p>
        <SocialLinks />
      </div>
    </footer>
  )
}
