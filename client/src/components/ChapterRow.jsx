export default function ChapterRow({ chapter, onAdd, adding }) {
  return (
    <tr>
      <td>{chapter.chapterNumber}</td>
      <td>
        {chapter.title}
        {!chapter.verified && <span className="unverified-flag" title="PDF link not confirmed against the live NCERT site">unverified link</span>}
      </td>
      <td>
        <a href={chapter.pdfUrl} target="_blank" rel="noreferrer">View PDF</a>
      </td>
      <td>₹{chapter.mockPrice}</td>
      <td>
        <button onClick={onAdd} disabled={adding}>Add to Cart</button>
      </td>
    </tr>
  );
}
