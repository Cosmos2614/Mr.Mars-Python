importScripts('./vendor/pyodide/pyodide.js')

const engine = loadPyodide({
  indexURL: new URL('./vendor/pyodide/', self.location.href).href,
}).then(async python => {
  await python.loadPackage('sqlite3')
  return python
})

self.onmessage = async ({data: {source, inputs}}) => {
  let python
  try {
    python = await engine
  } catch {
    postMessage({type:'load-error'})
    return
  }
  postMessage({type:'running'})
  let remaining = 12000
  const write = text => {
    const chunk = text.slice(0, remaining)
    remaining -= chunk.length
    if (chunk) postMessage({type:'output', text:chunk})
  }
  python.setStdout({batched: line => write(line+'\n')})
  python.setStderr({batched: line => write(line+'\n')})
  python.setStdin({stdin: () => inputs.shift() ?? null, isatty:false})
  const globals = python.toPy({__name__:'__main__'})
  try {
    const result = await python.runPythonAsync(source, {globals})
    result?.destroy?.()
    postMessage({type:'done'})
  } catch (error) {
    write(String(error)+'\n')
    postMessage({type:'error'})
  } finally {
    globals.destroy()
  }
}
