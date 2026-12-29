import { type NextFunction, type Request, type Response } from "express";

export const errorHandler = (err: Error, _req: Request, res: Response, next: NextFunction) => {
    if (res.headersSent) {
        return next(err);
    }

    if (err instanceof Error && 'type' in err && err.type === 'entity.parse.failed') {
        res.status(400).json({ message: 'Invalid JSON body.' });
        return;
    }

    if (err instanceof Error && 'status' in err && typeof err.status === 'number'
        && err.status >= 400 && err.status < 500) {
        return next(err);
    }

    console.error(err);
    res.status(500).json({ message: 'Unexpected error' });
};
