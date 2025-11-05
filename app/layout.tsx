import '../styles/globals.css'
export const metadata = {
  title: 'ITGC Dashboard',
  description: 'Information Technology General Controls Dashboard'
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        {children}
      </body>
    </html>
  )
}
