import './PlayingCard.css'
export function PlayingCard({ width = 300, left = 0 }) {

  return (
    <>
      <div style={{
        width: width, left: left, position: 'absolute',
      }}>
        <div className="card">
        </div>
      </div >
    </>
  )
}

export function PlayingReverse() {
  return (
    <>
      <div className="card_reverse"></div>
    </>
  )
}