/// <reference types="google.maps" />
import {useCallback, useEffect, useRef, useState, type ReactNode} from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {Crosshair, ExternalLink, Layers, Loader2, MapPin, Star} from 'lucide-react';
import {BRANCH_INFO, BRANCH_LOCATIONS, BranchProfile} from '../data/saicusData';

interface ResolvedPlaceInfo {
  id: string;
  displayName: string;
  formattedAddress: string;
  location: google.maps.LatLngLiteral;
  rating?: number | null;
  userRatingCount?: number | null;
  googleMapsURI?: string | null;
}

// Session-level memory cache & in-flight deduplication keyed by branch ID
const cachedPlaces: Record<string, ResolvedPlaceInfo> = {};
const inFlightLookups: Record<string, Promise<ResolvedPlaceInfo | null> | undefined> = {};

function isQuotaError(err: unknown): boolean {
  const text =
    err instanceof Error
      ? `${err.name} ${err.message}`
      : typeof err === 'object' && err !== null
        ? JSON.stringify(err)
        : String(err);
  return (
    text.includes('429') ||
    text.includes('RESOURCE_EXHAUSTED') ||
    text.includes('OVER_QUERY_LIMIT') ||
    text.includes('QuotaExceededError') ||
    text.includes('OverQuotaMapError')
  );
}

function toLatLngLiteral(
  loc: google.maps.LatLng | google.maps.LatLngLiteral,
): google.maps.LatLngLiteral {
  if (typeof (loc as google.maps.LatLng).lat === 'function') {
    const fnLoc = loc as google.maps.LatLng;
    return {lat: fnLoc.lat(), lng: fnLoc.lng()};
  }
  const literal = loc as google.maps.LatLngLiteral;
  return {lat: Number(literal.lat), lng: Number(literal.lng)};
}

