type CodeExample = {
  title: string
  description: string
  code: string
}

function CodeExamples({ heading = "Ví dụ sử dụng", examples }: { heading?: string; examples: CodeExample[] }) {
  return (
    <section aria-labelledby="code-examples-heading" className="mt-14">
      <div className="mb-5">
        <h2 id="code-examples-heading" className="text-xl font-semibold tracking-tight">{heading}</h2>
        <p className="mt-1 text-sm text-muted-foreground">Các mẫu dưới đây minh họa những cách dùng thường gặp trong ứng dụng.</p>
      </div>
      <div className="grid gap-4">
        {examples.map((example) => (
          <article key={example.title} className="overflow-hidden rounded-xl border border-border">
            <div className="border-b border-border px-5 py-3">
              <h3 className="text-sm font-medium">{example.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{example.description}</p>
            </div>
            <pre className="overflow-x-auto bg-muted/20 p-5 text-sm leading-6"><code>{example.code}</code></pre>
          </article>
        ))}
      </div>
    </section>
  )
}

export { CodeExamples, type CodeExample }
