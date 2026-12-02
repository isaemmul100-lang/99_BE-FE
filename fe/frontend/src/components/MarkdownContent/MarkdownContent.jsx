import styles from './MarkdownContent.module.css'

const inlinePattern = /(`[^`\n]+`|\*\*[^*\n]+\*\*|\*[^*\n]+\*|\[[^\]\n]+\]\([^)\s]+\))/g

function getSafeLink(href) {
  try {
    const url = new URL(href)
    return ['http:', 'https:'].includes(url.protocol) ? url.href : null
  } catch {
    return null
  }
}

function renderInline(text, keyPrefix) {
  return text.split(inlinePattern).filter(Boolean).map((part, index) => {
    const key = `${keyPrefix}-${index}`

    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={key}>{part.slice(1, -1)}</code>
    }

    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={key}>{part.slice(2, -2)}</strong>
    }

    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={key}>{part.slice(1, -1)}</em>
    }

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (linkMatch) {
      const href = getSafeLink(linkMatch[2])
      return href ? (
        <a key={key} href={href} target="_blank" rel="noreferrer noopener">
          {linkMatch[1]}
        </a>
      ) : (
        <span key={key}>{part}</span>
      )
    }

    return part
  })
}

function isBlockStart(line) {
  return /^(#{1,3}\s|>\s?|[-*]\s|\d+\.\s|```)/.test(line)
}

function parseBlocks(markdown) {
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n')
  const blocks = []
  let index = 0

  while (index < lines.length) {
    const line = lines[index]

    if (!line.trim()) {
      index += 1
      continue
    }

    if (line.startsWith('```')) {
      const language = line.slice(3).trim()
      const codeLines = []
      index += 1
      while (index < lines.length && !lines[index].startsWith('```')) {
        codeLines.push(lines[index])
        index += 1
      }
      if (index < lines.length) index += 1
      blocks.push({ code: codeLines.join('\n'), language, type: 'code' })
      continue
    }

    const headingMatch = line.match(/^(#{1,3})\s+(.+)$/)
    if (headingMatch) {
      blocks.push({ level: headingMatch[1].length, text: headingMatch[2], type: 'heading' })
      index += 1
      continue
    }

    if (/^>\s?/.test(line)) {
      const quoteLines = []
      while (index < lines.length && /^>\s?/.test(lines[index])) {
        quoteLines.push(lines[index].replace(/^>\s?/, ''))
        index += 1
      }
      blocks.push({ text: quoteLines.join(' '), type: 'quote' })
      continue
    }

    const unordered = /^[-*]\s+/.test(line)
    const ordered = /^\d+\.\s+/.test(line)
    if (unordered || ordered) {
      const pattern = unordered ? /^[-*]\s+/ : /^\d+\.\s+/
      const items = []
      while (index < lines.length && pattern.test(lines[index])) {
        items.push(lines[index].replace(pattern, ''))
        index += 1
      }
      blocks.push({ items, ordered, type: 'list' })
      continue
    }

    const paragraphLines = [line]
    index += 1
    while (index < lines.length && lines[index].trim() && !isBlockStart(lines[index])) {
      paragraphLines.push(lines[index])
      index += 1
    }
    blocks.push({ text: paragraphLines.join(' '), type: 'paragraph' })
  }

  return blocks
}

function MarkdownContent({ content, emptyMessage = '미리 볼 본문이 없습니다.' }) {
  if (!content.trim()) {
    return <p className={styles.empty}>{emptyMessage}</p>
  }

  return (
    <div className={`${styles.content} body1-reading`}>
      {parseBlocks(content).map((block, index) => {
        const key = `${block.type}-${index}`

        if (block.type === 'heading') {
          const Heading = `h${block.level + 1}`
          return (
            <Heading key={key} className={block.level === 1 ? 'heading1' : 'headline1'}>
              {renderInline(block.text, key)}
            </Heading>
          )
        }

        if (block.type === 'code') {
          return (
            <pre key={key} data-language={block.language || undefined}>
              <code>{block.code}</code>
            </pre>
          )
        }

        if (block.type === 'quote') {
          return <blockquote key={key}>{renderInline(block.text, key)}</blockquote>
        }

        if (block.type === 'list') {
          const List = block.ordered ? 'ol' : 'ul'
          return (
            <List key={key}>
              {block.items.map((item, itemIndex) => (
                <li key={`${key}-${itemIndex}`}>{renderInline(item, `${key}-${itemIndex}`)}</li>
              ))}
            </List>
          )
        }

        return <p key={key}>{renderInline(block.text, key)}</p>
      })}
    </div>
  )
}

export default MarkdownContent
