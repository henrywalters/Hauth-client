import { User } from "@/dtos/user.dto";
import { Api } from "./api";
import { ApiResponse } from "./base.service";

export class AuthService extends Api {
    constructor() {
        super("", {});
    }

    public async getSelf(): Promise<ApiResponse<User, string>> {
        try {
            return (await this.http.get('self')).data;
        } catch (e) {
            return {
                success: false,
                error: (e as Error).message,
            }
        }
    }
}
