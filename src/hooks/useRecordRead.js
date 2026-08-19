import { useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useReader } from '../context/ReaderContext'

/**
 * Record that the signed-in reader opened this item.
 *
 * Called by the article, devotional, sermon and episode pages once their
 * content has loaded. Does nothing for a guest, and nothing when the reader has
 * turned history tracking off (ReaderContext checks that, not this hook).
 *
 * The dependency is `item?.path` rather than `item`, because the pages rebuild
 * the item object on every render — depending on the object itself would
 * re-record on every keystroke elsewhere on the page.
 */
export function useRecordRead(item) {
  const { signedIn } = useAuth()
  const { recordRead } = useReader()

  useEffect(() => {
    if (!signedIn || !item?.path) return
    recordRead(item)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signedIn, item?.path])
}
