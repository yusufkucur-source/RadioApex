# Admin live listener data

The map, country/city distribution, stream mounts and listener feed use the
authenticated AzuraCast listener API. GA4 reports are a separate connection;
the GA4 report status does not indicate whether AzuraCast is connected.

Configure these server-only environment variables on the production host:

```env
AZURACAST_BASE_URL=https://radio.cast.click
AZURACAST_STATION_SHORTCODE=radioapex
AZURACAST_API_KEY=<API key with access to this station's listener reports>
```

The base URL and shortcode above are also the code defaults. Do not prefix the
API key with `NEXT_PUBLIC_` or put it in client code. The old
`AZURACAST_STATION_ID` variable is no longer used: its previous value, `3`,
returned HTTP 404, while Radio Apex currently has numeric ID `10`. The shortcode
avoids depending on that numeric ID.

After deployment, reload `/admin` and use the map's refresh button. API failures
are displayed above the map instead of silently appearing as zero listeners.
The public now-playing endpoint supplies the overall live listener count;
the private listener endpoint supplies the individual records and breakdowns.
Their counts can differ because of connection deduplication and polling times.
