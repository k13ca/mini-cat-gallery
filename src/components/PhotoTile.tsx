import { useState } from "react"


type PhotoTileProps = {
    id: string
    url: string
    onClick: (url: string) => void
}

export default function PhotoTile({ id, url, onClick }: PhotoTileProps) {
    const [loaded, setLoaded] = useState(false)

    return (
        <div className="cat-photo" onClick={() => onClick(url)}>
            <img
                src={url}
                alt={`image-${id}`}
                loading="lazy"
                onLoad={() => setLoaded(true)}
                className="photo-img"
            />
            {!loaded && <PhotoLoading />}
        </div>
    )
}


export function PhotoLoading() {

    return (
        <div className="cat-photo">
            <div className="load-error-photo">
                <span className="loader-fade">
                    <h2>Loading</h2></span>
                <div className="loader" />
            </div>
        </div>
    )
}
