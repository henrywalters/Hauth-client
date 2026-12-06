export interface Application {
    id: string;
    name: string;
    redirectUris: string[];
    postLogoutRedirectUris: string[];
}

export interface ApplicationRequest {
    id?: string;
    name: string;
    redirectUris?: string[];
    postLogoutRedirectUris?: string[];
}
