import { HAuthClient } from 'hauth-lib/browser';

export const DASHBOARD_CLIENT_ID = 'hauth-dashboard';

export const hauth = new HAuthClient({
    issuer: process.env.VUE_APP_HAUTH_ISSUER as string,
    clientId: DASHBOARD_CLIENT_ID,
    redirectUri: `${window.location.origin}/callback`,
    postLogoutRedirectUri: `${window.location.origin}/`,
});
