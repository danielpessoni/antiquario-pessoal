export function stripJsonComments(raw: string): string {
  const output: string[] = []
  let inString = false
  let escaped = false
  let pendingCommaIndex: number | null = null

  for (let index = 0; index < raw.length; index += 1) {
    const char = raw[index]

    if (inString) {
      output.push(char)
      if (escaped) {
        escaped = false
      } else if (char === '\\') {
        escaped = true
      } else if (char === '"') {
        inString = false
      }
      continue
    }

    if (char === '"') {
      pendingCommaIndex = null
      inString = true
      output.push(char)
      continue
    }

    if (char === '/' && raw[index + 1] === '/') {
      index += 2
      while (index < raw.length && raw[index] !== '\n' && raw[index] !== '\r') {
        index += 1
      }
      if (index < raw.length) {
        output.push(raw[index])
      }
      continue
    }

    if (char === '/' && raw[index + 1] === '*') {
      index += 2
      while (index < raw.length && !(raw[index] === '*' && raw[index + 1] === '/')) {
        index += 1
      }
      index += 1
      continue
    }

    if (char === ',') {
      pendingCommaIndex = output.length
      output.push(char)
      continue
    }

    if (char === '}' || char === ']') {
      if (pendingCommaIndex !== null) {
        output.splice(pendingCommaIndex, 1)
      }
      pendingCommaIndex = null
      output.push(char)
      continue
    }

    if (/\s/.test(char)) {
      output.push(char)
      continue
    }

    pendingCommaIndex = null
    output.push(char)
  }

  return output.join('')
}

export function parseJsonWithComments<T>(raw: string): T {
  return JSON.parse(stripJsonComments(raw)) as T
}
