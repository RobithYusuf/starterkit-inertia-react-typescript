<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Trusted Proxies
    |--------------------------------------------------------------------------
    |
    | When the application runs behind a load balancer or reverse proxy (Nginx,
    | Traefik, Cloudflare, ...), list its IP addresses here, separated by commas,
    | so HTTPS and client IPs are detected correctly. Use "*" only when the
    | application cannot be reached without going through the proxy.
    |
    */

    'proxies' => env('TRUSTED_PROXIES'),

];
