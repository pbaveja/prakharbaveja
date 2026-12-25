import Image from 'next/image'

import { RuledGrid, RuledGridCell } from '@/components/Frame'
import { SimpleLayout } from '@/components/SimpleLayout'

import { getPlaylists, getTopTracks } from '@/lib/spotify'

export const metadata = {
  title: 'Spotify x Me',
  description:
    'Some of my playlists that I listen to regularly. Rendered directly from Spotify\'s API.',
}

// Spotify returns descriptions HTML-escaped ("isWeekend &amp;&amp; …").
function decodeEntities(text = '') {
  return text
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#(?:39|x27);/g, "'")
    .replace(/&#x2F;/g, '/')
    .replace(/&amp;/g, '&')
}

async function getData() {
  const playlists = await getPlaylists(['55kaalmMfuanMgINNafOQ8', '30tkKoZrd8MFpmp6a6Uz0l', '53JEaESR7YzMhfK3I8WEan', '1qGVxjrbNySEhHh8MzGo8c', '31zXwTpdIj9B44kPELqU9o'])
  // const tracks = await getTopTracks()
  return { playlists }
}

export default async function Spotify() {
  const data = await getData()
  const playlists = data.playlists;
  // const tracks = data.tracks;
  
  // console.log(tracks)
  return (
    <SimpleLayout
      title="Spotify x Me"
      intro="Some of my playlists that I listen to regularly. Rendered directly from Spotify's API."
      flush
    >
      <RuledGrid>
        {playlists &&
          playlists.map((playlist) => (
            <RuledGridCell key={playlist.id} className="flex flex-col px-5 py-8 sm:px-8">
              <Image
                alt=""
                width={playlist.images[0].width}
                height={playlist.images[0].height}
                src={playlist.images[0].url}
                className="aspect-square w-full object-cover"
              />
              <h2 className="mt-5 font-serif text-[1.1875rem] leading-snug text-heading">
                {playlist.name}
              </h2>
              <p className="mb-5 mt-2 text-xs">
                {decodeEntities(playlist.description)}
              </p>
              <div className="label mt-auto flex gap-6">
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={playlist.external_urls.spotify}
                  aria-label={`Play ${playlist.name} on Spotify`}
                  className="text-accent hover:underline"
                >
                  <span aria-hidden="true">▷</span> Play
                </a>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={playlist.external_urls.spotify}
                  aria-label={`Follow ${playlist.name} on Spotify`}
                  className="transition-colors hover:text-accent"
                >
                  <span aria-hidden="true">+</span> Follow
                </a>
              </div>
            </RuledGridCell>
          ))}
      </RuledGrid>
    </SimpleLayout>
  )
}
