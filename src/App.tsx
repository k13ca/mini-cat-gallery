import { useState } from 'react'
import './App.css'
import PhotoModal from './components/PhotoModal'
import './index.css'
import { useFetchCats } from './services/Catservice'
import PhotoTile, { PhotoLoading } from './components/PhotoTile'
import type { CatApiDto } from './models/CatApiDto.model'

function App() {
  const { data, loading, error, refetch } = useFetchCats()
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null)


  return (
    <>
      <div className='content'>
        <header>
          <div style={{ width: "60%" }}>
            <h1>Mini Cat Gallery</h1>
            <p>Mini Cat Gallery is a simple site that displays cat photos. Click the Refresh cats button to load new, random cat pictures. You can click any photo to view it in a larger modal.</p>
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

        <div className="grid-photos">
          {!data ? (
            <div>
              <h2>No data</h2>
              <div className="loader" />
            </div>

          ) : error ? (
            <div>
              <h2>Error</h2>
              <p>{error.message}</p>
            </div>
          ) : (
            data?.map((photo: CatApiDto) =>
              loading ? (
                <PhotoLoading key={photo.id} />
              ) : (
                <PhotoTile
                  key={photo.id}
                  id={photo.id}
                  url={photo.url}
                  onClick={setSelectedPhoto}
                />
              )
            )
          )}
        </div>

      </div>

      <PhotoModal isOpen={!!selectedPhoto} onClose={() => setSelectedPhoto(null)}>
        {selectedPhoto && <img src={selectedPhoto} alt="Selected cat" />}
      </PhotoModal>
    </>
  )
}

export default App
