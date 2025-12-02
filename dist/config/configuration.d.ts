declare const _default: () => {
    db: {
        host: string;
        port: number;
        user: string;
        password: string;
        name: string;
    };
    app: {
        port: number;
        env: string;
        max_leaves: string | undefined;
        max_corrections: string | undefined;
        max_approvals: string | undefined;
        publicUrl: string;
    };
    auth: {
        jwtSecret: string;
        jwtExpiresIn: string;
        refreshSecret: string;
        refreshExpiresIn: string;
        saltRounds: number;
    };
    otp: {
        length: number;
        ttlSeconds: number;
        maxAttempts: number;
    };
    mail: {
        driver: string;
        host: string;
        port: number;
        secure: boolean;
        user: string;
        pass: string;
        from: string;
        sendgridApiKey: string;
    };
    sms: {
        driver: string;
        twilioAccountSid: string;
        twilioAuthToken: string;
        twilioFrom: string;
    };
};
export default _default;
