import photosData from '@/data/photos.json';
import type { Photo } from '@/lib/content';
import { Gallery } from '@/components/Gallery';

export default function Page() {
  const photos = photosData as Photo[];
  return (
    <>
      <Gallery photos={photos} />
      <footer>
        <div className="wrap">
          <div>
            <b>BitBasel Miami 2026. The Next Renaissance.</b>
            <br />
            The Sagamore South Beach, Miami Beach. Art Week Miami, Dec 2 to 5, 2026.
          </div>
          <div>
            <b>Photo credits.</b> Grant Pauli and Ben Droz. Each photo shows its photographer.
            Questions about a photo: scott@bitbasel.miami
          </div>
        </div>
      </footer>
    </>
  );
}
