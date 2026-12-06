import axios, { AxiosInstance } from "axios";
import { hauth } from "./hauth";
import Path from "./path";
import { PathParameterMap } from "./pathParameters";

export class Api {

    public path: Path;
    protected http: AxiosInstance;

    constructor(controllerPath: string = "", pathParams: PathParameterMap) {
        this.path = new Path(controllerPath, pathParams);
        this.http = axios.create({
            baseURL: process.env.VUE_APP_API_ROOT,
        });
        this.http.interceptors.request.use(async (config) => {
            const token = await hauth.getAccessToken();
            if (token) {
                config.headers.set('Authorization', `Bearer ${token}`);
            }
            return config;
        });
    }

    public get controllerPath(): string {
        return this.path.path;
    }
}
