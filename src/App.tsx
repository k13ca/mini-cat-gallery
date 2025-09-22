import { useState } from 'react'
import './App.css'
import PhotoModal from './components/PhotoModal'
import './index.css'
import { useFetchCats } from './services/Catservice'

function App() {
  const { data, loading, error, refetch } = useFetchCats()
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null)


  if (loading) return <p>Loading…</p>
  if (error) return <p>Error: {error.message}</p>
  if (!data) return <p>no data</p>

  return (
    <>
      <div className='content'>
        <header>
          <div>
            <h1>Mini Cat Gallery</h1>
            <p>gdbwuibd bnc  vcsjcb sjbvbsv s vjs v</p>
          </div>
          <div className='button'>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                refetch()
              }}
            >
              Refresh cats
            </button>
          </div>
        </header>
        <div className='grid-photos'>
          {data.map((photo) => (
            <div className='cat-photo' key={photo.id} onClick={() => setSelectedPhoto(photo.url)}>
              <img
                src={photo.url}
                alt={`image-${photo.id}`}
                loading="lazy"
              />
            </div>
          ))}
        </div >
      </div>

      <PhotoModal isOpen={!!selectedPhoto} onClose={() => setSelectedPhoto(null)}>
        {selectedPhoto && <img src={selectedPhoto} alt="Selected cat" />}
      </PhotoModal>
    </>
  )
}

export default App
