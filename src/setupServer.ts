import {
    Application,
    json,
    NextFunction,
    Request,
    Response,
    urlencoded,
} from "express";
import compression from "compression";
import cookierSession from "cookie-session";
import cors from "cors";
import helmet from "helmet";
import hpp from "hpp";
import http from "http";
import HTTP_STATUS from "http-status-codes";
import "express-async-errors";

export class ChattyServer {
    private app: Application;

    constructor(app: Application) {
        this.app = app;
    }

    public start(): void {
        // Middlewares
        this.securityMiddleware(this.app);
        this.standardMiddleware(this.app);
        this.routeMiddleware(this.app);

        // Global error handler
        this.globalErrorHandler(this.app);

        // Start server
        this.startServer(this.app);
    }

    private securityMiddleware(app: Application): void {
        app.use(
            cookierSession({
                keys: ["test1", "test2"],
                maxAge: 24 * 7 * 3600000,
                name: "session",
                secure: false,
            })
        );
        app.use(hpp());
        app.use(helmet());
        app.use(
            cors({
                credentials: true,
                methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
                optionsSuccessStatus: 200,
                origin: "*",
            })
        )
    }

    private standardMiddleware(app: Application): void {
        app.use(compression());
        app.use(json({ limit: "50mb" }));
        app.use(urlencoded({ extended: true, limit: "50mb" }));
    }

    private routeMiddleware(app: Application): void {}

    private globalErrorHandler(app: Application): void {}

    private startServer(app: Application): void {}

    private createSocketIO(httpServer: http.Server): void {}

    private startHttpServer(httpServer: http.Server): void {}
}