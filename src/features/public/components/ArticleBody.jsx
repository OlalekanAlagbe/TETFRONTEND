import { ScriptureBlock } from '../../../components/ui/ScriptureRef'

/**
 * Renders the block array from a piece of content (see data/articles.js).
 *
 * The reason content is blocks rather than an HTML string is visible here: a
 * Scripture quote isn't a <blockquote> with a citation stuck under it, it's a
 * ScriptureBlock that carries the rubric treatment. Rendering from structure
 * keeps that guaranteed instead of hoping the HTML was written correctly.
 */
export default function ArticleBody({ blocks }) {
  return (
    <div className="prose-reading">
      {blocks.map((block, index) => {
        if (block.type === 'scripture') {
          return (
            <ScriptureBlock
              key={index}
              reference={block.reference}
              translation={block.translation}
            >
              "{block.text}"
            </ScriptureBlock>
          )
        }

        if (block.type === 'h2') {
          return <h2 key={index}>{block.text}</h2>
        }

        return <p key={index}>{block.text}</p>
      })}
    </div>
  )
}