function MapViewportContent({
  branch,
  place,
  mapType,
  infoOpen,
  setInfoOpen,
}: {
  branch: BranchProfile;
  place: ResolvedPlaceInfo;
  mapType: 'roadmap' | 'hybrid';
  infoOpen: boolean;
  setInfoOpen: (open: boolean) => void;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const hasAutoOpenedRef = useRef(false);

  useEffect(() => {
    if (marker && !hasAutoOpenedRef.current) {
      hasAutoOpenedRef.current = true;
      setInfoOpen(true);
    }
  }, [marker, setInfoOpen]);

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={place.location}
      defaultZoom={17}
      mapTypeId={mapType}
      gestureHandling="cooperative"
      mapTypeControl={false}
      streetViewControl={true}
      fullscreenControl={true}
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{width: '100%', height: '100%'}}
    >
      <AdvancedMarker
        ref={markerRef}
        position={place.location}
        title={place.displayName}
        onClick={() => setInfoOpen(!infoOpen)}
      >
        <Pin
          background="#dc2626"
          borderColor="#09090b"
          glyphColor="#ffffff"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={290}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-zinc-950 font-sans space-y-1.5">
            <p className="text-[11px] font-mono font-semibold text-red-600 uppercase tracking-wider">
              {branch.floorLabel}
            </p>
            <p className="text-sm font-bold leading-snug">
              {place.displayName}
            </p>
            {place.formattedAddress && (
              <p className="text-xs text-zinc-600 leading-relaxed">
                {place.formattedAddress}
              </p>
            )}
            {typeof place.rating === 'number' && (
              <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-800 pt-0.5 tabular-nums">
                <Star className="w-3.5 h-3.5 fill-red-600 text-red-600" />
                <span className="font-semibold">{place.rating.toFixed(1)}</span>
                {typeof place.userRatingCount === 'number' && (
                  <span className="text-zinc-500">
                    ({place.userRatingCount})
                  </span>
                )}
              </div>
            )}
            <a
              href={place.googleMapsURI || branch.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-red-600 hover:text-red-700 underline"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

function RecenterButton({
  location,
  onRecenter,
}: {
  location: google.maps.LatLngLiteral;
  onRecenter: () => void;
}) {
  const map = useMap();

  const handleClick = () => {
    if (map) {
      map.panTo(location);
      map.setZoom(17);
    }
    onRecenter();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white border border-zinc-200 text-zinc-900 shadow-xs hover:bg-zinc-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
    >
      <Crosshair className="w-3.5 h-3.5 text-red-600" />
      <span>Center Pin</span>
    </button>
  );
}

function MapToolbar({
  title,
  subtitle,
  mapType,
  onChangeMapType,
  directionsUrl,
  recenterNode,
}: {
  title: string;
  subtitle: string;
  mapType: 'roadmap' | 'hybrid';
  onChangeMapType: (type: 'roadmap' | 'hybrid') => void;
  directionsUrl: string;
  recenterNode?: ReactNode;
}) {
  return (
    <div className="px-5 py-4 bg-zinc-50 border-b border-zinc-200 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-red-600 shrink-0" />
          <p className="font-display text-xl font-bold text-zinc-950 leading-none">
            {title}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Map layer view"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-zinc-200/80"
          >
            <button
              type="button"
              onClick={() => onChangeMapType('roadmap')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mapType === 'roadmap'
                  ? 'bg-zinc-900 text-white font-semibold shadow-xs'
                  : 'text-zinc-700 hover:bg-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Map</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeMapType('hybrid')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mapType === 'hybrid'
                  ? 'bg-zinc-900 text-white font-semibold shadow-xs'
                  : 'text-zinc-700 hover:bg-white'
              }`}
            >
              <span>Satellite</span>
            </button>
          </div>

          {recenterNode}

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Directions</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <p className="text-xs font-mono text-zinc-600 leading-relaxed">
        {subtitle}
      </p>
    </div>
  );
}

function EmbeddedGoogleMap({branch}: {branch: BranchProfile}) {
  const [mapType, setMapType] = useState<'roadmap' | 'hybrid'>('roadmap');
  const [reloadCount, setReloadCount] = useState(0);

  const coords = `${branch.latitude},${branch.longitude}`;
  const embedUrl = `https://maps.google.com/maps?q=${coords}&ll=${coords}&t=${mapType === 'hybrid' ? 'h' : 'm'}&z=17&ie=UTF8&output=embed`;

  return (
    <div className="rounded-2xl overflow-hidden border border-zinc-200 shadow-xs bg-white h-full flex flex-col">
      <div className="h-1.5 bg-red-600" />
      <MapToolbar
        title={`${branch.name} Google Map`}
        subtitle={branch.address}
        mapType={mapType}
        onChangeMapType={setMapType}
        directionsUrl={branch.mapsUrl}
        recenterNode={
          <button
            type="button"
            onClick={() => setReloadCount((c) => c + 1)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white border border-zinc-200 text-zinc-900 shadow-xs hover:bg-zinc-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Crosshair className="w-3.5 h-3.5 text-red-600" />
            <span>Center Pin</span>
          </button>
        }
      />
      <div className="w-full h-[340px] sm:h-[380px] relative bg-zinc-100 mt-auto">
        <iframe
          key={`${branch.id}-${mapType}-${reloadCount}`}
          title={`${branch.name} Google Map`}
          src={embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="w-full h-full border-0"
        />
      </div>
    </div>
  );
}

function InteractiveMapInner({branch}: {branch: BranchProfile}) {
  const apiStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');

  const [place, setPlace] = useState<ResolvedPlaceInfo | null>(
    () => cachedPlaces[branch.id] ?? null,
  );
  const [isLoading, setIsLoading] = useState<boolean>(
    () => !cachedPlaces[branch.id],
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [mapType, setMapType] = useState<'roadmap' | 'hybrid'>('roadmap');
  const [infoOpen, setInfoOpen] = useState<boolean>(true);
  const lastAttemptKeyRef = useRef<string | null>(null);

  const resolvePlace = useCallback(
    async (force = false) => {
      if (!placesLib) return;
      if (cachedPlaces[branch.id] && !force) {
        setPlace(cachedPlaces[branch.id]);
        setIsLoading(false);
        return;
      }
      if (!force && lastAttemptKeyRef.current === branch.mapQuery) {
        return;
      }
      lastAttemptKeyRef.current = branch.mapQuery;
      setIsLoading(true);
      setErrorMsg(null);

      try {
        if (!inFlightLookups[branch.id] || force) {
          inFlightLookups[branch.id] = (async () => {
            const fields = [
              'id',
              'displayName',
              'formattedAddress',
              'location',
              'rating',
              'userRatingCount',
              'googleMapsURI',
            ];

            const primaryRes = await placesLib.Place.searchByText({
              textQuery: branch.mapQuery,
              fields,
              language: 'en',
              region: 'IN',
              maxResultCount: 1,
            });

            let matched = primaryRes.places?.[0];

            if (!matched?.location) {
              const fallbackRes = await placesLib.Place.searchByText({
                textQuery: branch.mapFallbackQuery,
                fields,
                language: 'en',
                region: 'IN',
                maxResultCount: 1,
              });
              matched = fallbackRes.places?.[0];
            }

            if (!matched?.location) {
              return null;
            }

            const resolved: ResolvedPlaceInfo = {
              id: matched.id,
              displayName:
                matched.displayName || `${BRANCH_INFO.name} (${branch.name})`,
              formattedAddress: matched.formattedAddress || branch.address,
              location: toLatLngLiteral(matched.location),
              rating: matched.rating ?? branch.rating,
              userRatingCount: matched.userRatingCount ?? branch.reviewCount,
              googleMapsURI: matched.googleMapsURI ?? null,
            };
            cachedPlaces[branch.id] = resolved;
            return resolved;
          })();
        }

        const resolved = await inFlightLookups[branch.id];
        if (resolved) {
          setPlace(resolved);
        } else {
          setErrorMsg(
            'Unable to locate the branch pin right now. Open Google Maps directly using the link above.',
          );
        }
      } catch (err: unknown) {
        inFlightLookups[branch.id] = undefined;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setErrorMsg(
          'Unable to load map location data. Please check your network or API quota.',
        );
      } finally {
        setIsLoading(false);
      }
    },
    [placesLib, branch],
  );

  useEffect(() => {
    if (
      apiStatus === APILoadingStatus.FAILED ||
      apiStatus === APILoadingStatus.AUTH_FAILURE
    ) {
      setIsLoading(false);
      setErrorMsg(
        'Unable to initialize Google Maps right now. Use the external Google Maps link to view directions.',
      );
      return;
    }

    if (placesLib && !cachedPlaces[branch.id]) {
      void resolvePlace(false);
    } else if (cachedPlaces[branch.id]) {
      setPlace(cachedPlaces[branch.id]);
      setIsLoading(false);
    }
  }, [apiStatus, placesLib, resolvePlace, branch.id]);

  return (
    <div className="rounded-2xl overflow-hidden border border-zinc-200 shadow-xs bg-white h-full flex flex-col">
      <div className="h-1.5 bg-red-600" />
      <MapToolbar
        title={`${branch.name} Google Map`}
        subtitle={place ? place.formattedAddress : branch.address}
        mapType={mapType}
        onChangeMapType={setMapType}
        directionsUrl={place?.googleMapsURI || branch.mapsUrl}
        recenterNode={
          place ? (
            <RecenterButton
              location={place.location}
              onRecenter={() => setInfoOpen(true)}
            />
          ) : undefined
        }
      />

      {/* Explicit Sized Map Container (prevents 0x0 collapse) */}
      <div className="w-full h-[340px] sm:h-[380px] relative bg-zinc-100 mt-auto">
        {place ? (
          <MapViewportContent
            branch={branch}
            place={place}
            mapType={mapType}
            infoOpen={infoOpen}
            setInfoOpen={setInfoOpen}
          />
        ) : isLoading ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
            <Loader2 className="w-8 h-8 text-red-600 animate-spin mb-3" />
            <p className="font-display text-2xl font-bold text-zinc-950">
              Loading {branch.name} Map Pin
            </p>
            <p className="text-xs font-mono text-zinc-500 mt-1">
              Fetching live coordinates for {branch.floorLabel}...
            </p>
          </div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
            <MapPin className="w-8 h-8 text-red-600 mb-3" />
            <p className="font-display text-2xl font-bold text-zinc-950">
              {BRANCH_INFO.name} · {branch.name}
            </p>
            <p className="text-sm text-zinc-600 max-w-md mt-1">
              {errorMsg ||
                'Interactive map preview is temporarily unavailable.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
              <button
                type="button"
                onClick={() => void resolvePlace(true)}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-zinc-900 text-white hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                Retry Map
              </button>
              <a
                href={branch.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-red-600 text-white hover:bg-red-700 transition-colors"
              >
                <span>Open Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function LocationGoogleMap({
  branch = BRANCH_LOCATIONS[0],
}: {
  branch?: BranchProfile;
}) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey) {
    return <EmbeddedGoogleMap key={branch.id} branch={branch} />;
  }

  return (
    <APIProvider
      apiKey={apiKey}
      libraries={['places', 'marker']}
      language="en"
      region="IN"
    >
      <InteractiveMapInner key={branch.id} branch={branch} />
    </APIProvider>
  );
}
