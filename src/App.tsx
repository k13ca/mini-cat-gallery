import './App.css'
import { useFetchCats } from './services/Catservice'

function App() {
  const { data, loading, error, refetch } = useFetchCats()

  if (loading) return <p>Loading…</p>
  if (error) return <p>Error: {error.message}</p>
  if (!data) return <p>no data</p>

  return (
    <>
      {JSON.stringify(data)}
      <div>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            refetch()
          }}
        >
          refresh
        </button>
        {data.map((photo) => (
          <figure key={photo.id}>
            <img
              src={photo.url}
              alt={`image-${photo.id}`}
              loading="lazy"
            />

            <figcaption>{photo.id}</figcaption>
          </figure>
        ))}
      </div>
    </>
  )
}

export default App
