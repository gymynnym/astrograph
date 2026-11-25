import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { Workflow } from 'lucide-react'

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFound,
})

function RootLayout() {
  return (
    <>
      <header className="border-b bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center px-5 sm:px-8">
          <Link to="/" className="inline-flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Workflow aria-hidden="true" className="size-4" />
            </span>
            Astrograph
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-5 py-9 sm:px-8 sm:py-12">
        <Outlet />
      </main>
    </>
  )
}

function NotFound() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">페이지를 찾을 수 없습니다</h1>
      <Link to="/" className="text-primary underline underline-offset-4">
        워크플로로 돌아가기
      </Link>
    </div>
  )
}
