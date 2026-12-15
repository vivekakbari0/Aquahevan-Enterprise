import thumbnails from '../data/catalogue-thumbnails.json';

export function revealCataloguePhoto(event) {
  const image = event.currentTarget;
  const source = image.currentSrc;
  const reveal = () => {
    if (image.isConnected && image.currentSrc === source && image.naturalWidth) {
      image.parentElement.dataset.photoReady = '';
    }
  };
  if (image.decode) image.decode().then(reveal, reveal);
  else reveal();
}

export function revealCachedCataloguePhoto(image) {
  if (image?.complete && image.naturalWidth) revealCataloguePhoto({ currentTarget: image });
}

export default function CatalogueThumbnail({ productId }) {
  const position = thumbnails.positions[productId];
  if (!position) return null;
  const [x, y] = position;
  return (
    <svg className="catalogue-thumbnail" viewBox={`${x} ${y} ${thumbnails.cell} ${thumbnails.cell}`}
      aria-hidden="true" focusable="false">
      <svg x={x} y={y} width={thumbnails.cell} height={thumbnails.cell}
        viewBox={`${x} ${y} ${thumbnails.cell} ${thumbnails.cell}`} overflow="hidden">
        <image href={thumbnails.src} width={thumbnails.width} height={thumbnails.height} />
      </svg>
    </svg>
  );
}
