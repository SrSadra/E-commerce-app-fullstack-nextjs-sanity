// import { QueryClient } from "@tanstack/react-query"
// import { cache } from "react";

import { isServer, QueryClient } from "@tanstack/react-query";

// const getQueryClient = cache(() => new QueryClient());
// export default getQueryClient;

function makeQueryClient() {
    return new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 60 * 1000,
            }
        }
    })
}

let browseQueryClient: QueryClient | null = null;

export function getQueryClient() {
    if (isServer) {
        return makeQueryClient();
    } else {
        if (!browseQueryClient) browseQueryClient = makeQueryClient();
        return browseQueryClient;
    }

}